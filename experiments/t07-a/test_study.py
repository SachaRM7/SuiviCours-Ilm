"""Oracles pédagogiques fixes, distincts des règles du moteur."""
from copy import deepcopy
from datetime import date, timedelta
from pathlib import Path
import sqlite3
import subprocess
import sys
import tempfile
import unittest

from fixtures import CATALOG, PARENTS, REVISED, token
from study import Lab, parse

D = date(2026, 12, 12)
POLICY = dict(gap=3, capacity=8)


def open_local(path):
    return Lab(path, current_parents=PARENTS, current_items=CATALOG)


def command(n, action, step, value=None, attempt="a", lane="guide"):
    return dict(schema="ilm.practice/1", operation=f"{attempt}-{step}", attempt=attempt,
                item=token(CATALOG[n - 1]), expected=step, action=action, value=value,
                lane=lane)


def play(lab, n, actions, attempt="a", lane="guide"):
    for step, a in enumerate(actions):
        action, value = a if isinstance(a, tuple) else (a, None)
        result = lab.execute(command(n, action, step, value, attempt, lane))
    return result


def answer(lab, n, text, attempt="a", hint=False, lane="guide"):
    return play(lab, n, ["start"] + (["hint"] if hint else []) +
                [("submit", text), "correct"], attempt, lane)


class Study(unittest.TestCase):
    def setUp(self):
        self.lab = Lab()
        self.addCleanup(self.lab.db.close)

    def test_eight_contextual_rejections(self):
        changes = [
            dict(prompt="Voici la réponse : …"),
            dict(context="Homonyme sans contexte"),
            dict(criteria=["citation externe exacte sans preuve"]),
            dict(prompt="Le professeur dit que les triangles sont des disques."),
            dict(variants=["PXY"]),
            dict(prompt="Formes → … (branche sans justification)"),
            dict(criteria=[]),
            dict(origin="teacher", prompt="Généraliser sans vérifier les conditions"),
        ]
        for n, change in enumerate(changes):
            with self.subTest(family=n + 1), self.assertRaises(ValueError):
                self.lab.publish([dict(CATALOG[n], **change)])
        self.assertEqual(len(self.lab.catalog), 8)

    def test_mental_comparison(self):
        lab = self.lab
        play(lab, 1, ["start"])
        self.assertFalse({"variants", "hint", "criteria", "explanation"} & lab.feedback("a").keys())
        with self.assertRaises(ValueError):
            lab.execute(command(1, "submit", 1, "assuré"))
        lab.execute(command(1, "reveal", 1))
        self.assertIn("source", lab.feedback("a"))
        lab.execute(command(1, "self", 2, "partial"))
        self.assertEqual(lab.indicators(D, D)["evaluatedKnowledge"], 0)
        self.assertEqual(lab.plan(**POLICY)["picks"][0]["reason"], "reported_gap")

    def test_oracles_fr_ar_and_closed_domains(self):
        rows = [
            (2, "مُسْتَطِيل", "correct"), (2, "مستطيل", "correct"),
            (2, "mustaṭīl", "correct"), (2, "مستطيل ou disque", None),
            (3, "centimètres carrés", "correct"), (3, "cm²", "correct"),
            (3, "cm² sauf si je change d’avis", None),
            (4, "A", "incorrect"), (4, "B", "correct"), (4, "A et B", None),
            (5, "XYP", "correct"), (5, "YXP", "correct"), (5, "XPY", "incorrect"),
            (5, "XXP", None), (6, "Polygones", "correct"), (6, "Polygones ?", None),
            (7, "Je multiplie seulement", "not_evaluated"), (7, "oui et non", "not_evaluated"),
            (8, "2×3=6 cm²", "correct"), (8, "3×2=5 cm²", "incorrect"),
            (8, "3×2=6 cm² et non 6 cm²", None), (8, "6", None),
        ]
        for index, (n, text, result) in enumerate(rows):
            expected = ("abstain", "unlisted_or_ambiguous") if result is None else (
                "comparison" if n == 7 else "rule", result)
            with self.subTest(family=n, case=index):
                self.assertEqual(answer(self.lab, n, text, str(index)), expected)
        self.assertEqual(self.lab.indicators(D, D)["byKnowledge"]["application"]
                         ["byCondition"]["application"], {"correct": 1, "evaluated": 1})

    def test_r3_is_inert_even_after_sync(self):
        lab = self.lab
        answer(lab, 7, "Je multiplie.")
        self.assertEqual(len(lab.feedback("a")["criteria"]), 3)
        self.assertEqual(lab.execute(command(7, "r3", 3)), ("disabled", "unavailable"))
        self.assertEqual(lab.observations(D, D)[0]["method"], "comparison")
        self.assertTrue(lab.observations(D, D)[0]["local"])
        self.assertNotIn("multiplie", str(lab.reconcile()))
        self.assertFalse(lab.observations(D, D)[0]["local"])
        self.assertEqual(lab.reconcile(), [])
        self.assertEqual(lab.indicators(D, D)["evaluatedKnowledge"], 0)

    def test_binding_and_rights(self):
        lab = self.lab
        start = command(2, "start", 0)
        for change in (dict(account="demo"), dict(expected=False), dict(item="invalid"),
                       dict(schema="ilm.practice/2"), dict(answer="secret")):
            with self.assertRaises(ValueError):
                lab.execute(dict(start, **change))
        with self.assertRaises(ValueError):
            parse('{"expected":0,"expected":1}')
        lab.execute(start)
        for cmd in (command(1, "reveal", 1), command(2, "hint", 1, lane="free"),
                    command(2, "hint", 0), command(2, "correct", 1)):
            with self.assertRaises(ValueError):
                lab.execute(cmd)
        lab.rights = ("read",)
        with self.assertRaises(ValueError):
            lab.execute(start)
        lab.account = "other"
        for fn in (lab.history, lab.reconcile, lab.overview, lambda: lab.execute(start)):
            with self.assertRaises(ValueError):
                fn()
        lab.account, lab.rights = "demo", ("write",)
        with self.assertRaises(ValueError):
            lab.prompt(start["item"])

    def test_pu2_targeted_refusal(self):
        lab = self.lab
        answer(lab, 3, "cm²")
        answer(lab, 4, "B", "b")
        key = token(CATALOG[2])
        self.assertEqual(lab.prompt(key)["dependencies"][0]["reference"], "unspecified")
        self.assertEqual(lab.feedback("a")["origin"], "derived_from_teaching")
        original = lab.parents["rectangle"]
        for change in [dict(status="withdrawn", epoch=2), dict(version=2), dict(epoch=2),
                       dict(revision=True), dict(extra=1), dict(voice="ai"), dict(account="x"),
                       dict(reference="verified"), dict(status="ambiguous")]:
            lab.parents["rectangle"] = dict(original, **change)
            with self.assertRaises(ValueError):
                lab.feedback("a")
            with self.assertRaises(ValueError):
                lab.execute(command(3, "start", 0, attempt="c"))
            self.assertEqual(lab.history()["a"], {"state": "suspended"})
            self.assertNotIn("aire", lab.overview()["blocks"])
            self.assertEqual(lab.indicators(D, D)["evaluatedKnowledge"], 1)
            self.assertTrue(lab.plan(**POLICY)["partial"])
        self.assertEqual([x[1] for x in lab.reconcile()], ["held"] * 3 + ["accepted"] * 3)
        lab.parents["rectangle"] = original
        del lab.parents["aire"]
        self.assertNotIn("aire", lab.overview()["blocks"])
        truncated = deepcopy(CATALOG[2])
        truncated["dependencies"].pop()
        with self.assertRaises(ValueError):
            lab.publish([truncated])

    def test_p2_and_i2(self):
        lab = self.lab
        self.assertEqual(lab.indicators(D, D)["evaluatedKnowledge"], 0)
        play(lab, 1, ["read"], "read", "free")
        answer(lab, 2, "مستطيل", "word")
        answer(lab, 3, "cm²", "surface", hint=True)
        answer(lab, 4, "A", "choice")
        lab.today += timedelta(days=3)
        plan = lab.plan(**POLICY)
        self.assertEqual([(x["knowledge"], x["intention"]) for x in plan["picks"]],
                         [("unité", "reinforce"), ("triangle", "reinforce"), ("mot", "consolidate"),
                          ("calcul", "discovery"), ("ordre", "discovery"),
                          ("branche", "discovery"), ("application", "discovery")])
        self.assertEqual(lab.plan(gap=4, capacity=1, target="mot")["status"], "no_candidate")
        self.assertEqual(len(lab.plan(gap=3, capacity=2)["picks"]), 2)
        stats = lab.indicators(D, D)
        self.assertEqual((stats["evaluatedKnowledge"], stats["availableKnowledge"]), (3, 7))
        self.assertEqual(stats["byKnowledge"]["mot"]["byCondition"]["recall"]["correct"], 1)
        self.assertEqual(stats["byKnowledge"]["triangle"]["byCondition"]["recognition"]["correct"], 0)
        self.assertNotIn("recall", stats["byKnowledge"]["unité"]["byCondition"])
        self.assertEqual(lab.indicators(lab.today, lab.today)["evaluatedKnowledge"], 0)

    def test_recognition_repeat_and_dispute(self):
        lab = self.lab
        answer(lab, 4, "B")
        lab.execute(command(4, "difficulty", 3, "hard"))
        self.assertEqual(lab.plan(**POLICY)["picks"][0]["reason"], "reported_difficulty")
        answer(lab, 4, "B", "second")
        self.assertTrue(lab.observations(D, D)[1]["repeat"])
        lab.execute(command(4, "dispute", 4))
        self.assertEqual(lab.observations(D, D), [])
        self.assertEqual(lab.plan(**POLICY, target="triangle")["picks"], [])
        self.assertIn("arbre", lab.overview()["blocks"])

    def test_late_correction_and_version(self):
        lab = self.lab
        play(lab, 2, ["start", ("submit", "مستطيل")])
        self.assertEqual(lab.indicators(D, D)["evaluatedKnowledge"], 0)
        lab.today += timedelta(days=1)
        late = command(2, "correct", 2)
        self.assertEqual(lab.execute(late), ("rule", "correct"))
        self.assertEqual(lab.execute(late), "duplicate")
        self.assertEqual(len(lab.observations(D, D)), 1)
        self.assertEqual(lab.observations(lab.today, lab.today), [])
        play(lab, 2, ["start", ("submit", "مستطيل")], "other")
        lab.publish([REVISED])
        with self.assertRaises(ValueError):
            lab.execute(command(2, "correct", 2, attempt="other"))
        self.assertEqual(lab.observations(D, lab.today), [])
        self.assertEqual(lab.plan(**POLICY)["picks"][0]["intention"], "discovery")
        self.assertEqual(lab._events()[1]["value"], "مستطيل")

    def test_free_guide_and_paused_review(self):
        lab = self.lab
        picks = lab.plan(**POLICY)
        lab.freeze("plan", token(picks), **POLICY)
        self.assertEqual(lab.freeze("plan", token(picks), **POLICY), "duplicate")
        play(lab, 2, ["start", ("draft", "مس"), "defer"], "active", "review")
        play(lab, 1, ["start", "defer"])
        play(lab, 4, ["read"], "read", "free")
        self.assertEqual(lab.resume("guide")[0]["block"], "aire")
        self.assertEqual(lab.resume("review")[0]["draft"], "مس")
        lab.execute(command(2, "resume", 3, attempt="active", lane="review"))
        self.assertEqual(lab.indicators(D, D)["evaluatedKnowledge"], 0)
        del lab.parents["lexique"]
        self.assertEqual(lab.resume("review"), [])
        self.assertEqual(lab.continue_plan("plan")["picks"][1], {"state": "suspended"})
        self.assertEqual(len(lab.continue_plan("plan")["picks"]), len(picks["picks"]))
        lab.parents.clear()
        self.assertEqual(lab.plan(**POLICY)["status"], "unavailable")
        lab.publish([])
        self.assertEqual(lab.plan(**POLICY)["status"], "empty")


    def test_local_persistence_failure_and_conflicting_writer(self):
        lab = self.lab
        lab.db.execute("PRAGMA query_only=ON")
        with self.assertRaises(sqlite3.OperationalError):
            lab.execute(command(2, "start", 0))
        self.assertEqual(lab.history(), {})
        lab.db.execute("PRAGMA query_only=OFF")
        with tempfile.TemporaryDirectory() as folder:
            filename = str(Path(folder) / "writers.db")
            first, second = open_local(filename), open_local(filename)
            try:
                first.execute(command(2, "start", 0))
                second.execute(command(2, "submit", 1, "مستطيل"))
                with self.assertRaisesRegex(ValueError, "conflict"):
                    first.execute(dict(command(2, "submit", 1, "non"), operation="parallel"))
                self.assertEqual(first.history()["a"]["events"][1]["value"], "مستطيل")
            finally:
                first.db.close()
                second.db.close()

    def test_new_corpus_and_local_scope(self):
        lab = self.lab
        lab.publish([CATALOG[3]])
        answer(lab, 4, "B")
        old = lab.indicators(D, D)
        lab.publish(CATALOG)
        new = lab.indicators(D, D)
        self.assertEqual([x["availableKnowledge"] for x in (old, new)], [1, 7])
        self.assertEqual([x["evaluatedKnowledge"] for x in (old, new)], [1, 1])
        with self.assertRaises(ValueError):
            lab.publish([dict(CATALOG[3], prepared=False)])
        lab.rights = "unread"
        with self.assertRaises(ValueError):
            lab.history()

    def test_self_report_is_not_measured_understanding(self):
        lab = self.lab
        answer(lab, 7, "Je multiplie.")
        lab.execute(command(7, "self", 3, "matched"))
        self.assertEqual(lab.plan(**POLICY, target="calcul")["status"], "no_candidate")
        lab.today += timedelta(days=4)
        picks = lab.plan(**POLICY, target="calcul")["picks"]
        self.assertEqual(picks[0]["reason"], "interval_self_report")
        self.assertEqual(lab.indicators(D, D)["evaluatedKnowledge"], 0)

    def test_restart_requires_current_authority(self):
        with tempfile.TemporaryDirectory() as folder:
            filename = str(Path(folder) / "revoked.db")
            before = open_local(filename)
            answer(before, 3, "cm²")
            answer(before, 2, "مستطيل", "word")
            answer(before, 4, "B", "choice")
            snapshot = before.plan(**POLICY)
            before.freeze("review", token(snapshot), **POLICY)
            before.parents["rectangle"].update(status="withdrawn", epoch=2)
            before.publish([x for x in CATALOG if x["family"] != "FE-02"] + [REVISED])
            current = deepcopy(before.parents)
            before.db.close()
            for settings in ({}, dict(current_parents=current), dict(current_items=CATALOG)):
                with self.assertRaisesRegex(ValueError, "current authority"):
                    Lab(filename, **settings)
            current_items = [x for x in CATALOG if x["family"] != "FE-02"] + [REVISED]
            for status in ("withdrawn", "available"):
                current["rectangle"]["status"] = status  # époque 2 même après réouverture
                after = Lab(filename, current_parents=current, current_items=current_items)
                try:
                    self.assertEqual(after.history()["a"], {"state": "suspended"})
                    self.assertEqual(after.history()["word"], {"state": "suspended"})
                    self.assertNotIn("aire", after.overview()["blocks"])
                    self.assertEqual(after.indicators(D, D)["evaluatedKnowledge"], 1)
                    self.assertTrue(after.continue_plan("review")["partial"])
                    self.assertEqual(after.plan(**POLICY, target="mot")["picks"][0]
                                     ["intention"], "discovery")
                    self.assertEqual(after._events()[1]["value"], "cm²")
                finally:
                    after.db.close()

    def test_crash_and_retry(self):
        with tempfile.TemporaryDirectory() as folder:
            filename = str(Path(folder) / "local.db")
            code = """
import os, sys
from test_study import *
lab = open_local(sys.argv[1])
play(lab, 3, ['start', ('submit', 'cm²')])
lab.db.execute('BEGIN IMMEDIATE')
lab.db.execute("INSERT INTO receipts VALUES('a-0')")
os._exit(17)
"""
            run = subprocess.run([sys.executable, "-c", code, filename])
            self.assertEqual(run.returncode, 17)
            lab = open_local(filename)
            try:
                self.assertEqual(lab.resume("guide")[0]["state"], "submit")
                self.assertEqual(lab.execute(command(3, "submit", 1, "cm²")), "duplicate")
                with self.assertRaises(ValueError):
                    lab.execute(command(3, "submit", 1, "cm"))
                lab.execute(command(3, "correct", 2))
                self.assertEqual(len(lab.reconcile()), 3)
                self.assertEqual(len(lab.observations(D, D)), 1)
            finally:
                lab.db.close()


if __name__ == "__main__":
    unittest.main()
