"""Schémas JSON Draft 2020-12 du jeu fermé. Sortie sur stdout."""
import json

from fixtures import APPROVED
from study import EMPTY, TEXT


def record(**fields):
    return {"type": "object", "required": list(fields), "properties": fields,
            "additionalProperties": False}


def choice(*values):
    return {"enum": list(values)}


def variant(actions, value):
    return {"properties": {"action": choice(*actions), "value": value}}


ID = {"type": "string", "pattern": "^[a-z0-9-]{1,48}$"}
COMMAND = record(schema={"const": "ilm.practice/1"}, operation=ID, attempt=ID,
                 item=choice(*APPROVED), expected={"type": "integer", "minimum": 0},
                 action={}, value={}, lane=choice("guide", "free", "review"))
COMMAND["oneOf"] = [
    variant(sorted(EMPTY), {"type": "null"}),
    variant(sorted(TEXT), {"type": "string", "maxLength": 1024, "pattern": r"\S"}),
    variant(["self"], choice("matched", "partial", "different", "uncertain")),
    variant(["difficulty"], choice("hard")),
]
BOOL = {"type": "boolean"}
OBSERVATION = record(
    schema={"const": "ilm.observation/1"}, attempt=ID, item=choice(*APPROVED),
    knowledge=choice(*sorted({x["knowledge"] for x in APPROVED.values()})),
    kind=choice("consultation", "revealed", "recall", "open", "recognition",
                "ordering", "relation", "application"),
    day={"type": "string", "format": "date"},
    method=choice(None, "rule", "comparison", "abstain"),
    result=choice(None, "correct", "incorrect", "not_evaluated", "unlisted_or_ambiguous"),
    selfReport=choice(None, "matched", "partial", "different", "uncertain"),
    aided=BOOL, repeat=BOOL, hard=BOOL, local=BOOL,
)
# Seuls ces instantanés ont été annotés. Un schéma plus permissif accepterait
# par exemple un distracteur attribué au professeur ou une condition omise.
SCHEMA = {"$schema": "https://json-schema.org/draft/2020-12/schema",
          "oneOf": [choice(*APPROVED.values()), COMMAND, OBSERVATION]}

if __name__ == "__main__":
    print(json.dumps(SCHEMA, ensure_ascii=False, indent=2))
