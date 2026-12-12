"""One critical-path test crossing the real signed MCP, renderer contract and D1 SQL."""

import json
import os
import subprocess
import tempfile
from copy import deepcopy
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

import next_course as n
from course import canonical, check
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey


def refused(fn):
    try:
        fn()
    except (ValueError, TypeError):
        return
    raise AssertionError("accepted")


def run():
    now = n.clock()
    policy = {
        "grant": os.urandom(32).hex(),
        "enabled": True,
        "module": "Test module",
        "keywords": ["Test module"],
        "zone": "UTC",
        "start": now - 30000,
        "end": now - 1,
        "cap": n.BILL,
        "origin": "https://test.local.chatgpt.site",
        "prepaid": True,
        "rateUntil": now + 120000,
    }
    n.HOME.joinpath("policy.json").write_text(canonical(policy))
    signer = Ed25519PrivateKey.generate()
    n.HOME.joinpath("runner.key").write_bytes(signer.private_bytes_raw())
    port = n.Port(policy, "unusable-local-only")
    text = "Speaker A: Le mot باب désigne ici une porte. La porte est ouverte."
    other = "Speaker B: Sans certitude, quel exemple ?"
    pieces = [text[:19], text[19:] + "\n" + other]
    total = len("".join(pieces).encode())
    i = len(pieces[0].encode())
    source = "demo-recording"
    pages = [
        {
            "text": v,
            "source": source,
            "version": "1",
            "total": total,
            "index": 0 if j == 0 else i,
            "next": i if j == 0 else None,
            "truncated": j == 0,
        }
        for j, v in enumerate(pieces)
    ]
    meeting = {
        "title": "Test module",
        "when": now - 100,
        "kind": "granola.verbatim",
        "source": source,
        "pages": pages,
    }
    raw = n.original(policy, meeting)
    assert raw["raw"] == text + "\n" + other
    refused(lambda: n.original(policy, {**meeting, "kind": "summary"}))
    refused(lambda: n.original(policy, {**meeting, "pages": pages[:1]}))
    refused(
        lambda: n.original(
            policy, {**meeting, "pages": [pages[0], {**pages[1], "index": i + 1}]}
        )
    )
    refused(
        lambda: n.original(
            policy, {**meeting, "pages": [pages[0], {**pages[1], "version": "2"}]}
        )
    )
    src = n.split_source(raw["raw"].encode())
    link = {"source": 1, "proof": "désigne ici une porte"}
    example = dict(**link, concept="Porte", explanation="Une porte")
    candidate = {
        "passages": [
            dict(**b, status="teaching", constraints=[]) for b in src["blocks"]
        ],
        "references": [{"source": 1, "proof": "invented attribution"}],
        "notes": [],
        "chapters": [dict(**link, title="Exemple", body="Une porte ouverte")],
        "synthesis": [dict(**link, point="Une porte ouverte")],
        "graphics": [
            dict(
                **link,
                title="Porte",
                left="Porte",
                relation="est",
                right="ouverte",
                context="Une porte",
            )
        ],
        "words": [dict(**link, ar="باب", fr="Porte", use="Une porte")],
        "cards": [
            example,
            {**example, "proof": "absent du texte"},
            {**example, "proof": "Sans certitude", "source": 2},
        ],
        "practice": [
            dict(
                **link,
                question="Quel objet ?",
                answer="Une porte",
                criteria="Porte",
                explanation="La porte",
            )
        ],
    }
    candidate["passages"][1]["text"] = "Une réponse certaine."
    assert n.admissible(src, candidate)["origins"]["passages"][1][0] == "original"
    partial = deepcopy(candidate)
    partial["synthesis"] = []
    assert n.admissible(src, partial)["result"]["chapters"]
    changed = deepcopy(candidate)
    changed["passages"][0]["text"] = text.replace("باب", "كتب")
    refused(lambda: n.admissible(src, changed))
    body = {
        "id": "msg_test",
        "role": "assistant",
        "type": "message",
        "model": n.direct.MODEL,
        "stop_reason": "end_turn",
        "stop_sequence": None,
        "content": [{"type": "text", "text": canonical(candidate)}],
        "usage": {
            "input_tokens": 300,
            "output_tokens": 200,
            "cache_read_input_tokens": 0,
            "cache_creation_input_tokens": 0,
            "inference_geo": "global",
            "service_tier": "standard",
            "speed": "standard",
        },
    }
    refused(lambda: n.direct.unpack({**body, "stop_reason": "max_tokens"}))

    def rpc(**x):
        proc.stdin.write(canonical(x) + "\n")
        proc.stdin.flush()
        return json.loads(proc.stdout.readline())

    rpc(
        init=n.base64.b64encode(signer.public_key().public_bytes_raw()).decode(),
        policy=policy,
    )

    def post(url, content, headers, **kw):
        assert url == policy["origin"] + "/task"
        result = rpc(message=content.decode(), headers=headers)
        return SimpleNamespace(status_code=result["code"], content=result["json"])

    calls = []

    def provider(api, route, req):
        if route == "messages/count_tokens":
            return {"input_tokens": 300}, None
        assert route == "messages"
        calls.append(route)
        assert port.call("status")["held"] == n.BILL
        refused(lambda: port.call("claim", sha=raw["sha"], op="f" * 64, tokens=300))
        assert n.process(port) == "uncertain"
        return body, "f" * 64

    with (
        patch.object(n.httpx, "post", post),
        patch.object(n.direct, "client"),
        patch.object(n.direct, "available"),
        patch.object(n.direct, "call", provider),
        patch.dict(
            os.environ, ANTHROPIC_API_KEY="test", HTTPS_PROXY="https://invalid.test"
        ),
    ):
        with patch.object(port, "signer", Ed25519PrivateKey.generate()):
            refused(lambda: port.call("status"))
        check(port.call("checkpoint") == {"state": "checked"})
        check(n.process(port) == "waiting")
        refused(lambda: port.call("ingest", **{**raw, "kind": "summary"}))
        refused(lambda: port.call("ingest", **{**raw, "sha": "0" * 64}))
        refused(lambda: port.call("ingest", **{**raw, "title": "Other"}))
        check(port.call("ingest", **raw)["verified"])
        check(port.call("ingest", **raw)["verified"])
        refused(lambda: port.call("ingest", **{**raw, "source": "other-source"}))
        rpc(reopen=True)
        real = port.call

        def disconnect(name, **args):
            if name == "finish":
                raise ValueError()
            return real(name, **args)

        with patch.object(port, "call", disconnect):
            refused(lambda: n.process(port, meeting))
        rpc(reopen=True)
        rpc(delay=True)
        check(n.process(port) == "late")
        rpc(undo=True)
        check(n.process(port) == "published")
        check(n.process(port) == "published")
        check(port.call("finish", **port.cache("result"))["state"] == "published")
        check(len(calls) == 1 and port.call("status")["actual"] is None)
        rpc(verify=True)
        assert n.process(port) == "stopped"
        refused(lambda: port.call("ingest", **raw))


if __name__ == "__main__":
    os.umask(0o077)
    with tempfile.TemporaryDirectory() as tmp:
        n.HOME = Path(tmp)
        with subprocess.Popen(
            ["node", "next.mjs"],
            cwd=Path(__file__).resolve().parents[1] / "host",
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            text=True,
        ) as proc:
            try:
                run()
            finally:
                proc.stdin.close()
            assert proc.wait() == 0
    print(
        "MCP signé, conservation D062 et rollback, séparation, reprise, facturation simulée unique, publication partielle, révocation ✓"
    )
