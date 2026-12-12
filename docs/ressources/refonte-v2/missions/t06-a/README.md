# T06-A · Dessiner et exporter un support bilingue

**À valider** au 12 décembre 2026. Expérience fictive sur `codex/t06-a-local`, base GitHub `refonte/v2` et autorisation `f8da162c9aa2a2e771808b2dd761bc3dff40d98c`, [code](../../../../../experiments/t06-a) `0fbd5ac584bf54c9faf420d6f2959e85e1f3158c`. [Mandat](../T06-A-RENDU-CODEX.md) · [contrat des trois lots](CONTRAT.md) · [tests bruts](test.txt) · [mesures et SHA-256](render.txt).

Le lecteur peut retrouver les quatre angles droits sur une carte et suivre un calcul qui garde sa condition sur les unités. Les cinq formes illustrent des usages possibles d'un seul passage fictif. Leur coexistence sert la comparaison technique. AU2 exige de choisir en contexte et d'éviter les doublons.

![Carte à 320 pixels CSS](proofs/notions-320-1.png)

| Besoin | Export vectoriel | Alternative linéaire | Capture Chromium |
|---|---|---|---|
| Hiérarchie des propriétés | [Carte](proofs/notions-1024-1.svg) | [Branches](proofs/notions.txt) | [Grand](proofs/notions-1024-1.png), [petit SVG](proofs/notions-320-1.svg) |
| Condition indispensable | [Diagramme](proofs/calcul-1024-1.svg) | [Calcul](proofs/calcul.txt) | [Grand](proofs/calcul-1024-1.png), [repli à 150 %](proofs/calcul-390-1.5.png), [320 à 200 %](proofs/calcul-320-2.png) |
| Correspondances FR/AR | [Tableau](proofs/lexique-1024-1.svg) | [Lexique](proofs/lexique.txt) | [Colonnes](proofs/lexique-1024-1.png) |
| Ordre du passage, sans causalité ajoutée | [Chronologie](proofs/ordre-1024-1.svg) | [Séquence](proofs/ordre.txt) | [Étapes](proofs/ordre-1024-1.png) |
| Une relation explicite | [Relation](proofs/angles-1024-1.svg) | [Angles](proofs/angles.txt) | [Paire](proofs/angles-1024-1.png) |

## Reproduire sur la branche de livraison

Depuis la racine d'un checkout comprenant les preuves, avec Node 24.22.3, Playwright Node 1.62.1 résolvable par `require` et Chromium Debian 156.0.8078.79 à `/usr/bin/chromium`. Outillage déjà présent dans le laboratoire Linux x64. Aucun téléchargement dans les scripts.

```sh
cd experiments/t06-a
node test.cjs
sh replay.sh
```

Le premier test emploie uniquement Node. Le second crée un dossier temporaire annoncé, exécute les tests et deux processus de rendu, compare leurs sorties par octets puis les compare aux preuves archivées. Pour produire une galerie seule dans un dossier vide, lancer `node prove.cjs galerie`. Pour examiner la demande positive exacte ou le refus d'une version dépassée sans navigateur, utiliser ce fragment dans ce même dossier.

```js
const {demo,project}=require('./contract.cjs')
const {specs,authority}=demo()
const request=JSON.stringify(specs[0])
console.log(project(request,authority).id) // notions
authority.current.version=2
project(request,authority) // exception attendue, parent périmé
```

## Deux contrôles avant l'export

1. [Schéma de transport](../../../../../experiments/t06-a/graphic.schema.json) et [décodeur exécutable](../../../../../experiments/t06-a/contract.cjs). Le port local reçoit un JSON compact produit par JSON.stringify, maximum 8 192 octets, trois niveaux de conteneurs. Les champs sont fermés, l'identifiant et la version obligatoires. De 2 à 12 lignes, libellés de 180 unités UTF-16 au plus, titre 100, relation 40. Une racine a `from=0` et un lien vide. Le tableau juxtapose des racines. Ailleurs le parent est un numéro de ligne antérieure à partir de 1, immédiatement précédente hors carte. Profondeur limitée à quatre arêtes. Une relation relie deux nœuds. Ces règles supplémentaires s'appliquent même après validation JSON Schema.
2. L'autorité simulée exige compte, droit de lecture et d'export, parent `ilm.pu2/1` courant épinglé, [glossaire](../../../../../experiments/t06-a/glossary.json) courant et autorisation du couple support/version. La requête doit égaler l'entrée complète du [catalogue](../../../../../experiments/t06-a/catalog.json) complétée par ses deux parents. L'arabe relève d'une reformulation de laboratoire fictive, distinguée dans chaque sortie. Le glossaire admet deux flexions contextuelles des quatre angles. Aucun accès documentaire, aucune citation vérifiée, aucune validation linguistique ou doctrinale. Le texte du professeur fictif reste admissible sans bibliographie.

Le [rendu](../../../../../experiments/t06-a/render.cjs) construit des nœuds SVG, mesure les mots façonnés puis sérialise par XMLSerializer. L'entrée ne choisit ni code, ni chemin, ni URL, ni style. Largeur entière de 320 à 1 200, facteur 1, 1,5 ou 2, hauteur plafonnée à 5 000. Mot isolé trop large ou dimension non admise entraînent un refus. Le harnais écrit les fichiers sur disque depuis des noms de confiance. La projection est recontrôlée avant restitution après le calcul asynchrone. Toute modification d'une condition invalide le support indivisible et son alternative. Une autre fiche autonome encore autorisée reste accessible. Les témoins statiques déjà exportés ne sont pas révocables.

## Matrice de contrôle et écarts

| Exigence et risque | Contrôle exécuté | Résultat et réserve |
|---|---|---|
| Champ ou version inconnus, injection, lecture externe, cycle, épuisement | [test.cjs](../../../../../experiments/t06-a/test.cjs), parsing XML, contrôle des sorties, page hors ligne et interception | 44 refus attendus au total, dont scripts, chemin, URL, bidi de contrôle, double clé et bornes. Aucun appel de page intercepté. Aucune isolation système démontrée. |
| D018/D019/PU2, substitution ou amputation | Compte, voix, référence, glossaire, epoch, parent retiré, changement de version, condition omise, révocation pendant composition | Cinq formes admises, lexique autonome encore admis après retrait de la carte. La première simulation partageait une référence JS entre demande et autorité, donnant un refus pour le mauvais motif. Les instantanés ont été séparés et les motifs retestés. |
| P03-C3/E, perte d'information au repli | [prove.cjs](../../../../../experiments/t06-a/prove.cjs), 5 × 4 configurations à 844 px de hauteur de fenêtre, DPR 1, fr-FR. Comparaison du texte SVG en ordre DOM à desc et TXT, contrôle des termes et de la condition | 320 et 1 024 à 100 %, 390 à 150 % avec familles génériques, 320 à 200 %. Aucun débordement horizontal du document, aucune boîte de texte hors cadre ou chevauchant une autre. Le plus long atteint 3 578 px. Les boîtes ne mesurent pas chaque glyphe. |
| Répétabilité | Deux compositions de chaque cas puis deux processus Chromium séparés, 8 SVG, 8 captures PNG et 5 TXT archivés | Rejeu identique octet pour octet ici. Largeur, taille de texte, moteur, version, polices et anticrénelage peuvent changer lignes et pixels. Conserver les conditions avec les empreintes. |

### Comparaison à ATLAS

Références [P06–P09](../../design/ATLAS-REFERENCE-VALIDEE.md) à `cd8ac75be99cca3931570536e42e66e904ad286e`, rôles CSS du témoin P10-A cité dans le contrat. Ivoire, papier, encre, pétrole, argile et ardoise repris, marges 16/48, corps sérif 19/20, arabe 23/24 à interligne 1,95. Huit couples texte/fond calculés de 5,60 à 12,18, au-dessus du seuil proposé 4,5. Polices non embarquées. DM Sans et Source Serif 4 sont demandées mais indisponibles ici, avec replis DejaVu Sans et serif. Noto Naskh Arabic est installée. Les captures relues montrent la carte verticale à 320, la table en deux colonnes à 1 024 et le calcul long à 390 avec ses voyelles et son passage mixte. Les numéros de structure restent fixes. La lecture demande davantage de défilement en grand texte. Aucun test de zoom natif, lecteur d'écran, appareil physique, nuit ou moteur tiers. Ni conformité générale ni comparaison pixel à pixel P11.

### Proposition de transfert après autorisation

- **P10-C** pourrait négocier un port compagnon `ilm.graphic/1` sans modifier `ilm.read/1`. Recomposer à la largeur disponible, garder une alternative indépendante avec retour au passage et conserver le choix de version. FE-06 consommerait les relations admises et leurs libellés, sans inférer de correction d'une image.
- **P10-D** devrait valider les parents transitifs, y compris les ajouts IA, et l'empreinte du dérivé contre un registre indépendant. Filtrer avant transmission et lors du téléchargement. Un retrait invaliderait cache, exercice et export concernés avec historique préservé. En cas d'échec de composition, différer le graphique seul et garder le texte admissible. Tester la révocation concurrente réelle et la synchronisation différée.
- Le catalogue fermé ne prouve aucune fidélité sur contenu inédit. Pas de raccordement à B ou à P10, de PDF, d'accès authentifié, de décision de bibliothèque, de fusion ou de déploiement. Revue indépendante puis décision propriétaire requises. D016 et réserves P09/P12 maintenues.
