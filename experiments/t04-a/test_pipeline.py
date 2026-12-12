import json
import sqlite3
import unittest
from concurrent.futures import ThreadPoolExecutor
from threading import Barrier

import lesson as L
import pipeline as p


def corrupt(edit):
    def mutate(raw):
        doc = json.loads(raw)
        edit(doc["result"])
        return L.canonical(doc)

    return mutate


def race(path, units):
    gate = Barrier(len(units))

    def compete(u):
        db = p.connect(path)
        try:
            gate.wait(timeout=10)
            return p.reserve(db, u, "correction", 2, 3)
        finally:
            db.close()

    with ThreadPoolExecutor(max_workers=len(units)) as pool:
        return list(pool.map(compete, units))


class TestPipeline(unittest.TestCase):
    def setUp(self):
        self.path = p.create(100)
        self.db = p.connect(self.path)
        self.addCleanup(self.db.close)

    def scalar(self, sql):
        return p.one(self.db, sql)[0]

    def count(self, table):
        return self.scalar("SELECT count(*) FROM " + table)

    def test_source_integrity_and_import_boundary(self):
        for bad in [
            {"complete": False},
            {"linked": False},
            {"text": "summary"},
            {"hash": "wrong"},
        ]:
            with self.assertRaises(ValueError):
                p.create(20, {**L.original(), **bad})
        for sql in [
            "UPDATE original SET body='x'",
            "DELETE FROM original",
            "INSERT OR REPLACE INTO original VALUES ('x',1,'x')",
        ]:
            with self.assertRaises(sqlite3.IntegrityError):
                self.db.execute(sql)
        self.assertEqual(
            self.scalar("SELECT body FROM original"), L.canonical(L.original())
        )

    def test_au2_d019_and_partial_pu2(self):
        trace = p.produce(self.db)
        self.assertEqual(list(trace.values()), ["accepted"] * 15)
        snapshot = p.publish(self.db)
        data = snapshot["supports"]
        self.assertEqual(set(data), set(L.PARENTS))
        self.assertEqual(data["course"]["omitted"], ["gap"])
        self.assertEqual(data["course"]["coverage"], "partial")
        self.assertNotIn("passer son tour", L.canonical(snapshot))
        self.assertEqual(p.reserve(self.db, "gap", "correction", 1, 3), "blocked")
        self.assertEqual(p.reserve(self.db, "report", "exercise", 1, 3), "blocked")
        self.assertNotIn("word/graphic", trace)
        chapters = data["course"]["parts"]
        self.assertEqual(
            [x["result"]["source_status"] for x in chapters],
            ["teaching", "teaching", "reported_unverified"],
        )
        self.assertIn(
            "Je n’en connais pas l’auteur", chapters[-1]["result"]["body"]["body"]
        )
        self.assertIn("même unité", chapters[0]["result"]["body"]["body"])
        self.assertEqual(
            data["extension"]["parts"][0]["result"]["origin"], "ai_example"
        )
        self.assertEqual(
            data["exercise"]["parts"][0]["result"]["origin"], "ai_application"
        )
        self.assertEqual(
            data["vocabulary"]["parts"][0]["result"]["body"]["ar"], L.GLOSS
        )
        self.assertEqual(p.publish(self.db), snapshot)
        self.assertEqual(self.count("releases"), 1)

    def test_lineage_and_reuse(self):
        p.produce(self.db)
        for product in self.db.execute("SELECT * FROM products"):
            request = json.loads(p.attempt(self.db, product["id"])["request"])
            self.assertEqual(product["signature"], L.fingerprint(request))
            self.assertEqual(
                product["digest"], L.fingerprint(json.loads(product["body"]))
            )
            start, end = request["span"]
            self.assertEqual(request["excerpt"], L.original()["text"][start:end])
            self.assertEqual(request["source"], L.original()["hash"])
            if request["parent"]:
                parent = p.one(
                    self.db,
                    "SELECT * FROM products WHERE id=?",
                    request["parent"]["id"],
                )
                self.assertEqual(parent["kind"], L.PARENTS[product["kind"]])
                self.assertEqual(parent["digest"], request["parent"]["digest"])
        p.produce(self.db)
        self.assertEqual(self.count("effects"), 15)
        self.assertEqual(p.budget(self.db)["actual"], 30)

    def test_malformed_refused_incomplete_and_invented_outputs(self):
        for fault in [
            lambda r: "{",
            lambda r: "null",
            lambda r: '{"result":{},"result":{}}',
            lambda r: r.replace("end_turn", "max_tokens"),
            lambda r: r.replace("end_turn", "refusal"),
            corrupt(lambda r: r.pop("body")),
            corrupt(lambda r: r.update(input="other")),
            corrupt(lambda r: r.update(source_status="verified")),
            corrupt(lambda r: r.update(origin="ai_example")),
            corrupt(lambda r: r.update(body={"text": "Multiplier sans condition."})),
            corrupt(lambda r: r.update(citation="invented")),
        ]:
            with self.subTest(fault=fault):
                i = p.reserve(self.db, "area", "correction", 1, 2, retry=True)
                p.send(self.db, i, mutate=fault)
                self.assertEqual(p.receive(self.db, i, 1), "invalid")
                self.assertIsNotNone(p.attempt(self.db, i)["response"])
                self.assertFalse(p.publish(self.db)["supports"])
        self.assertEqual(self.count("products"), 0)
        self.assertEqual(p.budget(self.db)["actual"], 11)

    def test_mixed_release_and_targeted_retry(self):
        sheet = ("word", "sheet")
        extension = ("area", "extension")
        graphic = ("area", "graphic")
        faults = {
            sheet: lambda r: r[:-4],
            extension: corrupt(lambda r: r["body"].pop("proof")),
            graphic: corrupt(lambda r: r["body"].update(script="unexpected")),
        }
        p.produce(self.db, faults=faults)
        first = p.publish(self.db)["supports"]
        self.assertNotIn("graphic", first)
        self.assertNotIn("extension", first)
        self.assertEqual(first["sheet"]["omitted"], ["word"])
        p.produce(self.db)
        self.assertEqual(self.count("effects"), 15)
        p.produce(self.db, retry=[sheet])
        second = p.publish(self.db)["supports"]
        self.assertEqual(self.count("effects"), 16)
        self.assertEqual(second["sheet"]["omitted"], [])
        self.assertEqual(first["exercise"], second["exercise"])
        self.assertNotIn("extension", second)

    def test_required_condition_blocks_dependents(self):
        fault = corrupt(
            lambda r: r["body"].update(
                body="La longueur multipliée par la largeur suffit."
            )
        )
        p.produce(self.db, faults={("area", "course"): fault})
        data = p.publish(self.db)["supports"]
        self.assertNotIn("exercise", data)
        self.assertNotIn("graphic", data)
        self.assertIn("vocabulary", data)
        self.assertEqual(data["course"]["omitted"], ["area", "gap"])
        self.assertEqual(self.count("effects"), 9)
        p.produce(self.db, retry=[("area", "course")])
        self.assertEqual(self.count("effects"), 16)
        self.assertEqual(self.count("products"), 15)

    def test_revision_and_contract_invalidation(self):
        p.produce(self.db)
        prior = p.publish(self.db)
        self.assertEqual(p.revise(self.db, L.original(2)), ["word"])
        self.assertEqual(p.revise(self.db, L.original(2)), [])
        interim = p.publish(self.db)["supports"]
        self.assertNotIn("vocabulary", interim)
        self.assertEqual(interim["exercise"], prior["supports"]["exercise"])
        p.produce(self.db)
        self.assertEqual(self.count("effects"), 20)
        self.assertEqual(self.count("original"), 2)
        word = p.active(self.db, "word", "vocabulary")
        self.assertEqual(word["version"], 2)
        self.assertIn("Le terme", word["body"])
        self.db.execute("UPDATE contracts SET version=2 WHERE kind='exercise'")
        self.assertNotIn("exercise", p.publish(self.db)["supports"])
        p.produce(self.db)
        self.assertEqual(self.count("effects"), 21)
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE products SET version=9 WHERE id=1")

    def test_preflight_guards_no_send(self):
        for sql in [
            "UPDATE units SET draft=draft+1",
            "UPDATE units SET allowed=0,epoch=epoch+1",
            "UPDATE contracts SET version=version+1",
            "UPDATE budget SET cap=1",
        ]:
            i = p.reserve(self.db, "area", "correction", 2, 3, retry=True)
            self.db.execute(sql)
            self.assertEqual(p.send(self.db, i), "not_sent")
            self.assertEqual(p.attempt(self.db, i)["actual"], 0)
            self.db.execute("UPDATE units SET allowed=1")
            self.db.execute("UPDATE budget SET cap=100")
        i = p.reserve(self.db, "word", "correction", 2, 3)
        p.revise(self.db, L.original(2))
        self.assertEqual(p.send(self.db, i), "not_sent")
        self.assertEqual(self.count("effects"), 0)
        self.assertEqual(p.budget(self.db)["held"], 0)

    def test_receipt_guards_and_revoked_publication(self):
        for sql in [
            "UPDATE units SET draft=draft+1",
            "UPDATE units SET allowed=0,epoch=epoch+1",
            "UPDATE contracts SET version=version+1",
        ]:
            i = p.reserve(self.db, "area", "correction", 2, 3, retry=True)
            p.send(self.db, i)
            self.db.execute(sql)
            self.assertEqual(p.receive(self.db, i, 2), "late")
            self.db.execute("UPDATE units SET allowed=1")
        i = p.reserve(self.db, "word", "correction", 2, 3)
        p.send(self.db, i)
        p.revise(self.db, L.original(2))
        self.assertEqual(p.receive(self.db, i, 2), "late")
        self.assertEqual(self.count("products"), 0)
        self.assertEqual(p.budget(self.db)["actual"], 8)
        p.produce(self.db)
        self.db.execute("UPDATE units SET allowed=0 WHERE unit='word'")
        self.assertNotIn("vocabulary", p.publish(self.db)["supports"])

    def test_concurrent_maximum_and_dedup(self):
        self.db.execute("UPDATE budget SET cap=5")
        results = race(self.path, ["area", "report", "word"])
        self.assertEqual(results.count("ceiling"), 2)
        self.assertEqual(p.budget(self.db)["held"], 3)
        self.db.execute("UPDATE budget SET cap=100")
        unit = self.scalar("SELECT unit FROM attempts")
        self.assertEqual(race(self.path, [unit] * 4), ["reserved"] * 4)
        self.assertEqual(self.count("attempts"), 1)
        with self.assertRaises(ValueError):
            p.reserve(self.db, "word", "course", 2, None)

    def test_cost_unknown_overrun_and_reconciliation(self):
        self.db.execute("UPDATE budget SET cap=5")
        i = p.reserve(self.db, "area", "correction", 1, 3)
        p.send(self.db, i)
        self.assertEqual(p.receive(self.db, i), "accepted")
        self.assertEqual(p.budget(self.db)["unknown"], 1)
        self.assertEqual(p.reserve(self.db, "word", "correction", 1, 3), "ceiling")
        p.settle(self.db, i, 1)
        self.assertEqual(p.settle(self.db, i, 2), "refused")
        j = p.reserve(self.db, "word", "correction", 1, 3)
        p.send(self.db, j)
        p.receive(self.db, j, 5)
        self.assertEqual(
            p.budget(self.db), dict(cap=5, held=0, unknown=0, actual=6, overruns=1)
        )
        self.assertEqual(p.reserve(self.db, "report", "correction", 1, 2), "ceiling")

    def test_restart_unknown_delivery_and_proven_non_send(self):
        i = p.reserve(self.db, "area", "correction", 2, 3)
        self.assertEqual(p.send(self.db, i, fail_before=True), "not_sent")
        self.assertEqual(p.reserve(self.db, "area", "correction", 2, 3), "not_sent")
        j = p.reserve(self.db, "area", "correction", 2, 3, retry=True)
        p.send(self.db, j, lost=True)
        k = p.reserve(self.db, "word", "correction", 2, 3)
        p.send(self.db, k)
        self.db.close()
        db = p.connect(self.path)
        self.addCleanup(db.close)
        self.assertEqual(p.send(db, j), "duplicate")
        self.assertEqual(
            p.reserve(db, "area", "correction", 2, 3, retry=True), "uncertain"
        )
        self.assertEqual(p.receive(db, j), "uncertain")
        self.assertEqual(p.receive(db, k, 1), "accepted")
        self.assertEqual(p.receive(db, k, 1), "duplicate")
        self.assertEqual(p.budget(db)["held"], 3)
        self.assertEqual(p.one(db, "SELECT count(*) FROM effects")[0], 1)

    def test_scoped_intentions_no_fillers(self):
        from unittest.mock import patch

        with patch.dict(L.GOALS, area={"overview"}, word={"bilingual"}):
            p.produce(self.db)
            self.assertEqual(
                set(p.publish(self.db)["supports"]),
                {"correction", "course", "knowledge", "summary", "vocabulary"},
            )
            self.assertEqual(self.count("effects"), 10)
            self.assertEqual(p.reserve(self.db, "word", "exercise", 1, 3), "blocked")

    def test_preflight_revocation_and_grant_epoch(self):
        i = p.reserve(self.db, "area", "correction", 1, 3)
        self.db.execute("UPDATE units SET allowed=0,epoch=epoch+1 WHERE unit='area'")
        self.db.execute("UPDATE units SET allowed=1,epoch=epoch+1 WHERE unit='area'")
        self.assertEqual(p.send(self.db, i), "not_sent")
        self.assertEqual(self.count("effects"), 0)
        self.assertEqual(p.budget(self.db)["actual"], 0)

    def test_ai_cannot_impersonate_teacher_or_assert_verification(self):
        p.produce(
            self.db,
            faults={
                ("area", "exercise"): corrupt(
                    lambda r: r.update(origin="teacher_edited")
                ),
                ("area", "extension"): corrupt(
                    lambda r: r["body"].update(reference="unexamined")
                ),
                ("report", "course"): corrupt(
                    lambda r: r.update(source_status="verified")
                ),
            },
        )
        data = p.publish(self.db)["supports"]
        self.assertNotIn("exercise", data)
        self.assertNotIn("extension", data)
        self.assertIn("report", data["course"]["omitted"])
        self.assertIn("summary", data)
