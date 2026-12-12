"""D061. Pure T04 functions extracted unchanged, no simulation or sender.
Contract aaca282, transport 74bc6ef.
"""

from decimal import Decimal

from hashlib import sha256

import json

import re

VERSION = "2026-10-21"

PRICES = {
    "claude-haiku-5-5": ("0.10", "0.50"),
    "claude-sonnet-5-5": ("2", "10"),
    "claude-opus-5-5": ("4", "20"),
    "claude-fable-5-2": ("8", "40"),
}

FIELDS = {
    "speaker": {"type": "string"},
    "text": {"type": "string"},
    "status": {
        "enum": ["teaching", "reported_unverified", "ambiguous", "other"],
        "type": "string",
    },
    "constraints": {"type": "array", "items": {"type": "string"}},
}

SCHEMA = {
    "type": "object",
    "properties": {
        "passages": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": FIELDS,
                "required": list(FIELDS),
                "additionalProperties": False,
            },
        }
    },
    "required": ["passages"],
    "additionalProperties": False,
}

def price(model, inputs, outputs):
    if (
        model not in PRICES
        or any(type(n) is not int or n < 0 for n in (inputs, outputs))
        or inputs > 100000 or outputs > 128000
    ):
        raise ValueError("outside quoted range")
    a, b = map(Decimal, PRICES[model])
    return int((a * inputs + b * outputs).to_integral_value(rounding="ROUND_CEILING"))

def canonical(value):
    return json.dumps(value, sort_keys=True, ensure_ascii=False, separators=(",", ":"),
                      allow_nan=False)

def reference(value, prefix):
    # Only the digest of a bounded opaque identifier can enter SQLite.
    if type(value) is str and re.fullmatch(prefix + r"[_-][A-Za-z0-9_-]{1,120}", value):
        return sha256(value.encode("ascii")).hexdigest()
    return None

def unique(pairs):
    # A duplicate in a nested content object must not erase a valid sibling usage.
    result = dict(pairs)
    return result if len(pairs) == len(result) else DUPLICATE

DUPLICATE = object()

def reject_number(_):
    return DUPLICATE

def decode(raw):
    try:
        return json.loads(raw, object_pairs_hook=unique, parse_constant=reject_number)
    except (ValueError, RecursionError):
        return None

def exact_int(value, low=0, high=128000):
    return type(value) is int and low <= value <= high

def zero_fields(value, fields):
    return (value is None or
            (type(value) is dict and value.keys() == fields
             and all(exact_int(n, 0, 0) for n in value.values())))

def measure(body, trial):
    """Independent of admission, including on refusal, late arrival or malformed text."""
    usage = body.get("usage")
    if body.get("model") != trial["model"] or type(usage) is not dict:
        return None, False
    inputs, outputs = usage.get("input_tokens"), usage.get("output_tokens")
    overrun = ((type(inputs) is int and inputs > trial["max_in"])
               or (type(outputs) is int and outputs > trial["max_out"]))
    if not exact_int(inputs, 1, 100000) or not exact_int(outputs, 1):
        return None, overrun
    required = {"input_tokens", "output_tokens", "cache_read_input_tokens",
                "cache_creation_input_tokens", "inference_geo", "service_tier", "speed"}
    optional = {"output_tokens_details", "cache_creation", "server_tool_use"}
    if not required <= usage.keys() <= required | optional:
        return None, overrun
    if (not exact_int(usage["cache_read_input_tokens"], 0, 0)
            or not exact_int(usage["cache_creation_input_tokens"], 0, 0)
            or not zero_fields(usage.get("cache_creation"),
                               {"ephemeral_1h_input_tokens", "ephemeral_5m_input_tokens"})
            or not zero_fields(usage.get("server_tool_use"),
                               {"web_search_requests", "web_fetch_requests"})
            or usage["inference_geo"] != "global" or usage["speed"] != "standard"
            or usage["service_tier"] != "standard"):
        return None, overrun
    details = usage.get("output_tokens_details")
    if details is not None and not (
            type(details) is dict and details.keys() == {"thinking_tokens"}
            and exact_int(details["thinking_tokens"], high=outputs)):
        return None, overrun
    blocks = body.get("content")
    if (details is not None and not details["thinking_tokens"] and type(blocks) is list
            and any(type(b) is dict and b.get("type") in ("thinking", "redacted_thinking")
                    for b in blocks)):
        return None, overrun
    return price(trial["model"], inputs, outputs), overrun

def nonempty(value):
    return type(value) is str and bool(value.strip()) and "\x00" not in value

BLOCK = 8192

LIMIT = 256 * 1024

MAX_FRAMES = 1024
