import asyncio
from contextlib import closing
import json
import logging
from pathlib import Path
import tempfile
import subprocess
import sys
import unittest

import httpx
import demo
import pipeline as p
from gateway import Lab, INDEX, ROOT
from corpus import sha

logging.disable(logging.CRITICAL)


class HTTP(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.root = Path(tempfile.mkdtemp(prefix="ilm-test-"))

    async def test_real_http_auth_discovery_expiry_origin(self):
        async with demo.services(self.root) as (_, lab):
            good = lab.issue("dot", INDEX)
            expired = lab.issue("expired", INDEX, lifetime=-1)
            async with httpx.AsyncClient(trust_env=False) as http:
                for token in ("bad", expired):
                    r = await http.post(
                        lab.url, headers={"Authorization": "Bearer " + token}
                    )
                    self.assertEqual(r.status_code, 401)
                    self.assertIn("resource_metadata", r.headers["www-authenticate"])
                info = (
                    await http.get(
                        lab.url.replace(
                            "/mcp", "/.well-known/oauth-protected-resource/mcp"
                        )
                    )
                ).json()
                self.assertEqual(info["resource"], lab.url)
                self.assertIn("ilm.demo", info["scopes_supported"])
                r = await http.post(
                    lab.url,
                    json={},
                    headers={
                        "Authorization": "Bearer " + good,
                        "Origin": "https://other.invalid",
                    },
                )
                self.assertEqual(r.status_code, 403)
            async with demo.client(lab.url, good) as client:
                tools = (await client.list_tools()).tools
                self.assertEqual(
                    {t.name for t in tools}, {"ilm_upload", "ilm_status", "ilm_commit"}
                )
                self.assertTrue(
                    all(
                        t.annotations and not t.annotations.openWorldHint for t in tools
                    )
                )

    async def test_scope_revocation_mismatches_and_audit(self):
        async with demo.services(self.root) as (_, lab):
            key = "planned"
            token = lab.issue("writer", [key])
            lines = (ROOT / "planned.txt").read_text().split("\n")
            async with demo.client(lab.url, token) as c:

                async def upload(start, batch):
                    return (
                        await demo.call(
                            c, "ilm_upload", resource=key, start=start, lines=batch
                        )
                    )["state"]

                self.assertEqual(
                    (await demo.call(c, "ilm_status", resource="extra"))["state"],
                    "denied",
                )
                self.assertEqual(await upload(2, lines[2:]), "verified")
                self.assertEqual(await upload(2, lines[2:]), "verified")
                self.assertEqual(await upload(0, ["CANARY-private"]), "mismatch")
                self.assertEqual(
                    await upload(1, [lines[1].replace("ُ", "")]), "mismatch"
                )
                self.assertEqual(
                    (await demo.call(c, "ilm_commit", resource=key))["state"],
                    "incomplete",
                )
                self.assertEqual(await upload(0, lines[:2]), "verified")
                lab.revoke("writer", key, "commit")
                self.assertEqual(
                    (await demo.call(c, "ilm_commit", resource=key))["state"], "denied"
                )
                lab.revoke("writer", key, "upload")
                self.assertEqual(await upload(0, lines), "denied")
                self.assertEqual(
                    (await demo.call(c, "ilm_status", resource=key))["received"], 4
                )
            with closing(p.connect(lab.db)) as db:
                audit = str([dict(r) for r in db.execute("SELECT * FROM audit")])
                self.assertEqual(p.one(db, "SELECT count(*) FROM jobs")[0], 0)
                for marker in ["CANARY", token, "rectangle", "مُسْتَطِيل"]:
                    self.assertNotIn(marker, audit)

    async def test_long_short_and_replay(self):
        await demo.demo(self.root)
        for key in INDEX:
            self.assertEqual(
                (self.root / (key + ".txt")).read_bytes(),
                (ROOT / (key + ".txt")).read_bytes(),
            )
            snap = json.loads((self.root / (key + ".json")).read_text())
            self.assertEqual(snap["source_sha256"], INDEX[key]["hash"])
            self.assertEqual(snap["excluded_transport_lines"], INDEX[key]["lines"] - 4)
            graphic = snap["supports"]["graphic"]["parts"][0]
            self.assertEqual(len(graphic["provenance"]["dependencies"]), 2)
            self.assertIn("même unité", graphic["result"]["body"]["visible_condition"])
            self.assertNotIn("Repère technique", json.dumps(snap, ensure_ascii=False))
            self.assertEqual(snap["states"]["course"]["gap"], "deferred")
            self.assertIn(
                "Le terme" if key == "extra" else "Le mot",
                snap["supports"]["vocabulary"]["parts"][0]["result"]["body"][
                    "occurrence"
                ],
            )
        with closing(p.connect(self.root / "intake.sqlite")) as db:
            self.assertEqual(p.one(db, "SELECT count(*) FROM jobs")[0], 2)
            self.assertEqual(
                p.one(db, "SELECT counter FROM modules WHERE id='M'")[0], 3
            )

    async def test_process_crash_after_effect_and_http_replay(self):
        # Abrupt process exit after a durable synthetic send, before receipt.
        code = """
import os,sys
from gateway import Lab,INDEX,ROOT
import pipeline as p
lab=Lab(sys.argv[1],12345)
token=lab.issue("dot",INDEX)
lab.handle(token,"upload","planned",0,(ROOT/"planned.txt").read_text().splitlines())
def crash(work):
    i=p.reserve(work,"area","correction",2,3)
    assert p.send(work,i)=="uncertain"
    os._exit(77)
p.produce=crash
lab.handle(token,"commit","planned")
"""
        result = await asyncio.to_thread(
            subprocess.run,
            [sys.executable, "-c", code, str(self.root)],
            cwd=Path(__file__).parent,
            timeout=20,
        )
        self.assertEqual(result.returncode, 77)
        async with demo.services(self.root) as (url, lab):
            token = lab.issue("dot", INDEX)
            async with demo.client(url) as g, demo.client(lab.url, token) as c:
                self.assertEqual(
                    (await demo.call(c, "ilm_status", resource="planned"))["state"],
                    "running",
                )
                report = await demo.dot(g, c, "planned")
                self.assertEqual(report["receipt"]["state"], "duplicate")
                self.assertEqual(report["status"]["state"], "done")
            with closing(p.connect(lab.job_path(1))) as db:
                self.assertEqual(p.one(db, "SELECT count(*) FROM effects")[0], 15)
                self.assertEqual(p.budget(db)["actual"], 30)

    async def test_commit_race(self):
        async with demo.services(self.root) as (url, lab):
            token = lab.issue("dot", INDEX)
            async with (
                demo.client(url) as g,
                demo.client(lab.url, token) as a,
                demo.client(lab.url, token) as b,
            ):
                reply = await demo.call(
                    g, "get_meeting_transcript", resource="planned", cursor=0
                )
                await demo.call(
                    a, "ilm_upload", resource="planned", start=0, lines=reply["lines"]
                )
                pair = await asyncio.gather(
                    *(demo.call(c, "ilm_commit", resource="planned") for c in (a, b))
                )
                self.assertCountEqual(
                    [r["state"] for r in pair], ["queued", "duplicate"]
                )
            with closing(p.connect(lab.job_path(1))) as db:
                self.assertEqual(p.one(db, "SELECT count(*) FROM effects")[0], 15)


class Contract(unittest.TestCase):
    def setUp(self):
        self.lab = Lab(Path(tempfile.mkdtemp()), 12345)
        token = self.lab.issue("dot", INDEX)
        lines = (ROOT / "planned.txt").read_text().split("\n")
        self.lab.handle(token, "upload", "planned", 0, lines)
        with closing(p.connect(self.lab.db)) as db, p.tx(db):
            self.lab.action(db, "dot", "commit", "planned", 0, None)
            db.execute("UPDATE jobs SET state='running',draft=0")
            job = dict(
                p.one(db, "SELECT i.*,j.owner FROM inbox i JOIN jobs j ON i.id=j.id")
            )
        self.db = p.connect(self.lab.job_path(1))
        self.addCleanup(self.db.close)
        p.bind(self.db, {**job, "gate": str(self.lab.db)})

    def test_no_replay_without_receipt(self):
        i = p.reserve(self.db, "area", "correction", 2, 3)
        p.send(self.db, i, lost=True)
        self.assertFalse(p.resume_local(self.db))
        self.assertEqual(p.budget(self.db)["held"], 3)
        self.assertEqual(p.one(self.db, "SELECT count(*) FROM effects")[0], 0)

    def test_graphic_and_multi_parent_invalidation(self):
        db = self.db
        p.produce(db)
        db.execute("UPDATE contracts SET version=2 WHERE kind='vocabulary'")
        snap = p.publish(db)
        self.assertNotIn("graphic", snap["supports"])
        self.assertEqual(snap["states"]["graphic"]["area"], "deferred")
        self.assertEqual(snap["states"]["vocabulary"]["word"], "not_run")
        self.assertEqual(snap["states"]["graphic"]["report"], "not_relevant")

        def strip(raw):
            value = json.loads(raw)
            del value["result"]["body"]["visible_condition"]
            return json.dumps(value)

        p.produce(db, faults={("area", "graphic"): strip})
        self.assertEqual(p.publish(db)["states"]["graphic"]["area"], "failed")
        self.assertEqual(p.one(db, "SELECT count(*) FROM effects")[0], 17)
        p.produce(db, retry=[("area", "graphic")])
        self.assertEqual(p.one(db, "SELECT count(*) FROM effects")[0], 18)
        self.assertEqual(p.publish(db)["states"]["graphic"]["area"], "available")

    def test_refusal_without_any_available_part(self):
        p.produce(
            self.db,
            faults={("area", "exercise"): lambda r: r.replace("end_turn", "refusal")},
        )
        snap = p.publish(self.db)
        self.assertNotIn("exercise", snap["supports"])
        self.assertEqual(snap["states"]["exercise"]["area"], "refused")
        self.assertNotIn("carnet", str(snap).lower())
        self.assertIn("knowledge", snap["supports"])

    def test_revoke_after_dispatch(self):
        a, b = [p.reserve(self.db, u, "correction", 1, 2) for u in ["area", "word"]]
        p.send(self.db, a)
        self.lab.revoke("dot", "planned", "commit")
        self.assertEqual(p.send(self.db, b), "not_sent")
        self.assertEqual(p.receive(self.db, a, 1), "late")
        with self.assertRaises(PermissionError):
            p.publish(self.db)

    def test_draft_change_before_dispatch(self):
        i = p.reserve(self.db, "word", "correction", 1, 2)
        with closing(p.connect(self.lab.db)) as db:
            db.execute("UPDATE courses SET draft=1")
        self.assertEqual(p.send(self.db, i), "not_sent")
        self.assertEqual(p.budget(self.db)["actual"], 0)

    def test_original_cannot_be_overwritten(self):
        import sqlite3

        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE original SET body='replacement'")
        self.assertEqual(
            sha(json.loads(p.one(self.db, "SELECT body FROM original")[0])["text"]),
            INDEX["planned"]["hash"],
        )
