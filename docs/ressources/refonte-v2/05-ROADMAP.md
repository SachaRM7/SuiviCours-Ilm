# 05 — Feuille de route et avancement

Dernière mise à jour : 12 décembre 2026 — P00/P01/P02 validés, P03-A validé (D020), P03-B validé (D028), M1-R consolidé ; P03-C validé (D038), D029–D037 maintenues ; P03-D validé (D044), F2 retenu (D039), D.1 livré pour consolidation, G2 retenu (D040), D.2 livré pour consolidation, R3 retenu (D041), D.3 livré pour consolidation, P2 retenu (D042), D.4 livré pour consolidation, D.5 livré pour consolidation, I2 retenu (D043), D.6 validé ; P03-E engagé, E.1 livré pour consolidation (IM2/D045), E.2 livré pour consolidation (AU2/D046), E.3 livré pour consolidation (PU2/D047), E.4 livré pour consolidation (AR2/D048), E.5 livré pour consolidation (NO2/D049), E.6 validée (D050), P03-E validé ; P03-F.4/P03 validés (D051), P04 engagé ; D018/D019 maintenues. Aucun pourcentage artificiel : seules les preuves déterminent les états.

États : **À faire**, **En cours**, **Bloqué**, **À valider**, **Validé**. « Validé » nécessite un livrable consultable et la preuve d'acceptation pertinente. Une tâche exécutée mais non vérifiée reste « À valider ».

| ID | Lot | Livrable / critère de sortie | État |
|---|---|---|---|
| P00 | Cadrage documentaire | Vision, règles, feuille de route, journal et décisions versionnés | Validé |
| P01 | Audit complet | Inventaire code, données et parcours ; captures, risques, tests de référence, priorités | Validé |
| P02 | Recherche UI/UX | Références contextualisées, analyses et [synthèse](design/P02-E-SYNTHESE.md) | Validé |
| P03 | Architecture d'expérience | [Plan P03](design/P03-PLAN.md), [référence finale F.4](design/P03-F4-CONSOLIDATION.md) et trois annexes, D051 actée | Validé |
| P04 | Directions artistiques | [Plan P04](design/P04-PLAN.md), P04-A recherche, P04-B [planches comparatives](design/p04-b/P04-B-planches.html), [P04-C ATLAS retenue (D052)](design/P04-C-ATLAS.md), formalisation de travail | Choix artistique validé ; paramètres à éprouver P05/P07 |
| P05 | Maquettes haute fidélité | [Plan P05](design/P05-PLAN.md), écrans mobiles/desktop et états validés | Cadré ; réalisation confiée à Codex (D053), rendus à produire |
| P06 | Assets | Illustrations, iconographie et éléments graphiques exclusifs | À faire — inclus au mandat Codex D053, dépendances/validations maintenues |
| P07 | Design system | Tokens, composants, variantes, règles responsive et accessibilité | À faire — inclus au mandat Codex D053, dépendances/validations maintenues |
| P08 | Motion design | Spécifications et démonstrations d'interactions et transitions | À faire — inclus au mandat Codex D053, dépendances/validations maintenues |
| P09 | Prototype interactif | Parcours représentatifs testables et recette de conception | À faire — inclus au mandat Codex D053, dépendances/validations maintenues |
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
| P02-A | [Accueil, immersion, identité et navigation](design/P02-A-ACCUEIL-IMMERSION.md) : 11 produits, recommandations HIG, matrice d'états et navigation | Validé |
| P02-B | [Lecture, bibliothèque, recherche et FR/AR](design/P02-B-LECTURE-BIBLIOTHEQUE.md) : 7 nouveaux produits, comparaison et critères | Validé |
| P02-C | [Apprentissage, mémorisation et visualisation](design/P02-C-APPRENTISSAGE-MEMORISATION.md) : 10 nouveaux outils, 5 publications, formats et garde-fous | Validé |
| P02-D | [Motion, gestes et supervision](design/P02-D-MOTION-SUPERVISION.md) : 5 nouveaux produits/surfaces, références, matrices et critères | Validé |
| P02-E | [Synthèse comparative](design/P02-E-SYNTHESE.md) : principes, priorités, 35 constats reliés et proposition P03 | Validé |

## Découpage de P03

| Sous-lot | Livrable | État |
|---|---|---|
| P03-A | [Besoins et usages](design/P03-A-BESOINS-USAGES.md) : cartographie de 37 entrées, Q-A01–07 qualifiées, 24 scénarios et synthèse de clôture | Validé |
| P03-B | [Comparaison et historique](design/P03-B-ARCHITECTURE-NAVIGATION.md), [référence consolidée M1-R](design/P03-B-CONSOLIDATION.md) : D022–D027, 11 parcours révisés, couverture des 37 entrées/24 scénarios, compatibilité et contrôles | Validé |
| P03-C | [Plan P03-C](design/P03-C-PLAN.md), [C.1 accueil/reprise](design/P03-C1-ACCUEIL-REPRISE.md) : H2 retenu (D029), 12 situations et contrats ; [C.2 modules/séances](design/P03-C2-MODULES-SEANCES.md) : S1 retenu (D030), accès directs ; [C.3 lecteur/visuels](design/P03-C3-LECTEUR-SUPPORTS-VISUELS.md) : L1 retenu (D031) ; [C.4 approfondissement/carnet](design/P03-C4-APPROFONDISSEMENT-CARNET.md) : A1 (D032), K2 + K3 facultatif (D033), N3 (D034) ; [C.5 continuité/portabilité](design/P03-C5-CONTINUITE-PORTABILITE.md) : O3 (D035), U3 (D036), E2 (D037) ; [C.6 consolidation](design/P03-C-CONSOLIDATION.md) : 18 parcours, 37 besoins/24 scénarios, D038 actée | Validé |
| P03-D | [Plan pédagogique D.1–D.6](design/P03-D-PLAN.md), [D.1 répertoire d'exercices](design/P03-D1-FORMATS-EXERCICES.md) : huit familles retenues F2 (D039) ; [D.2 étude guidée](design/P03-D2-ETUDE-GUIDEE.md) : G2 retenu (D040) ; [D.3 correction/feedback](design/P03-D3-CORRECTION-FEEDBACK.md) : R3 retenu (D041) ; [D.4 révisions](design/P03-D4-REVISIONS-RECOMMANDEES.md) : P2 retenu (D042) ; [D.5 progression](design/P03-D5-PROGRESSION-HISTORIQUE.md), I2 retenu (D043) ; [D.6 consolidation](design/P03-D-CONSOLIDATION.md), D044 actée | Validé |
| P03-E | [Plan E.1–E.6](design/P03-E-PLAN.md), [E.1 détection/import/rattachement](design/P03-E1-IMPORT-RATTACHEMENT.md), IM2 retenu (D045), livré pour consolidation ; [E.2 production](design/P03-E2-PRODUCTION-SUPPORTS.md), AU2 retenu (D046), livré pour consolidation ; [E.3 admissibilité/publication](design/P03-E3-ADMISSIBILITE-PUBLICATION.md), PU2 retenu (D047), livré pour consolidation ; [E.4 exceptions/reprises](design/P03-E4-EXCEPTIONS-REPRISES.md), AR2 retenu (D048), livré pour consolidation ; [E.5 supervision/contrôle](design/P03-E5-SUPERVISION-CONTROLE.md), NO2 retenu (D049), livré pour consolidation ; [E.6 référence consolidée](design/P03-E-CONSOLIDATION.md), D050 actée | Validé |
| P03-F | [Plan F.1–F.4](design/P03-F-PLAN.md), [F.1 inventaire des écrans/états](design/P03-F1-INVENTAIRE-ECRANS-ETATS.md), IF2 acté (D-F01), 29 repères SF ; [F.2 parcours](design/P03-F2-PARCOURS-INTERACTIONS.md), NT2 acté (D-F02), 13 situations FT ; [F.3 couverture/recette](design/P03-F3-COUVERTURE-RECETTE.md), CR2 acté (D-F03), 37 besoins/24 scénarios ; [F.4 référence finale](design/P03-F4-CONSOLIDATION.md), [catalogue](design/P03-F4-CATALOGUE-IF2.md), [matrice](design/P03-F4-MATRICE-RECETTE.md), [états](design/P03-F4-ETATS-RECETTE.md), D051 actée | Validé |

## Axe technique transversal

Les études techniques peuvent se dérouler en parallèle de la conception ; aucun changement de production avant validation.

| ID | Travail | Dépendance / validation | État |
|---|---|---|---|
| T01 | Inventaire et sauvegarde des données | Vérifier export, versions et restauration sur environnement isolé | T01-A validé sur fixtures selon mandat Codex ; protocole T01-B livré, B0–B4 à autoriser ; T01 ouvert |
| T02 | Granola + Dot | Vérifier import intégral, détection, identification et idempotence | Expérience T02/T03 validée selon mandat Codex ; accès/cadence réels non qualifiés |
| T03 | Contrats MCP et sécurité | Scopes, authentification, permissions, journaux, tests | Expérience MCP locale validée selon mandat Codex ; authentification distante et droits par ressource à qualifier |
| T04 | Claude exclusif | Prototype de pipeline, modèles/quotas/coûts, reprise et conformité | T04-A livré pour validation (fournisseur simulé) ; fidélité, coûts et interface Claude réels à qualifier |
| T05 | Sources Kutub/Qaf | Accès réel, fiabilité des citations, politique d'exceptions | À faire |
| T06 | Rendu graphique par code | Prototype FR/AR, qualité visuelle, exports, validation | À faire |
| T07 | Révision et suivi des acquis | Modèle pédagogique, fiabilité et parcours | À faire |
| T08 | Qualité technique | Tests, CI hors production, accessibilité, performance, résilience | Preuves expérimentales T01-A, T02/T03 et T04-A ; reste ouvert |
| T09 | Recette d'autonomie | Import jusqu'à publication sans geste manuel ordinaire ; tests d'erreurs, ambiguïtés et doublons | À faire |

## Prochain lot

P03-B et [M1-R](design/P03-B-CONSOLIDATION.md) validés (D028). P03-C engagé : [plan](design/P03-C-PLAN.md) et [C.1](design/P03-C1-ACCUEIL-REPRISE.md), H2 retenu (D029), règles de coexistence/reprise proposées ; [C.2](design/P03-C2-MODULES-SEANCES.md) : S1 retenu (D030), accès directs et états précisés ; [C.3](design/P03-C3-LECTEUR-SUPPORTS-VISUELS.md) : L1 retenu (D031), contrat des outils ; [C.4](design/P03-C4-APPROFONDISSEMENT-CARNET.md) livré pour consolidation : A1 (D032), K2 + K3 facultatif (D033), N3 (D034) retenus ; [C.5](design/P03-C5-CONTINUITE-PORTABILITE.md) livré pour consolidation : O3 (D035), U3 (D036), E2 (D037) retenus. [Référence consolidée P03-C](design/P03-C-CONSOLIDATION.md) validée (D038). P03-D engagé : [plan](design/P03-D-PLAN.md) et [D.1](design/P03-D1-FORMATS-EXERCICES.md) : F2 retenu (D039), huit familles contextualisées ; [D.2](design/P03-D2-ETUDE-GUIDEE.md) : G2 retenu (D040), blocs cohérents et reprise ; [D.3](design/P03-D3-CORRECTION-FEEDBACK.md) : R3 retenu (D041), correction hybride et assistance à la demande ; [D.4](design/P03-D4-REVISIONS-RECOMMANDEES.md) : P2 retenu (D042), séance mixte et accès libres, modèle T07 à qualifier ; [D.5](design/P03-D5-PROGRESSION-HISTORIQUE.md) I2 retenu (D043), livré pour consolidation ; [D.6](design/P03-D-CONSOLIDATION.md) validée avec P03-D (D044). Échelle, métriques, règles d'agrégation et conséquences sur les recommandations reportées à T07, avec critères documentés ; P03-E engagé, E.1 livré pour consolidation (IM2/D045), [E.2 production autonome](design/P03-E2-PRODUCTION-SUPPORTS.md) livré pour consolidation (AU2/D046), [E.3 admissibilité/publication](design/P03-E3-ADMISSIBILITE-PUBLICATION.md) livré pour consolidation (PU2/D047), [E.4 exceptions/reprises](design/P03-E4-EXCEPTIONS-REPRISES.md) livré pour consolidation (AR2/D048), [E.5 supervision/contrôle](design/P03-E5-SUPERVISION-CONTROLE.md) livré pour consolidation (NO2/D049), [E.6 référence consolidée](design/P03-E-CONSOLIDATION.md) validée avec P03-E (D050). Assistance R3 à qualifier en E/T04/T07/T08/T09. K3 à qualifier en P03-E/T04/T05/T06/T08/T09 sans modifier l'autonomie du pipeline ordinaire. P03-E traité dans une discussion dédiée ; P03-F engagé en parallèle sur les points indépendants ([F.1](design/P03-F1-INVENTAIRE-ECRANS-ETATS.md), IF2 acté D-F01) ; [F.2](design/P03-F2-PARCOURS-INTERACTIONS.md) engagé, NT2 acté D-F02 ; [F.3](design/P03-F3-COUVERTURE-RECETTE.md) engagé, CR2 acté D-F03 ; [F.4 référence finale](design/P03-F4-CONSOLIDATION.md) et trois annexes validées avec P03-F/P03 (D051). P04-A livré, P04-B source archivée et trois planches comparées, [P04-C ATLAS](design/P04-C-ATLAS.md) retenue (D052), formalisation de travail livrée ; [P05-A cadrage engagé](design/P05-PLAN.md). Paramètres visuels précis et maquettes à éprouver. Coordination parallèle : [T01-A socle d'intégrité et tests isolés](missions/T01-A-SOCLE-INTEGRITE-CODEX.md) livré pour validation sur branche isolée ; [rapport et preuves](https://github.com/SachaRM7/SuiviCours-Ilm/blob/e3f1bb7/docs/ressources/refonte-v2/missions/t01-a/README.md) (`e3f1bb7`). T01-A validé dans son seul périmètre expérimental selon le mandat consigné par Codex (D-T01-A). [T02/T03 sur interfaces factices](https://github.com/SachaRM7/SuiviCours-Ilm/blob/d3b4d08bb369980150daefc6751073ada57e195b/docs/ressources/refonte-v2/missions/t02-t03/README.md) validé dans son périmètre expérimental selon le mandat consigné par Codex (D-T02-T03 ; code `38f685f`, preuves `d3b4d08`, branche `codex/t02-t03-simulation`) ; revue documentaire favorable sous réserves, sans réexécution indépendante. [Protocole T01-B](https://github.com/SachaRM7/SuiviCours-Ilm/blob/d3b4d08bb369980150daefc6751073ada57e195b/docs/ressources/refonte-v2/missions/T01-B-PROTOCOLE-PRIVE.md) préparé, portes B0–B4 à autoriser séparément, aucune sauvegarde réelle. T01/T02/T03/T04/T08 et D016 restent ouverts. [T04-A](https://github.com/SachaRM7/SuiviCours-Ilm/blob/b9bd375e484c4f4686d4bed60907416efaa6c031/docs/ressources/refonte-v2/missions/t04-a/README.md) sur fournisseur simulé livré pour validation (code `9806da4`, preuves `b9bd375`, branche `codex/t04-a-pipeline`), revue documentaire favorable sous réserves ; [interfaces réelles](https://github.com/SachaRM7/SuiviCours-Ilm/blob/b9bd375e484c4f4686d4bed60907416efaa6c031/docs/ressources/refonte-v2/missions/t04-a/INTERFACES.md) instruites, sans recette connectée. Connexion Dot–Granola existante selon le propriétaire, parcours prioritaire. Proposition suivante : préparer T02/T03-B (MCP distant en recette isolée et passage d'une transcription fictive jusqu'au pipeline) et T04-B (adaptateur Claude, jeu de référence indépendant et chiffrage), sans accès réel ni dépense avant accords spécifiques. T01-B reste à autoriser. Aucun choix d'architecture définitif, accès privé ou développement de production autorisé par cette revue. P02 validé selon D017 ; contrôles résiduels P01 maintenus aux jalons D016.

## Critères transversaux

Préservation des données, traçabilité religieuse, autonomie observable, design validé, accessibilité, robustesse et coût maîtrisé. Une phase ne peut être marquée validée sur une simple affirmation d'agent. Le journal doit renvoyer aux preuves et changements de statut.

### Coordination du chantier design (D053)

[Mandat maître Codex ATLAS P05–P09](missions/P05-P09-ATLAS-DESIGN-CODEX.md) autorisé par le propriétaire. Exécution non encore constatée ; P05-A cadré, maquettes à produire. ChatGPT pilote et révise les livraisons ; Codex exécute maquettes, assets, design system, motion et prototype/recette de conception isolés sur données fictives. Les portes de validation et jalons D016 restent dus, les missions techniques parallèles sont distinctes et préservées. P10–P13 ne sont pas autorisés par ce transfert.
