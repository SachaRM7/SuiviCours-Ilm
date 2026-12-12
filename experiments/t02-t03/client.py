"""SDK client, demo orchestrator and disposable sandbox launcher."""

import asyncio
from contextlib import asynccontextmanager
import json
import logging
from pathlib import Path
import sys

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

import store

# The SDK otherwise logs client-supplied unknown tool names verbatim.
logging.getLogger("client").addFilter(
    lambda record: "not listed by server" not in record.getMessage()
)

HERE = Path(__file__).resolve().parent


@asynccontextmanager
async def client(path, actor, stderr=sys.stderr):
    params = StdioServerParameters(
        command=sys.executable, args=[str(HERE / "server.py"), str(path), actor]
    )
    async with stdio_client(params, errlog=stderr) as pipes:
        async with ClientSession(*pipes) as session:
            await session.initialize()
            yield session


async def call(session, tool, **args):
    result = await session.call_tool(tool, args)
    if result.isError or result.structuredContent is None:
        raise RuntimeError("MCP protocol error")
    if result.structuredContent["state"] == "internal_error":
        raise RuntimeError("fixture server failed")
    return result.structuredContent


async def scan(dot):
    # Recover the committed gap between saving an original and asking for routing.
    state = await call(dot, "status")
    for item in state.get("items", []):
        if item["state"] == "stored":
            yield await call(dot, "enqueue", item=item["id"])
    cursor = 0
    while cursor is not None:
        result = await call(dot, "detect", cursor=cursor)
        if result["state"] != "observed":
            yield result
            break
        for session in result["sessions"]:
            receipt = await call(dot, "ingest", **session)
            yield receipt
            if receipt["state"] == "stored":
                yield await call(dot, "enqueue", item=receipt["item"])
        cursor = result["next"]


async def worker(path, item, fault="none"):
    proc = await asyncio.create_subprocess_exec(
        sys.executable,
        str(HERE / "store.py"),
        str(path),
        str(item),
        fault,
        stdout=asyncio.subprocess.PIPE,
    )
    stdout, _ = await proc.communicate()
    return proc.returncode, stdout.decode().strip()


async def demo():
    path = store.create()
    async with client(path, "dot") as dot:
        async for record in scan(dot):
            print(json.dumps(record))
    async with client(path, "owner") as owner:
        state = await call(owner, "status")
        for task in state["items"]:
            if task["job"] == "ready":
                print(await worker(path, task["id"]))
        print(json.dumps(await call(owner, "status"), indent=2))
    print("Local sandbox:", path)


if __name__ == "__main__":
    asyncio.run(demo())
