"""Private, append-only snapshots. Never write plaintext to the checkout or a temp file."""

import hashlib
import json
import os
import secrets
import sqlite3
from pathlib import Path

from cryptography.hazmat.primitives.ciphers.aead import AESGCM

BASE = Path.home() / ".ilm-d064"
KEYS = Path.home() / ".local/share/ilm-restore"
SCHEMA = b"ilm.heritage.1"


def check(ok):
    if not ok:
        raise ValueError("integrity")


def private(directory):
    directory.mkdir(mode=0o700, parents=True, exist_ok=True)
    check(not directory.is_symlink() and directory.stat().st_uid == os.getuid())
    check(not directory.stat().st_mode & 0o077)
    check(
        not any(
            (d / ".git").exists()
            for d in (directory.resolve(), *directory.resolve().parents)
        )
    )


def raw(v):
    return json.dumps(
        v, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False
    ).encode()


def sha(value):
    return hashlib.sha256(value).hexdigest()


def write_once(path, data):
    with path.open("xb") as f:
        f.write(data)
        f.flush()
        os.fsync(f.fileno())
    path.chmod(0o400)


def private_bytes(path):
    check(
        not path.is_symlink()
        and path.is_file()
        and path.stat().st_uid == os.getuid()
        and not path.stat().st_mode & 0o077
    )
    return path.read_bytes()


class Vault:
    def __init__(self, source):
        check(source in ("v1", "v2"))
        private(BASE)
        private(KEYS)
        name = source + "-" + secrets.token_hex(12)
        self.root = BASE / name
        private(self.root)
        key = AESGCM.generate_key(256)
        write_once(KEYS / name, key)
        self.box = AESGCM(key)
        self.entries = []
        self.names = set()

    def save(self, name, blob):
        check(isinstance(blob, bytes) and name not in self.names)
        index = len(self.entries)
        row = [index, name, len(blob), sha(blob)]
        nonce = os.urandom(12)
        write_once(
            self.root / str(index),
            nonce + self.box.encrypt(nonce, blob, SCHEMA + raw(row)),
        )
        self.entries.append(row)
        self.names.add(name)

    def finish(self):
        nonce = os.urandom(12)
        write_once(
            self.root / "manifest",
            nonce + self.box.encrypt(nonce, raw(self.entries), SCHEMA),
        )
        self.root.chmod(0o500)
        return self.root


def restore(root):
    # Reopen using only disk and the restore key. Use a new isolated DB,
    # including attachment chunks. No browser, jobs, functions or cloud clients.
    check(root.parent == BASE and not root.is_symlink())
    box = AESGCM(private_bytes(KEYS / root.name))
    data = private_bytes(root / "manifest")
    rows = json.loads(box.decrypt(data[:12], data[12:], SCHEMA))
    check(len(list(root.iterdir())) == len(rows) + 1)
    db = sqlite3.connect(":memory:")
    db.execute("PRAGMA temp_store=MEMORY")
    db.execute("CREATE TABLE restored(path TEXT PRIMARY KEY, sha TEXT, contents BLOB)")
    for i, row in enumerate(rows):
        index, name, size, h = row
        check(i == index)
        data = private_bytes(root / str(i))
        blob = box.decrypt(data[:12], data[12:], SCHEMA + raw(row))
        check(len(blob) == size and sha(blob) == h)
        db.execute("INSERT INTO restored VALUES(?,?,?)", (name, h, blob))
    db.commit()
    check(db.execute("PRAGMA integrity_check").fetchone() == ("ok",))
    for h, blob in db.execute("SELECT sha,contents FROM restored"):
        check(sha(blob) == h)
    check(db.execute("SELECT count(*) FROM restored").fetchone()[0] == len(rows))
    return db


def get(db, name):
    return db.execute("SELECT contents FROM restored WHERE path=?", (name,)).fetchone()[
        0
    ]
