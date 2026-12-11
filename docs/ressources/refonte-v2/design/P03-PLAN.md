# P03 — Architecture de l'expérience

Engagé le 11 décembre 2026 après validation explicite de P02 et des principes UX-01 à UX-10 (D017). P03 définit les besoins, parcours, organisation de l'information, états et comportements ; P04 définira les directions artistiques. Aucun code applicatif, outil, schéma technique, achat, accès privé ou déploiement n'est autorisé par cette phase.

## Lots

| ID | Périmètre | Livrable / critère de sortie | État |
|---|---|---|---|
| P03-A | Besoins et usages | [Cartographie des besoins](P03-A-BESOINS-USAGES.md), contexte, intentions, priorités proposées, acquis et inconnues, scénarios, arbitrages | Validé (D020) : 37 entrées, Q-A01–07, 24 scénarios et critères P03-B ; D018/D019 maintenues |
| P03-B | Architecture et navigation | [Trois architectures et comparaison](P03-B-ARCHITECTURE-NAVIGATION.md), taxonomie, recherche, compatibilité, 11 tâches et traçabilité | Validé (D028) : [consolidation M1-R](P03-B-CONSOLIDATION.md), D022–D027, 11 parcours révisés, compatibilité et traçabilité |
| P03-C | Expérience d'étude | [Plan C.1–C.6](P03-C-PLAN.md), [C.1 accueil/reprise](P03-C1-ACCUEIL-REPRISE.md) : H2 retenu D029, 12 situations et contrats proposés ; [C.2 modules/séances](P03-C2-MODULES-SEANCES.md) : S1 retenu D030 ; [C.3 lecteur/visuels](P03-C3-LECTEUR-SUPPORTS-VISUELS.md) : L1 retenu D031 ; [C.4 approfondissement/carnet](P03-C4-APPROFONDISSEMENT-CARNET.md) : A1 (D032), K2 + K3 facultatif (D033), N3 (D034) ; [C.5 continuité](P03-C5-CONTINUITE-PORTABILITE.md) : O3 (D035), U3 (D036), E2 (D037) retenus ; [C.6 consolidation](P03-C-CONSOLIDATION.md), 18 parcours, 37 besoins/24 scénarios, D038 actée | Validé |
| P03-D | Expérience pédagogique | [Plan D.1–D.6](P03-D-PLAN.md), [D.1 formats](P03-D1-FORMATS-EXERCICES.md) : huit familles retenues F2 (D039) ; [D.2 étude guidée](P03-D2-ETUDE-GUIDEE.md) : G2 retenu (D040) ; [D.3 correction/feedback](P03-D3-CORRECTION-FEEDBACK.md) : R3 retenu (D041) ; [D.4 révisions](P03-D4-REVISIONS-RECOMMANDEES.md) : P2 retenu (D042) ; [D.5 progression](P03-D5-PROGRESSION-HISTORIQUE.md) I2 retenu D043 ; [D.6 consolidation](P03-D-CONSOLIDATION.md), D044 proposée | À valider |
| P03-E | Expérience d'automatisation | Import, publication, exceptions, contrôle et secours, visibilité, notifications et permissions ; politiques à arbitrer | À faire |
| P03-F | Consolidation | Inventaire écrans/états, parcours et besoins reliés, décisions, critères de recette et validation avant P04 | À faire |

## Méthode et contrôles

- Sources de vérité : [vision](../01-VISION.md), [audit](../02-AUDIT.md), [pipeline](../03-PIPELINE.md), [synthèse P02](P02-E-SYNTHESE.md), [décisions](../06-DECISIONS.md). D016 à D043 sont actées (D044 proposée) (composition initiale D021 partiellement remplacée par D022 ; D023 conditionnelle, satisfaite dans le périmètre actuel). M1-R est la référence fonctionnelle validée ; D024–D027 et la distinction carnet/lexique sont préservées. Les parcours détaillés et solutions restent à concevoir. Les recommandations UI/UX structurantes doivent être reliées aux preuves et alternatives selon 04-DESIGN-UX. Les exigences de confidentialité et représentation restent applicables.
- Pour chaque besoin : intention, contexte et déclencheur, importance, preuve de besoin, critères de réussite, échecs et alternatives. Ne pas assimiler une fonctionnalité existante à une préférence d'usage confirmée, ni une piste de P02 à une fonctionnalité validée.
- Employer des wireframes basse fidélité et scénarios fictifs seulement lorsque le lot l'exige, sans choix artistique anticipé. Les 24 scénarios EX-01…24 de P03-A sont la base, complétés par les situations de conception des lots C–E sans les confondre avec des tests.
- Organiser d'abord les activités d'étude et les objets de connaissance. Les noms d'onglets et règles détaillées se décident en B–E ; les algorithmes et contrats techniques restent instruits dans T01–T09. Pas de nouvelle fonctionnalité majeure décidée unilatéralement.
- Préserver les données et les acquis ; ne pas déplacer une fonction rare hors d'accès. Une faiblesse du produit actuel n'est pas résolue par un flow ou une maquette.
- P03 peut être livré pour validation quand chaque besoin prioritaire a au moins un parcours et des états définis, chaque cas critique a une prise en charge traçable, les principaux arbitrages sont actés par le propriétaire et les inconnues restantes sont explicitement reportées. Recette réelle en P09/P12 et contrôles D016 maintenus.
