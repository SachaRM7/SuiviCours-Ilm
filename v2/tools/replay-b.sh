#!/usr/bin/env bash
# Run only the frozen local qualification. No serve_local entry or real transport.
set -euo pipefail
umask 077
cd "$(git rev-parse --show-toplevel)"
rev=715932469d3ac69b17fc0da39b0a97f777b52eca
proofs=docs/ressources/refonte-v2/missions/t02-t03-b-t04-b/proofs
work=$(mktemp -d)
git diff --exit-code 26da3ebabaea210497532de34c38f013f304e057 "$rev" -- experiments/chain
git archive "$rev" experiments/chain "$proofs" | tar -x -C "$work"
cd "$work/experiments/chain"
export PYTHON=$(realpath "${PYTHON:?Absolute path to the dedicated venv interpreter}" -s)
clean(){ env -i PATH="$PATH" HOME="$work" PYTHON="$PYTHON" LANG=C.UTF-8 NO_PROXY=127.0.0.1,localhost HTTP_PROXY=http://127.0.0.1:1 HTTPS_PROXY=http://127.0.0.1:1 "$@"; }
clean "$PYTHON" -m pip check
diff -u <(sort -f requirements.txt) <(clean "$PYTHON" -m pip freeze | sort -f)
clean bash run.sh > "$work/log" || { tail -30 "$work/log"; exit 1; }
out=$(tail -1 "$work/log")
cat "$out/tests.txt"
grep -q 'Ran 19 tests' "$out/tests.txt"
for f in transfer.jsonl manifest.jsonl planned.json reopening.txt; do
  cmp "$out/$f" "$work/$proofs/$f"
  (cd "$out"; sha256sum "$f")
done
cat "$out/reopening.txt"
