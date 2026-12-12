"""Annotated synthetic lesson. The annotation is trusted test data, never inferred."""

from hashlib import sha256
import json


def canonical(value):
    return json.dumps(
        value,
        ensure_ascii=False,
        sort_keys=True,
        separators=(",", ":"),
        allow_nan=False,
    )


def fingerprint(value):
    return sha256(canonical(value).encode()).hexdigest()


# Trusted segmentation: each unit is indivisible, including its conditions.
RAW = {
    "area": "pour un rectangle on multiplie la longueur par la largeur seulement après avoir exprimé les deux dans la même unité de longueur le résultat est en unités carrées",
    "word": "le mot arabe مُسْتَطِيل signifie rectangle",
    "report": "on m’a rapporté cette formule mesurer avant de calculer je n’en connais pas l’auteur",
    "gap": "autre sujet la règle du jeu est de passer son tour sauf si [voix indéterminée, inaudible]",
}
TEXT = {
    "area": "Pour un rectangle, on multiplie la longueur par la largeur seulement après avoir exprimé les deux dans la même unité de longueur. Le résultat est en unités carrées.",
    "word": "Le mot arabe مُسْتَطِيل signifie rectangle.",
    "report": "On m’a rapporté cette formule, « mesurer avant de calculer ». Je n’en connais pas l’auteur.",
}
TITLE = {
    "area": "Calculer une aire",
    "word": "Nommer la figure",
    "report": "Formule rapportée",
}
STATUS = {
    "area": "teaching",
    "word": "teaching",
    "report": "reported_unverified",
    "gap": "ambiguous",
}
GLOSS = "مُسْتَطِيل"
RULE = "Aire du rectangle = longueur × largeur, après conversion dans la même unité de longueur. Résultat en unités carrées."
# Contextual objectives, not a requirement to fill every format.
GOALS = {
    "area": {"overview", "recall", "practice", "relation", "illustrate"},
    "word": {"bilingual", "recall"},
    "report": set(),
    "gap": set(),
}
PARENTS = {
    "correction": None,
    "course": "correction",
    "knowledge": "course",
    "summary": "knowledge",
    "sheet": "knowledge",
    "exercise": "knowledge",
    "vocabulary": "knowledge",
    "graphic": "knowledge",
    "extension": "knowledge",
}
INTENT = {
    "summary": "overview",
    "sheet": "recall",
    "exercise": "practice",
    "vocabulary": "bilingual",
    "graphic": "relation",
    "extension": "illustrate",
}


def plan(unit):
    if STATUS[unit] == "ambiguous":
        return {}
    result = {"correction": "faithful", "course": "structure"}
    if STATUS[unit] == "teaching":
        result["knowledge"] = "identify"
        for kind, intent in INTENT.items():
            if intent in GOALS[unit]:
                result[kind] = intent
    return result


def sections(revision):
    if revision == 1:
        return RAW
    if revision == 2:
        return {**RAW, "word": RAW["word"].replace("le mot", "le terme")}
    raise ValueError("unreviewed fixture")


def original(revision=1):
    text = "\n".join(sections(revision).values())
    return dict(
        session="fixture-geometry",
        revision=revision,
        complete=True,
        linked=True,
        text=text,
        hash=sha256(text.encode()).hexdigest(),
    )


def span(unit, revision):
    text = original(revision)["text"]
    part = sections(revision)[unit]
    start = text.index(part)
    return [start, start + len(part)]


def origin(kind):
    if kind == "exercise":
        return "ai_application"
    if kind == "extension":
        return "ai_example"
    if kind in ("correction", "course"):
        return "teacher_edited"
    return "derived_from_teaching"


def payload(unit, kind, parent, excerpt):
    """Deterministic simulated content. The provider has no network adapter."""
    if kind == "correction":
        text = excerpt[0].upper() + excerpt[1:]
        text = text.replace("rectangle on", "rectangle, on").replace(
            "longueur le résultat", "longueur. Le résultat"
        )
        text = text.replace("formule mesurer", "formule, « mesurer").replace(
            "calculer je", "calculer ». Je"
        )
        return {"text": text + "."}
    if kind == "course":
        return {"title": TITLE[unit], "body": parent["text"]}
    if kind == "knowledge":
        return {"concept": parent["title"], "statement": parent["body"]}
    if kind == "summary":
        return {"abstract": RULE}
    if kind == "sheet":
        return {
            "cue": "Comment calculer l’aire ?"
            if unit == "area"
            else "Comment dit-on rectangle en arabe ?",
            "recall": parent["statement"],
        }
    if kind == "exercise":
        return {
            "family": "application",
            "question": "Un rectangle mesure 3 cm sur 2 cm. Quelle est son aire ?",
            "answer": "6 cm²",
            "criteria": ["même unité", "multiplication", "unité carrée"],
            "feedback": parent["statement"],
        }
    if kind == "vocabulary":
        return {"ar": GLOSS, "fr": "rectangle", "occurrence": parent["statement"]}
    if kind == "graphic":
        return {
            "format": "relation",
            "nodes": ["longueur", "largeur", "aire"],
            "operation": "multiply",
            "alt": RULE,
        }
    if kind == "extension":
        return {
            "example": "4 cm × 2 cm = 8 cm²",
            "proof": {"sides_cm": [4, 2], "area_cm2": 8},
        }
    raise ValueError("unplanned")


def simulate(request):
    unit, kind = request["unit"], request["kind"]
    return canonical(
        {
            "stop_reason": "end_turn",
            "result": {
                "contract": request["contract"],
                "input": fingerprint(request),
                "source_status": STATUS[unit],
                "origin": origin(kind),
                "body": payload(unit, kind, request["parent_body"], request["excerpt"]),
            },
        }
    )


class Invalid(ValueError):
    pass


def unique(pairs):
    if len(dict(pairs)) != len(pairs):
        raise Invalid("duplicate_keys")
    return dict(pairs)


def require(condition, reason):
    if not condition:
        raise Invalid(reason)


def validate(request, raw):
    """Closed fixture oracle. No generic claim of semantic verification."""
    try:
        envelope = json.loads(raw, object_pairs_hook=unique)
    except (json.JSONDecodeError, TypeError, RecursionError):
        raise Invalid("malformed") from None
    require(
        type(envelope) is dict and set(envelope) == {"stop_reason", "result"},
        "envelope",
    )
    require(envelope["stop_reason"] == "end_turn", "incomplete_or_refused")
    r = envelope["result"]
    require(
        type(r) is dict
        and set(r) == {"contract", "input", "source_status", "origin", "body"},
        "schema",
    )
    u, k = request["unit"], request["kind"]
    require(
        k in plan(u)
        and r["contract"] == request["contract"]
        and r["input"] == fingerprint(request),
        "binding",
    )
    require(r["origin"] == origin(k) and r["source_status"] == STATUS[u], "attribution")
    b = r["body"]
    require(type(b) is dict, "body")
    revision = request["source_revision"]
    reference = (
        TEXT[u]
        if revision == 1 or u != "word"
        else TEXT[u].replace("Le mot", "Le terme")
    )
    # Independent reference checks on the closed corpus, including wording of conditions.
    if k == "correction":
        expected = {"text": reference}
        require(request["excerpt"] == sections(revision)[u], "excerpt")
    elif k == "course":
        expected = {"title": TITLE[u], "body": reference}
    elif k == "knowledge":
        expected = {"concept": TITLE[u], "statement": reference}
    elif k == "summary":
        expected = {"abstract": RULE}
    elif k == "sheet":
        expected = {
            "cue": {
                "area": "Comment calculer l’aire ?",
                "word": "Comment dit-on rectangle en arabe ?",
            }[u],
            "recall": reference,
        }
    elif k == "exercise":
        expected = {
            "family": "application",
            "question": "Un rectangle mesure 3 cm sur 2 cm. Quelle est son aire ?",
            "answer": f"{3 * 2} cm²",
            "criteria": ["même unité", "multiplication", "unité carrée"],
            "feedback": reference,
        }
    elif k == "vocabulary":
        require(GLOSS in RAW[u], "occurrence")
        expected = {"ar": GLOSS, "fr": "rectangle", "occurrence": reference}
    elif k == "graphic":
        expected = {
            "format": "relation",
            "nodes": ["longueur", "largeur", "aire"],
            "operation": "multiply",
            "alt": RULE,
        }
    elif k == "extension":
        expected = {
            "example": f"4 cm × 2 cm = {4 * 2} cm²",
            "proof": {"sides_cm": [4, 2], "area_cm2": 4 * 2},
        }
    require(
        b == expected and canonical(b) == canonical(expected),
        "unsupported_or_incomplete",
    )
    return r
