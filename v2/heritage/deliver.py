"""One owner-only destination, authenticated transfer and end-to-end verification."""

import base64
import concurrent.futures
import json
import os
import subprocess
import sys
import time
from pathlib import Path
from urllib.parse import urlsplit

import httpx
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from package_v1 import assemble, snapshot
from vault import BASE, KEYS, check, private_bytes, raw, sha, write_once

KEY = KEYS / "delivery-signing"
RECEIPT = BASE / "delivery-receipt"


def signer():
    return Ed25519PrivateKey.from_private_bytes(private_bytes(KEY))


def pin():
    if not KEY.exists():
        write_once(KEY, Ed25519PrivateKey.generate().private_bytes_raw())
    print(
        'export default "'
        + base64.b64encode(signer().public_key().public_bytes_raw()).decode()
        + '";'
    )


class Transport:
    def __init__(self, mode):
        self.offline = mode == "local"
        self.key = signer()
        if self.offline:
            self.origin = "https://owner.invalid"
            self.proc = subprocess.Popen(
                ["node", "heritage/test.cjs"],
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.DEVNULL,
            )
        else:
            access = json.loads(sys.stdin.readline())
            config = json.loads(private_bytes(Path.home() / ".ilm-next/policy.json"))
            self.origin = access["origin"]
            check(
                access["project"] == config["project"]
                and self.origin == config["origin"]
                and urlsplit(self.origin).scheme == "https"
                and not urlsplit(self.origin).path
            )
            self.client = httpx.Client(
                headers={"OAI-Sites-Authorization": "Bearer " + access["token"]},
                timeout=60,
                follow_redirects=False,
            )

    def send(self, op, ident, kind, payload):
        data = raw(
            {
                "op": op,
                "id": ident,
                "kind": kind,
                "payload": payload,
                "until": int(time.time() * 1000) + 600000,
            }
        )
        proof = base64.b64encode(
            self.key.sign(b"ILM-D064\n" + self.origin.encode() + b"\n" + data)
        ).decode()
        if self.offline:
            self.proc.stdin.write(raw({"proof": proof, "data": data.decode()}) + b"\n")
            self.proc.stdin.flush()
            answer = json.loads(self.proc.stdout.readline())
            if answer.get("error"):
                print("Local refusal", op, answer["error"], flush=True)
            check(answer.get("id") == ident)
            return answer
        for attempt in range(3):
            try:
                resp = self.client.post(
                    self.origin + "/api/heritage",
                    headers={"Content-Type": "application/json", "X-Ilm-Proof": proof},
                    content=data,
                )
                if resp.status_code == 200:
                    ans = resp.json()
                    check(ans.get("id") == ident)
                    return ans
                if resp.status_code not in (429, 502, 503, 504) or attempt == 2:
                    print("HTTP", resp.status_code, op, flush=True)
                    raise ValueError()
            except httpx.TransportError:
                if attempt == 2:
                    raise
            time.sleep(2**attempt)
        raise ValueError()

    def run(self, mode):
        packets, m, catalog = assemble(snapshot())
        blob = raw(m)
        ident = sha(blob)
        initial = self.send("check", ident, "", None)
        print(
            "Verified current library. Events:",
            initial["events"],
            "already live:",
            initial["published"],
            flush=True,
        )
        if mode == "check":
            return
        if mode == "audit":
            check(initial["published"])
            for i in range(0, len(packets), 3):
                group = list(packets)[i : i + 3]
                check(self.send("audit", ident, "", group)["verified"] == len(group))
            final = self.send("check", ident, "", None)
            check(final["published"] and final["events"] >= initial["events"])
            print("Audit verified:", len(packets), "parts", flush=True)
            return
        check(not initial["occupied"] or initial["published"])
        if not self.offline:
            if not RECEIPT.exists():
                write_once(RECEIPT, raw(initial))
            original = json.loads(private_bytes(RECEIPT))
            check(
                original["id"] == ident and original["baseline"] == initial["baseline"]
            )

        def stage(digest):
            kind, data = packets[digest]
            self.send("stage", digest, kind, data)

        if not initial["published"]:
            if self.offline:
                for k in packets:
                    stage(k)
                stage(next(iter(packets)))
            else:
                with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
                    for idx, _ in enumerate(pool.map(stage, packets)):
                        if (idx + 1) % 25 == 0:
                            print("verified", idx + 1, flush=True)
            check(initial == self.send("check", ident, "", None))
            self.send("publish", ident, "", blob.decode())
        final = self.send("check", ident, "", None)
        check(final["published"] and final["baseline"] == initial["baseline"])
        for i in range(0, len(packets), 3):
            group = list(packets)[i : i + 3]
            check(self.send("audit", ident, "", group)["verified"] == len(group))
        print(
            "Published and re-read:",
            len(packets),
            "parts",
            len(catalog["courses"]),
            "courses. Original edition and journal intact.",
            flush=True,
        )
        if self.offline:
            self.proc.stdin.write(
                raw(
                    {
                        "test": True,
                        "catalog": catalog,
                        "source": m["source"]["parts"][0],
                    }
                )
                + b"\n"
            )
            self.proc.stdin.flush()
            result = json.loads(self.proc.stdout.readline())
            print("Isolated reader", result, flush=True)
            check(result.get("ok") and self.proc.wait(timeout=10) == 0)


if __name__ == "__main__":
    os.umask(0o077)
    mode = sys.argv[1]
    if mode == "pin":
        pin()
    elif mode in ("local", "live", "check", "audit"):
        try:
            Transport(mode).run(mode)
        except Exception as exc:  # noqa: BLE001 - never log payloads
            sys.exit("Verification interrupted: " + type(exc).__name__)
    else:
        sys.exit(2)
