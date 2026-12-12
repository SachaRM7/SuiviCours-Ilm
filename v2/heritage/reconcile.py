"""Reopen both encrypted captures, tie every object generation to the document set."""

import hashlib
import json
import os
import sys
from pathlib import Path

from mapping import build_index, files
from vault import BASE, Vault, check, get, raw, restore, sha


def reconcile():
    full = Vault("v1")
    sources = []
    inventories = []
    for f in BASE.glob("v1-*/manifest"):
        db = restore(f.parent)
        if db.execute("SELECT 1 FROM restored WHERE path='inventory'").fetchone():
            inventories.append(json.loads(get(db, "inventory")))
        elif db.execute("SELECT 1 FROM restored WHERE path='source'").fetchone():
            sources.append(json.loads(get(db, "source")))
            for path, blob in db.execute(
                "SELECT path,contents FROM restored WHERE path!='source'"
            ):
                full.save(path, blob)
        db.close()
    check(
        len(sources) == 2
        and len(inventories) >= 2
        and all(v == inventories[0] for v in inventories)
    )
    sources.sort(key=lambda s: s["storage_checked"])
    origin, objects = sources
    check(
        not origin["storage_checked"]
        and objects["storage_checked"]
        and not objects["documents_checked"]
    )
    check(all(origin[k] == objects[k] for k in ("project", "owner", "bucket")))
    full.save(
        "source",
        raw(
            {
                **origin,
                "storage_checked": True,
                "versions": True,
                "storage_time": objects["readTime"],
            }
        ),
    )
    full.save("inventory", raw(inventories[0]))
    root = full.finish()
    return verify(root)


def media(db, item):
    head = f"objects/{item['generation']}/{item['name']}/"
    meta = json.loads(get(db, head + "meta"))
    check(meta["metadata"] == item)
    payload = b"".join(get(db, head + str(i)) for i in range(meta["chunks"]))
    check(len(payload) == int(item["size"]) and sha(payload) == meta["sha"])
    return payload


def verify(root):
    db = restore(root)
    origin = json.loads(get(db, "source"))
    docs, _routes, errors, counts = build_index(db)
    check(len({d["id"] for d in docs.values()}) == len(docs))
    check(not counts["ambiguous_routes"] and not any(k != "version" for k, p in errors))
    inventory = json.loads(get(db, "inventory"))
    check(len(inventory) == counts["object_generations"])
    refs = set()
    for doc in docs.values():
        refs.update(files(doc["fields"], origin["bucket"]))
    check(refs == {v["name"] for v in inventory if not v.get("timeDeleted")})
    digest = hashlib.sha256()
    for row in db.execute("select path,sha from restored order by path"):
        digest.update(raw(row))
    total = 0
    for item in inventory:
        check(item["updated"] <= origin["readTime"])
        b = media(db, item)
        check(
            (
                item["contentType"] == "image/png"
                and b.startswith(b"\x89PNG")
                and b[-8:-4] == b"IEND"
            )
            or (
                item["contentType"] in ("audio/mp4", "audio/x-m4a")
                and b[4:8] == b"ftyp"
            )
        )
        total += len(b)
    db.close()
    return dict(counts, bytes=total, integrity="ok", manifest=digest.hexdigest())


if __name__ == "__main__":
    os.umask(0o077)
    result = reconcile() if not sys.argv[1:] else verify(Path(sys.argv[1]))
    result.pop("manifest")
    print(json.dumps(result))
