"""Local experiment only. A transaction covers permission checks and mutations."""

import json
import os
from contextlib import contextmanager
from pathlib import Path
import sqlite3
import tempfile

import source

ROLES = {
    "dot": {"detect", "import", "queue", "read"},
    "observer": {"read"},
    "owner": {"read", "decide", "control", "audit", "revoke", "recover"},
}


def create():
    folder = Path(tempfile.mkdtemp(prefix="ilm-mcp-"))
    path = folder / "demo.sqlite"
    path.touch(mode=0o600)
    db = connect(path)
    db.executescript(Path(__file__).with_name("schema.sql").read_text())
    db.executemany(
        "INSERT INTO grants VALUES (?,?)",
        [(a, s) for a, scopes in ROLES.items() for s in scopes],
    )
    db.close()
    return path


def connect(path):
    path = Path(path).resolve()
    if not (
        path.name == "demo.sqlite"
        and path.parent.name.startswith("ilm-mcp-")
        and path.parent.parent == Path(tempfile.gettempdir()).resolve()
    ):
        raise ValueError("sandbox only")
    db = sqlite3.connect(
        path.as_uri() + "?mode=rw", uri=True, isolation_level=None, timeout=10
    )
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys=ON")
    db.execute("PRAGMA synchronous=FULL")
    return db


@contextmanager
def tx(db):
    db.execute("BEGIN IMMEDIATE")
    try:
        yield
        db.commit()
    except BaseException:
        db.rollback()
        raise


def one(db, sql, *params):
    return db.execute(sql, params).fetchone()


def allowed(db, actor, scope):
    return bool(one(db, "SELECT 1 FROM grants WHERE actor=? AND scope=?", actor, scope))


def log(db, actor, action, outcome, item=None):
    db.execute(
        "INSERT INTO audit(actor,action,outcome,item) VALUES (?,?,?,?)",
        (actor, action, outcome, item),
    )


def ingest(db, key, revision):
    rows = source.catalogue(one(db, "SELECT mode FROM config")[0])
    if rows is None:
        return {"state": "unavailable"}
    session = next((s for s in rows if (s.key, s.revision) == (key, revision)), None)
    if not session:
        return {"state": "outside_or_stale"}
    state, text, pages = source.receive(session)
    checksum = source.digest(text)
    if state == "incomplete":
        db.execute(
            "INSERT OR IGNORE INTO fragments VALUES (?,?,?,?)",
            (key, revision, checksum, text),
        )
    if state != "stored":
        return {"state": state, "pages": pages}
    prior = one(db, "SELECT * FROM inbox WHERE source=? AND rev=?", key, revision)
    if prior:
        if prior["hash"] != checksum:
            db.execute(
                "INSERT OR IGNORE INTO conflicts VALUES (?,?,?)",
                (prior["id"], checksum, text),
            )
            db.execute(
                "UPDATE inbox SET state='held',reason='conflict' WHERE id=?",
                (prior["id"],),
            )
            return {"state": "conflict", "item": prior["id"]}
        return {"state": "duplicate", "item": prior["id"]}
    if one(db, "SELECT 1 FROM inbox WHERE source=? AND rev>?", key, revision):
        return {"state": "stale"}
    cur = db.execute(
        """INSERT INTO inbox(source,rev,event,teacher,candidates,distinct_event,
                      original,hash,state) VALUES (?,?,?,?,?,?,?,?,?)""",
        (
            key,
            revision,
            session.event,
            session.teacher,
            json.dumps(session.modules),
            session.distinct,
            text,
            checksum,
            state,
        ),
    )
    return {"state": state, "item": cur.lastrowid, "pages": pages}


def current(db, row):
    return row["reason"] != "conflict" and not one(
        db, "SELECT 1 FROM inbox WHERE source=? AND rev>?", row["source"], row["rev"]
    )


def route(db, item, actor, choice=None):
    row = one(db, "SELECT * FROM inbox WHERE id=?", item)
    if not row or not current(db, row):
        return {"state": "stale"}
    if row["state"] == "queued":
        return {"state": "duplicate" if choice is None else "stale", "item": item}
    candidates = json.loads(row["candidates"])

    def hold(reason):
        db.execute(
            "UPDATE inbox SET state='held', reason=?,requester=? WHERE id=?",
            (reason, actor, item),
        )
        return {"state": "held", "item": item, "reason": reason}

    if choice is not None:
        if row["reason"] != "ambiguous" or choice not in candidates:
            return {"state": "invalid_decision"}
        actor = row["requester"]
        if not allowed(db, actor, "queue"):
            return {"state": "blocked"}
    elif row["state"] in ("held", "deferred"):
        return {"state": row["state"], "reason": row["reason"], "item": item}
    if not row["distinct_event"]:
        return hold("identity")
    if len(candidates) != 1 and choice is None:
        return hold("ambiguous")
    module = choice or candidates[0]
    context = one(db, "SELECT * FROM modules WHERE id=?", module)
    if not context or context["teacher"] != row["teacher"]:
        return hold("context")
    existing = db.execute(
        "SELECT * FROM courses WHERE source=? OR event=?", (row["source"], row["event"])
    ).fetchall()
    if existing:
        match = existing[0]
        if (
            len(existing) != 1
            or match["source"] not in (None, row["source"])
            or match["module"] != module
            or match["event"] != row["event"]
        ):
            return hold("collision")
        course = match["id"]
        db.execute("UPDATE courses SET source=? WHERE id=?", (row["source"], course))
    else:
        if not context["can_create"]:
            return hold("creation_disabled")
        number = context["counter"] + 1
        course = module + str(number)
        db.execute("UPDATE modules SET counter=? WHERE id=?", (number, module))
        db.execute(
            "INSERT INTO courses(id,module,event,number,source) VALUES (?,?,?,?,?)",
            (course, module, row["event"], number, row["source"]),
        )
    db.execute(
        "UPDATE inbox SET state='queued',course=?,reason=NULL WHERE id=?",
        (course, item),
    )
    db.execute("INSERT INTO jobs(id,owner,state) VALUES (?,?,'ready')", (item, actor))
    return {"state": "queued", "item": item, "course": course}


def permitted(db, job):
    return (
        allowed(db, job["owner"], "queue")
        and not one(db, "SELECT paused FROM config")[0]
    )


def finish(db, item):
    job = one(db, "SELECT * FROM jobs WHERE id=?", item)
    if not job or not permitted(db, job):
        return {"state": "blocked"}
    if one(db, "SELECT 1 FROM receipts WHERE job=?", item):
        return {"state": "duplicate"}
    proof = one(db, "SELECT payload FROM provider WHERE job=?", item)
    if not proof:
        return {"state": "unconfirmed"}
    row = one(db, "SELECT * FROM inbox WHERE id=?", item)
    draft = one(db, "SELECT draft FROM courses WHERE id=?", row["course"])[0]
    state = "accepted" if current(db, row) and draft == job["draft"] else "late"
    db.execute("INSERT INTO receipts VALUES (?,?,?)", (item, proof[0], state))
    db.execute("UPDATE jobs SET state=? WHERE id=?", (state, item))
    return {"state": state}


def worker(db, item, fault="none"):
    # Persist uncertainty BEFORE a possible side effect. Never pick it up as ready.
    with tx(db):
        job = one(db, "SELECT * FROM jobs WHERE id=?", item)
        if not job or not permitted(db, job):
            return "blocked"
        if job["state"] != "ready":
            return "skipped"
        row = one(db, "SELECT * FROM inbox WHERE id=?", item)
        if not current(db, row):
            db.execute("UPDATE jobs SET state='stale' WHERE id=?", (item,))
            return "stale"
        draft = one(db, "SELECT draft FROM courses WHERE id=?", row["course"])[0]
        db.execute(
            "UPDATE jobs SET state='uncertain',draft=?,attempts=attempts+1 WHERE id=?",
            (draft, item),
        )
        log(db, "worker", "claim", "uncertain", item)
        if fault == "transaction":
            os._exit(71)
    if fault == "before":
        os._exit(72)
    with tx(db):
        if not permitted(db, job):
            return "blocked"
        live = one(db, "SELECT * FROM inbox WHERE id=?", item)
        if not current(db, live):
            db.execute("UPDATE jobs SET state='stale' WHERE id=?", (item,))
            return "stale"
        db.execute("INSERT INTO provider VALUES (?,?)", (item, "CANARY-RESULT"))
        log(db, "worker", "simulate", "recorded", item)
    if fault == "after":
        os._exit(73)
    with tx(db):
        outcome = finish(db, item)["state"]
        log(db, "worker", "deliver", outcome, item)
        return outcome


if __name__ == "__main__":
    import sys

    db = connect(sys.argv[1])
    print(worker(db, int(sys.argv[2]), sys.argv[3]))
    db.close()
