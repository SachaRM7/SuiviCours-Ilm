"""Lossless index for a restored snapshot. No URL/token resolution; no active jobs."""

import json
import re
from collections import Counter, defaultdict
from urllib.parse import unquote, urlparse

from vault import check, get, raw, sha


def plain(value):
    # For index extraction only. The original typed Firestore value stays in the archive.
    if "mapValue" in value:
        return fields(value["mapValue"])
    if "arrayValue" in value:
        return [plain(v) for v in value["arrayValue"].get("values", [])]
    return next(iter(value.values()))


def fields(doc):
    return {k: plain(v) for k, v in doc.get("fields", {}).items()}


def files(value, bucket):
    if isinstance(value, list):
        for item in value:
            yield from files(item, bucket)
    if not isinstance(value, dict):
        return
    for name, v in value.items():
        if isinstance(v, str) and v:
            if name in ("storagePath", "audioStoragePath"):
                yield v
            elif name in ("url", "audioUrl", "pdfUrl", "imageUrl"):
                u = urlparse(v)
                prefix = "/v0/b/" + bucket + "/o/"
                if u.hostname == "firebasestorage.googleapis.com" and u.path.startswith(
                    prefix
                ):
                    yield unquote(u.path[len(prefix) :])
                elif u.scheme == "gs" and u.netloc == bucket:
                    yield u.path.lstrip("/")
                else:
                    yield None
        else:
            yield from files(v, bucket)


def build_index(db):
    origin = json.loads(get(db, "source"))
    docs = {}
    current = set()
    counts = Counter()
    for path, blob, h in db.execute("SELECT path,contents,sha FROM restored"):
        if path.startswith("objects/") and path.endswith("/meta"):
            info = json.loads(blob)["metadata"]
            counts["object_generations"] += 1
            if not info.get("timeDeleted"):
                current.add(info["name"])
        if path.startswith("missing/"):
            counts["absent_parents"] += 1
        if not path.startswith("documents/"):
            continue
        rel = path[len("documents/") :]
        doc = json.loads(blob)
        check(
            doc["name"]
            == f"projects/{origin['project']}/databases/(default)/documents/{rel}"
        )
        parts = rel.split("/")
        check(
            len(parts) % 2 == 0 and (parts[0] != "users" or parts[1] == origin["owner"])
        )
        # Unique immutable address per original path and revision. Never merge by title.
        key = sha(raw([origin["project"], origin["owner"], rel]))
        version = sha(raw([key, doc["updateTime"], h]))
        docs[rel] = {"id": key, "revision": version, "fields": fields(doc), "path": rel}
        group = parts[-2]
        counts[
            group
            if group
            in (
                "professeurs",
                "modules",
                "cours",
                "artefacts",
                "versions",
                "images",
                "references",
                "vocabulaire",
                "reviewMarks",
                "appState",
                "aiJobs",
                "prompts",
                "slugs",
                "users",
            )
            else "other"
        ] += 1
    routes = defaultdict(set)
    refs = set()
    errors = []
    for path, item in docs.items():
        parts = path.split("/")
        group, ident = parts[-2:]
        f = item["fields"]
        if (
            len(parts) > 2
            and "/".join(parts[:-2]) not in docs
            and parts[:-2] != ["users", origin["owner"]]
        ):
            errors.append(("parent", path))
        if group == "modules":
            routes["/modules/" + ident].add(path)
        if group == "cours":
            if (
                len(parts) != 6
                or f.get("moduleId") != parts[-3]
                or f.get("professeurId") != parts[1]
            ):
                errors.append(("course_parent", path))
            for suffix in ("", "/complet", "/ressources", "/sources"):
                routes["/cours/" + ident + suffix].add(path)
        if group == "artefacts" and f.get("type") in (
            "transcription_brute",
            "transcription_corrigee",
            "synthese",
            "fiche",
            "prompt_image",
        ):
            counts[f["type"]] += 1
        if group == "artefacts" and len(parts) >= 8:
            routes["/cours/" + parts[-3] + "/" + ident].add(path)
            version = path + "/versions/v" + str(f.get("version"))
            if version not in docs or docs[version]["fields"].get("contenu") != f.get(
                "contenu"
            ):
                errors.append(("version", path))
        if group == "images" and len(parts) >= 8:
            routes["/images/" + parts[-3] + "/" + ident].add(path)
        if group == "vocabulaire":
            occurrences = f.get("occurrences") or []
            if not isinstance(occurrences, list):
                errors.append(("invalid_occurrence", path))
                occurrences = []
            for occ in occurrences:
                if not isinstance(occ, dict) or not {
                    "professeurId",
                    "moduleId",
                    "coursId",
                } <= set(occ):
                    errors.append(("invalid_occurrence", path))
                    continue
                destination = "professeurs/{professeurId}/modules/{moduleId}/cours/{coursId}".format(
                    **occ
                )
                if destination not in docs:
                    errors.append(("occurrence", path))
        for name in files(f, origin["bucket"]):
            if name is None:
                errors.append(("unresolved_url", path))
            else:
                refs.add(name)
                if not origin.get("storage_checked", True):
                    errors.append(("unverified_object", path))
                elif name not in current:
                    errors.append(("missing_object", path))
    for path, item in docs.items():
        href = item["fields"].get("href")
        if isinstance(href, str):
            u = urlparse(href)
            if (
                re.match(r"^/(?:cours|images|modules)/", u.path)
                and len(routes.get(unquote(u.path), set())) != 1
            ):
                errors.append(("unresolved_link", path))
    counts.update(
        {
            "documents": len(docs),
            "objects": len(current),
            "unreferenced_objects": len(current - refs),
            "ambiguous_routes": sum(len(dest) > 1 for dest in routes.values()),
        }
    )
    if not origin.get("storage_checked", True):
        for label in ("objects", "object_generations", "unreferenced_objects"):
            counts.pop(label, None)
        counts["storage_unchecked"] = 1
    counts.update(kind for kind, _ in errors)
    return docs, routes, errors, counts


def inspect_archive(db):
    docs, _routes, _errors, counts = build_index(db)
    check(len({d["id"] for d in docs.values()}) == len(docs))
    return dict(counts)
