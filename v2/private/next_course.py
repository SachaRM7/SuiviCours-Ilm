"""One bounded D063 run. Only the tool bridge passes private inputs, through stdin."""

import base64
import os
import re
import sys
import time
import unicodedata
from difflib import SequenceMatcher
from pathlib import Path

import direct
import httpx
import t04
from course import canonical, check, digest, split_source, valid_strings, validate
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

HOME = Path.home() / ".ilm-next"
BILL = 1_200_000


def clock():
    return time.time_ns() // 1_000_000


def encoded(obj):
    return canonical(obj).encode()


def protected(name):
    file = HOME / name
    for p in (HOME, file):
        check(
            not p.is_symlink()
            and p.stat().st_uid == os.getuid()
            and not p.stat().st_mode & 0o077
        )
    return file.read_bytes()


def policy():
    p = t04.decode(protected("policy.json"))
    check(p["cap"] == direct.RESERVE_EUR == BILL and p["enabled"] is True)
    check(re.fullmatch("[0-9a-f]{64}", p["grant"]))
    check(
        re.fullmatch(r"https://[a-z0-9-]+[.][a-z0-9-]+[.]chatgpt[.]site", p["origin"])
    )
    check(isinstance(p["module"], str) and len(fold(p["module"])) >= 4)
    check(
        all(
            any(
                len(fold(term)) >= 4 and fold(term) in fold(k)
                for term in [p["module"], *p.get("aliases", [])]
            )
            for k in p["keywords"]
        )
    )
    check(p["start"] < p["end"] <= p["start"] + 86400000)
    check(clock() < p["end"] + 86400000 and not (HOME / "STOP").exists())
    return p


class Port:
    def __init__(self, p, auth):
        self.p = p
        self.auth = auth
        self.seed = protected("runner.key")
        self.signer = Ed25519PrivateKey.from_private_bytes(self.seed)
        self.aead = AESGCM(bytes.fromhex(digest(b"cache/" + self.seed)))

    def active(self):
        check(policy() == self.p and self.seed == protected("runner.key"))

    def call(self, name, **args):
        self.active()
        url = self.p["origin"] + "/task"
        stamp = str(clock())
        message = encoded(
            {
                "jsonrpc": "2.0",
                "id": 1,
                "method": "tools/call",
                "params": {"name": "ilm_" + name, "arguments": args},
            }
        )
        signature = self.signer.sign(
            (url + "\n" + self.p["grant"] + "\n" + stamp + "\n").encode() + message
        )
        headers = {
            "OAI-Sites-Authorization": "Bearer " + self.auth,
            "Content-Type": "application/json",
            "X-Ilm-Time": stamp,
            "X-Ilm-Signature": base64.b64encode(signature).decode(),
        }
        r = httpx.post(
            url, content=message, headers=headers, timeout=30, follow_redirects=False
        )
        check(r.status_code == 200)
        rpc = t04.decode(r.content)
        check(rpc["id"] == 1 and not rpc["result"].get("isError"))
        return t04.decode(rpc["result"]["content"][0]["text"])

    def cache(self, name, value=None):
        target = self.p["grant"] + "." + name
        aad = target.encode()
        if value is not None:
            iv = os.urandom(12)
            import tempfile

            with tempfile.NamedTemporaryFile(dir=HOME, delete=False) as f:
                f.write(iv + self.aead.encrypt(iv, encoded(value), aad))
                f.flush()
                os.fsync(f.fileno())
            try:
                os.link(f.name, HOME / target)
            except FileExistsError:
                pass
            finally:
                os.unlink(f.name)
        if not (HOME / target).exists():
            return None
        raw = protected(target)
        data = t04.decode(self.aead.decrypt(raw[:12], raw[12:], aad))
        check(value is None or value == data)
        return data


def fold(s):
    return "".join(
        x
        for x in unicodedata.normalize("NFKD", s.lower())
        if x.isalnum() and x not in "ʿʾ"
    )


def original(p, meeting):
    check(
        meeting["kind"] == "granola.verbatim"
        and p["start"] <= meeting["when"] <= p["end"]
    )
    check(
        any(
            len(fold(term)) >= 4 and fold(term) in fold(meeting["title"])
            for term in [p["module"], *p.get("aliases", [])]
        )
    )
    pages = meeting["pages"]
    check(0 < len(pages) <= 64)
    total = pages[0]["total"]
    check(t04.exact_int(total, 1, 199999))
    parts = []
    offset = 0
    units = {"bytes", "chars", "utf16"}
    for i, chunk in enumerate(pages):
        check(chunk["index"] == offset and chunk["total"] == total)
        check(
            chunk["version"] == pages[0]["version"]
            and chunk["source"] == meeting["source"]
        )
        check(chunk["truncated"] is (i < len(pages) - 1))
        text = chunk["text"]
        check(isinstance(text, str) and text)
        parts.append(text)
        end = chunk["next"] if chunk["truncated"] else total
        check(
            t04.exact_int(end, offset + 1, total)
            and (not chunk["truncated"] or end < total)
        )
        units &= {
            k
            for k, n in (
                ("bytes", len(text.encode())),
                ("chars", len(text)),
                ("utf16", len(text.encode("utf-16-le")) // 2),
            )
            if n == end - offset
        }
        check(units and (chunk["truncated"] or chunk["next"] in (None, total)))
        offset = end
    raw = "".join(parts)
    data = raw.encode()
    check(len(data) < 200000 and raw.strip() and "\0" not in raw)
    return {
        "raw": raw,
        "sha": digest(data),
        "kind": meeting["kind"],
        "pages": len(pages),
        "bytes": len(data),
        "title": meeting["title"],
        "source": meeting["source"],
        "when": meeting["when"],
    }


def guard_words(text):
    return re.findall(
        r"\b(?:si|sauf|sans|seulement|uniquement|jamais|pas|aucun[e]?|ni|sous réserve|à condition|à moins|excepté|toujours|interdit|obligatoire|\d+)\b",
        text.lower(),
    )


def admissible(src, candidate):
    # Reuse D061 schema. Keep positional indices aligned even if a correction
    # fails: show the exact source at that index, exclude all its derivatives.
    blocks = src["blocks"]
    check(len(candidate["passages"]) == len(blocks))
    out = {k: [] for k in candidate}
    origins = {k: [] for k in candidate}

    def add(k, j, val, author="claude"):
        out[k].append(val)
        origins[k].append([author, j])

    for i, (b, x) in enumerate(zip(blocks, candidate["passages"])):
        raw = b["text"]
        text = x["text"]
        ar = r"[\u0600-\u06ff]+"
        good = (
            valid_strings(x)
            and b["speaker"] == x["speaker"]
            and 0.55 <= len(text) / len(raw) <= 1.65
            and re.findall(ar, raw) == re.findall(ar, text)
            and guard_words(text) == guard_words(raw)
            and SequenceMatcher(None, fold(raw), fold(text)).ratio() >= 0.76
            and x["status"] != "ambiguous"
        )
        if good:
            add("passages", i, x)
        else:
            add(
                "passages", i, dict(**b, status="ambiguous", constraints=[]), "original"
            )
    for k, items in candidate.items():
        if k == "passages":
            continue
        for i, t in enumerate(items):
            n = t["source"] - 1
            if not (0 <= n < len(blocks) and valid_strings(t)):
                continue
            raw = blocks[n]["text"]
            proof = t.get("proof", t.get("reading"))
            if proof not in raw:
                continue
            if k not in ("notes", "references"):
                passage = out["passages"][n]
                if passage["status"] != "teaching" or len(proof.strip()) < 8:
                    continue
                prose = " ".join(
                    v for key, v in t.items() if key not in ("source", "proof")
                )
                if re.search(
                    r"authentifi[ée]|référence vérifiée|\b(?:sourate|verset|hadith)\s+\d|https?://",
                    prose,
                    re.IGNORECASE,
                ):
                    continue
                if k == "words" and not re.search(r"[\u0621-\u064a]", t["ar"]):
                    continue
                if any(c not in raw for c in passage["constraints"]):
                    continue
                if any(mark not in guard_words(prose) for mark in guard_words(proof)):
                    continue
                if not set(re.findall(r"\d+", prose)) <= set(re.findall(r"\d+", raw)):
                    continue
                if k == "graphics" and any(
                    c not in t["context"] for c in passage["constraints"]
                ):
                    continue
                # A proof substring alone is insufficient to support an unrelated answer.
                terms = lambda s: set(re.findall(r"\w{4,}", s.lower()))
                if k == "practice" and not set(guard_words(t["answer"])) <= set(
                    guard_words(raw)
                ):
                    continue
                if any(c not in prose for c in passage["constraints"]):
                    continue
                if not terms(raw).intersection(terms(t.get("answer", prose))):
                    continue
            add(k, i, t)
    validate(src, out, partial=True)
    return dict(
        **src,
        model=direct.MODEL,
        result=out,
        withheld={k: len(items) - len(out[k]) for k, items in candidate.items()},
        origins=origins,
        parent=digest(encoded(candidate)),
        release=digest(encoded([src["sha"], out, origins])),
    )


def process(port, incoming=None):
    status = port.call("status")
    if status.get("stopped"):
        return "stopped"
    if status["state"] not in ("waiting", "queued", "uncertain"):
        return status["state"]
    if status["state"] == "uncertain":
        final = port.cache("result")
        return port.call("finish", **final)["state"] if final else "uncertain"
    envelope = port.cache("original")
    if not envelope:
        if not incoming:
            return "waiting" if status["state"] == "waiting" else "restore_required"
        envelope = port.cache("original", original(port.p, incoming))
    check(port.call("ingest", **envelope)["verified"])
    src = split_source(envelope["raw"].encode())
    check(src["sha"] == envelope["sha"])
    req = direct.request(src)
    req["system"] += (
        " Les constraints doivent être des extraits littéraux du bloc brut, recopiés à l’identique dans chaque support issu du bloc, y compris dans le contexte des graphiques et la réponse des exercices. Conserve les négations, conditions et nombres. Ne déduis aucun locuteur de la source audio."
    )
    op = digest(
        encoded([src["sha"], req, t04.VERSION, direct.MAX_OUTPUT, port.p["grant"]])
    )
    port.active()
    check(
        port.p["prepaid"] is True
        and port.p["rateUntil"] >= clock()
        and port.p["rateUntil"] <= port.p["end"] + 86400000
    )
    check(os.getenv("ANTHROPIC_API_KEY") and os.getenv("HTTPS_PROXY"))
    os.environ["ILM_D061_HTTP_SECRET"] = "1"
    with direct.client() as api:
        direct.available(api)
        port.active()
        check(port.call("status")["stopped"] is False)
        count, _ = direct.call(api, "messages/count_tokens", req)
        n = count["input_tokens"]
        check(t04.exact_int(n, 1, 80000))
        claim = port.call("claim", sha=src["sha"], op=op, tokens=n)
        check(claim == {"state": "once", "op": op})
        port.active()
        status = port.call("status")
        check(status["state"] == "uncertain" and not status["stopped"])
        port.active()
        check(port.p["rateUntil"] >= clock())
        body, ref = direct.call(
            api, "messages", dict(**req, max_tokens=direct.MAX_OUTPUT)
        )
    msg = t04.reference(body.get("id"), "msg")
    cost, over = t04.measure(
        body, {"model": direct.MODEL, "max_in": 100000, "max_out": direct.MAX_OUTPUT}
    )
    r = {
        "request": ref,
        "message": msg,
        "estimate": cost,
        "model": direct.MODEL,
        "stop": body.get("stop_reason"),
        "admitted": False,
    }
    book = {}
    port.cache(
        "candidate",
        {
            "text": [
                x["text"] for x in body.get("content", []) if x.get("type") == "text"
            ],
            "usage": body.get("usage"),
            "receipt": r,
        },
    )
    try:
        check(msg and ref and cost and cost <= direct.WORST_USD and not over)
        candidate = direct.unpack(body)
        book = admissible(src, candidate)
        r.update(parent=book["parent"], admitted=True)
    except (ValueError, TypeError, KeyError, IndexError):
        pass
    final = port.cache(
        "result", {"sha": src["sha"], "op": op, "book": book, "receipt": r}
    )
    return port.call("finish", **final)["state"]


if __name__ == "__main__":
    os.umask(0o077)
    try:
        p = policy()
        if sys.argv[1] == "scope":
            print(
                canonical(
                    {
                        k: p[k]
                        for k in (
                            "project",
                            "origin",
                            "module",
                            "start",
                            "end",
                            "keywords",
                            "aliases",
                        )
                    }
                )
            )
        else:
            payload = t04.decode(sys.stdin.buffer.readline(1800000))
            check(
                payload["origin"] == p["origin"] and payload["project"] == p["project"]
            )
            port = Port(p, payload["auth"])
            if sys.argv[1] == "checkpoint":
                print(port.call("checkpoint")["state"])
            elif clock() < p["end"]:
                print(port.call("status")["state"])
            else:
                print(process(port, payload.get("meeting")))
    except BaseException:  # noqa: BLE001 - prevent disclosure of transport and course content
        sys.exit("interrupted")
