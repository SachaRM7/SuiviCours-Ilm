"""Experimental, single-lesson worker. All provider effects are local."""

from contextlib import contextmanager
import json
from pathlib import Path
import sqlite3
from corpus import sha

import lesson as L


def connect(path):
    db = sqlite3.connect(path, timeout=10, isolation_level=None)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys=ON")
    db.execute("PRAGMA recursive_triggers=ON")
    db.execute("PRAGMA synchronous=FULL")
    return db


@contextmanager
def tx(db):
    # Same serialization boundary as the T02/T03 prototype.
    db.execute("BEGIN IMMEDIATE")
    try:
        yield
        db.commit()
    except BaseException:
        db.rollback()
        raise


def one(db, sql, *params):
    return db.execute(sql, params).fetchone()


def bind(db, job):
    """Attach the live authorization boundary and use the exact queued original."""
    db.execute("ATTACH DATABASE ? AS gate", (job["gate"],))
    if not one(db, "SELECT 1 FROM sqlite_master WHERE name='original'"):
        db.executescript(Path(__file__).with_name("schema.sql").read_text())
    with tx(db):
        if sha(job["original"]) != job["hash"]:
            raise ValueError("integrity")
        src = dict(
            session=job["course"],
            revision=job["rev"],
            item=job["id"],
            text=job["original"],
            hash=job["hash"],
            resource=job["source"],
            owner=job["owner"],
        )
        previous = one(db, "SELECT body FROM original")
        if previous:
            if previous[0] != L.canonical(src):
                raise ValueError("binding")
            return
        db.execute(
            "INSERT INTO original VALUES (?,1,?)", (src["hash"], L.canonical(src))
        )
        db.execute("INSERT INTO budget VALUES (100)")
        db.executemany("INSERT INTO units VALUES (?,1,0,1,1)", [(u,) for u in L.RAW])
        db.executemany("INSERT INTO contracts VALUES (?,1)", [(k,) for k in L.PARENTS])


def permitted_job(db, src):
    return one(
        db,
        """SELECT 1 FROM gate.inbox i JOIN gate.jobs j ON j.id=i.id
        JOIN gate.courses c ON c.id=i.course JOIN gate.grants g ON g.actor=j.owner AND g.resource=i.source
        WHERE i.id=? AND g.scope='commit' AND i.hash=? AND j.draft=c.draft
        AND i.state='queued' AND j.state IN ('running','done')""",
        src["item"],
        src["hash"],
    )


def budget(db):
    return dict(
        one(
            db,
            """SELECT (SELECT cap FROM budget) AS cap,
        coalesce(sum(actual),0) AS actual,
        coalesce(sum(CASE WHEN actual IS NULL THEN maximum ELSE 0 END),0) AS held,
        coalesce(sum(CASE WHEN actual IS NULL AND sent=1 THEN 1 ELSE 0 END),0) AS unknown,
        coalesce(sum(CASE WHEN actual>maximum THEN 1 ELSE 0 END),0) AS overruns
        FROM attempts""",
        )
    )


def request_for(db, u, k):
    if u not in L.RAW or k not in L.plan(u):
        return None
    unit = one(db, "SELECT * FROM units WHERE unit=?", u)
    if not unit["allowed"]:
        return None
    original = json.loads(
        one(db, "SELECT body FROM original WHERE revision=?", unit["version"])[0]
    )
    if not permitted_job(db, original):
        return None
    lines = original["text"].split("\n")
    pos = {"area": 0, "word": len(lines) - 3, "report": len(lines) - 2}[u]
    start = sum(len(line) + 1 for line in lines[:pos])
    end = start + len(lines[pos])
    edges = []
    if L.PARENTS[k]:
        edges.append((u, L.PARENTS[k]))
    if k == "graphic":
        edges.append(("word", "vocabulary"))
    deps = []
    for unit_id, kind in edges:
        product = active(db, unit_id, kind)
        if not product:
            return None
        deps.append(
            dict(
                unit=unit_id,
                kind=kind,
                id=product["id"],
                version=product["version"],
                digest=product["digest"],
                body=json.loads(product["body"])["body"],
            )
        )
    contract = one(db, "SELECT version FROM contracts WHERE kind=?", k)[0]
    return dict(
        session=original["session"],
        source=original["hash"],
        source_revision=original["revision"],
        unit=u,
        unit_revision=unit["version"],
        draft=unit["draft"],
        span=[start, end],
        excerpt=original["text"][start:end],
        kind=k,
        intent=L.plan(u)[k],
        dependencies=deps,
        parent_body=deps[0]["body"] if deps else None,
        contract=f"{k}/v{contract}",
        prompt=f"fixture/{k}/v{contract}",
        provider="Claude API (simulated)",
        model="fixture-only",
    )


def active(db, u, k):
    req = request_for(db, u, k)
    if not req:
        return None
    return one(db, "SELECT * FROM products WHERE signature=?", L.fingerprint(req))


def event(db, i, state, reason=None):
    db.execute(
        "INSERT INTO events(attempt,state,reason) VALUES (?,?,?)", (i, state, reason)
    )
    db.execute("UPDATE attempts SET state=?,reason=? WHERE id=?", (state, reason, i))
    return state


def reserve(db, u, k, estimate, maximum, retry=False):
    if (
        any(type(n) is not int for n in (estimate, maximum))
        or not 0 <= estimate <= maximum
        or maximum == 0
    ):
        raise ValueError("a bounded exposure is required")
    with tx(db):
        req = request_for(db, u, k)
        if not req:
            return "blocked"
        sig = L.fingerprint(req)
        prior = one(
            db, "SELECT state FROM attempts WHERE signature=? ORDER BY id DESC", sig
        )
        if prior and (
            prior["state"] not in ("not_sent", "invalid", "late") or not retry
        ):
            return prior["state"]
        if one(
            db,
            "SELECT 1 FROM attempts WHERE unit=? AND kind=? AND state IN ('uncertain','reserved')",
            u,
            k,
        ):
            return "pending"
        b = budget(db)
        if b["overruns"] or b["actual"] + b["held"] + maximum > b["cap"]:
            return "ceiling"
        epoch = one(db, "SELECT epoch FROM units WHERE unit=?", u)[0]
        cur = db.execute(
            """INSERT INTO attempts(unit,kind,signature,request,epoch,state,estimate,maximum)
            VALUES (?,?,?,?,?,'reserved',?,?)""",
            (u, k, sig, L.canonical(req), epoch, estimate, maximum),
        )
        event(db, cur.lastrowid, "reserved")
        return cur.lastrowid


def permitted(db, a):
    unit = one(db, "SELECT * FROM units WHERE unit=?", a["unit"])
    req = request_for(db, a["unit"], a["kind"])
    return (
        unit["allowed"]
        and a["epoch"] == unit["epoch"]
        and req
        and L.fingerprint(req) == a["signature"]
    )


def attempt(db, i):
    a = one(db, "SELECT * FROM attempts WHERE id=?", i)
    if not a:
        raise ValueError("unknown attempt")
    return a


def send(db, i, *, fail_before=False, lost=False, mutate=None):
    with tx(db):
        a = attempt(db, i)
        if a["state"] != "reserved":
            return "duplicate"
        b = budget(db)
        if (
            fail_before
            or not permitted(db, a)
            or b["overruns"]
            or b["actual"] + b["held"] > b["cap"]
        ):
            db.execute("UPDATE attempts SET actual=0 WHERE id=?", (i,))
            return event(
                db, i, "not_sent", "local_failure" if fail_before else "preflight"
            )
        # No network: the transaction serializes the final guard with the local effect.
        db.execute("UPDATE attempts SET sent=1 WHERE id=?", (i,))
        if not lost:
            raw = L.simulate(json.loads(a["request"]))
            db.execute(
                "INSERT INTO effects VALUES (?,?)", (i, mutate(raw) if mutate else raw)
            )
        return event(db, i, "uncertain")


def cost(value):
    if value is not None and (type(value) is not int or value < 0):
        raise ValueError("invalid cost")


def settle(db, i, actual):
    cost(actual)
    with tx(db):
        a = attempt(db, i)
        if actual is None or not a["sent"] or a["actual"] is not None:
            return "refused"
        db.execute("UPDATE attempts SET actual=? WHERE id=?", (actual, i))
        return event(
            db, i, a["state"], "cost_confirmed" if actual <= a["maximum"] else "overrun"
        )


def receive(db, i, actual=None):
    cost(actual)
    with tx(db):
        a = attempt(db, i)
        if a["state"] != "uncertain":
            return "duplicate"
        evidence = one(db, "SELECT response FROM effects WHERE id=?", i)
        if not evidence:
            return "uncertain"
        if a["actual"] is not None and actual not in (None, a["actual"]):
            raise ValueError("cost conflict")
        raw = evidence[0]
        db.execute(
            "UPDATE attempts SET actual=coalesce(actual,?),response=? WHERE id=?",
            (actual, raw, i),
        )
        if not permitted(db, a):
            return event(db, i, "late", "obsolete_or_denied")
        try:
            result = L.validate(json.loads(a["request"]), raw)
        except L.Invalid as e:
            return event(db, i, "invalid", str(e))
        version = one(
            db,
            "SELECT coalesce(max(version),0)+1 FROM products WHERE unit=? AND kind=?",
            a["unit"],
            a["kind"],
        )[0]
        db.execute(
            "INSERT INTO products VALUES (?,?,?,?,?,?,?)",
            (
                i,
                a["unit"],
                a["kind"],
                version,
                a["signature"],
                L.canonical(result),
                L.fingerprint(result),
            ),
        )
        return event(db, i, "accepted")


def resume_local(db):
    """Only the local simulator has a transactional outbox with exact effects."""
    for row in db.execute(
        "SELECT id,state FROM attempts WHERE state IN ('reserved','uncertain')"
    ).fetchall():
        if row["state"] == "reserved":
            send(db, row["id"])
        # If evidence was lost, receive leaves the charge held. Never resend.
        if receive(db, row["id"], actual=2) == "uncertain":
            return False
    return True


def produce(db, *, retry=(), faults=None):
    """Integer amounts only for this simulation. Retry list is explicit."""
    trace = {}
    for kind in L.PARENTS:
        for unit in L.RAW:
            if kind not in L.plan(unit):
                continue
            key = (unit, kind)
            i = reserve(db, unit, kind, estimate=2, maximum=3, retry=key in retry)
            if type(i) is int:
                send(db, i, mutate=(faults or {}).get(key))
                trace["/".join(key)] = (
                    receive(db, i, actual=2) if attempt(db, i)["sent"] else "not_sent"
                )
            else:
                trace["/".join(key)] = i
    return trace


def missing(db, u, k):
    if u == "gap":
        return "deferred"
    req = request_for(db, u, k)
    if not req:
        return "deferred"
    a = one(
        db,
        "SELECT * FROM attempts WHERE signature=? ORDER BY id DESC",
        L.fingerprint(req),
    )
    if not a:
        return "not_run"
    if a["state"] == "invalid":
        return "refused" if a["reason"] == "refusal" else "failed"
    return "deferred"


def publish(db):
    # One consistent, permission-filtered projection. No fallback to old versions.
    with tx(db):
        supports = {}
        states = {}
        source = json.loads(one(db, "SELECT body FROM original")[0])
        if not permitted_job(db, source):
            raise PermissionError("revoked")
        for kind in L.PARENTS:
            # Unknown passage may affect coverage of the full course. It never
            # becomes an isolated lesson, a study aid or an automatic exercise.
            expected = [u for u in L.RAW if kind in L.plan(u)]
            if kind in ("course", "correction"):
                expected.append("gap")
            states[kind] = {u: "not_relevant" for u in L.RAW if u not in expected}
            available = []
            omitted = []
            for unit in expected:
                item = active(db, unit, kind)
                if not item:
                    states[kind][unit] = missing(db, unit, kind)
                    omitted.append(unit)
                    continue
                states[kind][unit] = "available"
                req = json.loads(attempt(db, item["id"])["request"])
                evidence = {
                    k: v for k, v in req.items() if k not in ("parent_body", "excerpt")
                }
                evidence["dependencies"] = [
                    {k: v for k, v in dep.items() if k != "body"}
                    for dep in req["dependencies"]
                ]
                available.append(
                    dict(
                        version=item["version"],
                        attempt=item["id"],
                        digest=item["digest"],
                        provenance=evidence,
                        result=json.loads(item["body"]),
                    )
                )
            if available:
                supports[kind] = {
                    "coverage": "partial" if omitted else "complete_for_intent",
                    "omitted": omitted,
                    "parts": available,
                }
        snapshot = {
            "latest_revision": one(db, "SELECT max(revision) FROM original")[0],
            "source_coverage": "partial",
            "source_sha256": source["hash"],
            "course": source["session"],
            "item": source["item"],
            "excluded_transport_lines": len(source["text"].split("\n")) - 4,
            "states": states,
            "unresolved": ["gap"],
            "supports": supports,
        }

        if supports:
            db.execute(
                "INSERT OR IGNORE INTO releases VALUES (?,?)",
                (L.fingerprint(snapshot), L.canonical(snapshot)),
            )
        return snapshot
