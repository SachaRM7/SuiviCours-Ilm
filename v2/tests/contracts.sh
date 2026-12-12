#!/usr/bin/env bash
set -eu
cd "$(git rev-parse --show-toplevel)"
tmp=$(mktemp -d)
for rev in 1eb3c5579a2f1f8732191f517d7367ad94b335ab 5ed3848cd909e063b0e943c6cdddca3c26a5190a 31c56d990cd930a8006ce453b228143339943a0e 715932469d3ac69b17fc0da39b0a97f777b52eca; do
 git archive "$rev" experiments | tar -xf - -C "$tmp"
done
for n in 6 7;do
 for f in v2/lab/t0$n/*;do
  if [[ $f != *bridge.py ]];then cmp "$f" "$tmp/experiments/t0$n-a/$(basename "$f")";fi
 done
done
cd "$tmp/experiments"
(cd t05-a; python3 -B compat.py) >v5
(cd t06-a; node compat.cjs) >v6
(cd t07-a; python3 -B compat.py) >v7
cmp v5 v6;cmp v6 v7;cat v5;sha256sum v5 v6 v7
PYTHONPATH=t05-a:t07-a:chain python3 -B - <<'PY'
from source import Authority,ROOT,LESSON
from fixtures import RECTANGLE,SOURCES
from lesson import RAW,STATUS,TEXT
assert Authority().resolve(ROOT)==RECTANGLE and LESSON==SOURCES["rectangle"]
assert TEXT["area"]!=SOURCES["aire"] and "gap" in RAW and STATUS["gap"]=="ambiguous"
assert all(k not in SOURCES for k in RAW)
print("T05 parent et texte exacts. B conserve ses identités et ne fournit aucun alias implicite.")
PY
(cd t06-a;node test.cjs)
(cd t07-a; python3 -B -m unittest -v;python3 -B check_schema.py)
