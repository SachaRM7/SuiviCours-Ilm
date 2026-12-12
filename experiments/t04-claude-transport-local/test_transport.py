"""D060 tests, all wires passive and all permissions synthetic."""
from concurrent.futures import ThreadPoolExecutor
from contextlib import closing, redirect_stderr, redirect_stdout
from dataclasses import replace
from hashlib import sha256
from io import StringIO
import json
import logging
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

import httpx
import claude
import doubles as d
import ledger
import transport as t

ALLOW = t.Permit("lab", "operator", 1, "simulate-A", "2026-10-21")
HEAD = (("Request-ID", "req_1"), ("Content-Type", "application/json; charset=UTF-8"))


def lab(path=":memory:", cap=100000):
    db = ledger.connect(path)
    t.initialize(db, cap)
    return db


def make(body=None, size=47):
    raw = json.dumps(d.envelope() if body is None else body, ensure_ascii=False).encode()
    return t.Fixture(200, HEAD, tuple((0, raw[i:i+size]) for i in range(0, len(raw), size)))


def reserve(db, model=d.SONNET):
    return t.reserve(db, model, ALLOW)


def run(db, ticket, wire, model=d.SONNET):
    return t.simulate(db, model, ticket, permit=ALLOW, wire=wire)


def row(db, key):
    return ledger.one(db, "SELECT * FROM trials WHERE id=?", key)


def evidence(ticket, amount=8400):
    return t.Confirmation("auditor", "lab", ticket, "req_1", amount)


class Gates(unittest.TestCase):
    def setUp(self):
        self.db = lab()
        self.addCleanup(self.db.close)

    def test_closed_default_direct_calls_and_ambient_settings(self):
        db = self.db
        calls = []
        class Active(t.Fixture):
            pass
        class Sentinel:
            def __getattr__(self, _):
                calls.append(1)
                raise AssertionError
        ambient = dict(ANTHROPIC_API_KEY=d.MARK, HTTPS_PROXY=d.MARK,
                       ANTHROPIC_BASE_URL=d.MARK, CLAUDE_LIVE="true")
        with patch.dict(os.environ, ambient):
            self.assertEqual(t.reserve(db, d.SONNET), "denied")
            self.assertEqual(run(db, "a"*64, make())[0], "denied")
            valid = claude.fingerprint(claude.message(d.SONNET, "A", 1200))
            self.assertEqual(run(db, valid, make())[0], "not_reserved")
            key = reserve(db)
            for x in (None, Sentinel(), Active(200, HEAD, ()), {"live": True},
                      httpx.MockTransport(lambda req: calls.append(2))):
                self.assertEqual(run(db, key, x)[0], "denied")
            for name in ("endpoint", "key", "proxy", "live", "transport"):
                with self.assertRaises(TypeError):
                    t.simulate(db, d.SONNET, key, **{name: d.MARK})
            self.assertEqual(t.simulate(db, d.SONNET, key, wire=make())[0], "denied")
            self.assertEqual(row(db, key)["status"], "reserved")
            self.assertEqual(run(db, key, make())[0], "human_review")
            self.assertFalse(calls)

    def test_identity_rights_epoch_and_version(self):
        db = self.db
        wrong = [replace(ALLOW, **kw) for kw in [
            dict(account="other"), dict(actor="auditor"), dict(scope="live"),
            dict(epoch=True), dict(epoch=2), dict(version="earlier")]]
        for permit in wrong:
            self.assertEqual(t.reserve(db, d.SONNET, permit), "denied")
        self.assertEqual(reserve(db, "alias"), "denied")
        self.assertEqual(reserve(db, "claude-haiku-5-5"), "denied")
        self.assertEqual(ledger.one(db, "SELECT count(*) FROM trials")[0], 0)
        key = reserve(db)
        for permit in wrong:
            self.assertEqual(t.simulate(db, d.SONNET, key, permit=permit,
                                        wire=make())[0], "denied")
        self.assertEqual(run(db, key, make(), d.OPUS)[0], "denied")
        with patch.object(claude, "VERSION", "changed"):
            self.assertEqual(run(db, key, make())[0], "denied")
        with patch.dict(claude.CASES, A=d.MARK):
            self.assertEqual(run(db, key, make())[0], "denied")
        self.assertEqual(row(db, key)["status"], "reserved")
        t.revoke(db)
        self.assertEqual(run(db, key, make())[1].effects, 0)
        self.assertEqual(reserve(db, d.OPUS), "denied")

    def test_withdrawal_between_claim_and_effect(self):
        db = self.db
        key = reserve(db)
        original = ledger.claim
        def withdraw(*a):
            trial = original(*a)
            t.revoke(db)
            return trial
        with patch.object(ledger, "claim", withdraw):
            result, meter = run(db, key, make())
        self.assertEqual((result, meter.effects), ("uncertain", 0))
        self.assertIsNone(row(db, key)["billed"])

    def test_rights_or_deadline_at_commit(self):
        for event in ("epoch", "deadline"):
            with closing(lab()) as db:
                key = reserve(db)
                original = t._metering
                now = [0]
                def change(*args):
                    original(*args)
                    if event == "epoch":
                        t.revoke(db)
                    else:
                        now[0] = 60
                with patch.object(t, "_metering", change), patch.object(t, "monotonic", lambda: now[0]):
                    self.assertEqual(run(db, key, make())[0], "late")
                trial = row(db, key)
                self.assertIsNone(trial["candidate"])
                self.assertEqual(trial["usage_estimate"], 8400)
                self.assertTrue(t.confirm(db, evidence(key)))

    def test_budget_and_independent_confirmation(self):
        with closing(lab(cap=45000)) as db:
            key = reserve(db)
            self.assertEqual(run(db, key, make())[0], "human_review")
            self.assertEqual(reserve(db, d.OPUS), "ceiling")
            proof = evidence(key)
            for kw in (dict(controller="operator"), dict(account="other"),
                       dict(ticket="b"*64), dict(reference="req_other"), dict(amount=True)):
                self.assertFalse(t.confirm(db, replace(proof, **kw)))
            self.assertTrue(t.confirm(db, proof))
            self.assertFalse(t.confirm(db, proof))
            self.assertEqual(len(reserve(db, d.OPUS)), 64)

    def test_concurrent_claim_and_independent_billing(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp)/"db"
            with closing(lab(path)) as db:
                key = reserve(db)
            def task(fn):
                with closing(ledger.connect(path)) as db:
                    return fn(db)
            def race(fn):
                with ThreadPoolExecutor(2) as pool:
                    return list(pool.map(task, (fn, fn)))
            self.assertCountEqual(race(lambda db: run(db, key, make())[0]),
                                  ["human_review", "duplicate"])
            self.assertCountEqual(race(lambda db: t.confirm(db, evidence(key))), [True, False])

    def test_identity_collisions_quarantine_both(self):
        for same_msg in (False, True):
            with closing(lab()) as db:
                a, b = reserve(db), reserve(db, d.OPUS)
                self.assertEqual(run(db, a, make())[0], "human_review")
                second = make(d.envelope(d.OPUS, "one" if same_msg else "two"))
                if same_msg:
                    second.headers = (("request-id", "req_2"), HEAD[1])
                self.assertEqual(run(db, b, second, d.OPUS)[0], "collision")
                self.assertEqual(ledger.one(db, "SELECT count(*) FROM reviewable")[0], 0)
                self.assertFalse(t.confirm(db, evidence(a)))
                self.assertIsNone(row(db, b)["candidate"])
                self.assertEqual(ledger.gate(db), "ceiling")


class Stream(unittest.TestCase):
    def probe(self, wire, expected="uncertain", usage=None):
        with closing(lab()) as db:
            key = reserve(db)
            state, meter = run(db, key, wire)
            self.assertEqual(state, expected)
            self.assertEqual((meter.effects, meter.cleared), (1, True))
            self.assertEqual(run(db, key, wire)[1].effects, 0)
            trial = row(db, key)
            self.assertEqual(trial["candidate"] is None, expected != "human_review")
            self.assertEqual(trial["usage_estimate"], usage)
            self.assertIsNone(trial["billed"])
            if usage is None:
                self.assertEqual(reserve(db, d.OPUS), "suspended")
            return meter

    def test_exact_cap_and_multibyte_splits(self):
        body = d.envelope()
        body["content"][0]["text"] = json.dumps({"passages": [d.passage()]}, ensure_ascii=False)
        self.probe(make(body, 1), "human_review", 8400)
        raw = json.dumps(body).encode().ljust(262144)
        wire = t.Fixture(200, HEAD+(("Content-Length", "262144"),),
                         tuple((0, raw[i:i+8192]) for i in range(0, len(raw), 8192)))
        self.assertEqual(self.probe(wire, "human_review", 8400).peak, 262144)

    def test_header_gate_before_first_byte(self):
        for extra in [(("request-id", "req_1"),), (("Content-Encoding","gzip"),),
                      (("content-type","application/json"),), (("Transfer-Encoding","chunked"),),
                      (("Anthropic-Version","old"),), (("X", "a\nb"),), (("X","a"*513),),
                      tuple((f"x{i}", "a"*510) for i in range(9)),
                      tuple((f"x{i}", "a") for i in range(15))] + [
                          (("Content-Length", n),) for n in ("+1", "00", "262145", "-2", "7.0")]:
            self.assertEqual(self.probe(replace(make(), headers=HEAD+extra)).reads, 0)
        for media in ("text/html", "application/json;charset=latin1"):
            self.assertEqual(self.probe(replace(make(), headers=(HEAD[0],
                             ("Content-Type",media)))).reads, 0)

    def test_frame_limits_truncation_and_interruption(self):
        test = (0, b"x"*8192)
        for frames, peak, reads in [
                ((test,)*32 + ((0, b"!"), test), 262144, 33),
                (((0, b"a"*8193), test), 0, 1),
                (((0, b"{"), (0, None), test), 1, 2),
                (((0, b" "),)*1026, 1024, 1025),
                (((0, b""), test), 0, 1)]:
            m = self.probe(t.Fixture(200, HEAD, frames))
            self.assertEqual((m.peak, m.reads), (peak, reads))
        for length in ("1", "4000"):
            self.probe(replace(make(), headers=HEAD+(("Content-Length", length),)))
        self.probe(t.Fixture(200, HEAD, ((0, b"\xff"),)))

    def test_cumulative_timeout_and_no_retry(self):
        self.assertEqual(self.probe(replace(make(), first_ms=60000)).reads, 0)
        m = self.probe(t.Fixture(200, HEAD, ((25000,b"{"), (25000,b"x"),
                                             (0,b"x")), 10000))
        self.assertEqual((m.reads, m.peak), (2, 1))
        for status in (301, 307, 401, 429, 500, 503):
            wire = replace(make(), status=status, headers=HEAD+(("Location", d.MARK),))
            self.assertEqual(self.probe(wire).reads, 0)

    def test_admission_independent_of_accounting(self):
        for patch_body, state, charge in [
            (dict(model=d.OPUS), "model_mismatch", None),
            (dict(usage=None), "invalid_usage", None),
            (dict(content=[]), "invalid", 8400),
            (dict(stop_reason="max_tokens"), "max_tokens", 8400),
            (dict(stop_reason="refusal"), "refusal", 8400),
            (dict(id=""), "uncertain", 8400)]:
            self.probe(make(dict(d.envelope(), **patch_body)), state, charge)
        with closing(lab()) as db:
            a, b = reserve(db), reserve(db, d.OPUS)
            self.assertEqual(run(db, a, replace(make(), status=503))[0], "uncertain")
            self.assertEqual(run(db, b, make(), d.OPUS)[1].effects, 0)
            self.assertEqual(row(db, b)["status"], "not_sent")


def marked():
    body = d.envelope(tag=d.MARK)
    body["content"] = [d.prefix(), d.opaque(), d.text()]
    body["usage"]["output_tokens_details"]["thinking_tokens"] = 400
    return replace(make(body), headers=(("request-id", "req_"+d.MARK), HEAD[1],
                                        ("X-Untrusted", d.MARK)))


def rejected(reason):
    body = d.envelope()
    body["content"][0]["text"] = json.dumps({"passages": [dict(d.passage(), text=d.MARK)]})
    if reason == "refusal":
        body.update(stop_reason="refusal", stop_details={"explanation": d.MARK})
    if reason == "invalid":
        body["content"].insert(0, {"type": "future", "data": d.MARK})
    return make(body)


class Durability(unittest.TestCase):
    def assert_clean(self, data):
        self.assertFalse(d.MARK.encode() in data, "unexpected residue")

    def scan(self, root, db):
        self.assert_clean("\n".join(db.iterdump()).encode())
        for file in root.iterdir():
            self.assert_clean(file.read_bytes())

    def test_usage_meters_and_revocable_review(self):
        with closing(lab()) as db:
            key = reserve(db)
            self.assertEqual(run(db, key, marked())[0], "human_review")
            self.assertEqual(tuple(ledger.one(db, "SELECT inputs,outputs FROM metering")),
                             (1200, 600))
            self.assertEqual(row(db, key)["usage_estimate"], 8400)
            self.assertEqual(ledger.one(db, "SELECT count(*) FROM reviewable")[0], 1)
            t.revoke(db)
            self.assertEqual(ledger.one(db, "SELECT count(*) FROM reviewable")[0], 0)

    def test_markers_sql_files_buffers_errors_and_logs(self):
        block = d.MARK.encode()
        fault = t.Fixture(200, HEAD, ((0, block), (0, None)))
        overflow = t.Fixture(200, HEAD, ((0, block), (0, block*1000)))
        delayed = t.Fixture(200, HEAD, ((0, block), (60000, block)))
        probes = [
            ("human_review", marked()), ("refusal", rejected("refusal")),
            ("invalid", rejected("invalid")), ("late", rejected("late")),
            ("uncertain", fault), ("uncertain", overflow), ("uncertain", delayed),
            ("uncertain", replace(marked(), status=429)),
            ("uncertain", replace(marked(), headers=HEAD+(("X", d.MARK*60),))),
            ("exception", marked())]
        out, err, log, sql = (StringIO() for _ in range(4))
        root = logging.getLogger()
        stream = logging.StreamHandler(log)
        self.addCleanup(root.setLevel, root.level)
        self.addCleanup(root.removeHandler, stream)
        root.addHandler(stream)
        root.setLevel(logging.DEBUG)
        original = t._observe
        with redirect_stdout(out), redirect_stderr(err):
            for expected, wire in probes:
                with tempfile.TemporaryDirectory() as tmp:
                    path = Path(tmp)/"charges"
                    with closing(lab(path)) as db:
                        db.execute("PRAGMA journal_mode=WAL")
                        db.set_trace_callback(lambda s: sql.write(s))
                        key = reserve(db)
                        received = []
                        def observe(buf, fields, trial):
                            received.append(buf)
                            if expected == "exception":
                                raise RuntimeError(d.MARK)
                            if expected == "late":
                                t.revoke(db)
                            return original(buf, fields, trial)
                        with patch.object(t, "_observe", observe):
                            status, meter = run(db, key, wire)
                        self.assertTrue(status == ("uncertain" if expected == "exception"
                                                   else expected))
                        self.assertTrue(meter.cleared and all(not b for b in received))
                        self.assert_clean(repr((status, meter, wire)).encode())
                        self.assertEqual(row(db, key)["candidate"] is None,
                                         expected != "human_review")
                        self.assertTrue(Path(str(path)+"-wal").exists())
                        self.assertTrue(Path(str(path)+"-shm").exists())
                        self.scan(path.parent, db)
                    with closing(ledger.connect(path)) as db:
                        self.scan(path.parent, db)
        for data in (out, err, log, sql):
            self.assert_clean(data.getvalue().encode())
        self.assertTrue("INSERT INTO trials" in sql.getvalue())

    def test_storage_fault_before_and_after_effect(self):
        for point, effects in (("claim", 0), ("metering", 1)):
            with tempfile.TemporaryDirectory() as tmp:
                path = Path(tmp)/"ledger"
                with closing(lab(path)) as db:
                    key = reserve(db)
                    if point == "claim":
                        db.execute("PRAGMA query_only=ON")
                    else:
                        db.execute("""CREATE TRIGGER fail_write BEFORE INSERT ON metering
                            BEGIN SELECT RAISE(ABORT,'storage'); END""")
                    status, m = run(db, key, marked())
                    self.assertEqual((status, m.effects), ("uncertain", effects))
                with closing(ledger.connect(path)) as db:
                    trial = row(db, key)
                    self.assertIsNone(trial["candidate"])
                    self.assertIsNone(trial["billed"])
                    self.assertEqual(trial["bound"], 18000)
                    self.assertEqual(trial["status"], "uncertain" if effects else "reserved")
                    if effects:
                        self.assertEqual(run(db, key, marked())[1].effects, 0)
                        self.assertEqual(reserve(db, d.OPUS), "suspended")
                    self.scan(path.parent, db)

    def test_abrupt_exit_with_opaque_bytes_in_buffer(self):
        code = """
from offline import protect
protect()
from test_transport import *
db = lab(sys.argv[1])
db.execute("PRAGMA journal_mode=WAL")
key = reserve(db)
def interrupt(buf, fields, trial):
    if d.MARK.encode() in buf:
        Path(sys.argv[1]+'.effect').write_bytes(b'1')
        os._exit(23)
    os._exit(24)
t._observe = interrupt
run(db, key, marked())
"""
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp)/"db"
            child = subprocess.run([sys.executable, "-B", "-c", code, str(path)],
                                   cwd=Path(__file__).parent, capture_output=True)
            self.assertEqual(child.returncode, 23)
            self.assertFalse(child.stdout or child.stderr)
            for file in path.parent.iterdir():
                self.assert_clean(file.read_bytes())
            with closing(ledger.connect(path)) as db:
                trial = ledger.one(db, "SELECT * FROM trials")
                self.assertEqual((trial["status"], trial["bound"]), ("uncertain", 18000))
                self.assertIsNone(trial["billed"])
                self.assertIsNone(trial["candidate"])
                self.assertEqual(reserve(db, d.OPUS), "suspended")
                self.assertEqual(run(db, trial["id"], marked())[1].effects, 0)
                self.assertEqual(Path(str(path)+".effect").read_bytes(), b"1")
                self.scan(path.parent, db)

    def test_preserved_six_cases_and_pinned_dependency(self):
        self.assertEqual(set(claude.CASES), set("ABCDEF"))
        content = Path(__file__).with_name("evaluation.json").read_bytes()
        self.assertEqual(sha256(content).hexdigest(),
                         "e6e33dd45daec65717cd45ffb3ebb5c8e80c5182b96444934f9aa42b7b1b2d8e")
        self.assertEqual(httpx.__version__, "0.28.1")


class Circuit(unittest.TestCase):
    def test_refusal_or_failure_cannot_restart_on_billing(self):
        for wire in (rejected("refusal"), replace(make(), status=429),
                     make(dict(d.envelope(), usage=None))):
            with closing(lab()) as db:
                a = reserve(db)
                b = reserve(db, d.OPUS)
                run(db, a, wire)
                self.assertTrue(t.confirm(db, evidence(a)))
                self.assertEqual(run(db, b, make(), d.OPUS)[1].effects, 0)
                self.assertEqual(reserve(db, d.OPUS), "suspended")

    def test_expiry_at_return_and_before_reservation(self):
        with closing(lab()) as db:
            clock = [1000]
            db.create_function("unixepoch", 0, lambda: clock[0])
            # Replace the SQLite wall clock only. Keep the granted duration fixed.
            clock[0] = ledger.one(db, "SELECT until FROM authority")[0] - 1
            key = reserve(db)
            self.assertEqual(run(db, key, replace(make(), first_ms=1000))[0], "late")
            clock[0] += 1
            self.assertEqual(reserve(db, d.OPUS), "denied")
            self.assertIsNone(row(db, key)["candidate"])

    def test_unqualified_dependency_version_is_closed(self):
        with closing(lab()) as db:
            ticket = reserve(db)
            with patch.object(httpx, "__version__", "0.29.0"):
                self.assertEqual(reserve(db, d.OPUS), "denied")
                self.assertEqual(run(db, ticket, make())[1].effects, 0)

    def test_isolated_from_legacy_sender_and_http_client(self):
        with closing(lab()) as db, patch.object(claude, "send") as legacy, \
                patch.object(httpx, "Client") as client, \
                patch.object(httpx, "Request") as request:
            self.assertEqual(run(db, reserve(db), marked())[0], "human_review")
            legacy.assert_not_called()
            client.assert_not_called()
            request.assert_not_called()
