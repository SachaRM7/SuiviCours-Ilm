# Ilm · laboratoire ATLAS · P05-E édition 2

Démonstration P05, uniquement sur textes fictifs. Sans compte et sans serveur distant. Aucun élément saisi ne doit être privé. Toutes les actions sont simulées, l'état en mémoire disparaît au rechargement.

- **Ouvrir Ilm.html** dans un navigateur. C'est l'édition autonome. Le bouton Démo permet de changer de surface, d'état et de composition. Ouvrir une maquette réinitialise les données. Ne pas confondre ce bouton de laboratoire avec une destination de l'application.
- **Ouvrir Galerie.html** en conservant Ilm.html et index.js à côté. Sélectionner la taille et la variante. Les cadres reproduisent les pixels CSS à taille réelle. Si le cadre est plus grand que la fenêtre, le faire défiler ou ouvrir la maquette en plein écran.
- [Carnet de revue PDF](../docs/ressources/refonte-v2/design/p05/ed2/Atlas-ED2.pdf) · [Dossier de conception](../docs/ressources/refonte-v2/design/p05/ed2/README.md).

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
| concordance.py, book.py | Rapproche les références et les reçus, vérifie les empreintes des textes sources par Git, compose les planches PDF |

## Reproduire sur Linux

Utiliser la branche avec accès Git local à la base b1b858e et à l’édition 1 (3bfe4fb sur codex/atlas-design, nécessaire au PDF uniquement). Aucun paquet à installer pour consulter la maquette. Pour la recette, installer les outils publics hors du produit. Versions essayées avec Python 3.12, Node 24, Chromium système 156 et WebKit Playwright 27.2.

```bash
cd atlas-lab
python3 build.py
python3 -m http.server 4367 --bind 127.0.0.1
```

Dans un autre terminal depuis le dépôt, avec les bibliothèques système requises par Chromium et WebKit disponibles, exécuter séquentiellement les commandes ci-dessous. Le dossier de preuves est régénéré. Le serveur local n’est utile que pour les tests ou si le navigateur refuse l’ouverture directe.

```bash
cd atlas-lab
work=$(mktemp -d)
npm install --prefix "$work" --ignore-scripts --no-audit --no-fund playwright@1.66.0
export NODE_PATH="$work/node_modules"
"$work/node_modules/.bin/playwright" install webkit
export CHROMIUM=/usr/bin/chromium
node audit.cjs chromium
node audit.cjs webkit
node ed2.cjs chromium
node ed2.cjs webkit
node review.cjs
python3 -m venv "$work/venv"
"$work/venv/bin/python" -m pip install fonttools==4.61.1 brotli==1.2.1 reportlab==4.4.9 pillow==13.0.0
export PYTHON="$work/venv/bin/python"
for moteur in chromium webkit; do
  node fond.cjs "$moteur" --essai
  node fond.cjs "$moteur"
done
"$work/venv/bin/python" concordance.py
"$work/venv/bin/python" book.py
```

Arrêter le serveur local après la recette. Dans le Cloud utilisé ici, les bibliothèques Debian de WebKit manquantes ont été extraites dans un répertoire temporaire, reliées au moteur WPE. La prévalidation système Playwright a été désactivée pour ce moteur local, son lancement et ses scénarios ont été effectivement exécutés. Chromium administré bloque file://, les tests Chromium passent par HTTP local. WebKit a aussi ouvert directement Ilm.html. Les mesures peuvent varier avec le moteur, le système et le rendu des polices.

## Origine et droits

Le panorama, les icônes et les motifs sont dessinés pour ce laboratoire, sans reproduction de produits tiers. Polices variables WOFF2 inchangées de Fontsource, licences SIL OFL 1.1 consultables dans [fonts](fonts) et intégrées dans l'édition autonome. Les fontes incorporées au PDF sont des sous-ensembles destinés à ce document. Versions des paquets @fontsource-variable, 5.3.1 pour DM Sans, Noto Sans, Noto Naskh Arabic et Noto Sans Arabic, 5.3.2 pour Source Serif 4. Fichiers latin-wght-normal pour les écritures latines, arabic-wght-normal pour les deux fontes arabes. [Mesures](../docs/ressources/refonte-v2/design/p05/ed2/CONTROLES.md). Aucun choix de police de production.
