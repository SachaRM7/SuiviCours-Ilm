#!/usr/bin/env bash
# Linux, Node 24, Java 21. Run from a clean checkout after npm ci.
set -euo pipefail
umask 077
here=$(cd "$(dirname "$0")" && pwd)
root=$(cd "$here/../.." && pwd)
cd "$root"
base=6b831547cd6d40a462344f88f06ba3ed43ea8c9e
git diff --exit-code "$base" HEAD -- src package*.json vite.config.ts firestore.rules storage.rules
test -x node_modules/.bin/vite
node --test "$here"/*.test.mjs
work=$(mktemp -d /tmp/ilm-t01-a.XXXXXXXX)
echo "Répertoire isolé et preuves locales : $work"
mkdir "$work"/{tools,runtime,evidence}
git archive "$base" src index.html public package.json vite.config.ts tsconfig*.json firestore.rules storage.rules | tar -x -C "$work/runtime"
ln -s "$root/node_modules" "$work/runtime/node_modules"
ln -s runtime "$work/base"
file=docs/ressources/refonte-v2/audit/P01-A1-RECETTE.md
echo "7933aecebc77389449be7ae7eeb17fe8c6ddee9e49db4f958e98b3732ef89a1c  $file" | sha256sum -c -
python3 - "$file" "$work" <<'PY'
from pathlib import Path
import re, sys
target = Path(sys.argv[2])
blocks = dict(re.findall(r"^<!-- filename: tools/([a-z][a-z0-9.-]+) -->\n\n```[a-z]+\n(.*?)^```$", Path(sys.argv[1]).read_text(), re.M | re.S))
for name in ('fixture.cjs','common.cjs','integrity.cjs','backup.cjs','audit-api.mjs','audit-firestore.mjs','vite.audit.mjs'):
    (target/'tools'/name).write_text(blocks[name])
# Only the rule substitutions, loopback configuration and local demo env.
setup = blocks['preparer.sh']
(target/'setup.sh').write_text(setup[setup.index('cp tools/'):setup.index('rm -f .firebaserc')])
PY
cd "$work"
bash -eu setup.sh
if [[ -n ${T01_TOOLS:-} ]]; then
  ln -s "$(realpath "$T01_TOOLS")/node_modules" tools/node_modules
else
  npm install --prefix tools --no-audit --no-fund --ignore-scripts --no-save firebase-tools@14.27.0 playwright-core@1.66.0
fi
cd runtime
export CI=1 FIREBASE_CLI_DISABLE_TELEMETRY=1
unset FIREBASE_TOKEN GOOGLE_APPLICATION_CREDENTIALS FIREBASE_CONFIG
suite() {
  timeout 180 ../tools/node_modules/.bin/firebase emulators:exec --project demo-ilm-audit --only auth,firestore,storage "$@"
}
suite "cd ../tools && node fixture.cjs && node '$here/snapshot.mjs' before" --export-on-exit ../dump
node "$here/seal.mjs" ../dump ../evidence
suite "cd ../tools && node '$here/snapshot.mjs' after" --import ../dump
# Deliberately reproduce legacy defects on a third, disposable instance.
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
suite "cd ../tools && node fixture.cjs && node backup.cjs archive && node integrity.cjs"
echo "Défauts P01 reproduits. Voir $work/evidence"
