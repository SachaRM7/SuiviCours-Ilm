"""V2 independent logical backup from owner-only projections and checked local D061 bytes."""

import json
import os
import sqlite3
import sys
from pathlib import Path

from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from vault import Vault, check, get, private_bytes, raw, restore, sha

HERE = Path(__file__).resolve().parents[1]
PREV = Path.home() / ".ilm-next"
SOURCE = Path.home() / ".ilm-d061"
TABLES = {
    "journal",
    "recovery",
    "before_next_journal",
    "before_next_recovery",
    "intake",
    "suspended",
    "checked_copy",
}
COLS = ("account", "edition", "seq", "op", "body")


def events(rows):
    return sorted(tuple(t[k] for k in COLS) for t in rows)


def create(payload):
    rows = payload["tables"]
    check(set(rows) == TABLES and not rows["intake"])
    check(events(rows["journal"]) == events(rows["recovery"]))
    check(events(rows["before_next_journal"]) == events(rows["before_next_recovery"]))
    check(set(events(rows["before_next_journal"])) <= set(events(rows["journal"])))
    source = private_bytes(SOURCE / "upload.json")
    version = sha(source)
    check(payload["current"] == payload["copy"] == version)
    check(all(e[1] == version for e in events(rows["journal"])))
    snap = private_bytes(PREV / "snapshot.aes")
    legacy = sqlite3.connect(":memory:")
    legacy.deserialize(
        AESGCM(private_bytes(PREV / "restore.key")).decrypt(
            snap[:12], snap[12:], b"D062"
        )
    )
    check(legacy.execute("PRAGMA integrity_check").fetchone() == ("ok",))
    check(legacy.execute("SELECT * FROM edition").fetchone() == (version, source))
    check(set(legacy.execute("SELECT * FROM journal")) <= set(events(rows["journal"])))
    legacy.close()
    book = json.loads(source)
    check(sha("".join(b["text"] for b in book["blocks"]).encode()) == book["sha"])
    check(
        private_bytes(SOURCE / "source.txt")
        == b"".join(b["text"].encode() for b in book["blocks"])
    )
    store = Vault("v2")
    for path in sorted((HERE / "host/drizzle").glob("*.sql")):
        store.save("schema/" + path.name, path.read_bytes())
    for name in (
        "upload.json",
        "source.txt",
        "revision.json",
        "candidate.json",
        "editorial.json",
    ):
        store.save("edition/" + name, private_bytes(SOURCE / name))
    for table, values in rows.items():
        store.save("tables/" + table, raw(values))
    store.save(
        "origin",
        raw(
            {
                "edition": version,
                "slot": 1,
                "site": payload["site"],
                "build": payload["build"],
                "journal": "ciphertext",
            }
        ),
    )
    root = store.finish()
    db = restore(root)
    isolated = sqlite3.connect(":memory:")
    for (name,) in db.execute(
        "SELECT path FROM restored WHERE path LIKE 'schema/%' ORDER BY path"
    ):
        isolated.executescript(get(db, name).decode())
    # No production key. Test a new isolated copy, using an unrelated disposable key.
    key = AESGCM(AESGCM.generate_key(256))
    iv = os.urandom(12)
    protected = iv + key.encrypt(iv, get(db, "edition/upload.json"), version.encode())
    for t in ("library", "before_next_library"):
        isolated.execute(f"INSERT INTO {t} VALUES(1,?,?)", (version, protected))
        blob = isolated.execute(f"SELECT body FROM {t} WHERE slot=1").fetchone()[0]
        check(sha(key.decrypt(blob[:12], blob[12:], version.encode())) == version)
    for t in ("journal", "before_next_journal", "before_next_recovery"):
        vals = json.loads(get(db, "tables/" + t))
        isolated.executemany(f"INSERT INTO {t} VALUES(?,?,?,?,?)", events(vals))
    for t in ("journal", "recovery", "before_next_journal", "before_next_recovery"):
        check(sorted(isolated.execute(f"SELECT * FROM {t}")) == events(rows[t]))
    for t in ("checked_copy", "suspended"):
        for r in json.loads(get(db, "tables/" + t)):
            if t == "checked_copy":
                isolated.execute(
                    "INSERT INTO checked_copy VALUES(?,?)", (r["grant_id"], r["valid"])
                )
            else:
                isolated.execute("INSERT INTO suspended VALUES(?)", (r["grant_id"],))
    isolated.commit()
    check(isolated.execute("PRAGMA integrity_check").fetchone() == ("ok",))
    check(get(db, "edition/source.txt") == private_bytes(SOURCE / "source.txt"))
    return {
        "edition": 1,
        "events": len(rows["journal"]),
        "intake": 0,
        "restored_files": db.execute("SELECT count(*) FROM restored").fetchone()[0],
        "copies": 2,
        "integrity": "ok",
        "event_decryption": "server key required",
    }


if __name__ == "__main__":
    os.umask(0o077)
    try:
        print(json.dumps(create(json.loads(sys.stdin.readline()))))
    except Exception:  # noqa: BLE001 - prevent disclosure of private payloads or URLs
        sys.exit("Snapshot incomplete. No destination writes.")
