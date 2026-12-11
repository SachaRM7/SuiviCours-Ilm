# 01 — Vision produit et périmètre

## Ambition actée

Faire de SuiviCours-Ilm un compagnon d'apprentissage des sciences religieuses, et un produit de référence en matière de conception UI/UX. Le produit doit donner envie d'étudier, pas simplement permettre de gérer des documents.

La spécification historique définissait une bibliothèque d'abord, un outil de production ensuite. La V2 recentre le produit sur l'apprentissage : étudier, comprendre, mémoriser, retrouver. La bibliothèque et la production restent indispensables mais servent cette finalité.

## Deux piliers indissociables

1. Autonomie documentaire : passer d'un traitement manuel à un pipeline orchestré, avec Claude API comme fournisseur unique de génération, Granola comme source de transcription, et un agent personnel (Dot) connecté via MCP.
2. Excellence UI/UX : atteindre un niveau de finition comparable aux applications commerciales les plus soignées. Flo est une référence de finition, d'immersion et d'identité, non un modèle esthétique à copier.

## Expérience cible

L'étudiant assiste au cours. Après l'enregistrement, une transcription disponible est détectée, associée à sa séance et traitée automatiquement. L'étudiant retrouve une séance prête à étudier, ses documents, ses références, ses supports de révision et son vocabulaire. Il est informé des résultats et n'intervient que pour les arbitrages indispensables.

Ne pas prétendre que l'enregistrement démarre tout seul : les modalités exactes de capture et d'accès Granola sont à vérifier.

## Périmètre fonctionnel

- Accueil orienté apprentissage : suggestion principale contextualisée, explicable et facultative (H2/D029), accès stables à la reprise, aux prochaines séances, aux révisions et nouveautés pertinentes. Les règles détaillées de suggestion restent à concevoir.
- Parcours de cours et modules ; modules en priorité à l'ouverture de Cours, avec filtres par professeur et discipline (D024). Lecture immersive sur mobile et ordinateur, outils à la demande (L1/D031), retour et accès aux commandes explicites ; accès au texte original et aux versions. Le rendu et les interactions détaillées restent à concevoir.
- Bibliothèque et recherche transversale ; français, arabe et translittération.
- Révisions actives : répertoire complet et contextualisé (F2/D039), huit familles d'exercices adaptées aux connaissances, dont flashcards, vocabulaire FR/AR, texte à compléter, choix, association/comparaison/classement, reconstruction de schéma, reformulation et application pédagogique bornée ; suivi des acquis et recommandations automatiques selon les acquis et difficultés, sous forme de séance mixte et contextuelle (P2/D042 : découverte, renforcement, consolidation, selon les observations réelles et un volume soutenable, sans proportions imposées), avec accès aux révisions libres et ciblées. Pas de génération systématique par format ; correction hybride (R3/D041) : règles déterministes quand possible, comparaison/auto-évaluation et analyse Claude facultative à la demande, fidèle au cours et à ses critères. Les contrats, coûts, droits, fiabilité, planification et méthodes détaillées restent à concevoir et valider avant implémentation.
- Consultation libre des supports, notamment visuels, et parcours d'étude guidé facultatif par blocs cohérents de connaissances (G2/D040 : compréhension, exercices pertinents et retour pédagogique, avec vue d'ensemble et reprise) ; à l'ouverture générique, sommaire éditorial de la séance (S1/D030), avec accès directs à la reprise et aux liens ciblés. Préparation des séances et recherche ponctuelle ; aucune interaction ordinaire avec App Ilm pendant le cours.
- Favoris de passages, carnet personnel de connaissances exportable et accès aux sources religieuses associées, avec provenance. Depuis le lecteur, consultation contextuelle puis approfondissement facultatif et retour au passage (A1/D032) ; recueil personnel flexible sans classement/rédaction imposés et assistance facultative à la création de fiches sur demande (K2 + K3/D033), avec provenance et conservation volontaire. Surlignage et annotations facultatifs pendant l'étude hors séance (N3/D034), liés au passage/version et distincts du texte source, des favoris et connaissances. Les contrats, limites, coûts, contrôles et la présentation restent à concevoir et tester.
- Consultation des cours hors ligne avec téléchargement mixte et contextuel (O3/D035 : préparation automatique limitée après autorisation et sélection manuelle), étude étendue hors ligne (U3/D036 : lecture active, recueil personnel et activités pédagogiques préparées compatibles, sous réserve de droits, dépendances et persistance locale vérifiés), continuité de progression entre iPhone et ordinateur, PDF des cours/fiches propres par défaut, personnalisables avec surlignages et annotations sur choix explicite (E2/D037), export global ou ciblé du carnet avec périmètre personnel choisi, téléchargement individuel des supports graphiques et sauvegarde complète restaurable distincte des exports de consultation. Besoins confirmés Q-A07 ; périmètres, formats et mécanismes techniques à valider et tester.
- Centre de contrôle séparé : traitements, état des imports, exceptions, sources, coûts, modèles, historique, relances et paramétrage.
- Intégration Granola, agent/Dot via MCP, automatisation Claude ; recherche religieuse via Kutub et Qaf si accès technique autorisé et vérifié.
- Moteur graphique par code : fiches visuelles, tableaux, frises, cartes mentales et diagrammes selon pertinence ; conservation des contenus et exports existants.

## Contraintes

Préserver les cours, artefacts, références, images, vocabulaire, marques de révision et historiques existants. Éviter les migrations destructives. Maintenir une PWA mobile-first et une expérience ordinateur cohérente. Toute refonte d'architecture ou migration d'infrastructure doit être justifiée et validée ; Firebase est conservé comme hypothèse de départ.

Respecter les exigences de rigueur religieuse : restituer fidèlement l'enseignement du professeur choisi comme référence d'étude, séparer ses paroles des enrichissements, signaler les véritables ambiguïtés de transcription ou d'attribution, et ne jamais inventer ni qualifier de vérifiée une référence documentaire non effectivement consultée. L'absence de référence bibliographique explicitée ou retrouvée ne rend pas incertaine une parole clairement enseignée et ne constitue pas à elle seule un motif de blocage. La recherche documentaire complète l'enseignement sans soumettre chaque proposition à une validation doctrinale par l'IA. D010, D018 et D019 s'appliquent conjointement.

## Non-objectifs au démarrage

Pas de refonte précipitée du code, pas de copie visuelle de Flo, pas de choix arbitraire de palette ou de mascotte, pas de migration de données ou de déploiement sans validation. Pas d'ajout de fonctionnalités purement décoratives au détriment de l'étude.

Le modèle de navigation à destinations explicites est conservé sous sa forme révisée M1-R (D022, composition D021 partiellement remplacée) : accueil central, Cours et Révisions à gauche, Carnet et Vocabulaire à droite dans le périmètre actuel (D023/D025 ; si le lexique global est ultérieurement intégré au Carnet, Connaissances à sa place) ; barre de recherche indépendante en haut à droite, résultats globaux regroupés par nature de contenu (D026), centre de contrôle en accès secondaire. L'espace Cours présente les modules en priorité et les filtres professeur/discipline (D024). Carnet possède deux vues distinctes Connaissances et Favoris (D025) ; le lexique global reste séparé. Les actions secondaires sont accessibles dans leur contexte ; le menu général regroupe la gestion transversale, paramètres, sauvegarde et centre de contrôle (D027). La [référence fonctionnelle M1-R consolidée](design/P03-B-CONSOLIDATION.md) est validée (D028) ; P03-C et sa [référence fonctionnelle consolidée](design/P03-C-CONSOLIDATION.md) sont validés (D038) ; P03-D est engagé selon son [plan pédagogique](design/P03-D-PLAN.md) ; libellés finaux, ordre exact au sein des paires, emplacement du menu, adaptation ordinateur et organisation détaillée restent à concevoir aux phases suivantes. Le nom commercial définitif, la direction artistique, les variantes et contrats détaillés des huit familles d'exercices F2 et la politique détaillée d'arbitrage restent à définir.
