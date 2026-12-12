"""One project, one user. Only documented read operations. No ADC fallback or writes."""

import datetime as dt
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path
from urllib.parse import quote

import httpx
from mapping import inspect_archive
from usage import recent, usage
from vault import BASE, Vault, check, get, private_bytes, raw, restore

ROOT = Path(__file__).resolve().parents[2]
PROJECT = json.loads((ROOT / ".firebaserc").read_text())["projects"]["default"]
check(re.fullmatch(r"[a-z][a-z0-9-]{4,29}", PROJECT))
DATABASE = f"projects/{PROJECT}/databases/(default)"
FIRE = "https://firestore.googleapis.com/v1/" + DATABASE
GCS = "https://storage.googleapis.com/storage/v1/b/"
OWNER = re.findall(
    r'request.auth.uid == "([^"]+)"', (ROOT / "firestore.rules").read_text()
)
check(
    len(OWNER) == 1
    and (ROOT / "storage.rules").read_text().count('"' + OWNER[0] + '"') == 1
)


def q(s):
    check(isinstance(s, str) and s not in ("", ".", "..") and "\0" not in s)
    return quote(s, safe="")


def session():
    # Only the temporary session initiated for this operation. No account listing.
    path = private_bytes(BASE / "session").decode().strip()
    check(re.fullmatch(r"/dev/shm/ilm-reprise\.[a-zA-Z0-9]{8}", path))
    check(Path(path).is_dir() and not Path(path).is_symlink())
    proc = subprocess.run(
        [
            "gcloud",
            "auth",
            "print-access-token",
            "--quiet",
            "--verbosity=error",
            "--project=" + PROJECT,
        ],
        check=False,
        capture_output=True,
        stdin=subprocess.DEVNULL,
        timeout=40,
        env={
            **os.environ,
            "CLOUDSDK_CONFIG": path,
            "CLOUDSDK_CORE_DISABLE_FILE_LOGGING": "true",
            "CLOUDSDK_CORE_DISABLE_USAGE_REPORTING": "true",
            "CLOUDSDK_CORE_DISABLE_PROMPTS": "true",
        },
    )
    check(proc.returncode == 0 and proc.stdout.strip())
    return proc.stdout.decode().strip()


def metadata():
    with httpx.Client(timeout=20, follow_redirects=False) as c:
        config = (
            c.get(f"https://{PROJECT}.web.app/__/firebase/init.json")
            .raise_for_status()
            .json()
        )
        check(config["projectId"] == PROJECT)
        bucket = config["storageBucket"]
        check(bucket in (PROJECT + ".firebasestorage.app", PROJECT + ".appspot.com"))
        c.headers["Authorization"] = "Bearer " + session()
        # IAM test only. Does not list documents, accounts, buckets or projects.
        perms = [
            "datastore.databases.getMetadata",
            "datastore.entities.get",
            "datastore.entities.list",
        ]
        url = (
            "https://cloudresourcemanager.googleapis.com/v1/projects/"
            + PROJECT
            + ":testIamPermissions"
        )
        r = c.post(url, json={"permissions": perms})
        check(r.status_code == 200)
        return bucket, sorted(set(perms) - set(r.json().get("permissions", [])))


class Source:
    def __init__(self, bucket, limits):
        check(
            limits["project"] == PROJECT
            and limits["bucket"] == bucket
            and limits["extra_cost"] == 0
        )
        self.limits = limits
        self.left = {
            k: limits[k] for k in ("reads", "fire_bytes", "list", "get", "bytes")
        }
        check(all(type(n) is int and n >= 0 for n in self.left.values()))
        self.client = httpx.Client(
            timeout=45,
            follow_redirects=False,
            headers={
                "Authorization": "Bearer " + session(),
                "Accept-Encoding": "identity",
            },
        )
        self.bucket = bucket
        self.start = time.time()
        self.stamp = (
            dt.datetime.fromtimestamp(self.start - 3, dt.UTC)
            .isoformat(timespec="microseconds")
            .replace("+00:00", "Z")
        )
        self.paths = set()

    def charge(self, kind, n=1):
        check(time.time() < min(self.start + 3000, self.limits["expires"]))
        check(self.left[kind] >= n)
        self.left[kind] -= n

    def bucket_access(self):
        # This is a Class B operation, only within a verified free allowance.
        perms = ["storage.objects.list", "storage.objects.get"]
        self.charge("get")
        answer = (
            self.client.get(
                GCS + q(self.bucket) + "/iam/testPermissions",
                params=[("permissions", value) for value in perms],
            )
            .raise_for_status()
            .json()
        )
        return sorted(set(perms) - set(answer.get("permissions", [])))

    def fire_request(self, method, url, **kwargs):
        # Keep a conservative headroom for the largest possible page.
        check(url.startswith(FIRE + "/documents"))
        check(self.left["fire_bytes"] >= 32 * 1024 * 1024)
        reply = self.client.request(method, url, **kwargs)
        self.charge("fire_bytes", len(reply.content) + 2048)
        return reply

    def walk(self, parent=()):
        check(len(parent) <= 200)
        root = FIRE + "/documents" + "".join("/" + q(s) for s in parent)
        cursor = ""
        ids = set()
        while True:
            self.charge("reads")
            res = (
                self.fire_request(
                    "POST",
                    root + ":listCollectionIds",
                    json={"readTime": self.stamp, "pageSize": 100, "pageToken": cursor},
                )
                .raise_for_status()
                .json()
            )
            ids.update(res.get("collectionIds", []))
            cursor = res.get("nextPageToken")
            if not cursor:
                break
        # A document can be missing while its subcollections remain.
        if not parent:
            ids.add("users")
        for group in sorted(ids):
            path = root + "/" + q(group)
            if not parent and group == "users":
                self.charge("reads")
                r = self.fire_request(
                    "GET", path + "/" + q(OWNER[0]), params={"readTime": self.stamp}
                )
                if r.status_code != 404:
                    user = r.raise_for_status().json()
                    check(user["name"] == DATABASE + "/documents/users/" + OWNER[0])
                    self.v.save("documents/users/" + OWNER[0], raw(user))
                self.walk(("users", OWNER[0]))
                continue
            cursor = ""
            while True:
                cap = min(10, self.left["reads"])
                check(cap > 0)
                self.charge("reads", cap)
                res = (
                    self.fire_request(
                        "GET",
                        path,
                        params={
                            "readTime": self.stamp,
                            "showMissing": "true",
                            "pageSize": cap,
                            "pageToken": cursor,
                        },
                    )
                    .raise_for_status()
                    .json()
                )
                rows = res.get("documents", [])
                self.left["reads"] += cap - max(1, len(rows))
                for doc in rows:
                    prefix = DATABASE + "/documents/"
                    check(doc["name"].startswith(prefix))
                    relative = doc["name"][len(prefix) :]
                    parts = tuple(relative.split("/"))
                    check(
                        parts[:-1] == parent + (group,) and relative not in self.paths
                    )
                    self.paths.add(relative)
                    key = "documents/" if "updateTime" in doc else "missing/"
                    self.v.save(key + relative, raw(doc))
                    self.walk(parts)
                cursor = res.get("nextPageToken")
                if not cursor:
                    break

    def objects(self):
        token = ""
        rows = {}
        while True:
            self.charge("list")
            data = (
                self.client.get(
                    GCS + q(self.bucket) + "/o",
                    params={
                        "versions": "true",
                        "projection": "noAcl",
                        "maxResults": 500,
                        "pageToken": token,
                    },
                )
                .raise_for_status()
                .json()
            )
            for item in data.get("items", []):
                ref = (item["name"], item["generation"])
                check(item["bucket"] == self.bucket and ref not in rows)
                rows[ref] = item
            token = data.get("nextPageToken")
            if not token:
                return rows

    def download(self, item):
        import base64

        import google_crc32c

        generation = item["generation"]
        size = int(item["size"])
        check(item["storageClass"] in ("STANDARD", "REGIONAL") and size >= 0)
        self.charge("get")
        self.charge("bytes", size)
        endpoint = GCS + q(self.bucket) + "/o/" + q(item["name"])
        # Keep the encoded bytes, never resolve tokenised download URLs.
        key = "objects/" + generation + "/" + item["name"]
        checksum = google_crc32c.Checksum()
        strong = hashlib.sha256()
        total = chunks = 0
        with self.client.stream(
            "GET",
            endpoint,
            params={
                "generation": generation,
                "ifGenerationMatch": generation,
                "alt": "media",
            },
            headers={
                "Accept-Encoding": "gzip"
                if item.get("contentEncoding") == "gzip"
                else "identity"
            },
        ) as res:
            res.raise_for_status()
            check(
                res.status_code == 200
                and res.headers.get("x-goog-generation") == generation
            )
            for block in res.iter_raw(chunk_size=512 * 1024):
                total += len(block)
                check(total <= size)
                checksum.update(block)
                strong.update(block)
                self.v.save(key + "/" + str(chunks), block)
                chunks += 1
        check(
            total == size
            and base64.b64encode(checksum.digest()).decode() == item["crc32c"]
        )
        self.v.save(
            key + "/meta",
            raw({"metadata": item, "sha": strong.hexdigest(), "chunks": chunks}),
        )

    def capture(self, *, documents_only=False):
        # A separate attachment pass never re-reads Firestore.
        objects_only = not documents_only and self.left["reads"] == 0
        try:
            if not documents_only:
                missing = self.bucket_access()
                check("storage.objects.list" not in missing)
            objects = {} if documents_only else self.objects()
            if not documents_only:
                # Old Regional is equivalent to Standard in a single region.
                # Compare the first inventory before resuming the interrupted file pass.
                for path in BASE.glob("v1-*/manifest"):
                    prior = restore(path.parent)
                    if prior.execute(
                        "SELECT 1 FROM restored WHERE path='inventory'"
                    ).fetchone():
                        check(
                            json.loads(get(prior, "inventory"))
                            == list(objects.values())
                        )
                    prior.close()
                inventory = Vault("v1")
                inventory.save("inventory", raw(list(objects.values())))
                inventory.save("as_of", raw(self.stamp))
                observed = restore(inventory.finish())
                check(json.loads(get(observed, "inventory")) == list(objects.values()))
                observed.close()
                print(
                    json.dumps(
                        {
                            "generations": len(objects),
                            "bytes": sum(int(i["size"]) for i in objects.values()),
                            "standard": sum(
                                i["storageClass"] == "STANDARD"
                                for i in objects.values()
                            ),
                        }
                    ),
                    flush=True,
                )
            check(
                len(objects) <= self.left["get"]
                and sum(int(o["size"]) for o in objects.values()) <= self.left["bytes"]
            )
            check(
                all(
                    o["storageClass"] in ("STANDARD", "REGIONAL")
                    for o in objects.values()
                )
            )
            # Encrypted files on disk and the isolated in-memory restoration
            # must both fit. Leave room for Firestore, metadata and the live app.
            reserve = sum(int(o["size"]) for o in objects.values()) * 2
            check(reserve < shutil.disk_usage(BASE).free)
            cgroup = Path("/sys/fs/cgroup")
            if (cgroup / "memory.max").is_file():
                capacity = (cgroup / "memory.max").read_text().strip()
                if capacity.isdigit():
                    check(
                        reserve
                        < int(capacity) - int((cgroup / "memory.current").read_text())
                    )
            self.v = Vault("v1")
            if not objects_only:
                self.walk()
            for item in objects.values():
                self.download(item)
            if not documents_only:
                check(objects == self.objects())
            self.v.save(
                "source",
                raw(
                    {
                        "project": PROJECT,
                        "owner": OWNER[0],
                        "readTime": self.stamp,
                        "bucket": self.bucket,
                        "versions": not documents_only,
                        "storage_checked": not documents_only,
                        "documents_checked": not objects_only,
                    }
                ),
            )
            root = self.v.finish()
        finally:
            self.client.close()
        db = restore(root)
        for path, blob in db.execute(
            "SELECT path,contents FROM restored WHERE path LIKE 'objects/%/meta'"
        ):
            data = json.loads(blob)
            digest = hashlib.sha256()
            n = 0
            for i in range(data["chunks"]):
                block = get(db, path[:-4] + str(i))
                digest.update(block)
                n += len(block)
            check(
                n == int(data["metadata"]["size"]) and digest.hexdigest() == data["sha"]
            )
        counts = (
            {"attachments_verified": len(objects)}
            if objects_only
            else inspect_archive(db)
        )
        counts["budget_used"] = {k: self.limits[k] - v for k, v in self.left.items()}
        return counts


if __name__ == "__main__":
    os.umask(0o077)
    try:
        if not (BASE / "session").is_file():
            sys.exit("Session Google temporaire requise.")
        bucket, missing = metadata()
        if missing:
            print("Droits de projet non confirmés :", missing)
            sys.exit(2)
        if sys.argv[1] == "access":
            print("Lecture Firestore confirmée au niveau projet. Storage non évalué.")
        elif sys.argv[1] == "database":
            # Admin metadata only, no documents or billable Storage operations.
            with httpx.Client(timeout=20, follow_redirects=False) as c:
                result = (
                    c.get(FIRE, headers={"Authorization": "Bearer " + session()})
                    .raise_for_status()
                    .json()
                )
                check(result["name"] == DATABASE)
                report = {
                    k: result.get(k)
                    for k in ("freeTier", "locationId", "databaseEdition")
                }
                c.headers.update(
                    {
                        "Authorization": "Bearer " + session(),
                        "X-Goog-User-Project": PROJECT,
                    }
                )
                # Firebase control plane only. No Cloud Storage object or bucket data operations.
                for field, url, keys in [
                    (
                        "defaultBucket",
                        "https://firebasestorage.googleapis.com/v1alpha/projects/"
                        + PROJECT
                        + "/defaultBucket",
                        ["location", "storageClass"],
                    ),
                    (
                        "billing",
                        "https://cloudbilling.googleapis.com/v1/projects/"
                        + PROJECT
                        + "/billingInfo",
                        ["billingEnabled"],
                    ),
                ]:
                    try:
                        res = c.get(
                            url,
                            params={"fields": ",".join(keys)},
                        )
                        report[field] = {"status": res.status_code}
                        if res.status_code >= 400:
                            report[field]["error"] = [
                                i.get("reason")
                                for i in res.json().get("error", {}).get("details", [])
                                if i.get("reason")
                                in (
                                    "SERVICE_DISABLED",
                                    "RATE_LIMIT_EXCEEDED",
                                    "USER_PROJECT_DENIED",
                                    "BILLING_DISABLED",
                                    "IAM_PERMISSION_DENIED",
                                    "CONSUMER_INVALID",
                                )
                            ]
                        if res.is_success:
                            report[field].update({k: res.json().get(k) for k in keys})
                    except httpx.HTTPError:
                        report[field] = {"status": 0}
                response = c.post(
                    "https://cloudresourcemanager.googleapis.com/v1/projects/"
                    + PROJECT
                    + ":testIamPermissions",
                    json={
                        "permissions": [
                            "monitoring.timeSeries.list",
                            "serviceusage.services.use",
                            "serviceusage.quotas.get",
                        ]
                    },
                )
                report["usageAccess"] = (
                    response.json().get("permissions", [])
                    if response.is_success
                    else response.status_code
                )
                report["recent"] = recent(c, PROJECT)
                # Independent consent gate, single use across rechecks.
                marker = BASE / "measure-allowed"
                if marker.is_file() and not (BASE / "measure-started").exists():
                    with (BASE / "measure-started").open("xb") as f:
                        f.write(b"1")
                    check(int(private_bytes(marker)) > time.time())
                    report["usage"] = usage(c, PROJECT, bucket)
                    with (BASE / "aggregates").open("xb") as f:
                        f.write(raw(report["usage"]))
                print(json.dumps(report))
        elif sys.argv[1] in ("capture", "documents", "bucket"):
            bounds = json.loads(
                private_bytes(BASE / ("verified-free-" + sys.argv[1] + ".json"))
            )
            src = Source(bucket, bounds)
            if sys.argv[1] == "bucket":
                try:
                    print(json.dumps({"missing": src.bucket_access()}))
                finally:
                    src.client.close()
            else:
                print(
                    json.dumps(src.capture(documents_only=sys.argv[1] == "documents"))
                )
        else:
            sys.exit(2)
    except httpx.HTTPStatusError as ex:
        sys.exit("Lecture interrompue (HTTP " + str(ex.response.status_code) + ").")
    except Exception:  # noqa: BLE001 - prevent disclosure of private payloads or URLs
        sys.exit("Capture non validée. Ne pas importer.")
