"""Read only public generic routes. Test actual archived paths in a network-isolated browser."""

import json
from pathlib import Path
import httpx
import subprocess
from switch_host import PUBLIC, build
from vault import check, private_bytes, raw, restore, sha
from mapping import build_index
from package_v1 import snapshot
from links import aliases


def test():
    origin = json.loads(private_bytes(Path.home() / ".ilm-next/policy.json"))["origin"]
    files, config = build(origin)
    headers = config["headers"][0]["headers"]
    with httpx.Client(timeout=12, follow_redirects=False) as guest:
        for path in (
            "/",
            "/index.html",
            "/cours",
            "/revision",
            "/vocabulaire",
            "/sw.js",
        ):
            r = guest.get(PUBLIC + path, headers={"Cache-Control": "no-cache"})
            check(r.status_code == 200)
            check(r.content == files["/sw.js" if path == "/sw.js" else "/index.html"])
            for name, value in headers.items():
                if name == "Cache-Control":
                    check("no-store" in r.headers.get(name, ""))
                else:
                    check(r.headers.get(name) == value)
            if path == "/":
                html = r.content.decode()
        for path in ("/", "/r/" + sha(b"/revision"), "/api/study"):
            r = guest.get(origin + path, headers={"X-Ilm": "2"})
            check(r.status_code in (401, 403))
    db = restore(snapshot())
    _, routes, _, _ = build_index(db)
    db.close()
    targets = aliases()["targets"]
    cases = [(p, sha(p.encode())) for p in routes]
    check(all(digest in targets for p, digest in cases))
    proc = subprocess.run(
        ["node", str(Path(__file__).with_name("bridge.webkit.cjs"))],
        input=raw({"html": html, "headers": headers, "cases": cases, "origin": origin}),
        capture_output=True,
        timeout=90,
    )
    check(proc.returncode == 0)
    print(
        "Public entry points: 6. Anonymous refusals: 3. Historical WebKit navigations:",
        len(cases),
    )


if __name__ == "__main__":
    try:
        test()
    except Exception as exc:
        import traceback

        print(
            "Check interrupted",
            type(exc).__name__,
            [
                f.lineno
                for f in traceback.extract_tb(exc.__traceback__)
                if f.filename == __file__
            ],
        )
        raise SystemExit(1)
