"""Reproducible, redacted receipt across independent launcher lifetimes."""

import asyncio
import json
import subprocess
import sys

from client import call, client, scan, worker
import store


async def phase(name, path):
    if name == "receive":
        async with client(path, "dot") as a, client(path, "dot") as b:
            results = await asyncio.gather(
                *(call(c, "ingest", key="extra", revision=1) for c in (a, b))
            )
            return sorted(r["state"] for r in results)
    if name == "resume":
        async with client(path, "dot") as dot:
            return await anext(scan(dot))
    if name == "interrupt":
        return await worker(path, 1, "after")
    if name == "restart":
        retry = await worker(path, 1)
        async with client(path, "owner") as owner:
            prior = (await call(owner, "status"))["items"][0]
            delivery = await call(owner, "reconcile", item=1)
            duplicate = await call(owner, "reconcile", item=1)
            return [prior["job"], retry, delivery["state"], duplicate["state"]]


def exercise():
    path = store.create()
    evidence = {}
    for step in ("receive", "resume", "interrupt", "restart"):
        output = subprocess.check_output([sys.executable, __file__, step, str(path)])
        evidence[step] = json.loads(output)
    db = store.connect(path)
    evidence["counts"] = {
        table: store.one(db, "SELECT count(*) FROM " + table)[0]
        for table in ("inbox", "jobs", "provider", "receipts")
    }
    evidence["integrity"] = store.one(db, "PRAGMA integrity_check")[0]
    db.close()
    expected = {
        "receive": ["duplicate", "stored"],
        "resume": {"state": "queued", "item": 1, "course": "M3"},
        "interrupt": [73, ""],
        "restart": ["uncertain", [0, "skipped"], "accepted", "duplicate"],
        "counts": {"inbox": 1, "jobs": 1, "provider": 1, "receipts": 1},
        "integrity": "ok",
    }
    if evidence != expected:
        raise RuntimeError("unexpected recovery trace")
    print(json.dumps(evidence, indent=2))


if __name__ == "__main__":
    if len(sys.argv) == 1:
        exercise()
    else:
        print(json.dumps(asyncio.run(phase(*sys.argv[1:]))))
