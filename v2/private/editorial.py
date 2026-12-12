"""Private offline edition. No credential, transport, API receipt or network."""

import os
import re
import sys
from course import HOME, read_source, validate, check, digest, render
from t04 import decode, nonempty


def load():
    src = read_source()
    file = HOME / "editorial.json"
    check(not file.is_symlink() and file.stat().st_mode & 0o077 == 0)
    raw = file.read_bytes()
    obj = decode(raw)
    check(set(obj) == {"title", "subtitle", "sha", "result"})
    check(obj["sha"] == src["sha"])
    check(all(nonempty(obj[k]) for k in ("title", "subtitle")))
    result = validate(src, obj["result"])
    for n, (a, b) in enumerate(zip(src["blocks"], result["passages"]), 1):
        # A local copyedit cannot silently rewrite Arabic quotations.
        arabic = r"[\u0600-\u06ff]+"
        check(re.findall(arabic, a["text"]) == re.findall(arabic, b["text"]))
        if b["status"] in ("ambiguous", "reported_unverified"):
            check(any(x["source"] == n for x in result["notes"]))
    check(not (HOME / "STOP").exists())
    return dict(**obj, blocks=src["blocks"], editorial=True, release=digest(raw))


if __name__ == "__main__":
    os.umask(0o077)
    try:
        edition = load()
        name = sys.argv[1]
        check(re.fullmatch(r"Etude(-[0-9]+)?\.html", name))
        check(os.getenv("ILM_EDITORIAL_REVIEW") == edition["release"])
        check(load() == edition)
        render(edition, name)
        print("Édition locale contrôlée, sans appel API.")
    except Exception:
        sys.exit(
            "Édition refusée. Vérifier la révision, les sources et les droits locaux."
        )
