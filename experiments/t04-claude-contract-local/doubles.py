"""Synthetic wire values. No import from the parser, ledger or evaluation rubric."""
import json
import httpx

SONNET = "claude-sonnet-5-5"
OPUS = "claude-opus-5-5"
PRICING = {
    # Literal independent oracle in micro-USD for (1200,600) and (3000,1200).
    "claude-haiku-5-5": (420, 900),
    SONNET: (8400, 18000),
    OPUS: (16800, 36000),
    "claude-fable-5-2": (33600, 72000),
}
MARK = "Canary" + "Fictif" + "5927"


def passage():
    return dict(speaker="X", text="Témoin · مِثَال", status="other", constraints=[])


def text():
    return dict(type="text", text=json.dumps({"passages": [passage()]}), citations=None)


def prefix():
    return dict(type="thinking", thinking="", signature=MARK)


def opaque():
    return dict(type="redacted_thinking", data=MARK)


def envelope(model=SONNET, tag="one"):
    return dict(
        id="msg_" + tag, model=model, type="message", role="assistant", container=None,
        stop_reason="end_turn", stop_details=None, stop_sequence=None, content=[text()],
        usage=dict(input_tokens=1200, output_tokens=600, cache_creation_input_tokens=0,
                   cache_read_input_tokens=0, cache_creation=None, server_tool_use=None,
                   service_tier="standard", speed="standard", inference_geo="global",
                   output_tokens_details={"thinking_tokens": 0}),
    )


def reply(body, tag="one", status=200):
    return httpx.Response(status, json=body,
                          headers={"request-id": "req_" + tag, "x-untrusted": MARK})
