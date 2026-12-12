"""One private destination. No Firestore or bucket writes, no changes to IAM or CI."""

import base64
import gzip
import json
import re
import sys
import time
from pathlib import Path
import httpx
from firebase_read import PROJECT, Source, metadata, session
from vault import BASE, Vault, check, get, private_bytes, raw, restore, sha, write_once

HOST = "https://firebasehosting.googleapis.com/v1beta1/"
SITE = "sites/" + PROJECT
PUBLIC = "https://" + PROJECT + ".web.app"
LIVE = SITE + "/channels/live"
VERSION = SITE + "/versions/"


def name(value):
    check(re.fullmatch(re.escape(VERSION) + r"[A-Za-z0-9_-]+", value))
    return value


def fingerprint(db):
    records = list(
        db.execute(
            "SELECT path,sha FROM restored WHERE path LIKE 'documents/%' OR path LIKE 'missing/%' ORDER BY path"
        )
    )
    objects = json.loads(get(db, "inventory"))
    return dict(
        records=len(records),
        documents=sha(raw(records)),
        count=len(objects),
        objects=sha(raw(sorted(objects, key=lambda x: (x["name"], x["generation"])))),
    )


def prepare(root):
    # Local operator only. Pin the owner-provided private site, without its credentials.
    from package_v1 import snapshot
    from reconcile import verify

    check(root.name == ".ilm-d064" and root.parent.joinpath("ready").is_file())
    check((root / "session").is_file() and (root / "fallback").is_file())
    policy = json.loads(private_bytes(Path.home() / ".ilm-next/policy.json"))
    origin = policy["origin"]
    db = restore(snapshot())
    check(json.loads(get(db, "source"))["project"] == PROJECT)
    stats = verify(snapshot())
    baseline = fingerprint(db)
    check(stats["documents"] <= baseline["records"])
    db.close()
    write_once(
        root / "target",
        raw(
            {
                "origin": origin,
                "snapshot": baseline,
                "project": PROJECT,
                "expires": int(time.time()) + 900,
            }
        ),
    )


def target():
    data = json.loads(private_bytes(BASE / "target"))
    check(
        re.fullmatch(r"https://[a-z0-9-]+\.[a-z0-9-]+\.chatgpt\.site", data["origin"])
    )
    check(time.time() < data["expires"] and data["project"] == PROJECT)
    return data


def reconcile(bucket, phase):
    expect = target()["snapshot"]
    limits = dict(
        project=PROJECT,
        bucket=bucket,
        extra_cost=0,
        reads=1600,
        fire_bytes=80 * 1024**2,
        list=2,
        get=0,
        bytes=0,
        expires=time.time() + 750,
    )
    src = Source(bucket, limits)
    try:
        inventory = src.objects()
        src.v = Vault("v1")
        src.walk()
        check(inventory == src.objects())
        src.v.save("inventory", raw(list(inventory.values())))
        src.v.save("readTime", raw(src.stamp))
        db = restore(src.v.finish())
        observed = fingerprint(db)
        db.close()
        print(
            "Documents",
            observed["records"],
            "objets",
            observed["count"],
            "concordance",
            observed == expect,
            flush=True,
        )
        check(observed == expect)
        write_once(
            BASE / (phase + "-ok"), raw({"snapshot": observed, "started": src.start})
        )
    finally:
        src.client.close()


def build(origin):
    js = (
        Path(__file__)
        .with_name("bridge.js")
        .read_text()
        .replace("__PRIVATE_SITE__", origin)
    )
    digest = base64.b64encode(bytes.fromhex(sha(js.encode()))).decode()
    csp = (
        "default-src 'none'; script-src 'sha256-"
        + digest
        + "'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"
    )
    html = (
        '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><title>Ilm</title><p><a rel="noreferrer" href="'
        + origin
        + '/">Ouvrir ma bibliothèque privée</a></p><script>'
        + js
        + "</script></html>"
    )
    sw = 'self.addEventListener("install",e=>e.waitUntil(self.skipWaiting()));self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));'
    files = {"/index.html": html.encode(), "/sw.js": sw.encode()}
    headers = {
        "Cache-Control": "no-store, max-age=0",
        "Content-Security-Policy": csp,
        "Referrer-Policy": "no-referrer",
        "X-Robots-Tag": "noindex, nofollow",
        "X-Content-Type-Options": "nosniff",
    }
    return files, {
        "headers": [{"glob": "**", "headers": headers}],
        "rewrites": [{"glob": "**", "path": "/index.html"}],
    }


class Hosting:
    def __init__(self):
        self.c = httpx.Client(
            headers={
                "Authorization": "Bearer " + session(),
                "X-Goog-User-Project": PROJECT,
            },
            timeout=35,
            follow_redirects=False,
        )

    def call(self, path, method="GET", **opts):
        check(path.startswith(SITE + "/"))
        return self.c.request(method, HOST + path, **opts).raise_for_status().json()

    def current(self):
        channel = self.call(LIVE)
        check(channel["name"] == LIVE and not channel.get("expireTime"))
        check(channel.get("url") == PUBLIC)
        return name(channel["release"]["version"]["name"]), channel

    def manifest(self, v):
        meta = self.call(name(v))
        check(meta["name"] == v and meta["status"] == "FINALIZED")
        files = {}
        cursor = ""
        while True:
            res = self.call(
                v + "/files", params={"pageSize": 1000, "pageToken": cursor}
            )
            for row in res["files"]:
                check(row["path"] not in files and row["status"] == "ACTIVE")
                files[row["path"]] = row["hash"]
            cursor = res.get("nextPageToken")
            if not cursor:
                break
        check(
            ("fileCount" not in meta or len(files) == int(meta["fileCount"]))
            and "/index.html" in files
            and "/sw.js" in files
        )
        return dict(version=v, files=files, config=meta["config"])

    def inspect(self):
        version, channel = self.current()
        prior = self.manifest(version)
        print(
            "Hosting",
            len(prior["files"]),
            "fichiers, rétention",
            channel.get("retainedReleaseCount", "défaut"),
            flush=True,
        )
        check(int(channel.get("retainedReleaseCount", 10)) >= 2)
        check(len(prior["files"]) > 2)
        vault = Vault("v1")
        vault.save("hosting", raw(prior))
        vault.save("live", raw(channel))
        root = vault.finish()
        db = restore(root)
        check(get(db, "hosting") == raw(prior))
        db.close()
        write_once(
            BASE / "fallback",
            raw({"version": version, "digest": sha(raw(prior)), "root": root.name}),
        )
        print("Dernière version relue et manifeste restauré.")

    def release(self, v, previous):
        check(self.current()[0] == previous)
        res = self.call(
            SITE + "/releases",
            "POST",
            params={"versionName": name(v)},
            json={"message": "Ilm D064"},
        )
        check(res["version"]["name"] == v)

    def rollback(self):
        prev = json.loads(private_bytes(BASE / "fallback"))
        expected = private_bytes(BASE / "candidate").decode()
        check(sha(raw(self.manifest(prev["version"]))) == prev["digest"])
        self.release(prev["version"], expected)
        check(self.current()[0] == prev["version"])
        print("Version précédente rétablie.")

    def publish(self):
        plan = target()

        def fresh():
            proof = json.loads(private_bytes(BASE / "reconcile-ok"))
            check(
                proof["snapshot"] == plan["snapshot"]
                and time.time() - proof["started"] < 600
            )
            check(
                private_bytes(BASE / "publish-authorized") == raw(plan)
                and plan == target()
            )

        fresh()
        prior = json.loads(private_bytes(BASE / "fallback"))
        backup = json.loads(private_bytes(BASE / "hosting-backup"))
        check(backup["digest"] == prior["digest"])
        restored = restore(BASE / backup["root"])
        payload = get(restored, "hosting")
        check(sha(payload) == prior["digest"])
        for path, digest in json.loads(payload)["files"].items():
            check(sha(get(restored, "gzip" + path)) == digest)
        restored.close()
        old, channel = self.current()
        check(
            old == prior["version"] and sha(raw(self.manifest(old))) == prior["digest"]
        )
        check(int(channel.get("retainedReleaseCount", 10)) >= 2)
        files, config = build(plan["origin"])
        bodies = {k: gzip.compress(v, mtime=0) for k, v in files.items()}
        hashes = {k: sha(v) for k, v in bodies.items()}
        check(sum(map(len, bodies.values())) < 4096)
        # Hosting may finish before reporting aggregate fileCount. Resume only
        # our exact finalized candidate if the old release is still current.
        if (BASE / "candidate").is_file():
            candidate = name(private_bytes(BASE / "candidate").decode())
            check(candidate != old and not (BASE / "release-requested").exists())
        else:
            write_once(BASE / "started-publish", raw(time.time()))
            candidate = name(
                self.call(SITE + "/versions", "POST", json={"config": config})["name"]
            )
            check(candidate != old)
            write_once(BASE / "candidate", candidate.encode())
            res = self.call(
                candidate + ":populateFiles", "POST", json={"files": hashes}
            )
            for h in res.get("uploadRequiredHashes", []):
                check(h in hashes.values())
                url = res["uploadUrl"]
                check(
                    url
                    == "https://upload-firebasehosting.googleapis.com/upload/"
                    + candidate
                    + "/files"
                )
                self.c.post(
                    url + "/" + h,
                    content=next(v for k, v in bodies.items() if hashes[k] == h),
                    headers={"Content-Type": "application/octet-stream"},
                ).raise_for_status()
            self.call(
                candidate,
                "PATCH",
                params={"updateMask": "status"},
                json={"status": "FINALIZED"},
            )
        proposed = self.manifest(candidate)
        # Hosting automatically includes the site's two reserved init endpoints.
        # Verify their original hashes in addition to the two uploaded files.
        reserved = {
            path: json.loads(payload)["files"][path]
            for path in ("/__/firebase/init.js", "/__/firebase/init.json")
        }
        check(proposed["files"] == {**hashes, **reserved})
        remote_config = proposed["config"]
        check(
            remote_config.get("rewrites") == config["rewrites"]
            and not remote_config.get("redirects")
        )
        check(remote_config.get("headers") == config["headers"])
        fresh()
        write_once(BASE / "release-requested", raw(time.time()))
        self.release(candidate, old)
        for wait in (2, 5, 10, 20, 30):
            time.sleep(wait)
            try:
                if self.current()[0] != candidate:
                    continue
                with httpx.Client(timeout=12) as guest:
                    for p in ("/", "/cours", "/revision", "/sw.js"):
                        r = guest.get(
                            PUBLIC + p,
                            params={"v": str(int(time.time()))},
                            headers={"Cache-Control": "no-cache"},
                        )
                        check(
                            r.status_code == 200
                            and r.content
                            == files["/sw.js" if p == "/sw.js" else "/index.html"]
                        )
                        check(
                            "no-store" in r.headers.get("cache-control", "")
                            and r.headers.get("referrer-policy") == "no-referrer"
                        )
                check(sha(raw(self.manifest(old))) == prior["digest"])
                write_once(
                    BASE / "live-ok",
                    raw({"prior": old, "current": candidate, "time": time.time()}),
                )
                print("Bascule confirmée, ancienne version conservée.")
                return
            except (ValueError, httpx.HTTPError):
                continue
        self.rollback()
        raise ValueError()


if __name__ == "__main__":
    try:
        phase = sys.argv[1]
        if phase == "prepare":
            prepare(Path(sys.argv[2]))
        elif phase in ("reconcile", "verify"):
            bucket, missing = metadata()
            check(not missing)
            reconcile(bucket, phase)
        else:
            api = Hosting()
            {"inspect": api.inspect, "publish": api.publish, "rollback": api.rollback}[
                phase
            ]()
    except Exception as error:
        import traceback

        code = (
            error.response.status_code
            if isinstance(error, httpx.HTTPStatusError)
            else 0
        )
        if isinstance(error, httpx.HTTPStatusError):
            try:
                info = error.response.json()["error"]
                reason = [
                    d.get("reason")
                    for d in info.get("details", [])
                    if re.fullmatch(r"[A-Z_]{1,60}", d.get("reason", ""))
                ]
                print("API", reason)
            except Exception:
                pass
        lines = [
            f.lineno
            for f in traceback.extract_tb(error.__traceback__)
            if f.filename == __file__
        ]
        print("Contrôle interrompu", type(error).__name__, code, lines)
        sys.exit(1)
