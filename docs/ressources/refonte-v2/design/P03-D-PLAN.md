# P03-D — Plan de conception de l'expérience pédagogique

11 décembre 2026. **À valider** (D044 proposée), engagé par accord explicite du propriétaire (D038) après validation de P03-C et de sa [référence fonctionnelle](P03-C-CONSOLIDATION.md). Base : `38df51e60be54fab39eaa14fa675680fa5646653`. Ce lot définit l'expérience pédagogique et les critères de contrôle, pas un algorithme, un modèle de données, une DA ou une implémentation.

## Objectif, périmètre et dépendances

Transformer les enseignements admissibles en activités adaptées au contenu, sans travail manuel de production pour l'étudiant. D020, Q-A01 et Q-A05 : choix libre, guidage facultatif, recommandations automatiques selon les acquis et difficultés. D028–D037 : M1-R, H2/S1/L1/A1, K2/K3 facultatif, N3, O3/U3/E2. Le contenu doit rester directement consultable, sans terminer un exercice pour y accéder. L'écoute du cours reste exclusive (Q-A03). Préserver les données de révision historiques, sans leur attribuer un acquis non mesuré.

Références : [P02-C, recherche pédagogique](P02-C-APPRENTISSAGE-MEMORISATION.md) § 2–9 (C-S01–05, C-R01–10), [principes UX-01–10](P02-E-SYNTHESE.md), [P03-A](P03-A-BESOINS-USAGES.md) B-A13–17/20/30/31, [M1-R](P03-B-CONSOLIDATION.md), [P03-C](P03-C-CONSOLIDATION.md) PC-01/04/07/14 et EX-05/11/14/22, [pipeline D019](../03-PIPELINE.md), [audit P01](../audit/P01-A-PARCOURS-UX.md) A-06 et [règles UI/UX](../04-DESIGN-UX.md). Sources P02 relues dans le référentiel ; aucune nouvelle observation ou expérience scientifique revendiquée.

## Sous-lots proposés

| Sous-lot | Périmètre | Livrable / critère de sortie | État |
|---|---|---|---|
| P03-D.1 | Formats et nature des connaissances | [Répertoire et critères de sélection](P03-D1-FORMATS-EXERCICES.md), comparaison F1/F2, exemples fictifs, limites D019/U3 | Livré pour consolidation : F2 retenu (D039), huit familles et sélection contextualisée ; contrôles à effectuer |
| P03-D.2 | Étude guidée facultative | [Parcours et granularité du guidage](P03-D2-ETUDE-GUIDEE.md) : comparaison G1/G2, états GD, accès libre et reprise | Livré pour consolidation : G2 retenu (D040), dix états GD et contrat proposé ; contrôles à effectuer |
| P03-D.3 | Correction et feedback | [Contrat de correction et évaluation](P03-D3-CORRECTION-FEEDBACK.md), comparaison R1/R2/R3, huit familles, états CF et U3 | Livré pour consolidation : R3 retenu (D041), contrat de correction et assistance à la demande ; contrôles à effectuer |
| P03-D.4 | Révisions recommandées | [Composition et intentions de révision](P03-D4-REVISIONS-RECOMMANDEES.md), comparaison P1/P2, dix situations RV, espacement et garde-fous T07 | Livré pour consolidation : P2 retenu (D042), composition contextuelle et dix états RV ; qualification T07 à effectuer |
| P03-D.5 | Progression et historique | [Observations et restitution](P03-D5-PROGRESSION-HISTORIQUE.md), comparaison I1/I2, historique, reprise et dix situations PR | Livré pour consolidation : I2 retenu (D043), dix états PR ; qualification T07/T08 à effectuer |
| P03-D.6 | Consolidation et contrôle | [Référence pédagogique consolidée](P03-D-CONSOLIDATION.md) : parcours et états, décisions, couverture des besoins et cas critiques, tests à réaliser et reports ; validation avant P03-E | Livré pour validation (D044 proposée) |

Le découpage est une organisation de travail proposée, ajustable selon les dépendances. Les arbitrages de fond sont soumis au propriétaire ; ne pas rouvrir les décisions antérieures sauf demande ou contradiction.

## Contrats de passage et limites

- D010/D018/D019 : restituer les paroles claires du professeur et leurs reformulations fidèles ; l'absence de référence externe ne bloque pas une activité fidèle au cours. Distinguer provenance, preuve réellement consultée, ambiguïté réelle et apport IA. Exclure/isoler seulement les items substantiellement affectés. Aucun avis autonome, citation inventée ou validation religieuse implicite. D033 : K3 est distinct du pipeline ordinaire ; une connaissance personnelle ou une remarque N3 n'est pas automatiquement une réponse religieuse de référence.
- P03-E/T04/T05/T09 : qualifier génération autonome, droits, coûts, contrôles d'admissibilité, dépendances, requalification et exceptions. Claude API reste la cible unique de génération, aucun appel effectué. Pas de validation manuelle systématique des exercices.
- T07 : qualifier le modèle de révision, le contrat des items, les observations, les règles de correction/planification, les tests de fidélité et de progression. P03-D choisit les intentions et comportements souhaités ; ni FSRS, ni cadence, ni quantité de cartes, ni paramètres chiffrés imposés avant arbitrage et qualification.
- T06 : rendu déterministe des supports et exercices visuels, FR/AR, alternatives textuelles, accessibilité et exports. T03/T08 : droits locaux, conservation/synchronisation U3, conflits, déduplication et reprise. D016/T01 avant migration ou écritures de masse.
- P04–P09/P11/P12 : directions artistiques, maquettes, motion, prototypes et recette sur iPhone/ordinateur. Aucun design final ni test utilisateur à ce stade. P03-F consolidera l'ensemble A–E.

## Critères de sortie

Pour chaque format retenu, décrire l'objectif observé, les conditions d'éligibilité, la réponse attendue ou la limite d'évaluation, les ressources nécessaires, la provenance, l'interaction et les cas d'erreur, ainsi que l'alternative accessible et les conditions U3. Pour chaque parcours : entrée, effort de rappel, feedback, retour au cours, interruption/reprise, choix libre et états secondaires. Définir les critères de recommandation et d'indicateurs sans assimiler volume, fréquentation ou réussite avec indice à maîtrise religieuse. Relier B-A14–17/30/31, les autres besoins pertinents, EX-05/06/08/09/11/13/14/17–22 et les principes UX. Références, alternatives, bénéfices et limites documentés ; tests de contenu fictif, non-régression et recette réelle à prévoir, sans revendication d'efficacité avant preuve. D.6 soumis à validation explicite avant P03-E. Aucun code, accès privé, achat, génération réelle ou déploiement.
