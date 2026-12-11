# 05 — Feuille de route et avancement

Dernière mise à jour : 11 décembre 2026 — P00/P01 validés, P02-A/B/C/D/E livrés pour validation, P03 non engagé. Aucun pourcentage artificiel : seules les preuves déterminent les états.

États : **À faire**, **En cours**, **Bloqué**, **À valider**, **Validé**. « Validé » nécessite un livrable consultable et la preuve d'acceptation pertinente. Une tâche exécutée mais non vérifiée reste « À valider ».

| ID | Lot | Livrable / critère de sortie | État |
|---|---|---|---|
| P00 | Cadrage documentaire | Vision, règles, feuille de route, journal et décisions versionnés | Validé |
| P01 | Audit complet | Inventaire code, données et parcours ; captures, risques, tests de référence, priorités | Validé |
| P02 | Recherche UI/UX | Références contextualisées, analyses et [synthèse](design/P02-E-SYNTHESE.md) | À valider |
| P03 | Architecture d'expérience | Parcours cibles, organisation de l'information, boucles d'apprentissage | À faire |
| P04 | Directions artistiques | 3–5 directions distinctes, sélection explicite | À faire |
| P05 | Maquettes haute fidélité | Écrans mobiles/desktop et états validés | À faire |
| P06 | Assets | Illustrations, iconographie et éléments graphiques exclusifs | À faire |
| P07 | Design system | Tokens, composants, variantes, règles responsive et accessibilité | À faire |
| P08 | Motion design | Spécifications et démonstrations d'interactions et transitions | À faire |
| P09 | Prototype interactif | Parcours représentatifs testables et recette de conception | À faire |
| P10 | Intégration V2 | Lots de code isolés, tests, données compatibles, automatismes | À faire |
| P11 | Fidélité visuelle | Comparatifs maquette/rendu, écarts corrigés et preuves | À faire |
| P12 | Recette finale | iPhone, ordinateur, PWA, données, performances, sources, E2E | À faire |
| P13 | Mise en service | Sauvegarde, migration validée si nécessaire, rollback, accord explicite de déploiement | À faire |

## Découpage proposé de P01

| Sous-lot | Responsable | Livrable | État |
|---|---|---|---|
| P01-A | Codex | [Mission d'audit technique et fonctionnel](missions/P01-A-AUDIT-CODEX.md) : inventaire, preuves, tests isolés, [cinq rapports](02-AUDIT.md#11-décembre-2026--p01-a-audit-de-référence) | Validé |
| P01-A.1 | Codex | [Complément ciblé et preuves](audit/P01-A1-COMPLEMENT.md), données et sources, jobs simulés et galerie UX | Validé |
| P01-B | ChatGPT, avec aide de Codex et du propriétaire si nécessaire | [Revue indépendante intermédiaire](audit/P01-REVUE-INDEPENDANTE.md) ; analyse des parcours, ergonomie et pédagogie ; [revue de clôture proposée](audit/P01-BC-CLOTURE.md) | Validé |
| P01-C | ChatGPT + propriétaire | Revue croisée, arbitrages, validation des preuves et des limites résiduelles avant P02 | Validé |

P01-A a livré l’inventaire et une recette avec authentification fictive en émulateur. P01 est validé avec report explicite des contrôles résiduels selon D016 ; les défauts produit restent ouverts.

## Découpage de P02

| Sous-lot | Livrable | État |
|---|---|---|
| P02-A | [Accueil, immersion, identité et navigation](design/P02-A-ACCUEIL-IMMERSION.md) : 11 produits, recommandations HIG, matrice d'états et navigation | À valider |
| P02-B | [Lecture, bibliothèque, recherche et FR/AR](design/P02-B-LECTURE-BIBLIOTHEQUE.md) : 7 nouveaux produits, comparaison et critères | À valider |
| P02-C | [Apprentissage, mémorisation et visualisation](design/P02-C-APPRENTISSAGE-MEMORISATION.md) : 10 nouveaux outils, 5 publications, formats et garde-fous | À valider |
| P02-D | [Motion, gestes et supervision](design/P02-D-MOTION-SUPERVISION.md) : 5 nouveaux produits/surfaces, références, matrices et critères | À valider |
| P02-E | [Synthèse comparative](design/P02-E-SYNTHESE.md) : principes, priorités, 35 constats reliés et proposition P03 | À valider |

## Axe technique transversal

Les études techniques peuvent se dérouler en parallèle de la conception ; aucun changement de production avant validation.

| ID | Travail | Dépendance / validation | État |
|---|---|---|---|
| T01 | Inventaire et sauvegarde des données | Vérifier export, versions et restauration sur environnement isolé | À faire |
| T02 | Granola + Dot | Vérifier import intégral, détection, identification et idempotence | À faire |
| T03 | Contrats MCP et sécurité | Scopes, authentification, permissions, journaux, tests | À faire |
| T04 | Claude exclusif | Prototype de pipeline, modèles/quotas/coûts, reprise et conformité | À faire |
| T05 | Sources Kutub/Qaf | Accès réel, fiabilité des citations, politique d'exceptions | À faire |
| T06 | Rendu graphique par code | Prototype FR/AR, qualité visuelle, exports, validation | À faire |
| T07 | Révision et suivi des acquis | Modèle pédagogique, fiabilité et parcours | À faire |
| T08 | Qualité technique | Tests, CI hors production, accessibilité, performance, résilience | À faire |
| T09 | Recette d'autonomie | Import jusqu'à publication sans geste manuel ordinaire ; tests d'erreurs, ambiguïtés et doublons | À faire |

## Prochain lot

P02 : [synthèse de clôture](design/P02-E-SYNTHESE.md) livrée. Accord propriétaire attendu (proposition D017) pour valider la recherche et engager P03 selon le découpage proposé. P03 non engagé ; contrôles résiduels P01 aux jalons D016.

## Critères transversaux

Préservation des données, traçabilité religieuse, autonomie observable, design validé, accessibilité, robustesse et coût maîtrisé. Une phase ne peut être marquée validée sur une simple affirmation d'agent. Le journal doit renvoyer aux preuves et changements de statut.
