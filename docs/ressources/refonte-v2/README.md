# App Ilm — dossier de pilotage V2

Initialisé le 11 décembre 2026. Référentiel du chantier de refonte de SuiviCours-Ilm.
Branche de travail : `refonte/v2`. Socle de référence : `a49c6f8e3608e96b96354a42aa917b8013dc2b98`.

## Lire avant toute intervention

Le fichier [AGENTS.md](../../../AGENTS.md) à la racine oriente Codex vers ce référentiel. Au début d'une nouvelle discussion de travail, vérifier le dernier commit et consulter ce README, la vision, la roadmap, le registre des décisions, le journal et les instructions agents, puis les documents pertinents.

1. [Vision et périmètre](01-VISION.md)
2. [Audit de l'existant](02-AUDIT.md)
3. [Automatisation et architecture cible](03-PIPELINE.md)
4. [Conception UI/UX et qualité](04-DESIGN-UX.md)
5. [Feuille de route et avancement](05-ROADMAP.md)
6. [Registre des décisions](06-DECISIONS.md)
7. [Journal du chantier](07-JOURNAL.md)
8. [Instructions pour ChatGPT et Codex](08-INSTRUCTIONS-AGENTS.md)

## Fonctionnement

Ce dossier est la source de vérité versionnée pour la refonte. Les conversations et propositions ne valent pas validation. Les décisions actées, les questions ouvertes, les preuves et les états de réalisation doivent rester distincts.

- Lire les documents pertinents et la branche actuelle avant d'agir.
- Pour chaque lot, définir le périmètre, les livrables et les critères de réussite.
- Au fil des échanges, consigner les informations durables sans demande documentaire séparée. Après chaque intervention significative, mettre à jour la roadmap et le journal ; si une décision change, mettre à jour le registre et les spécifications concernées dans le même lot.
- Ne pas déclarer une fonctionnalité livrée ou validée sans preuve. Documenter les tests non effectués, les blocages, la branche et les références aux commits.
- Les décisions anciennes restent traçables ; ne pas effacer l'historique pour masquer un changement.
- Ne pas modifier le produit ni déployer en production au stade du cadrage. Le workflow peut déployer automatiquement depuis main ou manuellement depuis une autre branche : aucun déclenchement sans autorisation explicite.
- Dépôt public : ne jamais commiter de transcription privée, notes de cours, données personnelles, horaires individuels, identifiants, secrets ou captures contenant des informations personnelles. Les données de validation sensibles restent dans un environnement privé.
- Les documents historiques du projet demeurent intacts ; leurs contradictions avec le code doivent être relevées, pas corrigées silencieusement.

## État de reprise

Cadrage initial documenté. [P01-A](02-AUDIT.md#11-décembre-2026--p01-a-audit-de-référence) est livré pour revue indépendante avec cinq rapports et une recette isolée. Le [complément P01-A.1](audit/P01-A1-COMPLEMENT.md) apporte des preuves ciblées sur l’intégrité, la restauration, les jobs et l’UX. P00 et P01 validés par le propriétaire ; contrôles résiduels reportés selon D016. P02 et les dix principes directeurs sont validés (D017) : [plan de recherche](design/P02-PLAN.md), [synthèse](design/P02-E-SYNTHESE.md). P03-A et la [cartographie consolidée des besoins](design/P03-A-BESOINS-USAGES.md) validés (D020). P03-B engagé : [plan P03](design/P03-PLAN.md) et [comparaison de trois architectures](design/P03-B-ARCHITECTURE-NAVIGATION.md). Modèle M1-R (D022) : accueil central et recherche indépendante ; Q-B01bis renseignée conditionnellement (D023), Vocabulaire distinct du Carnet comme base de travail ; Q-B02 actée (D024 : modules en priorité et filtres professeur/discipline) ; Q-B03 actée (D025 : Carnet à deux vues Connaissances/Favoris) ; Q-B04 actée (D026 : recherche globale par nature de contenu) ; Q-B05 actée (D027 : accès contextuels et menu général). [Référence fonctionnelle M1-R consolidée](design/P03-B-CONSOLIDATION.md) validée avec P03-B (D028). P03-C engagé : [plan P03-C](design/P03-C-PLAN.md) et [C.1 accueil/reprise](design/P03-C1-ACCUEIL-REPRISE.md), H2 retenu (D029), C.1 livré pour consolidation ; [C.2 modules/séances](design/P03-C2-MODULES-SEANCES.md), S1 retenu (D030), livré pour consolidation ; [C.3 lecteur/visuels](design/P03-C3-LECTEUR-SUPPORTS-VISUELS.md), L1 retenu (D031), livré pour consolidation ; [C.4 approfondissement/carnet](design/P03-C4-APPROFONDISSEMENT-CARNET.md) livré pour consolidation, A1 (D032), K2 + K3 facultatif (D033), N3 (D034) retenus ; [C.5 continuité/portabilité](design/P03-C5-CONTINUITE-PORTABILITE.md) livré pour consolidation, O3 (D035), U3 (D036), E2 (D037) retenus ; [C.6 référence fonctionnelle consolidée](design/P03-C-CONSOLIDATION.md) validée avec P03-C (D038). P03-D engagé : [plan D.1–D.6](design/P03-D-PLAN.md), [D.1 formats d'exercices](design/P03-D1-FORMATS-EXERCICES.md), F2 retenu (D039), livré pour consolidation ; [D.2 étude guidée](design/P03-D2-ETUDE-GUIDEE.md), G2 retenu (D040), livré pour consolidation ; [D.3 correction/feedback](design/P03-D3-CORRECTION-FEEDBACK.md), R3 retenu (D041), livré pour consolidation ; [D.4 révisions](design/P03-D4-REVISIONS-RECOMMANDEES.md), P2 retenu (D042), livré pour consolidation ; [D.5 progression/historique](design/P03-D5-PROGRESSION-HISTORIQUE.md) I2 retenu (D043), livré pour consolidation ; [D.6 référence pédagogique consolidée](design/P03-D-CONSOLIDATION.md) validée avec P03-D (D044). P03-E engagé : [plan E.1–E.6](design/P03-E-PLAN.md), [E.1 détection/import/rattachement](design/P03-E1-IMPORT-RATTACHEMENT.md) IM2 retenu (D045), livré pour consolidation ; [E.2 production autonome](design/P03-E2-PRODUCTION-SUPPORTS.md) AU2 retenu (D046), livré pour consolidation ; [E.3 admissibilité et publication](design/P03-E3-ADMISSIBILITE-PUBLICATION.md) PU2 retenu (D047), livré pour consolidation ; [E.4 exceptions et reprises](design/P03-E4-EXCEPTIONS-REPRISES.md) AR2 retenu (D048), livré pour consolidation ; [E.5 supervision et contrôle](design/P03-E5-SUPERVISION-CONTROLE.md) NO2 retenu (D049), livré pour consolidation ; [E.6 référence consolidée](design/P03-E-CONSOLIDATION.md) validée avec P03-E (D050). D021 conservée comme trace du modèle initial partiellement remplacé.

P03-F : [plan de consolidation](design/P03-F-PLAN.md) et [F.1 inventaire des écrans/états](design/P03-F1-INVENTAIRE-ECRANS-ETATS.md) engagés en parallèle de P03-E sur demande du propriétaire le 12 décembre 2026 ; Q-F01 actée : IF2 (D-F01), catalogue de travail SF-01–29 livré pour consolidation partielle ; [F.2 parcours et interactions](design/P03-F2-PARCOURS-INTERACTIONS.md) livré pour consolidation partielle, NT2 acté (D-F02) ; [F.3 couverture et recette](design/P03-F3-COUVERTURE-RECETTE.md) livré pour consolidation partielle, CR2 acté (D-F03). [F.4 préparation](design/P03-F4-PREPARATION-CONSOLIDATION.md) livrée ; D050 actée ; [référence finale F.4](design/P03-F4-CONSOLIDATION.md), [catalogue IF2](design/P03-F4-CATALOGUE-IF2.md), [matrice CR2](design/P03-F4-MATRICE-RECETTE.md) et [index états](design/P03-F4-ETATS-RECETTE.md) livrés pour validation P03-F/P03 (D051 proposée). 29 SF, 66 PC/PD/PE/FT, 126 états numérotés, 37 besoins/24 scénarios et 35 constats P01 reliés ; aucune recette réelle. P04 non engagé.
