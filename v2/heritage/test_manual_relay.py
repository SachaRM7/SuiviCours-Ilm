"""Private checkout test. Only a local Worker over pipes, no real provider, no remote access."""

import sys
import json
import httpx
from vault import private_bytes, KEYS, check
from manual_relay import Ed25519PrivateKey, process, relay, MODEL

base = "https://owner.invalid"
signer = Ed25519PrivateKey.from_private_bytes(private_bytes(KEYS / "delivery-signing"))


def site_mock(req):
    check(req.url.host == "owner.invalid")
    print(
        json.dumps({"proof": req.headers["X-Ilm-Proof"], "data": req.content.decode()}),
        flush=True,
    )
    return httpx.Response(200, json=json.loads(sys.stdin.readline()))


mock = json.loads(sys.stdin.readline())


def provider(req):
    check(req.url.host == "api.anthropic.com")
    if req.url.path.startswith("/v1/models/"):
        return httpx.Response(
            200,
            json={
                "id": MODEL,
                "capabilities": {"structured_outputs": {"supported": True}},
                "max_input_tokens": 1000000,
                "max_tokens": 64000,
            },
        )
    if req.url.path.endswith("count_tokens"):
        return httpx.Response(200, json={"input_tokens": 4500})
    check(req.url.path == "/v1/messages" and json.loads(req.content)["model"] == MODEL)
    return httpx.Response(
        200,
        json={
            "id": "local",
            "model": MODEL,
            "usage": {"input_tokens": 4500, "output_tokens": 800},
            "role": "assistant",
            "content": [{"type": "text", "text": json.dumps(mock, ensure_ascii=False)}],
            "stop_reason": "end_turn",
        },
    )


with (
    httpx.Client(transport=httpx.MockTransport(site_mock)) as site,
    httpx.Client(transport=httpx.MockTransport(provider)) as api,
):

    def call(op, **params):
        return relay(base, site, signer, op, **params)

    if len(sys.argv) > 1 and sys.argv[1] == "tutor":
        from tutor_relay import run

        check(run(base, site, signer, api, 1)["states"] == ["assessed"])
        check(run(base, site, signer, api, 1)["pending"] == 0)
        sys.exit(0)
    check(process(call, api) == "published")
    check(process(call, api) == "empty")
