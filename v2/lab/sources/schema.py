"""Schemas for synthetic JSON values. No provider API implied."""
from jsonschema import Draft202012Validator
from jsonschema.exceptions import ValidationError


def closed(**fields):
    return dict(type="object", required=list(fields), properties=fields,
                additionalProperties=False)


def literal(value):
    return {"const": value}


def choice(*values):
    return {"enum": list(values)}


TEXT = dict(type="string", minLength=1, maxLength=512, pattern=r"\S")
COUNT = dict(type="integer", minimum=1, maximum=2**31 - 1)
MARK = dict(synthetic=literal(True))
PARENT = closed(**MARK, schema=literal("ilm.pu2/1"), account=literal("demo"),
                professor=literal("prof"), module=literal("formes"),
                course=literal("atelier"), source=literal("fixture"),
                revision=COUNT, unit=literal("rectangle"), version=COUNT,
                voice=literal("teacher"), reference=literal("unspecified"),
                status=choice("withdrawn", "available"), epoch=COUNT)
REF = closed(book=TEXT, author=TEXT, edition=TEXT, locator=TEXT, version=COUNT)
SEARCH = closed(**MARK, schema=literal("ilm.search/1"), corpus=literal("museum/1"),
                query=TEXT, target=REF, form=choice("quote", "paraphrase"),
                wording=TEXT, parent=PARENT)
HIT = closed(id=TEXT, ref=REF, snippet=TEXT)
RESULT = closed(**MARK, schema=literal("ilm.hits/1"),
                outcome=choice("ok", "timeout", "quota", "denied", "offline"),
                hits=dict(type="array", maxItems=5, items=HIT, uniqueItems=True))
PAGE = closed(**MARK, schema=literal("ilm.passage/1"), id=TEXT, ref=REF, text=TEXT)
RECEIPT = closed(**MARK, schema=literal("ilm.evidence/1"), request=SEARCH,
                 result=RESULT, consulted={"anyOf": [PAGE, {"type": "null"}]},
                 digest={"anyOf": [{"type": "null"}, dict(type="string", pattern="^[a-f0-9]{64}$")]},
                 outcome=choice("simulated_match", "withheld"),
                 reason=choice("text_only", "not_found", "ambiguous", "wrong_reference",
                               "no_page", "broken_link", "text_mismatch", "not_verbatim",
                               "timeout", "quota", "denied", "offline", "untrusted_page"))
COMMAND = closed(**MARK, schema=literal("ilm.recheck/1"), expected=COUNT,
                 key=dict(type="string", pattern=r"^[a-z0-9-]{1,32}$"),
                 operation=choice("withdraw", "restore"))


def validate(schema, obj):
    # JSON Schema allows 1.0 as an integer. The exchange profile does not.
    def check_types(v, depth):
        if depth > 8 or type(v) not in (dict, list, int, str, bool, type(None)):
            raise ValueError("type")
        if type(v) in (dict, list):
            if len(v) > 24:
                raise ValueError("size")
            for child in v.values() if type(v) is dict else v:
                check_types(child, depth + 1)

    check_types(obj, 0)
    try:
        Draft202012Validator(schema).validate(obj)
    except ValidationError:
        raise ValueError("invalid_contract") from None
