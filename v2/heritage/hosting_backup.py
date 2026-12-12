"""Preserve an independent, encrypted copy of the exact prior Hosting files."""

import gzip
import json
import re
import httpx
from switch_host import PUBLIC
from vault import BASE, Vault, check, get, private_bytes, raw, restore, sha, write_once


def archive():
    fallback = json.loads(private_bytes(BASE / "fallback"))
    prior = restore(BASE / fallback["root"])
    manifest = get(prior, "hosting")
    check(sha(manifest) == fallback["digest"])
    files = json.loads(manifest)["files"]
    total = int(json.loads(get(prior, "live"))["release"]["version"]["versionBytes"])
    check(0 < total < 4 * 1024**2)
    store = Vault("v1")
    store.save("hosting", manifest)
    observed = 0
    with httpx.Client(
        timeout=20, follow_redirects=False, headers={"Accept-Encoding": "gzip"}
    ) as guest:
        for path, digest in files.items():
            check(
                re.fullmatch(r"/[A-Za-z0-9._/-]+", path)
                and ".." not in path
                and not path.startswith("//")
            )
            with guest.stream("GET", PUBLIC + path) as response:
                response.raise_for_status()
                body = bytearray()
                for chunk in response.iter_raw():
                    check(observed + len(body) + len(chunk) <= total)
                    body.extend(chunk)
                # The CDN can serve small images without HTTP content encoding.
                # Accept reconstruction only if byte-exact against the signed-in manifest.
                if sha(body) != digest and not response.headers.get("content-encoding"):
                    data = gzip.compress(bytes(body), compresslevel=9, mtime=0)
                    body = data[:9] + bytes([3]) + data[10:]
                check(sha(body) == digest and gzip.decompress(body))
                observed += len(body)
                store.save("gzip" + path, bytes(body))
    check(observed == total)
    root = store.finish()
    restored = restore(root)
    check(get(restored, "hosting") == manifest)
    for path, digest in files.items():
        check(sha(get(restored, "gzip" + path)) == digest)
    write_once(
        BASE / "hosting-backup", raw({"root": root.name, "digest": fallback["digest"]})
    )
    print("Verified prior Hosting files:", len(files), "bytes:", observed)


if __name__ == "__main__":
    try:
        archive()
    except Exception as exc:
        import traceback

        print(
            "Archive interrupted",
            type(exc).__name__,
            [
                f.lineno
                for f in traceback.extract_tb(exc.__traceback__)
                if f.filename == __file__
            ],
        )
        raise SystemExit(1)
