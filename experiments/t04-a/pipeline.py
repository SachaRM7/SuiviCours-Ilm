"""Experimental, single-lesson worker. All provider effects are local."""

from contextlib import contextmanager
import json
from pathlib import Path
import sqlite3
import tempfile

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


def create(cap, source=None):
    if type(cap) is not int or cap < 0:
        raise ValueError("invalid ceiling")
    src = L.original() if source is None else source
    # Deliberately refuse any input outside the reviewed synthetic fixture.
    if L.canonical(src) != L.canonical(L.original()):
        raise ValueError("incomplete, unlinked or foreign source")
    path = Path(tempfile.mkdtemp(prefix="ilm-t04-")) / "demo.sqlite"
    db = connect(path)
    db.executescript(Path(__file__).with_name("schema.sql").read_text())
    with tx(db):
        db.execute(
            "INSERT INTO original VALUES (?,1,?)", (src["hash"], L.canonical(src))
        )
        db.execute("INSERT INTO budget VALUES (?)", (cap,))
        db.executemany("INSERT INTO units VALUES (?,1,0,1,1)", [(u,) for u in L.RAW])
        db.executemany("INSERT INTO contracts VALUES (?,1)", [(k,) for k in L.PARENTS])
    db.close()
    return path


def revise(db, src):
    if L.canonical(src) != L.canonical(L.original(2)):
        raise ValueError("unreviewed revision")
    with tx(db):
        if one(db, "SELECT 1 FROM original WHERE revision=2"):
            return []
        db.execute(
            "INSERT INTO original VALUES (?,2,?)", (src["hash"], L.canonical(src))
        )
        changed = [u for u in L.RAW if L.sections(1)[u] != L.sections(2)[u]]
        db.executemany(
            "UPDATE units SET version=2 WHERE unit=?", [(u,) for u in changed]
        )
        return changed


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
    start, end = L.span(u, unit["version"])
    parent = L.PARENTS[k]
    ref = body = None
    if parent:
        product = active(db, u, parent)
        if not product:
            return None
        ref = dict(
            id=product["id"], version=product["version"], digest=product["digest"]
        )
        body = json.loads(product["body"])["body"]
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
        parent=ref,
        parent_body=body,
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


def produce(db, *, retry=(), faults=None):
    """Integer amounts only for this simulation. Retry list is explicit."""
    trace = {}
    for unit in L.RAW:
        for kind in L.plan(unit):
            key = (unit, kind)
            i = reserve(db, unit, kind, estimate=2, maximum=3, retry=key in retry)
            if type(i) is int:
                send(db, i, mutate=(faults or {}).get(key))
                trace["/".join(key)] = receive(db, i, actual=2)
            else:
                trace["/".join(key)] = i
    return trace


def publish(db):
    # One consistent, permission-filtered projection. No fallback to old versions.
    with tx(db):
        supports = {}
        for kind in L.PARENTS:
            # Unknown passage may affect coverage of the full course. It never
            # becomes an isolated lesson, a study aid or an automatic exercise.
            expected = [u for u in L.RAW if kind in L.plan(u)]
            if kind in ("course", "correction"):
                expected.append("gap")
            available = []
            omitted = []
            for unit in expected:
                item = active(db, unit, kind)
                if not item:
                    omitted.append(unit)
                    continue
                req = json.loads(attempt(db, item["id"])["request"])
                evidence = {
                    k: v for k, v in req.items() if k not in ("parent_body", "excerpt")
                }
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
            "unresolved": ["gap"],
            "supports": supports,
        }

        if supports:
            db.execute(
                "INSERT OR IGNORE INTO releases VALUES (?,?)",
                (L.fingerprint(snapshot), L.canonical(snapshot)),
            )
        return snapshot
