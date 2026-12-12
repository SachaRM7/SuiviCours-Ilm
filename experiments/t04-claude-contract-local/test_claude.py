from concurrent.futures import ThreadPoolExecutor
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory
import json
import unittest
import httpx

import claude as c
import ledger as p
import doubles as d


class Adapter(unittest.TestCase):
    def setUp(self):
        self.db = p.connect(":memory:")
        self.addCleanup(self.db.close)
        p.initialize(self.db, 108000)
        self.model = "claude-sonnet-5-5"
        self.calls = 0

    def reserve(self, case="A"):
        return c.reserve(self.db, self.model, case, 1200, 600, 3000, 1200)

    def reply(self, payload, stop="end_turn", answer=None, allowed=lambda: True):
        def handler(req):
            self.calls += 1
            self.assertEqual(str(req.url), "https://fixture.invalid/local")
            self.assertEqual(req.headers["anthropic-version"], "2026-10-21")
            self.assertNotIn("rubric", req.content.decode())
            self.assertNotIn("x-api-key", req.headers)
            self.assertNotIn("authorization", req.headers)
            self.assertEqual(json.loads(req.content)["thinking"],
                             {"type": "adaptive", "display": "omitted"})
            self.assertEqual(
                json.loads(req.content)["output_config"]["format"]["type"],
                "json_schema",
            )
            if stop == "timeout":
                raise httpx.ReadTimeout("fixture")
            if stop == "rate_limit":
                return httpx.Response(429, headers={"retry-after": "10"})
            body = (
                answer
                if answer is not None
                else {
                    "passages": [
                        dict(speaker="X", text="fictif", status="other", constraints=[])
                    ]
                }
            )
            tag = str(self.calls)
            response = d.envelope(tag=tag)
            response.update(stop_reason=stop, content=[{"type": "text", "text": json.dumps(body)}])
            return d.reply(response, tag)

        return c.send(self.db, payload, httpx.MockTransport(handler), allowed)

    def test_strict_envelope_and_separate_human_review(self):
        self.assertEqual(self.reply(self.reserve()), "human_review")
        for case, stop in zip("BCD", ["refusal", "max_tokens", "pause_turn"]):
            self.assertEqual(self.reply(self.reserve(case), stop), stop)
        self.assertEqual(
            self.reply(self.reserve("E"), answer={"passages": []}), "invalid"
        )
        self.assertEqual(self.reply(self.reserve("F"), answer={"bad": 1}), "invalid")

    def test_no_blind_retry_and_hold(self):
        a = self.reserve()
        self.assertEqual(self.reply(a, "timeout"), "uncertain")
        self.assertEqual(self.reply(a), "duplicate")
        self.assertEqual(self.calls, 1)
        self.assertEqual(self.reserve(), "duplicate")
        self.assertIsNone(p.one(self.db, "SELECT billed FROM trials")[0])
        self.assertFalse(p.reconcile(self.db, c.fingerprint(a), 0, None))

    def test_rate_limit_no_retry(self):
        a = self.reserve()
        self.assertEqual(self.reply(a, "rate_limit"), "uncertain")
        self.assertEqual(self.reply(a), "duplicate")
        self.assertEqual(self.calls, 1)

    def test_ceiling_and_confirmation(self):
        self.db.execute("UPDATE ceiling SET amount=27000")
        a = self.reserve()
        self.assertEqual(self.reserve("B"), "ceiling")
        self.assertEqual(self.reply("ceiling"), "not_reserved")
        self.assertEqual(self.reply(a), "human_review")
        row = p.one(self.db, "SELECT * FROM trials")
        self.assertEqual((row["usage_estimate"], row["bound"]), (8400, 18000))
        self.assertEqual(self.reserve("B"), "ceiling")
        self.assertTrue(p.reconcile(self.db, row["id"], 8400, row["provider_id"]))
        self.assertFalse(p.reconcile(self.db, row["id"], 0, row["provider_id"]))
        self.assertIsInstance(self.reserve("B"), dict)

    def test_no_live_transport_no_send_and_late(self):
        a = self.reserve()
        with self.assertRaises(PermissionError):
            c.send(self.db, a, None, lambda: True)
        self.assertEqual(self.reply(a, allowed=lambda: False), "not_sent")
        self.assertEqual(self.calls, 0)
        checks = iter([True, False])
        self.assertEqual(
            self.reply(self.reserve("B"), allowed=lambda: next(checks)), "late"
        )

    def test_parallel_reservations_disk(self):
        with TemporaryDirectory() as folder:
            path = Path(folder) / "charges.sqlite"
            with closing(p.connect(path)) as db:
                p.initialize(db, 27000)

            def run(case):
                with closing(p.connect(path)) as worker:
                    return c.reserve(worker, self.model, case, 1200, 600, 3000, 1200)

            with ThreadPoolExecutor(2) as pool:
                results = list(pool.map(run, "AB"))
            self.assertEqual(results.count("ceiling"), 1)
            with closing(p.connect(path)) as reopened:
                self.assertEqual(
                    p.one(reopened, "SELECT sum(bound) FROM trials")[0], 18000
                )

    def test_estimates(self):
        for model, expected in zip(
            c.PRICES,
            [(420, 900), (8400, 18000), (16800, 36000), (33600, 72000)],
            strict=True,
        ):
            self.assertEqual(
                (c.price(model, 1200, 600), c.price(model, 3000, 1200)), expected
            )
            print(model, c.price(model, 1200, 600), c.price(model, 3000, 1200))
