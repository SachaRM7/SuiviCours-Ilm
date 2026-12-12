"""Contract, accounting and confidentiality probes. No credentials or servers."""
from concurrent.futures import ThreadPoolExecutor
from contextlib import closing, redirect_stderr, redirect_stdout
from io import StringIO
import json
import logging
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

import httpx
import claude as c
import doubles as d
import ledger as p


def reserve(db, case="A", model=d.SONNET):
    return c.reserve(db, model, case, 1200, 600, 3000, 1200)


def send(db, payload, response, check=lambda: True):
    return c.send(db, payload, httpx.MockTransport(lambda req: response), check)


def row(db, payload):
    return p.one(db, "SELECT * FROM trials WHERE id=?", c.fingerprint(payload))


def fresh(path=":memory:"):
    db = p.connect(path)
    p.initialize(db, 200000)
    return db


class Contract(unittest.TestCase):
    def probe(self, response, status, usage=8400, model=d.SONNET):
        with closing(fresh()) as db:
            payload = reserve(db, model=model)
            self.assertEqual(send(db, payload, response), status)
            trial = row(db, payload)
            self.assertEqual(trial["status"], status)
            self.assertEqual(trial["usage_estimate"], usage)
            self.assertIsNone(trial["billed"])
            if status == "human_review":
                self.assertEqual(json.loads(trial["candidate"]), {"passages": [d.passage()]})
            else:
                self.assertIsNone(trial["candidate"])
            self.assertEqual(send(db, payload, response), "duplicate")
            if status == "uncertain" or usage is None:
                blocked = "ceiling" if trial["overrun"] else "suspended"
                self.assertEqual(reserve(db, "B"), blocked)

    def test_four_pinned_models_and_inclusive_totals(self):
        self.assertEqual(set(c.PRICES), set(d.PRICING))
        for model, (usage, bound) in d.PRICING.items():
            for n, blocks in enumerate([[], [d.prefix()], [d.opaque()], [d.prefix(), d.opaque()]]):
                with self.subTest(model=model, form=n):
                    body = d.envelope(model)
                    body["content"] = blocks + [d.text()]
                    body["usage"]["output_tokens_details"]["thinking_tokens"] = 400 if n else 0
                    self.probe(d.reply(body), "human_review", usage, model)
                    self.assertEqual(c.price(model, 3000, 1200), bound)

    def test_nullable_breakdown_and_zero_tariffs(self):
        body = d.envelope()
        body["usage"].update(output_tokens_details=None,
                             server_tool_use={"web_search_requests": 0, "web_fetch_requests": 0},
                             cache_creation={"ephemeral_1h_input_tokens": 0,
                                             "ephemeral_5m_input_tokens": 0})
        self.probe(d.reply(body), "human_review")
        del body["usage"]["output_tokens_details"]
        self.probe(d.reply(body), "human_review")

    def test_unknown_ambiguous_malformed_or_unexpected_blocks(self):
        t = d.text()
        for blocks in ([], None, [t, t], [d.prefix()], [t, d.opaque()],
                       [dict(type="future"), t], [dict(type="tool_use"), t],
                       [dict(type="server_tool_use"), t], [False, t],
                       [dict(type="thinking", thinking=""), t],
                       [dict(d.prefix(), thinking=d.MARK), t],
                       [dict(d.prefix(), signature=1), t],
                       [dict(d.opaque(), data=""), t], [dict(d.opaque(), extra=1), t],
                       [dict(t, citations=[{}])], [dict(t, extra=True)],
                       [dict(t, text="   ")], [dict(t, text=None)], [d.prefix()]*16+[t]):
            body = d.envelope()
            body["usage"]["output_tokens_details"] = None
            self.probe(d.reply(dict(body, content=blocks)), "invalid")

    def test_closed_structured_data(self):
        passage = d.passage()
        for value in (None, {}, [], {"passages":[]}, {"passages":[passage], "extra":True},
                      *({"passages":[passage, dict(passage, **patch)]} for patch in (
                          dict(text=" "), dict(speaker=""), dict(text="a\x00b"),
                          dict(status="verified"), dict(constraints=["\n"]),
                          dict(constraints=[False]), dict(comment=d.MARK)))):
            self.probe(d.reply(dict(d.envelope(), content=[dict(d.text(), text=json.dumps(value))])),
                       "invalid")
        for raw in ('{', '{}{}', '{"passages":[],"passages":[]}', 'NaN',
                    d.text()["text"].replace('"other"', '"other","status":"other"'),
                    d.text()["text"].replace('"other"', '"other","status":NaN'),
                    d.text()["text"].replace('"X"', '"\\ud800"'), '['*1300 + ']'*1300):
            self.probe(d.reply(dict(d.envelope(), content=[dict(d.text(), text=raw)])), "invalid")

    def test_envelope_and_stops_keep_valid_usage(self):
        for patch in (dict(type="error"), dict(role="user"), dict(stop_reason=None),
                      dict(stop_reason="tool_use"), dict(stop_reason="stop_sequence"),
                      dict(container={}), dict(unrecognized=1), dict(stop_details={}),
                      dict(stop_sequence="x"), dict(content=None)):
            self.probe(d.reply(dict(d.envelope(), **patch)), "invalid")
        for stop in ("max_tokens", "refusal", "pause_turn", "model_context_window_exceeded"):
            self.probe(d.reply(dict(d.envelope(), stop_reason=stop)), stop)

    def test_wire_and_duplicate_keys(self):
        raw = json.dumps(d.envelope())
        def wire(value):
            return httpx.Response(200, content=value, headers={
                "content-type":"application/json", "request-id":"req_test"})
        for value in (b"\xff", "null", "x"*262145, raw[:-1],
                      raw.replace('"id":', '"id":"msg_other","id":')):
            self.probe(wire(value), "uncertain", None)
        self.probe(wire(raw.replace('"text":', '"text":"x","text":')), "invalid")
        self.probe(wire(raw.replace('"input_tokens":', '"input_tokens":10,"input_tokens":')),
                   "invalid_usage", None)

    def test_unpriced_or_incoherent(self):
        usage = d.envelope()["usage"]
        for key in ("input_tokens", "output_tokens"):
            for bad in (-1, 0, 1.5, True, None, "20", 10**20):
                self.probe(d.reply(dict(d.envelope(), usage=dict(usage, **{key:bad}))),
                           "invalid_usage", None)
        for key in ("input_tokens", "output_tokens", "cache_read_input_tokens", "speed"):
            partial = usage.copy()
            del partial[key]
            self.probe(d.reply(dict(d.envelope(), usage=partial)), "invalid_usage", None)
        for patch in (dict(cache_read_input_tokens=1), dict(cache_creation_input_tokens=False),
                      dict(service_tier="priority"), dict(speed="fast"), dict(inference_geo="us"),
                      dict(server_tool_use={"web_fetch_requests": 1, "web_search_requests": 0}),
                      dict(cache_creation={"ephemeral_1h_input_tokens": 1}),
                      dict(new_charge=0),
                      *(dict(output_tokens_details={"thinking_tokens":x})
                        for x in (-1, 601, True, 3.2, "10"))):
            self.probe(d.reply(dict(d.envelope(), usage=dict(usage, **patch))), "invalid_usage", None)
        self.probe(d.reply(dict(d.envelope(), usage=None)), "invalid_usage", None)
        for block in (d.prefix(), d.opaque()):
            self.probe(d.reply(dict(d.envelope(), content=[block, d.text()])), "invalid_usage", None)

    def test_substitution_never_prices_at_requested_rate(self):
        for model in (d.OPUS, "future", None, True):
            self.probe(d.reply(dict(d.envelope(), model=model)), "model_mismatch", None)

    def test_unusable_identifiers(self):
        for bad in (None, False, "msg_ ", "req_wrong", "msg_"+"a"*180):
            self.probe(d.reply(dict(d.envelope(), id=bad)), "uncertain")
        for headers in ([], [("request-id", "bad")],
                        [("request-id", "req_1"), ("request-id", "req_2")]):
            self.probe(httpx.Response(200, json=d.envelope(), headers=headers), "uncertain")


class Accounting(unittest.TestCase):
    def setUp(self):
        self.db = fresh()
        self.addCleanup(self.db.close)
        self.a = reserve(self.db)

    def test_strict_preflight_and_frozen_request(self):
        for value in (True, 1.5, 0, -1, "1"):
            with self.assertRaises(ValueError):
                c.reserve(self.db, d.SONNET, "B", value, 100, 3000, 1200)
        for model, case, m, n in (("future","A",3000,1200), (d.OPUS,"Z",3000,1200),
                                  (d.OPUS,"B",3001,1200), (d.OPUS,"B",3000,1201)):
            with self.assertRaises(ValueError):
                c.reserve(self.db, model, case, 10, 10, m, n)
        self.assertEqual(send(self.db, dict(self.a, max_tokens=999), d.reply(d.envelope())),
                         "not_reserved")
        original = self.a.copy()
        def mutate():
            self.a["model"] = "other"
            return True
        observed = []
        def handler(req):
            observed.append(json.loads(req.content)["model"])
            return d.reply(d.envelope())
        self.assertEqual(c.send(self.db, self.a, httpx.MockTransport(handler), mutate),
                         "human_review")
        self.assertEqual(observed, [d.SONNET])
        self.assertEqual(row(self.db, original)["bound"], 18000)

    def test_non_mock_sentinels_and_subclass_never_entered(self):
        calls = []
        class Sentinel(httpx.BaseTransport):
            def handle_request(self, request):
                calls.append(1)
        class Subclass(httpx.MockTransport):
            pass
        for transport in (Sentinel(), Subclass(lambda r: calls.append(1)), None):
            with self.assertRaises(PermissionError):
                c.send(self.db, self.a, transport, lambda: True)
        self.assertEqual(calls, [])
        self.assertEqual(row(self.db, self.a)["status"], "reserved")

    def test_authorization_failure_before_or_after(self):
        def error():
            raise RuntimeError(d.MARK)
        for case, check in zip("ABC", [error, lambda: 1, lambda: False]):
            payload = self.a if case == "A" else reserve(self.db, case)
            self.assertEqual(send(self.db, payload, d.reply(d.envelope()), check), "not_sent")
            self.assertEqual(row(self.db, payload)["billed"], 0)
        payload = reserve(self.db, "D")
        self.assertEqual(send(self.db, payload, d.reply(d.envelope()),
                              iter([True]).__next__), "late")
        self.assertEqual(row(self.db, payload)["usage_estimate"], 8400)
        self.assertIsNone(row(self.db, payload)["candidate"])

    def test_collision_each_id_locks_both(self):
        for msg, req in (("other","one"), ("one","other")):
            with closing(fresh()) as db:
                a, b = reserve(db), reserve(db, "B")
                send(db, a, d.reply(d.envelope()))
                self.assertEqual(send(db, b, d.reply(d.envelope(tag=msg), req)), "collision")
                self.assertIsNone(row(db, b)["candidate"])
                self.assertEqual(row(db, b)["usage_estimate"], 8400)
                for obj in (a, b):
                    trial = row(db, obj)
                    self.assertEqual(trial["collision"], 1)
                    self.assertFalse(p.reconcile(db, trial["id"], 0, trial["provider_id"]))
                self.assertEqual(reserve(db, "C"), "ceiling")

    def test_bound_overrun_freezes_even_if_cheaper(self):
        for inputs, outputs, charge in ((3001, 1, 6012), (1200, 1201, 14410), (3000, 1300, 19000)):
            with closing(fresh()) as db:
                a = reserve(db)
                body = d.envelope()
                body["usage"].update(input_tokens=inputs, output_tokens=outputs)
                self.assertEqual(send(db, a, d.reply(body)), "invalid_usage")
                trial = row(db, a)
                self.assertEqual(trial["usage_estimate"], charge)
                self.assertTrue(p.reconcile(db, trial["id"], 2, trial["provider_id"]))
                self.assertEqual(reserve(db, "B"), "ceiling")

    def test_overrun_blocks_previously_reserved_before_effect(self):
        second = reserve(self.db, "B")
        body = d.envelope()
        body["usage"]["output_tokens"] = 130000
        self.assertEqual(send(self.db, self.a, d.reply(body)), "invalid_usage")
        calls = []
        mock = httpx.MockTransport(lambda req: calls.append(1))
        self.assertEqual(c.send(self.db, second, mock, lambda: True), "not_sent")
        self.assertFalse(calls)
        self.assertEqual(row(self.db, second)["billed"], 0)

    def test_unknown_then_independent_reconciliation(self):
        body = d.envelope()
        del body["usage"]
        self.assertEqual(send(self.db, self.a, d.reply(body)), "invalid_usage")
        trial = row(self.db, self.a)
        self.assertIsNone(trial["usage_estimate"])
        self.assertIsNone(trial["billed"])
        self.assertEqual(reserve(self.db, "B"), "suspended")
        key, ref = trial["id"], trial["provider_id"]
        for amount in (True, 0.1, -1, 2**64):
            self.assertFalse(p.reconcile(self.db, key, amount, ref))
        self.assertFalse(p.reconcile(self.db, key, 100, "0"*64))
        self.assertTrue(p.reconcile(self.db, key, 20001, ref))
        self.assertFalse(p.reconcile(self.db, key, 0, ref))
        self.assertEqual(reserve(self.db, "B"), "ceiling")

    def test_http_failure_does_not_follow_or_retry(self):
        for code in (302, 401, 429, 503):
            with closing(fresh()) as db:
                a = reserve(db)
                calls = []
                def handler(req):
                    calls.append(code)
                    return httpx.Response(code, headers={"location":"https://other.invalid"})
                mock = httpx.MockTransport(handler)
                self.assertEqual(c.send(db, a, mock, lambda: True), "uncertain")
                self.assertEqual(c.send(db, a, mock, lambda: True), "duplicate")
                self.assertEqual(calls, [code])
                self.assertEqual(reserve(db, "B"), "suspended")

    def test_crash_after_effect(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp)/"trial.sqlite"
            code = """
import os, sys
from offline import protect
protect()
from test_contract import *
db = fresh(sys.argv[1])
a = reserve(db)
def interrupt(req):
    Path(sys.argv[1]+'.effect').write_text('1')
    os._exit(17)
c.send(db, a, httpx.MockTransport(interrupt), lambda: True)
"""
            result = subprocess.run([sys.executable, "-B", "-c", code, str(path)],
                                    cwd=Path(__file__).parent, capture_output=True)
            self.assertEqual(result.returncode, 17)
            self.assertFalse(result.stdout or result.stderr)
            with closing(p.connect(path)) as db:
                self.assertEqual(reserve(db), "duplicate")
                self.assertEqual(reserve(db, "B"), "suspended")
                trial = p.one(db, "SELECT * FROM trials")
                self.assertEqual((trial["status"], trial["bound"]), ("uncertain", 18000))
                self.assertIsNone(trial["billed"])
                self.assertEqual(Path(str(path)+".effect").read_text(), "1")

    def test_concurrent_send_then_reconcile(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp)/"shared.sqlite"
            with closing(fresh(path)) as db:
                payload = reserve(db)
            def run(callback):
                with closing(p.connect(path)) as db:
                    return callback(db)
            def race(callback):
                with ThreadPoolExecutor(2) as pool:
                    return list(pool.map(run, [callback, callback]))
            self.assertCountEqual(race(lambda db: send(db, payload, d.reply(d.envelope()))),
                                  ["human_review", "duplicate"])
            with closing(p.connect(path)) as db:
                trial = row(db, payload)
            self.assertCountEqual(race(lambda db: p.reconcile(
                db, trial["id"], 8400, trial["provider_id"])), [True, False])


class NonRetention(unittest.TestCase):
    def test_marker_across_receipt_errors_disk_and_reopening(self):
        # The probe buffers are disposable. Assertions never print their contents.
        with tempfile.TemporaryDirectory() as tmp:
            out, err, logs, sql = (StringIO() for _ in range(4))
            root = logging.getLogger()
            previous = root.level
            stream = logging.StreamHandler(logs)
            root.addHandler(stream)
            root.setLevel(logging.DEBUG)
            self.addCleanup(root.removeHandler, stream)
            self.addCleanup(root.setLevel, previous)
            path = Path(tmp)/"charges.db"

            def clean(raw):
                self.assertFalse(d.MARK.encode() in raw, "retention detected")

            def scan(db):
                clean("\n".join(db.iterdump()).encode())
                for file in Path(tmp).iterdir():
                    clean(file.read_bytes())

            def process(case, response, expected, check=lambda: True):
                payload = reserve(db, case)
                result = send(db, payload, response, check)
                self.assertTrue(result == expected, "wrong status")
                trial = row(db, payload)
                self.assertEqual(trial["candidate"] is None, expected != "human_review")
                scan(db)

            with redirect_stdout(out), redirect_stderr(err), closing(fresh(path)) as db:
                db.execute("PRAGMA journal_mode=WAL")
                db.set_trace_callback(lambda s: sql.write(s))
                safe = d.envelope(tag=d.MARK)
                safe["content"] = [d.prefix(), d.opaque(), d.text()]
                safe["usage"]["output_tokens_details"]["thinking_tokens"] = 100
                process("A", d.reply(safe, d.MARK), "human_review")
                self.assertTrue(Path(str(path)+"-wal").exists())
                self.assertTrue(Path(str(path)+"-shm").exists())
                self.assertFalse(any(col["name"] == "response"
                                     for col in db.execute("PRAGMA table_info(trials)")))
                # Include a syntactically valid but inadmissible passage in each case.
                for case, reason in zip("BCD", ("invalid", "refusal", "late"), strict=True):
                    body = d.envelope(tag=case)
                    body["content"][0]["text"] = json.dumps(
                        {"passages": [dict(d.passage(), text=d.MARK)]})
                    if case == "B":
                        body["content"].insert(0, dict(type="tool_use", input=d.MARK))
                    if case == "C":
                        body.update(stop_reason="refusal", stop_details={"explanation": d.MARK})
                    process(case, d.reply(body, case), reason,
                            iter([True, case != "D"]).__next__)
                failure = d.reply({"error": d.MARK}, "E", 429)
                process("E", failure, "uncertain")
                last = p.one(db, "SELECT * FROM trials WHERE status='uncertain'")
                self.assertTrue(p.reconcile(db, last["id"], 0, last["provider_id"]))
                def fault(_):
                    raise httpx.ReadTimeout(d.MARK)
                result = c.send(db, reserve(db, "F"), httpx.MockTransport(fault), lambda: True)
                self.assertTrue(result == "uncertain")
                scan(db)
            with closing(p.connect(path)) as reopened:
                scan(reopened)
                self.assertEqual(p.one(reopened, "SELECT count(candidate) FROM trials")[0], 1)
            for buffer in (out, err, logs, sql):
                clean(buffer.getvalue().encode())
            self.assertTrue("INSERT INTO trials" in sql.getvalue())
