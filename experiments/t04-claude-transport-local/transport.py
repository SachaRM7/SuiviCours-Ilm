"""D060. Local qualification only. No client, host, socket, credential or live mode."""
from dataclasses import dataclass
from time import monotonic
from types import SimpleNamespace
import re

import httpx

import claude as contract
import ledger

MODELS = ("claude-sonnet-5-5", "claude-opus-5-5")
PROFILE = "ilm.claude.local/1"
VERSION = "2026-10-21"
BLOCK = 8192
LIMIT = 256 * 1024
TIME_MS = 60_000
MAX_FRAMES = 1024


@dataclass(frozen=True, slots=True, repr=False)
class Permit:
    account: str
    actor: str
    epoch: int
    scope: str
    version: str


@dataclass(slots=True, repr=False)
class Fixture:
    """Only passive data. Pairs of simulated delay in ms and raw JSON bytes."""
    status: int
    headers: tuple
    frames: tuple
    first_ms: int = 0


@dataclass(slots=True)
class Meter:
    effects: int = 0
    reads: int = 0
    peak: int = 0
    cleared: bool = False
    elapsed_ms: int = 0


def initialize(db, cap):
    """One new disposable lab database, a single synthetic account and campaign."""
    ledger.initialize(db, cap)
    with ledger.tx(db):
        db.execute("""CREATE TABLE authority(
            singleton INTEGER PRIMARY KEY CHECK(singleton=1),
            account TEXT NOT NULL, actor TEXT NOT NULL, epoch INTEGER NOT NULL,
            enabled INTEGER NOT NULL, until INTEGER NOT NULL)""")
        db.execute("""INSERT INTO authority VALUES
                      (1,'lab','operator',1,1,unixepoch()+1800)""")
        db.execute("""CREATE TABLE metering(
            trial TEXT PRIMARY KEY REFERENCES trials(id), inputs INTEGER NOT NULL,
            outputs INTEGER NOT NULL)""")
        # Missing identity on a parsed message is ambiguous even if cost is known.
        db.execute("""CREATE TRIGGER quarantine AFTER UPDATE OF usage_estimate ON trials
          WHEN NEW.usage_estimate IS NOT NULL AND
                (NEW.message_id IS NULL OR NEW.provider_id IS NULL)
          BEGIN UPDATE trials SET collision=1 WHERE id=NEW.id; END""")
        db.execute("""CREATE VIEW reviewable AS SELECT id,candidate FROM trials
           WHERE status='human_review' AND collision=0 AND EXISTS
            (SELECT 1 FROM authority WHERE enabled=1 AND epoch=1 AND until>unixepoch())""")
        # A billing decision never restarts a stopped qualification.
        db.execute("""CREATE VIEW halted AS SELECT 1 FROM trials WHERE collision OR
            status NOT IN ('human_review','reserved','not_sent')""")
        # No restoration of a withdrawn epoch in the same campaign.
        db.execute("""CREATE TRIGGER final_revoke BEFORE UPDATE ON authority
                      WHEN OLD.enabled=0 OR NEW.enabled!=0 OR NEW.epoch<=OLD.epoch
                      BEGIN SELECT RAISE(ABORT,'closed'); END""")
        # Recheck under the original ledger's BEGIN IMMEDIATE reservation lock.
        db.execute("""CREATE TRIGGER permit_insert BEFORE INSERT ON trials
          WHEN NOT EXISTS (SELECT 1 FROM authority WHERE account='lab'
              AND actor='operator' AND epoch=1 AND enabled=1 AND until>unixepoch())
            OR EXISTS (SELECT 1 FROM halted)
          BEGIN SELECT RAISE(ABORT,'closed'); END""")


def revoke(db):
    with ledger.tx(db):
        db.execute("UPDATE authority SET epoch=epoch+1,enabled=0 WHERE enabled=1")


def permitted(db, permit, delay_ms=0):
    return (
        type(permit) is Permit and type(permit.epoch) is int
        and all(type(v) is str for v in
                (permit.account, permit.actor, permit.scope, permit.version))
        and permit == Permit("lab", "operator", 1, "simulate-A", VERSION)
        and httpx.__version__ == "0.28.1"
        and contract.PROFILE == PROFILE and contract.VERSION == VERSION
        and ledger.one(db, """SELECT 1 FROM authority WHERE account=? AND actor=?
            AND epoch=? AND enabled=1 AND 1000*until>1000*unixepoch()+?""",
                       permit.account, permit.actor, permit.epoch, delay_ms) is not None
    )


def reserve(db, model, permit=None):
    """Return a body fingerprint or a closed state. No request goes to the fixture."""
    try:
        if type(model) is not str or model not in MODELS or not permitted(db, permit):
            return "denied"
        if ledger.one(db, "SELECT 1 FROM halted"):
            return "suspended"
        result = contract.reserve(db, model, "A", 1200, 600, 3000, 1200)
        return contract.fingerprint(result) if type(result) is dict else result
    except Exception:
        return "unavailable"


def _metadata(wire):
    headers = wire.headers
    if type(headers) is not tuple or not 1 <= len(headers) <= 16:
        return None
    fields = {}
    total = 0
    for pair in headers:
        if type(pair) is not tuple or len(pair) != 2:
            return None
        name, value = pair
        if (type(name) is not str or type(value) is not str
                or len(name) > 64 or len(value) > 512
                or not re.fullmatch("[a-zA-Z0-9-]+", name)
                or not re.fullmatch("[ -~]+", value)):
            return None
        total += len(name) + len(value) + 4
        name = name.lower()
        if total > 4096 or name in fields:
            return None
        fields[name] = value
    return fields


def _length(fields):
    if (not re.fullmatch(r"application/json(?: *; *charset=utf-8)?",
                         fields.get("content-type", "").lower())
            or fields.get("content-encoding", "identity").lower() != "identity"
            or "transfer-encoding" in fields
            or fields.get("anthropic-version", VERSION) != VERSION):
        return -1
    raw = fields.get("content-length")
    if raw is None:
        return None
    if not re.fullmatch("[1-9][0-9]{0,5}", raw) or int(raw) > LIMIT:
        return -1
    return int(raw)


def _observe(buf, fields, trial):
    # The validated inspector sees a bounded buffer and two allowlisted fields.
    response = SimpleNamespace(status_code=200, content=buf, headers={
        "request-id": fields["request-id"], "content-type": "application/json"})
    receipt = contract.inspect(response, trial)
    counts = None
    if receipt[4] is not None:
        usage = contract.decode(buf.decode("utf-8"))["usage"]
        counts = (usage["input_tokens"], usage["output_tokens"])
    return receipt, counts


def _receive(wire, meter, trial, started):
    ref = None
    buf = bytearray()

    def expired(ms):
        if type(ms) is not int or ms < 0:
            return True
        meter.elapsed_ms += min(ms, TIME_MS)
        return meter.elapsed_ms + (monotonic() - started) * 1000 >= TIME_MS

    def unknown():
        return (ref, None, "uncertain", None, None, False), None

    try:
        if expired(wire.first_ms):
            return unknown()
        fields = _metadata(wire)
        if fields is None:
            return unknown()
        ref = contract.reference(fields.get("request-id"), "req")
        if type(wire.status) is not int or wire.status != 200:
            return unknown()
        length = _length(fields)
        if length == -1 or type(wire.frames) is not tuple:
            return unknown()
        for frame in wire.frames:
            meter.reads += 1
            if (meter.reads > MAX_FRAMES or type(frame) is not tuple or len(frame) != 2
                    or expired(frame[0])):
                return unknown()
            chunk = frame[1]
            if (type(chunk) is not bytes or not 0 < len(chunk) <= BLOCK
                    or len(chunk) > (length or LIMIT) - len(buf)):
                return unknown()
            buf.extend(chunk)
            meter.peak = len(buf)
        if expired(0) or (length is not None and len(buf) != length):
            return unknown()
        fields.setdefault("request-id", "")
        result, counts = _observe(buf, fields, trial)
        if expired(0):
            result = (result[0], result[1], "late", None, result[4], result[5])
        return result, counts
    except Exception:
        return unknown()
    finally:
        buf[:] = bytes(len(buf))
        meter.cleared = not any(buf)
        buf.clear()


def _metering(db, counts):
    # Attach the two checked integers atomically to the unchanged ledger.record.
    # This staging row is connection-local. No response bytes or identifiers.
    db.execute("CREATE TEMP TABLE IF NOT EXISTS measured(i INTEGER,o INTEGER)")
    db.execute("DELETE FROM measured")
    if counts is not None:
        db.execute("INSERT INTO measured VALUES (?,?)", counts)
    db.execute("""CREATE TEMP TRIGGER IF NOT EXISTS capture_usage
        AFTER UPDATE OF usage_estimate ON main.trials
        WHEN NEW.usage_estimate IS NOT NULL
        BEGIN INSERT INTO metering SELECT NEW.id,i,o FROM measured; END""")


def simulate(db, model, ticket, *, wire=None, permit=None):
    """The only handoff. No configurable destinations, callbacks or transports."""
    meter = Meter()
    if (type(wire) is not Fixture or type(model) is not str or model not in MODELS
            or type(ticket) is not str or not re.fullmatch("[0-9a-f]{64}", ticket)):
        return "denied", meter
    try:
        expected = contract.fingerprint(contract.message(model, "A", 1200))
        if ticket != expected or not permitted(db, permit):
            return "denied", meter

        def check():
            return permitted(db, permit)

        def can_start():
            return check() and not ledger.one(db, "SELECT 1 FROM halted")

        trial = ledger.claim(db, ticket, can_start)
        if type(trial) is str:
            return trial, meter
        # The uncertain record has committed before any simulated effect.
        if (trial["model"] != model or (trial["max_in"], trial["max_out"]) != (3000, 1200)
                or trial["bound"] != contract.price(model, 3000, 1200) or not check()):
            return "uncertain", meter
        started = monotonic()
        meter.effects = 1
        receipt, counts = _receive(wire, meter, trial, started)
        _metering(db, counts)

        def before_commit():
            within = meter.elapsed_ms + (monotonic() - started) * 1000 < TIME_MS
            return permitted(db, permit, meter.elapsed_ms) and (receipt[2] == "uncertain" or within)

        return ledger.record(db, ticket, *receipt, before_commit), meter
    except Exception:
        # Even a failed COMMIT must not be interpreted as proof of non-delivery.
        return "uncertain", meter


@dataclass(frozen=True, slots=True, repr=False)
class Confirmation:
    controller: str
    account: str
    ticket: str
    reference: str
    amount: int


def confirm(db, evidence):
    """Synthetic independent billing authority. Never accepts the operator's role."""
    try:
        if (type(evidence) is not Confirmation
                or any(type(v) is not str for v in (evidence.controller, evidence.account,
                                                     evidence.ticket, evidence.reference))
                or evidence.controller != "auditor" or evidence.account != "lab"
                or not re.fullmatch("[0-9a-f]{64}", evidence.ticket)):
            return False
        digest = contract.reference(evidence.reference, "req")
        return bool(digest and ledger.reconcile(db, evidence.ticket, evidence.amount, digest))
    except Exception:
        return False
