#!/usr/bin/env bash
# Only T01-A contracts + P01-A.1 integrity. Never run backup, seed, deploy or real Functions.
set -euo pipefail
umask 077
cd "$(git rev-parse --show-toplevel)"
root=$PWD
rev=e3f1bb7a018a2fb12ee280ac0c0af7cf6d05be20
base=6b831547cd6d40a462344f88f06ba3ed43ea8c9e
file=docs/ressources/refonte-v2/audit/P01-A1-RECETTE.md
echo "7933aecebc77389449be7ae7eeb17fe8c6ddee9e49db4f958e98b3732ef89a1c  $file"|sha256sum -c -
git diff --exit-code "$base" -- src package*.json vite.config.ts firestore.rules storage.rules
work=$(mktemp -d)
mkdir "$work"/{runtime,tools,evidence}
git archive "$rev" experiments/t01-a | tar -x -C "$work"
node --test "$work"/experiments/t01-a/contracts.test.mjs
git archive "$base" src index.html public package.json vite.config.ts tsconfig*.json firestore.rules storage.rules | tar -x -C "$work/runtime"
ln -s "$root/node_modules" "$work/runtime/node_modules"
ln -s runtime "$work/base"
ln -s "$(realpath "${T01_TOOLS:?Provide isolated tool directory}")/node_modules" "$work/tools/node_modules"
test -x "$work/tools/node_modules/.bin/firebase"
python3 - "$file" "$work" <<'PY'
from pathlib import Path
import re,sys
blocks=dict(re.findall(r"^<!-- filename: tools/([a-z][a-z0-9.-]+) -->\n\n```[a-z]+\n(.*?)^```$",Path(sys.argv[1]).read_text(),re.M|re.S))
root=Path(sys.argv[2])
for n in ('fixture.cjs','common.cjs','integrity.cjs','audit-api.mjs','audit-firestore.mjs','vite.audit.mjs'):
    (root/'tools'/n).write_text(blocks[n])
s=blocks['preparer.sh']
(root/'setup.sh').write_text(s[s.index('cp tools/'):s.index('rm -f .firebaserc')])
PY
git show "$rev":docs/ressources/refonte-v2/missions/t01-a/integrity.json > "$work/expected"
cd "$work"
bash -eu setup.sh
cd runtime
export CI=1 FIREBASE_CLI_DISABLE_TELEMETRY=1
unset FIREBASE_TOKEN GOOGLE_APPLICATION_CREDENTIALS FIREBASE_CONFIG
export FIREBASE_EMULATORS_PATH="${FIREBASE_EMULATORS_PATH:-$HOME/.cache/firebase/emulators}"
export HOME="$work" NO_PROXY=127.0.0.1,localhost HTTP_PROXY=http://127.0.0.1:1 HTTPS_PROXY=http://127.0.0.1:1
node node_modules/vite/bin/vite.js --config vite.audit.mjs --host 127.0.0.1 --port 14373 --strictPort >../vite.log 2>&1 &
vite=$!
trap 'kill "$vite" 2>/dev/null || true' EXIT
for i in {1..50}; do
  kill -0 "$vite"
  if curl -fs http://127.0.0.1:14373/ >/dev/null; then break; fi
  sleep 0.2
done
curl -fsS http://127.0.0.1:14373/ >/dev/null
kill -0 "$vite"
timeout 180 ../tools/node_modules/.bin/firebase emulators:exec --project demo-ilm-audit --only auth,firestore,storage "cd ../tools && node fixture.cjs && node integrity.cjs && node '$root/v2/tests/atomic.mjs'"
cmp ../expected ../evidence/integrity.json
echo "P01-A.1: old failure signatures match T01-A (not fixes)"
