"""One explicit request from the owner. Never schedule or retry."""

import base64
import json
import os
from pathlib import Path
import secrets
import sys
import time
import httpx
from manual_relay import API, MODEL, Ed25519PrivateKey
from vault import KEYS, check, private_bytes, raw


def run(origin, site, signer, api, limit):
    def call(action, **values):
        data = raw(dict(action=action, until=int(time.time() * 1000) + 90000, **values))
        proof = signer.sign(b"ILM-TUTOR-1\n" + origin.encode() + b"\n" + data)
        res = site.post(
            origin + "/api/tutor/relay",
            content=data,
            headers={
                "X-Ilm": "2",
                "Content-Type": "application/json",
                "X-Ilm-Proof": base64.b64encode(proof).decode(),
            },
        )
        return res.raise_for_status().json()

    jobs = call("list")["pending"]
    check(0 <= limit <= 10 and len(jobs) <= 10)
    if not limit or not jobs:
        return {"pending": len(jobs)}
    info = api.get(API + "models/" + MODEL).raise_for_status().json()
    check(
        info["id"] == MODEL and info["capabilities"]["structured_outputs"]["supported"]
    )
    states = []
    total = 0
    for op in jobs[:limit]:
        ticket = secrets.token_hex(24)
        req = call("claim", op=op, ticket=ticket)["request"]
        result = None
        try:
            check(set(req) == {"model", "system", "output_config", "messages"})
            check(req["model"] == MODEL and len(raw(req)) <= 12000)
            check(len(req["messages"]) == 1 and req["messages"][0]["role"] == "user")
            check(isinstance(req["messages"][0]["content"], str))
            check(req["output_config"]["format"]["type"] == "json_schema")
            count = (
                api.post(API + "messages/count_tokens", content=raw(req))
                .raise_for_status()
                .json()["input_tokens"]
            )
            check(type(count) is int and 0 < count <= 5000)
            check((len(raw(req)) + 2048) * 4 + 1200 * 20 <= 100000)
            response = (
                api.post(API + "messages", content=raw(dict(**req, max_tokens=1200)))
                .raise_for_status()
                .json()
            )
            usage = response["usage"]
            check(
                response["role"] == "assistant"
                and not usage.get("cache_creation_input_tokens")
            )
            total += 4 * usage["input_tokens"] + 20 * usage["output_tokens"]
            result = {
                k: response[k]
                for k in ("model", "role", "stop_reason", "content", "usage")
            }
        except Exception:
            pass
        state = call("finish", op=op, ticket=ticket, result=result)["state"]
        check(state in ("review", "assessed", "unconfirmed"))
        states.append(state)
        if state != "assessed":
            break
    return {"states": states, "knownMicroUSD": total}


if __name__ == "__main__":
    try:
        check(sys.argv[1] in ("status", "approved-answers"))
        limit = 0 if sys.argv[1] == "status" else int(sys.argv[2])
        access = json.loads(sys.stdin.readline())
        origin = access["origin"]
        policy = json.loads(private_bytes(Path.home() / ".ilm-next/policy.json"))
        check(
            policy["origin"] == origin
            and policy["project"] == access["project"]
            and origin.startswith("https://")
        )
        check(
            not limit or (os.getenv("ANTHROPIC_API_KEY") and os.getenv("HTTPS_PROXY"))
        )
        signer = Ed25519PrivateKey.from_private_bytes(
            private_bytes(KEYS / "delivery-signing")
        )
        with (
            httpx.Client(
                headers={"OAI-Sites-Authorization": "Bearer " + access["token"]},
                timeout=60,
                follow_redirects=False,
            ) as site,
            httpx.Client(
                headers={
                    "anthropic-version": "2023-06-01",
                    "x-api-key": os.getenv("ANTHROPIC_API_KEY", ""),
                    "content-type": "application/json",
                },
                timeout=780,
                follow_redirects=False,
            ) as api,
        ):
            print(json.dumps(run(origin, site, signer, api, limit)))
    except Exception as exc:
        status = (
            exc.response.status_code if isinstance(exc, httpx.HTTPStatusError) else 0
        )
        sys.exit(
            f"Contrôle interrompu ({type(exc).__name__}, HTTP {status}). Aucune relance."
        )
