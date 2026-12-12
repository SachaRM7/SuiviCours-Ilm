"""Private in-memory transfer set. Keep the typed original apart from the reader."""

import base64
import gzip
import json
import re
from collections import Counter

from mapping import build_index
from reconcile import media, verify
from vault import BASE, check, get, raw, restore, sha


def assemble(root):
    stats = verify(root)
    db = restore(root)
    docs, routes, _, _ = build_index(db)
    packets = {}

    def pack(data, kind):
        ids = []
        for i in range(0, len(data), 384 * 1024):
            chunk = data[i : i + 384 * 1024]
            encoded = base64.b64encode(chunk).decode()
            digest = sha(encoded.encode())
            check(digest not in packets or packets[digest] == (kind, encoded))
            packets[digest] = (kind, encoded)
            ids.append(digest)
        check(b"".join(base64.b64decode(packets[i][1]) for i in ids) == data)
        return {"parts": ids, "digest": sha(data), "size": len(data)}

    media_index = {}
    for item in json.loads(get(db, "inventory")):
        b = media(db, item)
        mime = item["contentType"]
        check(mime in ("image/png", "audio/x-m4a", "audio/mp4"))
        media_index[item["name"]] = {
            "mime": "image/png" if mime == "image/png" else "audio/mp4",
            **pack(b, "media"),
        }
    # Preserve exact bytes for all non-media entries, including generations,
    # relationships, anchors and the complete metadata. Never serve this via the UI.
    enc = {
        p: base64.b64encode(data).decode()
        for p, data in db.execute("SELECT path,contents FROM restored ORDER BY path")
        if not (p.startswith("objects/") and not p.endswith("/meta"))
    }
    archive = gzip.compress(raw({"entries": enc, "media": media_index}), mtime=0)
    reopened = json.loads(gzip.decompress(archive))
    original = reopened["entries"]
    check(reopened["media"] == media_index)
    for p, h in db.execute("SELECT path,sha FROM restored"):
        if p in original:
            check(sha(base64.b64decode(original[p])) == h)
        else:
            _, generation, name = p.split("/", 2)
            name, offset = name.rsplit("/", 1)
            part = media_index[name]["parts"][int(offset) * 512 // 384 :]
            check(generation and part)
    # Rebuild each object in the same 512 KiB slices and compare every hash.
    for item in json.loads(get(db, "inventory")):
        obj = media_index[item["name"]]
        payload = b"".join(base64.b64decode(packets[i][1]) for i in obj["parts"])
        for n, i in enumerate(range(0, len(payload), 512 * 1024)):
            key = "objects/" + item["generation"] + "/" + item["name"] + "/" + str(n)
            check(get(db, key) == payload[i : i + 512 * 1024])

    def group(tag):
        return [(p, d["fields"]) for p, d in docs.items() if p.split("/")[-2] == tag]

    def pick(f, *keys):
        return {k: f.get(k) for k in keys}

    def title(p):
        return docs[p]["fields"]["nom"]

    def edition(p, f):
        return {
            "key": docs[p]["id"],
            **pick(f, "type", "version", "contenu", "createdAt", "restoredFromVersion"),
        }

    def docpack(obj):
        data = raw(obj)
        check(
            not re.search(
                rb'https?://[^\s"]*(?:token=|X-Goog-Signature=)|firebaseStorageDownloadTokens|sk-ant-',
                data,
                re.IGNORECASE,
            )
        )
        return pack(data, "reader")

    vocab = []
    for p, f in group("vocabulaire"):
        vocab.append(
            {
                **pick(
                    f, "arabe", "translitteration", "glose", "gloseAlternatives", "tags"
                ),
                "courses": [
                    docs[
                        "professeurs/{professeurId}/modules/{moduleId}/cours/{coursId}".format(
                            **x
                        )
                    ]["id"]
                    for x in f["occurrences"]
                ],
            }
        )
    states = {p.split("/")[-1]: f["value"] for p, f in group("appState")}
    modules = [
        {"key": docs[p]["id"], "name": f["nom"], "teacher": title(p.rsplit("/", 2)[0])}
        for p, f in group("modules")
    ]
    courses = []
    used = set()
    counts = Counter()
    for path, f in group("cours"):
        ident = path.split("/")[-1]
        parent = path.rsplit("/", 2)[0]
        descriptor = {
            "key": docs[path]["id"],
            "module": docs[parent]["id"],
            "name": f.get("titre") or "Séance " + str(f["numero"]),
            "date": f["date"],
            "number": int(f["numero"]),
        }

        def children(tag, prefix=path):
            return [(k, v) for k, v in group(tag) if k.rsplit("/", 2)[0] == prefix]

        items = [
            {
                **edition(p, v),
                "history": [edition(k, w) for k, w in children("versions", p)],
            }
            for p, v in children("artefacts")
        ]
        figures = []
        for _, im in sorted(children("images"), key=lambda x: int(x[1]["ordre"])):
            used.add(im["storagePath"])
            figures.append(
                {
                    **media_index[im["storagePath"]],
                    **pick(im, "verification", "promptUtilise"),
                }
            )
        audio = []
        for a in sorted(
            f.get("audioParts") or [{"storagePath": f.get("audioStoragePath")}],
            key=lambda a: int(a.get("ordre", 0)),
        ):
            if a["storagePath"]:
                used.add(a["storagePath"])
                audio.append(media_index[a["storagePath"]])
        refs = [v for _, v in children("references")]
        draft = states.get("treatment-" + ident, {}).get("results", {})
        jobs = [
            pick(j, "status", "createdAt", "completedAt", "stepTitle", "text")
            for _, j in group("aiJobs")
            if j.get("courseId") == ident
        ]
        details = {
            "items": items,
            "images": figures,
            "audio": audio,
            "refs": refs,
            "steps": f["etapes"],
            "jobs": jobs,
            "draft": {k: x for k, x in draft.items() if x},
        }
        courses.append(
            {
                **descriptor,
                "supports": len(items),
                "images": len(figures),
                "audio": len(audio),
                "file": docpack(details),
            }
        )
        counts.update(
            {
                "artefacts": len(items),
                "references": len(refs),
                "versions": sum(len(x["history"]) for x in items),
                "images": len(figures),
                "aiJobs": len(jobs),
            }
        )
    check(used == set(media_index))
    check(all(counts[k] == stats.get(k, 0) for k in counts))
    check(len(courses) == stats["cours"] and len(vocab) == stats["vocabulaire"])
    catalog = {
        "modules": modules,
        "courses": sorted(courses, key=lambda c: c["number"]),
        "lexicon": docpack(vocab),
        "revision": states.get("revision"),
        "marks": [
            pick(m, "label", "kind", "createdAt") for _, m in group("reviewMarks")
        ],
    }
    private = pack(archive, "source")
    index = docpack(catalog)
    manifest = {
        "index": index,
        "source": private,
        "records": stats["documents"],
        "manifest": stats["manifest"],
        "packets": {k: v[0] for k, v in packets.items()},
        "routes": len(routes),
    }
    db.close()
    return packets, manifest, catalog


def snapshot():
    (root,) = BASE.glob("v1-*")
    return root


if __name__ == "__main__":
    parts, manifest, catalog = assemble(snapshot())
    print(
        len(parts),
        "parts",
        manifest["records"],
        "documents",
        len(catalog["courses"]),
        "courses",
        manifest["routes"],
        "routes",
    )
