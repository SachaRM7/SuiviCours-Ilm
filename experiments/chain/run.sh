#!/usr/bin/env bash
# No external service. Run with dependencies installed in an isolated venv.
set -euo pipefail
cd "$(dirname "$0")"
umask 077
export PYTHONUTF8=1
unset PYTHONOPTIMIZE
py=${PYTHON:-python3}
out=$(mktemp -d)
"$py" -m unittest -v >"$out/tests.txt" 2>&1 || { cat "$out/tests.txt"; exit 1; }
cat "$out/tests.txt"
"$py" demo.py >"$out/demo.txt"
head -n 2 "$out/demo.txt" >"$out/transfer.jsonl"
root=$(tail -n 1 "$out/demo.txt")
node verify.mjs "$root" >"$out/manifest.jsonl"
cat "$out/manifest.jsonl"
mkdir "$out/incomplete"
cp "$root"/planned.{txt,json} "$out/incomplete/"
if node verify.mjs "$out/incomplete" >"$out/negative.log" 2>&1; then exit 1; fi
grep -q 'ENOENT.*extra.txt' "$out/negative.log"
echo "Missing original rejected" | tee "$out/reopening.txt"
cp "$root"/extra.{txt,json} "$out/incomplete/"
printf '\n' >>"$out/incomplete/extra.txt"
if node verify.mjs "$out/incomplete" >"$out/negative.log" 2>&1; then exit 1; fi
grep -q 'AssertionError' "$out/negative.log"
echo "Extra newline rejected" | tee -a "$out/reopening.txt"
cp "$root/planned.json" "$out/"
echo "SQLite: $root"
echo "$out"
