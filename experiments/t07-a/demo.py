"""Exemple expurgé reproductible. Données fictives exclusivement."""
from datetime import timedelta
import json

from fixtures import token
from study import Lab
from test_study import answer, play, D, POLICY

lab = Lab()
play(lab, 1, ["start", "reveal", ("self", "partial")])
answer(lab, 2, "مستطيل", "word")
answer(lab, 3, "cm²", "surface", hint=True)
answer(lab, 4, "A", "choice")
answer(lab, 7, "Je multiplie.", "open")
answer(lab, 8, "2×3=6 cm²", "case")
lab.today += timedelta(days=3)
plan = lab.plan(**POLICY)
lab.freeze("mixed", token(plan), **POLICY)
stats = lab.indicators(D, lab.today)
lab.parents["rectangle"].update(status="withdrawn", epoch=2)
print(json.dumps(dict(synthetic=True, local=stats, before=plan, after=lab.continue_plan("mixed"),
                      reconciliation=lab.reconcile()), indent=2, ensure_ascii=False))
lab.db.close()
