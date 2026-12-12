# T04-A — Production documentaire sur transcription fictive

12 décembre 2026 · **Livré pour validation expérimentale.** Branche `codex/t04-a-pipeline` depuis la tête GitHub `refonte/v2` vérifiée à `ecbe626f140ca0dec6be31cfcecd149410ce423f`. [Code](../../../../../experiments/t04-a) testé au commit `9806da47098fbc1e5bccc9860b71391634dedb24`. P04 conservé. Aucun changement de produit, workflow, règles ou dépendances applicatives.

[Lire le cours obtenu](example.md) · [Publication avec provenance](output.json) · [Tentatives et coûts simulés](proof.json) · [Résultats des tests](tests.txt) · [Qualification documentaire des interfaces](INTERFACES.md)

## Objet et portée

À la demande du propriétaire, transformer un original intégral rattaché en supports structurés, contrôler l'admissibilité de chaque unité et reprendre seulement ce qui dépend d'une entrée modifiée ou d'une sortie invalide. T02/T03 est validé strictement dans son périmètre expérimental. T01, T02, T03, T04, T08 et les défauts D016 restent ouverts.

Le lot reprend les empreintes et contrôles négatifs de [T01-A](https://github.com/SachaRM7/SuiviCours-Ilm/blob/e3f1bb7/docs/ressources/refonte-v2/missions/t01-a/README.md), puis la transaction SQLite, les identités versionnées et le rapprochement de [T02/T03](https://github.com/SachaRM7/SuiviCours-Ilm/blob/d3b4d08/docs/ressources/refonte-v2/missions/t02-t03/README.md). Il démarre à la frontière de sortie IM2, sans rejouer la détection. La revue J0059 motive le contrôle du brouillon avant l'effet et la distinction entre non-envoi, incertitude et arrivée tardive. Références fonctionnelles [AU2](../../design/P03-E2-PRODUCTION-SUPPORTS.md), [PU2](../../design/P03-E3-ADMISSIBILITE-PUBLICATION.md), [E.6](../../design/P03-E-CONSOLIDATION.md) et [CR2](../../design/P03-F4-MATRICE-RECETTE.md).

**Claude API reste l'unique cible.** Le fournisseur Python local rend des réponses déterministes pour un exemple de géométrie bilingue FR/AR. Aucun appel de génération. Le contrôle utilise une référence annotée à l'avance. Les résultats prouvent les comportements du programme pour cette référence. Ils ne mesurent ni fidélité de Claude, ni compétence religieuse, ni jugement sémantique général.

## Reproduction hors ligne

Depuis la racine, Python 3.12.14 et SQLite 3.53.1 sous Debian 13 x86_64 pour cette recette. Bibliothèque standard uniquement. Chaque exécution crée des bases temporaires indépendantes `ilm-t04-*` dans le dossier temporaire du système. Ne pas y placer de données privées.

```bash
set -eu
proof="$PWD/docs/ressources/refonte-v2/missions/t04-a"
cd experiments/t04-a
python3 -m unittest -v
python3 read.py
dir=$(mktemp -d)
python3 read.py > "$dir/example.md"
python3 demo.py > "$dir/output.json"
python3 demo.py --proof > "$dir/proof.json"
for file in example.md output.json proof.json; do
  cmp "$dir/$file" "$proof/$file"
done
```

Deux passages indépendants depuis une archive Git du commit de code. **15 tests sur 15 réussis** en 0,357 s puis 0,338 s. Les trois fichiers obtenus sont identiques octet pour octet par cmp. SHA-256 du fichier JSON publié `693e04538baef02ed5820483270958b23f20388c7c94d18ecef99e6e7a211c5d`. Son empreinte canonique sans indentation correspond à `recovered` dans le relevé. Ruff 0.14.10 réussi après correction de quatre comparaisons de types. Contrôles en ligne de commande, sans écran ou réseau. Aucun build du produit requis ni effectué dans ce lot isolé.

## Contrats exécutables

### Entrée, production et traçabilité

1. `lesson.original` fournit séance, révision, indicateurs de réception intégrale et de rattachement, texte exact et SHA-256 UTF-8. `pipeline.create` refuse toute autre entrée que la fixture initiale annotée. Un mot inaudible peut subsister même si toutes les pages sont présentes. Les limites des quatre unités sont connues du banc. `revise` ajoute une deuxième version prévue, sans réécriture, et requalifie les unités modifiées. Les déclencheurs SQL protègent originaux et produits des modifications et suppressions normales.
2. `lesson.plan` associe des intentions aux unités. Le socle précède les dérivés. Une parole rapportée non contrôlée ne devient pas un exercice d'attribution. Le passage ambigu reste dans l'original. Les formats non pertinents ne consomment aucune tentative. Le test d'intentions réduites passe de 15 à 10 résultats sans remplir artificiellement les formats absents.
3. `request_for` relie séance, original, plage Unicode [début, fin exclue], révision de l'unité, brouillon, intention, contrat, identifiant de prompt simulé, fournisseur et modèle fictif. Un parent direct est référencé par ID, version et empreinte avec son contenu comme entrée. La chaîne remonte à l'original. Les résultats inchangés conservent leur provenance initiale après révision. L'empreinte d'entrée inclut les dépendances effectivement soumises.
4. `simulate` et `validate` utilisent une enveloppe interne JSON fermée `{stop_reason, result}`. Seul `end_turn` est recevable ici. `result` exige exactement `contract, input, source_status, origin, body`. Contrat versionné, empreinte d'entrée et attribution doivent correspondre aux valeurs attendues. La réponse brute est conservée avec la tentative. JSON malformé, clés dupliquées, structure absente, fin non admise, ajout libre, attribution inventée ou condition manquante bloquent le résultat. Ce format normalisé ne reproduit pas l'enveloppe HTTP de Claude.

| Type | Dépendance et raison | Champs du corps et garde-fou sur la fixture |
|---|---|---|
| correction | Original, restitution lisible | text · capitalisation et ponctuation contrôlées, aucun comblement |
| course | Correction, compréhension | title, body · même enseignement, attribution et conditions conservées |
| knowledge | Cours, connaissance réutilisable | concept, statement · même contexte et lien de passage |
| summary | Connaissance, vue condensée | abstract · conversion préalable et unité résultante requises |
| sheet | Connaissance, rappel | cue, recall · rappel du contenu admissible de la même unité |
| exercise | Connaissance, application bornée | family, question, answer, criteria, feedback · exemple IA, calcul vérifié et retour au cours |
| vocabulary | Connaissance, intention bilingue | ar, fr, occurrence · graphie présente dans l'original et contexte |
| graphic | Connaissance, relation utile | format, nodes, operation, alt · spécification déclarative fermée, aucun code à exécuter |
| extension | Connaissance, illustration | example, proof · exemple IA distinct et preuve arithmétique recalculée |

### D018, D019 et PU2

`source_status` qualifie le passage, `origin` qualifie le résultat. La parole claire du professeur sans référence externe est admise. Une formule rapportée conserve son incertitude sur l'auteur et le statut `reported_unverified`. Les autres origines distinguent édition du cours, dérivé pédagogique, application et exemple IA. L'ajout d'une référence non consultée échoue. Aucun statut de vérification externe n'est accordé. Les exercices et enrichissements simulés apparaissent séparément dans le lecteur.

Chaque unité est indivisible. Le passage du jeu comporte une exception inaudible. Sa règle entière est isolée. L'indépendance du thème du rectangle est annotée en amont. Une sortie qui perd la condition de conversion bloque sa branche entière. Une anomalie isolée ne bloque pas les autres connaissances. `publish` recalcule les droits et la chaîne courante en transaction, expose les parties admissibles, marque les omissions, puis conserve l'instantané par empreinte. `complete_for_intent` concerne uniquement l'intention et le périmètre retenus. Le cours reste explicitement partiel. Aucune diffusion publique de l'application. La sortie de démonstration publiée dans Git est purement fictive.

### Tentatives, limites et reprise

`reserve` sérialise les demandes concurrentes et déduplique l'empreinte. Une demande nécessite estimation et exposition maximale bornée en unités entières fictives. Admission si le coût constaté simulé + les réservations encore ouvertes + la nouvelle borne ne dépassent pas le plafond. L'estimation ne vaut pas plafond. Un coût inconnu conserve la borne, y compris si le contenu est accepté. `settle` rapproche une seule fois les frais attestés. Un dépassement de borne est enregistré au montant communiqué, puis bloque les nouvelles admissions. Ce test n'apporte aucune garantie de plafond fournisseur.

| État | Condition et suite |
|---|---|
| reserved | Contrôle d'entrée et réservation durable. L'envoi retrouve la tentative par ID. |
| not_sent | Défaut local avant effet ou recontrôle négatif. Aucun envoi, coût nul et libération. Reprise explicite seulement pour une signature déjà tentée. |
| uncertain | Frontière potentiellement franchie. Sans reçu, conservation de l'exposition et refus d'un nouvel envoi. Un coût rapproché seul ne prouve pas l'issue documentaire. |
| late | Reçu disponible mais droits, révision, dépendance ou brouillon incompatibles. Réponse et coût conservés, aucune substitution. |
| invalid | Réponse refusée, cause et octets conservés. Une reprise doit cibler explicitement la sortie. |
| accepted | Nouveau résultat versionné. Une réception dupliquée ou la répétition de la même demande n'ajoute pas d'effet. |

`send` contrôle dans la même transaction que l'effet local l'autorisation, son époque, la version de source pertinente, les parents, le contrat, le brouillon et le plafond. `receive` rapproche le coût même après révocation et recontrôle l'autorisation, son époque et l'empreinte complète avant admission. Ces frontières sont locales. Une transaction SQLite ne peut pas rendre atomique un futur envoi HTTP.

## Résultats observés et rattachement CR2

| Parcours, états et besoins | Observation |
|---|---|
| PE-03/04/08 · GP-01–05 · B-A08 | Source incomplète, non rattachée ou modifiée refusée. Mise à jour, suppression et remplacement des originaux refusés. Quinze résultats dans neuf familles, dont trois chapitres admissibles et deux connaissances. |
| PE-09/10/12 · CPUB-01/02/05/06/08–10 · EX-18/19/20 | Absence de référence tolérée, attribution conservée. Exemple sans preuve, fausse vérification et imitation de la voix du professeur refusés. Règle ambiguë et dérivés non séparables retenus. |
| PE-11 · GP-07 · CPUB-07/09 · RC-03/08 | Onze variantes de sortie défectueuse refusées dans un test. Dans la démonstration, 14 premiers résultats admissibles, spécification graphique tronquée, puis une seule reprise du graphique. |
| PE-16 · GP-11 · CPUB-11 · EX-17 | Remplacement de « mot » par « terme » dans la seconde révision. Cinq nouveaux résultats, dix conservés. Le test de changement du seul contrat exercice provoque une seule génération supplémentaire. |
| PE-06/15/18 · GP-08/09 · EXC-03/08/11 · CT-09/10 · EX-07 | Trois connexions concurrentes, plafond 5, maximum 3 par opération, une admission et deux refus. Quatre demandes sur l'empreinte déjà réservée ne créent rien. Test de surcoût injecté à 6 pour un plafond de 5, blocage ultérieur vérifié. |
| PE-15/16/19 · RC-06/08 · B-A25/29 | Changements de version, brouillon et permission avant envoi et réception, révocation puis réautorisation, doublon, réouverture de la base. Dans le scénario distinct de reprise, un non-envoi, une issue inconnue et un retour tardif, coût connu 1 et réserve 3. |

Le scénario principal comporte 21 tentatives, dont la troncature facturée fictivement, pour 42 unités de simulation. **Aucune dépense réelle.** La seconde expérience de reprise possède son propre plafond. Ces valeurs n'engagent aucun budget.

## Limites et validation attendue

- Le contenu de référence, les séparations, les intentions et les formulations sont prédéfinis. Une partie des constantes du fournisseur et du validateur est commune. Les tests de mutation vérifient le rejet des écarts prévus, sans démontrer la fidélité sur un cours inédit. Le simulateur n'effectue ni consultation religieuse, ni arbitrage, ni recherche externe.
- Versionnement limité à deux transcriptions synthétiques, segments identifiés, un parent direct par produit. Une seule famille F2 illustrée. Aucun moteur graphique, validation de rendu, activité guidée, diffusion NO2, recherche, export produit ou hors ligne. Les tests ne valident pas ces surfaces.
- Un seul poste, une seule séance, autorisation locale par unité, atomicité du registre fournisseur simulé. Réouverture de SQLite testée ici. Pas de nouvelle expérience d'arrêt forcé T02/T03. Aucune garantie distribuée, d'authentification distante ou de facturation unique.
- [Interfaces et protocole de qualification](INTERFACES.md) préparés. Le propriétaire confirme sa connexion existante Dot–MCP Granola via ChatGPT. Aucun accès au compte. Aucun modèle, quota, stockage ou protocole de déploiement adopté. Les décisions ultérieures concernent l'autorisation de chaque essai, le jeu de référence, la preuve de complétude, le périmètre des droits et les bornes de coût.
- **Arrêt pour validation du périmètre expérimental uniquement.** Aucun appel réel ni travail T01-B lancé. D013, D016 et les jalons de qualification demeurent en vigueur.
