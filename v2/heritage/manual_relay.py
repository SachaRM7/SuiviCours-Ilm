"""One owner-confirmed paste, only on explicit request. No scheduler or D063 code."""

import base64
import json
import os
from pathlib import Path
import sys
import time
import httpx
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from vault import KEYS, check, private_bytes, raw

MODEL = "claude-opus-5-5"
API = "https://api.anthropic.com/v1/"
LIMIT = 10000000


def relay(origin, site, signer, op, **params):
    data = raw(
        dict(
            until=int(time.time() * 1000) + 90000,
            op=op,
            cap=LIMIT,
            consent=True,
            model=MODEL,
            **params,
        )
    )
    proof = signer.sign(b"ILM-PASTE-1\n" + origin.encode() + b"\n" + data)
    res = site.post(
        origin + "/api/manual/relay",
        content=data,
        headers={
            "X-Ilm": "2",
            "Content-Type": "application/json",
            "X-Ilm-Proof": base64.b64encode(proof).decode(),
        },
    )
    check(res.status_code == 200)
    return res.json()


def process(call, api):
    job = call("pickup")
    if job["state"] == "empty":
        return "empty"
    check(job["state"] == "offered")
    req = job["request"]
    check(
        set(req) == {"model", "system", "messages", "output_config"}
        and req["model"] == MODEL
    )
    check(req["output_config"]["format"]["type"] == "json_schema")
    check(
        len(req["messages"]) == 1
        and req["messages"][0]["role"] == "user"
        and isinstance(req["messages"][0]["content"], str)
    )
    info = api.get(API + "models/" + MODEL).raise_for_status().json()
    check(
        info["id"] == MODEL and info["capabilities"]["structured_outputs"]["supported"]
    )
    count = (
        api.post(API + "messages/count_tokens", content=raw(req))
        .raise_for_status()
        .json()["input_tokens"]
    )
    check(type(count) is int and 0 < count <= 80000)
    upper = max(len(raw(req)) + 2048, (count * 5 + 3) // 4 + 2048)
    maximum = min(64000, (5000000 - 4 * upper) // 20)
    if maximum < max(3000, (107 * count + 99) // 100):
        return "length"
    check(info["max_tokens"] >= maximum and info["max_input_tokens"] >= upper)
    started = time.monotonic()
    claim = call("claim", id=job["id"], ticket=job["ticket"], count=count)
    check(
        claim["state"] == "once"
        and claim["limit"] == maximum
        and claim["held"] == 4 * upper + 20 * maximum <= 5000000
        and time.monotonic() - started < 30
    )
    # From here on a connection failure must never lead to a second generation.
    response = api.post(
        API + "messages", content=raw(dict(**req, max_tokens=maximum))
    ).raise_for_status()
    data = response.json()
    check(data["model"] == MODEL and data["role"] == "assistant" and data["id"])
    usage = data["usage"]
    check(
        not usage.get("cache_creation_input_tokens")
        and not usage.get("cache_read_input_tokens")
    )
    text = "".join(b["text"] for b in data["content"] if b["type"] == "text")
    result = dict(
        model=MODEL,
        requestId=data["id"],
        text=text,
        stop=data.get("stop_reason"),
        input=usage["input_tokens"],
        output=usage["output_tokens"],
    )
    receipt = call(
        "finish", id=job["id"], ticket=claim["ticket"], count=count, result=result
    )
    check(receipt["state"] in ("review", "late", "published"))
    return receipt["state"]


if __name__ == "__main__":
    try:
        check(sys.argv[1:] == ["approved-paste"])
        access = json.loads(sys.stdin.readline())
        origin = access["origin"]
        policy = json.loads(private_bytes(Path.home() / ".ilm-next/policy.json"))
        check(
            policy["origin"] == origin
            and policy["project"] == access["project"]
            and origin.startswith("https://")
        )
        check(os.getenv("ANTHROPIC_API_KEY") and os.getenv("HTTPS_PROXY"))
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
                    "x-api-key": os.environ["ANTHROPIC_API_KEY"],
                    "content-type": "application/json",
                },
                timeout=780,
                follow_redirects=False,
            ) as api,
        ):
            print(
                process(
                    lambda op, **params: relay(origin, site, signer, op, **params), api
                )
            )
    except Exception as exc:
        status = (
            exc.response.status_code if isinstance(exc, httpx.HTTPStatusError) else 0
        )
        sys.exit(
            f"Contrôle interrompu ({type(exc).__name__}, HTTP {status}). Aucune relance."
        )
