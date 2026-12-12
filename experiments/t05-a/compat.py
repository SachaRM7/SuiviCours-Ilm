"""Rejeu indépendant des mutations du parent commun."""
from source import Authority, ROOT, load

for label, patch, expected in load("vectors.json"):
    try:
        Authority().resolve(dict(ROOT, **patch))
        accepted = True
    except ValueError:
        accepted = False
    if accepted is not expected:
        raise AssertionError(label)
    print(label, "admis" if accepted else "refus")
