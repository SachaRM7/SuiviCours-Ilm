"""Contrôle facultatif indépendant du décodeur Python, avec jsonschema préinstallé."""
from importlib.metadata import version

from jsonschema import Draft202012Validator

from schemas import SCHEMA
from test_study import CATALOG, REVISED, D, Lab, answer, command

Draft202012Validator.check_schema(SCHEMA)
validator = Draft202012Validator(SCHEMA)
lab = Lab()
answer(lab, 2, "مستطيل")
for x in CATALOG + [REVISED] + lab.observations(D, D) + [
        command(1, "start", 0), command(2, "submit", 1, "مستطيل")]:
    validator.validate(x)
for bad in (dict(command(2, "start", 0), authority=True),
            command(2, "submit", 1, ""), dict(CATALOG[0], dependencies=[])):
    if validator.is_valid(bad):
        raise AssertionError("invalid accepted")
lab.db.close()
print("jsonschema", version("jsonschema"), "Draft 2020-12 · 12 acceptations, 3 rejets")
