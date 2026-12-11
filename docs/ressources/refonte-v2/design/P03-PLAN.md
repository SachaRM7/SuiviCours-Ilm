# P03 — Architecture de l'expérience

Engagé le 11 décembre 2026 après validation explicite de P02 et des principes UX-01 à UX-10 (D017). P03 définit les besoins, parcours, organisation de l'information, états et comportements ; P04 définira les directions artistiques. Aucun code applicatif, outil, schéma technique, achat, accès privé ou déploiement n'est autorisé par cette phase.

## Lots

| ID | Périmètre | Livrable / critère de sortie | État |
|---|---|---|---|
| P03-A | Besoins et usages | [Cartographie des besoins](P03-A-BESOINS-USAGES.md), contexte, intentions, priorités proposées, acquis et inconnues, scénarios, arbitrages | Validé (D020) : 37 entrées, Q-A01–07, 24 scénarios et critères P03-B ; D018/D019 maintenues |
| P03-B | Architecture et navigation | [Trois architectures et comparaison](P03-B-ARCHITECTURE-NAVIGATION.md), taxonomie, recherche, compatibilité, 11 tâches et traçabilité | En cours : M1-R (D022), Q-B01bis conditionnelle (D023 : Vocabulaire distinct du carnet, sinon Connaissances) ; Q-B02 actée (D024 : modules et filtres), Q-B03 actée (D025 : Connaissances et Favoris dans Carnet), Q-B04 actée (D026 : recherche par nature de contenu), Q-B05 à arbitrer |
| P03-C | Expérience d'étude | Parcours d'une séance, reprise, lecture FR/AR, contexte, bibliothèque/recherche, provenance et historique, états | À faire |
| P03-D | Expérience pédagogique | Activités et formats sélectionnés, feedback, révisions et indicateurs, reprise, alternatives de planification et garde-fous T07 | À faire |
| P03-E | Expérience d'automatisation | Import, publication, exceptions, contrôle et secours, visibilité, notifications et permissions ; politiques à arbitrer | À faire |
| P03-F | Consolidation | Inventaire écrans/états, parcours et besoins reliés, décisions, critères de recette et validation avant P04 | À faire |

## Méthode et contrôles

- Sources de vérité : [vision](../01-VISION.md), [audit](../02-AUDIT.md), [pipeline](../03-PIPELINE.md), [synthèse P02](P02-E-SYNTHESE.md), [décisions](../06-DECISIONS.md). D016 à D022 sont actées (composition M1 initiale D021 partiellement remplacée par D022). M1-R est la base de navigation ; D023 précise la préférence conditionnelle de cinquième destination. Frontière carnet/lexique, organisation interne et solutions détaillées restent à confirmer. Les recommandations UI/UX structurantes doivent être reliées aux preuves et alternatives selon 04-DESIGN-UX. Les exigences de confidentialité et représentation restent applicables.
- Pour chaque besoin : intention, contexte et déclencheur, importance, preuve de besoin, critères de réussite, échecs et alternatives. Ne pas assimiler une fonctionnalité existante à une préférence d'usage confirmée, ni une piste de P02 à une fonctionnalité validée.
- Employer des wireframes basse fidélité et scénarios fictifs seulement lorsque le lot l'exige, sans choix artistique anticipé. Les dix scénarios EX-01…10 de P02-E restent la base, complétés par les cas de besoin du dossier A.
- Organiser d'abord les activités d'étude et les objets de connaissance. Les noms d'onglets et règles détaillées se décident en B–E ; les algorithmes et contrats techniques restent instruits dans T01–T09. Pas de nouvelle fonctionnalité majeure décidée unilatéralement.
- Préserver les données et les acquis ; ne pas déplacer une fonction rare hors d'accès. Une faiblesse du produit actuel n'est pas résolue par un flow ou une maquette.
- P03 peut être livré pour validation quand chaque besoin prioritaire a au moins un parcours et des états définis, chaque cas critique a une prise en charge traçable, les principaux arbitrages sont actés par le propriétaire et les inconnues restantes sont explicitement reportées. Recette réelle en P09/P12 et contrôles D016 maintenus.
