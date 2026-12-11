# P03-C — Plan de conception de l'expérience d'étude

11 décembre 2026. Engagé sur accord explicite du propriétaire (D028) après validation de P03-B et de la référence M1-R. Base : `bae0f16d80b36545be8f8db375c70323b345dcc7`. Périmètre : expérience d'étude, lecture, bibliothèque et approfondissement, non identité visuelle ni implémentation.

## Objectif et dépendances

Transformer les 37 entrées de besoin de P03-A et l'organisation M1-R en parcours détaillés : points d'entrée et de sortie, choix, continuité, états nominaux et secondaires, actions contextuelles et critères de recette. Ne pas rouvrir les arbitrages D022–D027 sauf demande du propriétaire. La préférence conditionnelle D023 est satisfaite dans le périmètre actuel : lexique global distinct du recueil personnel. Préserver D010, D016, D018, D019 et les dix principes UX-01–10. La référence M1-R ne prouve aucune capacité technique actuelle.

Sources : [P03-A](P03-A-BESOINS-USAGES.md), [M1-R validé](P03-B-CONSOLIDATION.md), [P02-A](P02-A-ACCUEIL-IMMERSION.md), [P02-B](P02-B-LECTURE-BIBLIOTHEQUE.md), [P02-C](P02-C-APPRENTISSAGE-MEMORISATION.md), [P02-D](P02-D-MOTION-SUPERVISION.md), [P02-E](P02-E-SYNTHESE.md), [audit P01](../audit/P01-A-PARCOURS-UX.md), [pipeline](../03-PIPELINE.md), [méthode UI/UX](../04-DESIGN-UX.md). Sources P02-C et autres références thématiques à relire dans les sous-lots concernés, pas une nouvelle campagne de recherche.

## Sous-lots

| ID | Périmètre | Livrable / critère de sortie | État |
|---|---|---|---|
| P03-C.1 | Accueil, préparation, reprise | [Hiérarchie des activités et états](P03-C1-ACCUEIL-REPRISE.md), comparaison H1/H2/H3, arbitrage Q-C01, conditions de reprise et contrôles | Livré pour consolidation : H2 retenu (D029), règles de coexistence et reprise proposées ; tests à effectuer |
| P03-C.2 | Modules, séances, choix libre/guidage | [Parcours et alternatives de première ouverture](P03-C2-MODULES-SEANCES.md), D024, choix libre/guidé, accès directs et états | Livré pour consolidation : S1 retenu (D030), accès directs et états précisés ; tests à effectuer |
| P03-C.3 | Lecteur et supports visuels | [Contrats du lecteur, FR/AR, visuels et comparaison L1/L2](P03-C3-LECTEUR-SUPPORTS-VISUELS.md) ; ne pas choisir la DA ni le moteur T06 | Livré pour consolidation : L1 retenu (D031), contrat des outils et critères de lecture ; tests à effectuer |
| P03-C.4 | Approfondissement et capitalisation | [Contrats de recherche, détails et carnet](P03-C4-APPROFONDISSEMENT-CARNET.md), D019/D025/D026, comparaison A1/A2 | Livré pour consolidation : A1 (D032), K2 + K3 facultatif (D033), N3 (D034) retenus ; contrats K3 à qualifier en E/T04–T09 |
| P03-C.5 | Continuité et portabilité | [Contrats hors ligne, synchronisation et exports](P03-C5-CONTINUITE-PORTABILITE.md) ; comparaison O1/O2/O3, sauvegarde distincte et D016/Q-A07 | Livré pour consolidation : O3 (D035), U3 (D036), E2 (D037) retenus ; contrôles à effectuer |
| P03-C.6 | Consolidation et contrôle | [Référence fonctionnelle consolidée](P03-C-CONSOLIDATION.md) : neuf arbitrages D029–D037, 18 parcours, 37 besoins/24 scénarios, états, risques et reports | Validé (D038) |

Le découpage est une organisation de travail proposée, à ajuster si une dépendance l'exige, sans élargir le périmètre fonctionnel. Pas de découpage arbitraire en écrans définitifs, ni obligation de valider chaque sous-lot séparément : recueillir les arbitrages majeurs et consolider à la fin de C.

## Contrats de passage

- P03-C décrit ce que l'étudiant voit et fait, le contexte conservé et les conséquences de l'action. P03-D/T07 définit les activités, le guidage pédagogique, les recommandations et les observations d'acquis ; C peut préparer les entrées/sorties sans imposer une séquence ni un algorithme.
- P03-E/T02–T05/T09 définit l'autonomie, la publication, la supervision, les exceptions, notifications et permissions ; C ne promet aucune capture Granola, aucun suivi Dot ni disponibilité calculée. D018/D019 déjà actées s'appliquent.
- T01/T03/T06/T08 instruisent restauration, confidentialité, contrats techniques, formats graphiques, cache, synchronisation et performances. D016 reste bloquante avant migration/écritures de masse.
- P04–P09/P11/P12 définissent identité, rendu, motion, prototypes et recette sur iPhone et ordinateur. Les schémas de C ne sont ni maquettes haute fidélité ni tests exécutés.

## Contrôle de sortie C

Chaque besoin relevant de C doit être relié à un parcours, ses variantes, états vide/chargement/erreur/hors ligne et au contexte de retour. Vérifier la couverture des scénarios P03-A concernés (en particulier EX-01–04, EX-08–13, EX-18–23), la compatibilité des acquis P01, le passage aux lots D/E et les arbitrages ouverts. Relier les recommandations structurantes à des sources concrètes, alternatives et limites conformément à 04-DESIGN-UX ; distinguer documentation, captures, observation et tests. Ne pas annoncer de conformité, d'ergonomie mesurée ou de restauration effective sans preuve. La consolidation et la validation explicite du propriétaire sont actées par D038. Les contrôles restent à effectuer aux jalons prévus ; P03-D engagé.

## Statut de sortie

C.1–C.5 consolidés et C.6 validé par le propriétaire (D038). La [référence fonctionnelle consolidée P03-C](P03-C-CONSOLIDATION.md) rassemble D029–D037, contrats proposés et critères de contrôle. [P03-D](P03-D-PLAN.md) engagé avec son accord. Aucun test ou implémentation validé.
