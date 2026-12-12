"""Rejeu indépendant des mutations du parent commun."""
from pathlib import Path
from study import Lab, parse

for label, patch, expected in parse(Path(__file__).with_name("vectors.json").read_text()):
    lab = Lab()
    try:
        key = lab.catalog["FE-01"]
        lab.parents["rectangle"].update(patch)
        try:
            lab.prompt(key)
            accepted = True
        except ValueError as error:
            if str(error) != "unavailable":
                raise
            accepted = False
        if accepted is not expected:
            raise AssertionError(label)
        print(label, "admis" if accepted else "refus")
    finally:
        lab.db.close()
