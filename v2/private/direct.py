"""One owner-authorized operation only. No fallback or automatic retry."""

from contextlib import contextmanager
import datetime
import os
import re
import sqlite3
import subprocess
import sys
import time
import httpx
import jsonschema
import t04
from t04 import decode
from course import (
    HOME,
    ROOT,
    PROMPT,
    canonical,
    check,
    digest,
    once,
    read_source,
    render,
    schema,
    validate,
)

MODEL = "claude-haiku-5-5"
MAX_OUTPUT = 40000
# Upper tier, applied to *all* input (full window) plus output, even for
# short prompts. Integer micro-USD. A count estimate is not a spending limit.
WORST_USD = (1_000_000 * 5 + MAX_OUTPUT * 25) // 10
# Requires pre-existing paid balance, taxes and conversion bounded as below.
RESERVE_EUR = WORST_USD * 2
LIMIT_EUR = 2_000_000
ORIGIN = "https://api.anthropic.com/v1/"
GUARD = "D061 · une séance / une émission"
TERMS = """Cette commande peut envoyer le texte privé uniquement à Claude.
Vérifier au préalable le droit de transmission et de traitement, la confidentialité
du poste et du compte, les tarifs en vigueur, un solde déjà acquis suffisant
sans recharge automatique et un coût total borné à 2 EUR TTC par USD (taxes et
frais inclus, sans forfait ni frais fixes supplémentaires). Aucun autre envoi
de cette séance ne doit avoir été lancé dans un autre environnement."""


def key():
    value = os.getenv("ANTHROPIC_API_KEY")
    if not value:
        # Only the named version on the existing project. No listing or API activation.
        project = decode((ROOT.parent / ".firebaserc").read_text())["projects"][
            "default"
        ]
        check(re.fullmatch(r"[a-z][a-z0-9-]{4,29}", project))
        try:
            value = (
                subprocess.run(
                    [
                        "gcloud",
                        "secrets",
                        "versions",
                        "access",
                        "latest",
                        "--secret=ANTHROPIC_API_KEY",
                        "--project=" + project,
                        "--quiet",
                        "--verbosity=error",
                        "--no-log-http",
                    ],
                    capture_output=True,
                    stdin=subprocess.DEVNULL,
                    check=True,
                    timeout=30,
                    env={
                        **os.environ,
                        "CLOUDSDK_CORE_DISABLE_FILE_LOGGING": "true",
                        "CLOUDSDK_CORE_DISABLE_USAGE_REPORTING": "true",
                        "CLOUDSDK_CORE_DISABLE_PROMPTS": "true",
                    },
                )
                .stdout.decode("ascii")
                .strip()
            )
        except (OSError, UnicodeError, subprocess.SubprocessError):
            raise SystemExit(
                "Secret indisponible. Connexion Google habilitée requise."
            ) from None
    check(re.fullmatch(r"[!-~]{12,512}", value))
    return value


def request(src):
    blocks = [dict(id=i, **block) for i, block in enumerate(src["blocks"], 1)]
    return dict(
        model=MODEL,
        system=PROMPT,
        messages=[dict(role="user", content=canonical(blocks))],
        thinking={"type": "adaptive", "display": "omitted"},
        output_config={"format": {"type": "json_schema", "schema": schema}},
    )


def call(client, route, payload=None):
    until = time.monotonic() + 540
    raw = bytearray()
    with client.stream(
        "GET" if payload is None else "POST",
        ORIGIN + route,
        content=None if payload is None else canonical(payload).encode(),
    ) as response:
        if response.status_code != 200:
            raise SystemExit(
                f"Claude HTTP {response.status_code}. Arrêt sans relance."
            )
        h = response.headers
        check(
            response.status_code == 200
            and h.get("content-type", "").split(";")[0].strip().lower()
            == "application/json"
        )
        check(h.get("content-encoding", "identity") == "identity")
        check(h.get("transfer-encoding", "chunked").lower() == "chunked")
        size = h.get("content-length")
        if size is not None:
            check("transfer-encoding" not in h and 0 < int(size) <= t04.LIMIT)
        for n, frame in enumerate(response.iter_raw(chunk_size=t04.BLOCK)):
            check(n < t04.MAX_FRAMES and time.monotonic() <= until)
            check(len(raw) + len(frame) <= t04.LIMIT)
            raw.extend(frame)
        check(size is None or len(raw) == int(size))
        body = decode(raw.decode("utf8"))
        check(type(body) is dict)
        return body, t04.reference(h.get("request-id"), "req")


@contextmanager
def tx(db):
    db.execute("BEGIN IMMEDIATE")
    try:
        yield
        db.commit()
    except BaseException:
        db.rollback()
        raise


def registry():
    db = sqlite3.connect(HOME / "receipt.sqlite", isolation_level=None)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA synchronous=FULL")
    db.execute("""CREATE TABLE IF NOT EXISTS receipt (
      id INTEGER PRIMARY KEY CHECK(id=1), original TEXT, operation TEXT,
      state TEXT, held_eur INTEGER CHECK(held_eur BETWEEN 0 AND 2000000),
      estimate_usd INTEGER, request_id TEXT, message_id TEXT, version TEXT,
      input_estimate INTEGER, sent_at INTEGER)""")
    return db


def unpack(body):
    check(
        body.get("type") == "message"
        and body.get("role") == "assistant"
        and body.get("stop_reason") == "end_turn"
        and "stop_sequence" in body
        and body["stop_sequence"] is None
        and body.get("stop_details") is None
        and body.get("container") is None
    )
    blocks = body["content"]
    check(isinstance(blocks, list) and 1 <= len(blocks) <= 16)
    for b in blocks[:-1]:
        check(
            (
                b.keys() == {"type", "thinking", "signature"}
                and b["type"] == "thinking"
                and b["thinking"] == ""
                and t04.nonempty(b["signature"])
            )
            or (
                b.keys() == {"type", "data"}
                and b["type"] == "redacted_thinking"
                and t04.nonempty(b["data"])
            )
        )
    last = blocks[-1]
    check(
        last["type"] == "text"
        and not last.keys() - {"type", "text", "citations"}
        and last.get("citations") in (None, [])
    )
    result = decode(last["text"])
    check(
        type(result) is dict
        and jsonschema.Draft202012Validator(schema).is_valid(result)
    )
    return result


def active(src, start):
    check(time.monotonic() - start < 900 and not (HOME / "STOP").exists())
    check(read_source() == src)


def client():
    # The protected Cloud HTTP binding is substituted on the managed route.
    # No service-account fallback, application proxy, redirects or retries here.
    managed = os.getenv("ILM_D061_HTTP_SECRET") == "1"
    if managed:
        check(os.getenv("ANTHROPIC_API_KEY") and os.getenv("HTTPS_PROXY"))
    return httpx.Client(
        headers={
            "anthropic-version": t04.VERSION,
            "x-api-key": key(),
            "content-type": "application/json",
            "accept-encoding": "identity",
        },
        trust_env=managed,
        follow_redirects=False,
        timeout=httpx.Timeout(540, connect=15),
        transport=None if managed else httpx.HTTPTransport(retries=0, trust_env=False),
    )


def available(api):
    model, _ = call(api, "models/" + MODEL)
    check(model["id"] == MODEL)


def send(db, src):
    check(not db.execute("SELECT id FROM receipt").fetchone())
    check(not (HOME / "candidate.json").exists() and not (HOME / "Etude.html").exists())
    check(
        0 < RESERVE_EUR <= LIMIT_EUR
        and os.getenv("ILM_RATE_CHECKED") == datetime.date.today().isoformat()
    )
    check(
        os.getenv("ILM_D061_AUTHORIZED") == "1"
        and os.getenv("ILM_PREPAID_BOUND") == "2"
    )
    start = time.monotonic()
    active(src, start)
    req = request(src)
    operation = digest(
        canonical(
            [GUARD, src["sha"], t04.VERSION, req, MAX_OUTPUT, RESERVE_EUR]
        ).encode()
    )
    with client() as api:
        available(api)
        active(src, start)
        count, _ = call(api, "messages/count_tokens", req)
        n = count["input_tokens"]
        check(t04.exact_int(n, 1, 80000))
        with tx(db):
            db.execute(
                "INSERT INTO receipt(id,original,operation,state,held_eur,input_estimate) VALUES(1,?,?,?,?,?)",
                (src["sha"], operation, "reserved", RESERVE_EUR, n),
            )
        try:
            active(src, start)
        except Exception:
            db.execute(
                "UPDATE receipt SET state='not_sent',held_eur=0 WHERE state='reserved'"
            )
            raise
        with tx(db):
            check(
                db.execute(
                    "UPDATE receipt SET state='uncertain',sent_at=? WHERE operation=? AND state='reserved'",
                    (int(time.time()), operation),
                ).rowcount
                == 1
            )
        try:
            active(src, start)
        except Exception:
            db.execute(
                "UPDATE receipt SET state='not_sent',held_eur=0 WHERE state='uncertain'"
            )
            raise
        body, ref = call(api, "messages", {**req, "max_tokens": MAX_OUTPUT})
        msg = t04.reference(body.get("id"), "msg")
        usage, over = t04.measure(
            body, {"model": MODEL, "max_in": 100000, "max_out": MAX_OUTPUT}
        )
        db.execute(
            "UPDATE receipt SET request_id=?,message_id=?,estimate_usd=? WHERE state='uncertain'",
            (ref, msg, usage),
        )
        check(ref and msg and usage is not None and not over and usage <= WORST_USD)
        try:
            active(src, start)
        except Exception:
            db.execute("UPDATE receipt SET state='late'")
            raise
        db.execute("UPDATE receipt SET state='received'")
        candidate = unpack(body)
        active(src, start)
        raw = canonical(candidate).encode()
        # A structured candidate stays out of the reader pending review.
        once(HOME / "candidate.json", raw)
        db.execute("UPDATE receipt SET state='checking',version=?", (digest(raw),))
        validate(src, candidate)
        active(src, start)
        db.execute("UPDATE receipt SET state='review'")
        print("Candidat privé à relire. Aucun renvoi.")


def release(db, src):
    row = db.execute("SELECT * FROM receipt").fetchone()
    check(
        row and row["original"] == src["sha"] and row["state"] in ("review", "released")
    )
    raw = (HOME / "candidate.json").read_bytes()
    check(row["version"] == digest(raw) and not (HOME / "STOP").exists())
    result = validate(src, decode(raw))
    check(os.getenv("ILM_REVIEWED_SHA256") == row["version"])
    with tx(db):
        check(not (HOME / "STOP").exists() and src == read_source())
        db.execute("UPDATE receipt SET state='released' WHERE state='review'")
    render(
        dict(**src, result=result, model=MODEL, release=row["version"]), "Etude.html"
    )


if __name__ == "__main__":
    os.umask(0o077)
    try:
        action = sys.argv[1]
        if action == "access":
            # Never open the course or transmit a prompt on this path.
            with client() as api:
                available(api)
            print("Accès au modèle confirmé.")
            sys.exit(0)
        src = read_source()
        db = registry()
        if action == "generate":
            print(TERMS)
            send(db, src)
        elif action == "release":
            release(db, src)
        else:
            check(action == "status")
        r = db.execute("SELECT state,held_eur,estimate_usd FROM receipt").fetchone()
        print(dict(r) if r else "Aucun effet enregistré.")
    except Exception:
        sys.exit(
            "Arrêt de sécurité. Vérifier le registre privé avant toute suite, sans réémettre."
        )
