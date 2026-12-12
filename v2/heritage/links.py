"""Generate opaque aliases exclusively inside the private Sites checkout."""

import json
from pathlib import Path
import sys
from mapping import build_index
from package_v1 import snapshot, assemble
from vault import check, raw, restore, sha


def aliases():
    packets, manifest, catalog = assemble(snapshot())
    db = restore(snapshot())
    docs, routes, _, _ = build_index(db)
    db.close()
    targets = {}
    anchors = {}

    def add(route, target):
        digest = sha(route.encode())
        check(targets.setdefault(digest, target) == target)

    for route, paths in routes.items():
        (path,) = paths
        parts = path.split("/")
        kind = parts[-2]
        key = docs[path]["id"]
        target = key
        if kind in ("artefacts", "images"):
            parent = path.rsplit("/", 2)[0]
            target = docs[parent]["id"] + "/"
            if kind == "images":
                images = sorted(
                    [
                        k
                        for k in docs
                        if k.rsplit("/", 2)[0] == parent and k.split("/")[-2] == kind
                    ],
                    key=lambda k: int(docs[k]["fields"]["ordre"]),
                )
                target += "images/" + str(images.index(path))
            else:
                target += key
                add(route + "/edit", target)
                add("/cours/" + parts[-3] + "/" + docs[path]["fields"]["type"], target)
        if kind == "cours":
            if route.endswith("/sources"):
                target += "/refs"
            else:
                for suffix in ("/traitement", "/images/new"):
                    add("/cours/" + parts[-1] + suffix, key)
        add(route, target)
    for url, page in [
        ("/cours", "index"),
        ("/revision", "review"),
        ("/vocabulaire", "words"),
        ("/recherche", "index"),
    ]:
        add(url, page)
    import base64

    def read(file):
        return json.loads(
            b"".join(base64.b64decode(packets[i][1]) for i in file["parts"])
        )

    for c in catalog["courses"]:
        k = c["key"]
        anchors[k] = True
        d = read(c["file"])
        for item in d["items"]:
            ref = k + "/" + item["key"]
            anchors[ref] = True
            for v in item["history"]:
                anchors[ref + "/" + v["key"]] = True
        for kind in ("images", "audio"):
            for n in range(len(d[kind])):
                anchors[f"{k}/{kind}/{n}"] = True
        if d["refs"]:
            anchors[k + "/refs"] = True
    for i, word in enumerate(read(catalog["lexicon"])):
        for k in set(word["courses"]):
            anchors[k + "/word/" + str(i)] = True
    check(len(routes) == manifest["routes"])
    return dict(edition=sha(raw(manifest)), targets=targets, anchors=anchors)


if __name__ == "__main__":
    target = Path(sys.argv[1]).resolve()
    check(
        target.name == "legacy-index.mjs"
        and (target.parent / ".openai/hosting.json").is_file()
    )
    check(
        json.loads((target.parent / ".openai/hosting.json").read_text())["project_id"]
        == json.loads((Path.home() / ".ilm-next/policy.json").read_text())["project"]
    )
    data = aliases()
    target.write_bytes(b"export default " + raw(data) + b";\n")
    print(
        "Opaque aliases:", len(data["targets"]), "study anchors:", len(data["anchors"])
    )
