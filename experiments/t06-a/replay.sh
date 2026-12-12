#!/bin/sh
# Lancer depuis experiments/t06-a, avec Chromium et Playwright déjà disponibles.
set -eu
out=$(mktemp -d)
echo "Rejeu dans $out"
node test.cjs > "$out/test.txt"
node prove.cjs "$out/exports" > "$out/render.txt"
node prove.cjs "$out/second" > "$out/repeat.txt"
diff -ru "$out/exports" "$out/second"
diff -u "$out/render.txt" "$out/repeat.txt"
echo 'Deux exécutions identiques'
diff -ru ../../docs/ressources/refonte-v2/missions/t06-a/proofs "$out/exports"
diff -u ../../docs/ressources/refonte-v2/missions/t06-a/test.txt "$out/test.txt"
diff -u ../../docs/ressources/refonte-v2/missions/t06-a/render.txt "$out/render.txt"
echo 'Sorties et relevés conformes aux témoins archivés'
