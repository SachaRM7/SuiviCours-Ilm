"""IM2 and durable inbox adapted from d3b4d08, now fed by verified MCP chunks."""

import json
from pipeline import one
from corpus import sha


def ingest(db, key, text, session):
    revision = 1
    checksum = sha(text)
    prior = one(db, "SELECT * FROM inbox WHERE source=? AND rev=?", key, revision)
    if prior:
        if prior["hash"] != checksum:
            raise ValueError("conflict")
        return {"state": "duplicate", "item": prior["id"]}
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
            "stored",
        ),
    )
    return {"state": "stored", "item": cur.lastrowid}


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
        if not one(
            db,
            "SELECT 1 FROM grants WHERE actor=? AND scope=? AND resource=?",
            actor,
            "commit",
            row["source"],
        ):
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
