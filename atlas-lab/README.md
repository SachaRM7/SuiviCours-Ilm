# Ilm · laboratoire ATLAS · P06 à P09

[Atelier.html](Atelier.html) contient les gravures, le système, les démonstrations de mouvements et quinze trajets. [Ilm.html](Ilm.html) ouvre directement l’application fictive, avec accès à la galerie depuis Démo. Chaque HTML est autonome. Télécharger le fichier puis l’ouvrir dans un navigateur. Aucun compte ni saisie privée. Les actions sont simulées, l’état en mémoire disparaît au rechargement.

[Revue de conception](../docs/ressources/refonte-v2/design/atlas/README.md) · [PDF](../docs/ressources/refonte-v2/design/atlas/Atlas-revue.pdf) · [Film](../docs/ressources/refonte-v2/design/atlas/ATLAS.mp4).

## Visite en cinq minutes

1. Reprendre la lecture. Déployer « La définition », lire le contexte, revenir au passage. Utiliser Aa pour grossir le texte. Passer par le Carnet puis sélectionner Cours. Le dernier contexte est conservé. Index ouvre explicitement l’entrée de cet espace. Le retour navigateur permet aussi de retrouver la page précédente.
2. Ouvrir Révisions puis Rappel libre. Chercher de mémoire, demander éventuellement un indice puis révéler. Comparer avec un exercice de Choix et ouvrir l’historique.
3. Rechercher التعريف ou taʿrīf, ouvrir le terme puis conserver volontairement une fiche. Vérifier la différence avec les favoris.
4. Menu → Centre de contrôle → Deux séances possibles. Examiner les deux hypothèses, annuler une confirmation puis reporter. Démo → SF-29 → EXC-09 montre le cas périmé.
5. Pour changer de situation, utiliser Démo. Essayer SF-01 panolong, SF-04 CPUB-09, SF-05 HC-12, SF-11 collection, SF-17 FE-06, SF-23 EXC-11 et SF-27 CT-06.

## Sources éditables

| Ensemble | Rôle |
|---|---|
| app.js, views.js, style.css, edition.js, edition.css | Navigation en mémoire, composants communs, H2/S1/L1/A1, variantes responsive |
| library.js, personal.js, study.js, manage.js | Modules, recherche, carnet, apprentissage, gestion, contrôle |
| scenes.js, states.txt | Variantes du laboratoire. Pour chaque famille, l’ordre des lignes donne le numéro source. La première colonne donne la surface témoin |
| art/col.svg, icons.js | Panorama original et dessins SVG générés localement. Signet et étoile provisoires, aucun logo final |
| build.py | Assemble Ilm.html avec scripts, styles, polices, licences, illustration et libellés IF2 intégrés |
| audit.cjs, ed2.cjs, review.cjs, fond.cjs | Playwright sur boucle locale. Régression et index, parcours ciblés et captures, galerie, contraste sous les textes |
| engrave.js, catalogue.cjs, art/exports | Dessins paramétrés, inventaire et SVG autonomes |
| system.py, system.json, roles.css | Contrats de galerie, rôles candidats et styles partagés |
| moves.json, motion.js, motion.cjs | Interactions, interruption, rejeu, film et tests |
| routes.js, journeys.json, cases.txt | Scènes approfondies, parcours de revue et assertions |
| atelier.py, atelier.js, atelier.css | Galerie autonome intégrant le rendu compilé |
| patrimoine.cjs, system.cjs, paths.cjs, depth.cjs | Rendus, navigation et cas négatifs |
| recette.py, carnet.py | Concordance, empreintes et planches P09 |

Les générateurs book.py et concordance.py sont historiques. Les utiliser uniquement au commit ED2 dans une copie distincte. Leur destination est l’archive P05.

## Reproduire sur Linux

Utiliser la branche de livraison avec les objets Git ED1, ED2, e7a9bda et la révision P09 indiquée dans le dossier. Les commandes suivantes régénèrent les preuves actives. Les fichiers de mesure peuvent varier avec la machine. Installer les outils publics hors du produit. Python 3.12, Node 24, Chromium système 156, WebKit Playwright 27.2 avec ses bibliothèques Linux. Depuis le dépôt dans un premier terminal, lancer un serveur sur la boucle locale uniquement.

```bash
cd atlas-lab
python3 -m http.server 4367 --bind 127.0.0.1
```

Dans un autre terminal depuis le dépôt, préserver les reçus de la version figée dans Git. La comparaison et l’index de livraison se régénèrent depuis un arbre propre avant toute nouvelle mesure.

```bash
cd atlas-lab
work=$(mktemp -d)
npm install --prefix "$work" --ignore-scripts --no-audit --no-fund playwright@1.66.0
export NODE_PATH="$work/node_modules"
"$work/node_modules/.bin/playwright" install webkit
export CHROMIUM=/usr/bin/chromium
python3 -m venv "$work/venv"
"$work/venv/bin/python" -m pip install fonttools==4.61.1 brotli==1.2.1 reportlab==4.4.9 pillow==13.0.0
export PYTHON="$work/venv/bin/python"
revision=$(git log -1 --format=%H -- Ilm.html)
"$PYTHON" recette.py "$revision"
"$PYTHON" system.py
"$PYTHON" build.py
for moteur in chromium webkit; do
  node audit.cjs "$moteur"
done
"$PYTHON" atelier.py
for moteur in chromium webkit; do
  for suite in ed2 fond patrimoine system motion paths depth; do
    node "$suite.cjs" "$moteur"
  done
done
node review.cjs
"$PYTHON" carnet.py
```

Arrêter le serveur local après la recette. Dans le Cloud utilisé ici, les bibliothèques Debian de WebKit manquantes ont été extraites dans un répertoire temporaire, reliées au moteur WPE. La prévalidation système Playwright a été désactivée pour ce moteur local, son lancement et ses scénarios ont été effectivement exécutés. Chromium administré bloque file://, les tests Chromium passent par HTTP local. WebKit a aussi ouvert directement Ilm.html. Les mesures peuvent varier avec le moteur, le système et le rendu des polices.

## Origine et droits

Le panorama, les icônes et les motifs sont dessinés pour ce laboratoire, sans reproduction de produits tiers. Polices variables WOFF2 inchangées de Fontsource, licences SIL OFL 1.1 consultables dans [fonts](fonts) et intégrées dans l'édition autonome. Les fontes incorporées au PDF sont des sous-ensembles destinés à ce document. Versions des paquets @fontsource-variable, 5.3.1 pour DM Sans, Noto Sans, Noto Naskh Arabic et Noto Sans Arabic, 5.3.2 pour Source Serif 4. Fichiers latin-wght-normal pour les écritures latines, arabic-wght-normal pour les deux fontes arabes. [Mesures](../docs/ressources/refonte-v2/design/p05/ed2/CONTROLES.md). Aucun choix de police de production.
