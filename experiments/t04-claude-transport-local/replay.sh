#!/bin/sh
# Requirements must be available locally. Never bootstrap via the network.
set -eu
cd "$(dirname "$0")"
python -B - <<'PY'
from importlib.metadata import version
from pathlib import Path
import hashlib, sqlite3, sys
print("Python", sys.version.split()[0], "SQLite", sqlite3.sqlite_version)
for line in Path("requirements.txt").read_text().splitlines():
    name, expected = line.split("==")
    if version(name) != expected:
        raise SystemExit("version mismatch: " + name)
print("Pinned dependencies OK")
print("evaluation.json SHA-256", hashlib.sha256(Path("evaluation.json").read_bytes()).hexdigest())
PY
if [ "${1-}" = "--trace" ]; then
    trace=$(mktemp)
    trap 'rm -f "$trace"' EXIT
    strace -f -qq -e trace=%network -e signal=none -o "$trace" python -B offline.py
    # Ignore process-exit notices from the simulated crash.
    count=$(grep -Ec '[[:space:]][a-z_0-9]+\(' "$trace" || true)
    printf 'Network syscalls, process tree: %s\n' "$count"
    test "$count" = 0
else
    python -B offline.py
fi
