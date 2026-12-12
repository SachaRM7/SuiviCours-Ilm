"""Private, explicitly reviewed derivative. Never overwrites the API candidate."""

import os
import re
import sys
import jsonschema
from course import HOME, read_source, schema, check, digest, validate, render
from t04 import decode, canonical, price
from direct import registry, tx, MODEL, MAX_OUTPUT, WORST_USD, READER


def protected(name):
    path = HOME / name
    check(path.is_file() and not path.is_symlink() and path.stat().st_mode & 0o277 == 0)
    return path.read_bytes()


def checked(db):
    src = read_source()
    check(not (HOME / "STOP").exists())
    receipt = db.execute("SELECT * FROM receipt WHERE id=1").fetchone()
    check(receipt and receipt["state"] in ("checking", "review", "revised"))
    check(
        receipt["original"] == src["sha"]
        and receipt["request_id"]
        and receipt["message_id"]
    )
    raw = protected("candidate.json")
    local = protected("editorial.json")
    draft = protected("revision.json")
    original, offline, rev = map(decode, (raw, local, draft))
    check(rev["parent"] == digest(raw) == receipt["version"])
    check(
        rev["original"] == offline["sha"] == src["sha"]
        and rev["local"] == digest(local)
    )
    response = decode(protected("response.json"))
    check(response["model"] == MODEL and response["stop"] == "end_turn")
    check(
        response["text"] == [response["text"][0]]
        and canonical(decode(response["text"][0])).encode() == raw
    )
    usage = response["usage"]
    check(0 < usage["output_tokens"] <= MAX_OUTPUT)
    check(
        0
        < price(MODEL, usage["input_tokens"], usage["output_tokens"])
        == receipt["estimate_usd"]
        <= WORST_USD
    )
    check(jsonschema.Draft202012Validator(schema).is_valid(original))
    validate(src, offline["result"])
    result = validate(src, rev["result"])
    origins = rev["origins"]
    check(result.keys() == origins.keys())
    parents = {"claude": original, "codex": offline["result"]}
    for kind, items in result.items():
        check(items and len(items) == len(origins[kind]))
        for i, (item, (author, n)) in enumerate(zip(items, origins[kind])):
            check(
                author in parents
                and type(n) is int
                and 0 <= n < len(parents[author][kind])
            )
            if kind == "passages":
                check(n == i)
                ar = r"[\u0600-\u06ff]+"
                check(
                    re.findall(ar, item["text"])
                    == re.findall(ar, src["blocks"][i]["text"])
                )
                if item["status"] in ("ambiguous", "reported_unverified"):
                    check(any(x["source"] == i + 1 for x in result["notes"]))
            elif author == "codex":
                check(item == offline["result"][kind][n])
    return dict(
        **src,
        title=offline["title"],
        subtitle=offline["subtitle"],
        model=MODEL,
        release=digest(draft),
        parent=digest(raw),
        origins=origins,
        result=result,
    )


def revision(publish=False):
    db = registry()
    try:
        with tx(db):
            data = checked(db)
            if publish:
                check(os.getenv("ILM_REVIEWED_SHA256") == data["release"])
                db.execute(
                    "CREATE TABLE IF NOT EXISTS revision (id INTEGER PRIMARY KEY CHECK(id=1), parent TEXT, released TEXT)"
                )
                db.execute(
                    "INSERT OR IGNORE INTO revision VALUES(1,?,?)",
                    (data["parent"], data["release"]),
                )
            row = db.execute("SELECT * FROM revision WHERE id=1").fetchone()
            check(
                row
                and row["parent"] == data["parent"]
                and row["released"] == data["release"]
            )
            check(not (HOME / "STOP").exists() and read_source()["sha"] == data["sha"])
            if publish:
                render(data, READER)
                db.execute(
                    "UPDATE receipt SET state='revised' WHERE id=1 AND state IN ('checking','review')"
                )
            check(db.execute("SELECT id FROM receipt WHERE state='revised'").fetchone())
            return data
    finally:
        db.close()


if __name__ == "__main__":
    os.umask(0o077)
    try:
        revision(publish=True)
        print("Édition révisée contrôlée. Candidat original conservé.")
    except Exception:
        sys.exit("Révision refusée. Aucun renvoi.")
