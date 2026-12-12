"""One local SQLite database per synthetic campaign. Integer micro-USD only."""
from contextlib import contextmanager
import sqlite3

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


MAX_MONEY = 2**53 - 1


def initialize(db, cap):
    if type(cap) is not int or not 0 <= cap <= MAX_MONEY:
        raise ValueError("cap")
    with tx(db):
        db.execute("CREATE TABLE ceiling(amount INTEGER NOT NULL)")
        db.execute("INSERT INTO ceiling VALUES (?)", (cap,))
        db.execute("""CREATE TABLE trials(
          id TEXT PRIMARY KEY, model TEXT NOT NULL, estimate INTEGER NOT NULL,
          max_in INTEGER NOT NULL, max_out INTEGER NOT NULL, bound INTEGER NOT NULL,
          status TEXT NOT NULL, billed INTEGER, provider_id TEXT UNIQUE,
          message_id TEXT UNIQUE, usage_estimate INTEGER, candidate TEXT,
          collision INTEGER NOT NULL DEFAULT 0, overrun INTEGER NOT NULL DEFAULT 0,
          CHECK(candidate IS NULL OR status='human_review'),
          CHECK(billed IS NULL OR billed>=0))""")


def gate(db, extra=0):
    # A proven overrun freezes this campaign, even after reconciliation.
    if one(db, "SELECT 1 FROM trials WHERE collision OR overrun OR billed>bound"):
        return "ceiling"
    if one(db, """SELECT 1 FROM trials WHERE billed IS NULL
                  AND (status='uncertain' OR (status!='reserved' AND usage_estimate IS NULL))"""):
        return "suspended"
    held = one(db, "SELECT coalesce(sum(coalesce(billed,bound)),0) FROM trials")[0]
    if held + extra > one(db, "SELECT amount FROM ceiling")[0]:
        return "ceiling"
    return None


def reserve_trial(db, key, model, estimate, bound, max_in, max_out):
    with tx(db):
        if one(db, "SELECT 1 FROM trials WHERE id=?", key):
            return "duplicate"
        denied = gate(db, bound)
        if denied:
            return denied
        db.execute("""INSERT INTO trials(id,model,estimate,bound,max_in,max_out,status)
                      VALUES (?,?,?,?,?,?,'reserved')""",
                   (key, model, estimate, bound, max_in, max_out))


def allowed(check):
    try:
        return check() is True
    except Exception:
        return False


def claim(db, key, authorized):
    with tx(db):
        trial = one(db, "SELECT * FROM trials WHERE id=?", key)
        if not trial:
            return "not_reserved"
        if trial["status"] != "reserved":
            return "duplicate"
        if gate(db) or not allowed(authorized):
            db.execute("UPDATE trials SET status='not_sent',billed=0 WHERE id=?", (key,))
            return "not_sent"
        # Commit before the sole mock invocation. A lost result holds its full bound.
        db.execute("UPDATE trials SET status='uncertain' WHERE id=?", (key,))
        return trial


def record(db, key, request_ref, message_ref, status, candidate, usage, overrun, authorized):
    with tx(db):
        clash = one(db, """SELECT 1 FROM trials
                            WHERE provider_id=? OR message_id=?""", request_ref, message_ref)
        if clash:
            db.execute("""UPDATE trials SET collision=1
                          WHERE provider_id=? OR message_id=?""", (request_ref, message_ref))
            # Preserve a distinct request handle if only the message id collided.
            if one(db, "SELECT 1 FROM trials WHERE provider_id=?", request_ref):
                request_ref = None
            message_ref = None
            status = "collision"
        if not allowed(authorized):
            status = "late"
        db.execute("""UPDATE trials SET status=?,provider_id=?,message_id=?,usage_estimate=?,
                      candidate=?,overrun=?,collision=? WHERE id=? AND status='uncertain'""",
                   (status, request_ref, message_ref, usage,
                    candidate if status == "human_review" else None,
                    int(overrun), int(bool(clash)), key))
        return status


def reconcile(db, key, amount, provider_id):
    """Trusted local controller supplies the independently confirmed charge and ID digest."""
    if (type(amount) is not int or not 0 <= amount <= MAX_MONEY
            or type(provider_id) is not str or len(provider_id) != 64):
        return False
    with tx(db):
        return db.execute("""UPDATE trials SET billed=? WHERE id=? AND billed IS NULL
            AND provider_id=? AND collision=0 AND status NOT IN ('reserved','not_sent')""",
                          (amount, key, provider_id)).rowcount == 1
