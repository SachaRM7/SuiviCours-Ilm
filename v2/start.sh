#!/usr/bin/env bash
# First launch from the review bundle or from a built checkout. Loopback only.
set -euo pipefail
umask 077
cd "$(dirname "$0")"
node -e 'if (+process.versions.node.split(".")[0]<24) throw Error("Node 24 requis")'
python3 -B -c 'from jsonschema import Draft202012Validator'
if [[ ! -f dist/index.html ]]; then
  echo "Depuis la racine du dépôt, lancez npm --prefix v2 run build."
  exit 1
fi
if [[ -z "${ILM_LAB_DIR:-}" ]]; then
  ILM_LAB_DIR=$(mktemp -d)
  export ILM_LAB_DIR
fi
test -d "$ILM_LAB_DIR"
printf 'Données fictives uniquement. Ouvrir http://127.0.0.1:4178/?case=production\n'
exec node tools/local.mjs
