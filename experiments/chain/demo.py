"""Two independent HTTP MCP endpoints over real IPv4 loopback sockets."""

import asyncio
from contextlib import asynccontextmanager, closing
import json
import logging
from pathlib import Path
import socket
import tempfile

import httpx
import uvicorn
from mcp import ClientSession
from mcp.client.streamable_http import streamable_http_client
from mcp.server.fastmcp import FastMCP
from gateway import Lab, server, INDEX, ROOT, READ
import pipeline as p
from corpus import sha


def fake_granola(port):
    app = FastMCP(
        "Granola fixture",
        host="127.0.0.1",
        port=port,
        stateless_http=True,
        json_response=True,
    )

    @app.tool(annotations=READ)
    async def search_meetings() -> dict[str, object]:
        return {"sessions": list(INDEX)}

    @app.tool(annotations=READ)
    async def get_meeting_transcript(resource: str, cursor: int) -> dict[str, object]:
        if resource not in INDEX or cursor < 0:
            return {"state": "denied"}
        parts = (ROOT / f"{resource}.txt").read_bytes().decode().split("\n")
        return {
            "lines": parts[cursor : cursor + 32],
            "next": cursor + 32 if cursor + 32 < len(parts) else None,
        }

    return app.streamable_http_app()


@asynccontextmanager
async def local(build):
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
        service = uvicorn.Server(
            uvicorn.Config(
                build(port),
                host="127.0.0.1",
                port=port,
                log_config=None,
                access_log=False,
                ws="none",
                proxy_headers=False,
            )
        )
        task = asyncio.create_task(service.serve(sockets=[sock]))
        try:
            async with asyncio.timeout(10):
                while not service.started:
                    if task.done():
                        await task
                        raise RuntimeError("local startup")
                    await asyncio.sleep(0.01)
            yield f"http://127.0.0.1:{port}/mcp"
        finally:
            service.should_exit = True
            await task


@asynccontextmanager
async def client(url, token=None):
    if not url.startswith("http://127.0.0.1:"):
        raise ValueError("loopback only")
    headers = {"Authorization": "Bearer " + token} if token else {}
    async with httpx.AsyncClient(headers=headers, trust_env=False, timeout=20) as http:
        async with streamable_http_client(url, http_client=http) as (read, write, _):
            async with ClientSession(read, write) as session:
                await session.initialize()
                yield session


async def call(client, name, **args):
    reply = await client.call_tool(name, args)
    if reply.isError or reply.structuredContent is None:
        raise RuntimeError("MCP call failed")
    return reply.structuredContent


async def dot(granola, ilm, key):
    cursor = 0
    pages = 0
    while cursor is not None:
        page = await call(
            granola, "get_meeting_transcript", resource=key, cursor=cursor
        )
        uploaded = await call(
            ilm, "ilm_upload", resource=key, start=cursor, lines=page["lines"]
        )
        if uploaded["state"] != "verified" or (
            page["next"] is not None and page["next"] != uploaded["next"]
        ):
            raise RuntimeError("transfer refused")
        cursor = page["next"]
        pages += 1
    receipt = await call(ilm, "ilm_commit", resource=key)
    status = await call(ilm, "ilm_status", resource=key)
    return dict(pages=pages, receipt=receipt, status=status)


@asynccontextmanager
async def services(root):
    labs = []

    def build(port):
        labs.append(Lab(root, port))
        return server(labs[0], port)

    async with local(fake_granola) as source, local(build):
        yield source, labs[0]


async def demo(root):
    async with services(root) as (url, lab):
        token = lab.issue("dot", INDEX)
        async with client(url) as granola, client(lab.url, token) as ilm:
            found = await call(granola, "search_meetings")
            for key in found["sessions"]:
                trace = await dot(granola, ilm, key)
                check = await dot(granola, ilm, key)
                assert (
                    check["receipt"]["state"] == "duplicate"
                    and check["status"] == trace["status"]
                )
                item = trace["receipt"]["item"]
                with closing(p.connect(lab.db)) as db:
                    row = p.one(db, "SELECT * FROM inbox WHERE id=?", item)
                    result = p.one(db, "SELECT * FROM result WHERE item=?", item)
                    assert (
                        sha(row["original"])
                        == INDEX[key]["hash"]
                        == trace["status"]["hash"]
                    )
                    assert sha(result["snapshot"]) == trace["status"]["digest"]
                    (root / f"{key}.json").write_text(result["snapshot"])
                    (root / f"{key}.txt").write_bytes(row["original"].encode())
                with closing(p.connect(lab.job_path(item))) as work:
                    actual = json.loads(p.one(work, "SELECT body FROM original")[0])
                    assert actual["text"] == row["original"]
                    trace.update(
                        effects=p.one(work, "SELECT count(*) FROM effects")[0],
                        integrity=p.one(work, "PRAGMA integrity_check")[0],
                        replay="duplicate",
                    )
                print(json.dumps(trace, sort_keys=True))


if __name__ == "__main__":
    logging.disable(logging.CRITICAL)
    root = Path(tempfile.mkdtemp(prefix="ilm-chain-"))
    asyncio.run(demo(root))
    print(root)
