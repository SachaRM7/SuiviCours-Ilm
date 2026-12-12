# Rejouer T08 local

Depuis une copie complète de `codex/p10-d-local`, racine du dépôt. [Démarrage simple](README.md) pour la découverte seule. Le ZIP de découverte contient la tranche et son dist, les comparaisons et les régressions historiques exigent les objets Git du dépôt.

## Préparation

Outils utilisés ici, déjà disponibles hors ligne. Node 24.22.3 avec SQLite et chargement direct TS, npm 11.19.1, Vite 7.3.6 fourni par le verrou racine, Python 3.12.14 et jsonschema 4.26.0. Pour les captures, Playwright 1.66.0 en répertoire d’outils séparé, Chromium système (/usr/bin/chromium, variable CHROMIUM possible), WebKit Playwright 27.2 avec ses bibliothèques Linux, fontTools 4.61.1, Brotli, Pillow 13.0.0, ReportLab 4.4.9 et pdfinfo/pdftotext. Exposer le node_modules d’outils par NODE_PATH, les modules Python par l’environnement actif. Les ports doivent être libres. Aucun fichier .env ou identifiant requis. Les historiques sont ceux de [D059](../D059-COORDINATION-CODEX.md), T01-A e3f1bb7 et V1 de référence 6b83154.

```bash
set -eu
git diff --exit-code d2062b0 7daf2c7 -- v2
git diff --exit-code e95206c HEAD -- . ':(exclude)docs' ':(exclude)v2'
git diff --exit-code d2062b0 HEAD -- v2/src/atlas v2/lab/t06 v2/lab/compose.js
npm ci --ignore-scripts --offline --no-audit --no-fund
node_modules/.bin/tsc -b
npm run lint
npm --prefix v2 run build
npm --prefix v2 test
bash v2/tests/contracts.sh
(
  cd v2
  (cd lab/sources && python3 -B -m unittest -v)
  PYTHONPATH="lab/chain:${PYTHONPATH:-}" python3 -B tests/negative.py
  node tests/concordance.mjs
  node tools/release-pins.mjs | cmp - src/production.json
  node tests/gate.mjs
  node tests/restart.mjs
  node tests/production.mjs
)
```

[Build](proofs/build.txt), [copie propre](proofs/integrity.txt), [30 tests](proofs/unit.txt), [contrats](proofs/contracts.txt), [T05](proofs/sources.txt), [8 tests Python de D](proofs/negative.txt), [redémarrages D](proofs/production.txt). Les trois derniers harnais de processus démarrent et arrêtent leurs propres serveurs sur 127.0.0.1:4178. Ne pas les lancer simultanément. Les traces SIGKILL donnent les dates UTC et les phases, les journaux navigateur regroupent les requêtes par chemin. Les valeurs d’horloge et empreintes d’images contenant des heures varient.

## Navigateurs et comparatifs

Lancer depuis une copie de travail de recette. Ces tests régénèrent les fichiers de preuve dans le dossier D. Les références HTML sont servies en interception depuis git show, sans site distant.

```bash
set -eu
export ILM_LAB_DIR="$(mktemp -d)"
export P10_SHOTS="$(mktemp -d)"
D=docs/ressources/refonte-v2/missions/p10-d
bash v2/start.sh >"$ILM_LAB_DIR/server.log" 2>&1 &
server=$!
trap 'kill -TERM "$server" 2>/dev/null || true' EXIT
for i in {1..50}; do
  kill -0 "$server"
  if curl --noproxy '*' -fsS http://127.0.0.1:4178/ >/dev/null 2>&1; then break; fi
  sleep .2
done
for engine in chromium webkit; do
  for suite in journey browser continuity render cycle; do
    (cd v2 && node "tests/$suite.cjs" "$engine")
  done
done
cp "$P10_SHOTS/lecture.pdf" "$D/Lecture.pdf"
python3 v2/tools/compare.py "$P10_SHOTS"
node v2/tests/evidence.mjs
kill -TERM "$server"
trap - EXIT
```

Dans la recette livrée, les moteurs ont aussi été exécutés en parallèle, chacun avec ses cookies distincts. La dernière passe `browser.cjs` a été servie depuis l’archive extraite. Vérification du ZIP par extraction, comparaison récursive et ouverture du calcul M3. Le dist recompilé depuis une archive Git propre est identique. Le ZIP est remis à part pour éviter de versionner une seconde copie des exécutables.

## D016 et T01-A

Avec le cache des émulateurs et Java 21, placer dans T01_TOOLS le chemin absolu du répertoire d’outils contenant node_modules avec firebase-tools 14.27.0 et playwright-core 1.66.0. Le script requiert Chromium, les ports loopback 14373, 18080, 19099 et 19199 et les utilitaires usuels du harnais. Sur banc isolé uniquement, exécuter `bash v2/tools/legacy.sh`. Le script reconstitue la recette épinglée, contrôle les règles existantes sur demo-ilm-audit, compare la signature JSON de référence et exécute les extensions T08. [Extrait expurgé](proofs/legacy.txt) sans identifiants des flux gRPC. Aucun lancement de sauvegarde ou de fonctions réelles.

Les dossiers temporaires, le cache et le profil de navigateur servent aux reprises. Pour une nouvelle série, utiliser de nouveaux répertoires et un profil neuf. Ne jamais substituer au banc un projet Firebase ou un compte existant.
