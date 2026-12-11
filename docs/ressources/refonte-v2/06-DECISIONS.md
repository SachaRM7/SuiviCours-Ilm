# 06 — Registre des décisions

Initialisé le 11 décembre 2026. Les décisions actées ci-dessous sont issues du cadrage avec le propriétaire. Les propositions et inconnues ne doivent pas être présentées comme des choix définitifs.

| ID | Statut | Décision |
|---|---|---|
| D001 | Actée | Refonte V2 complète de SuiviCours-Ilm, UI/UX et expérience d'apprentissage, au-delà d'une retouche graphique. |
| D002 | Actée | L'excellence UI/UX et l'automatisation sont deux piliers du même niveau de priorité. |
| D003 | Actée | Flo sert de référence de niveau de finition et d'immersion, pas de copie esthétique. |
| D004 | Actée | Conception avant développement : recherche, directions artistiques, maquettes, assets, design system, motion, prototype et recette visuelle. |
| D005 | Actée | Étude en premier plan ; production technique en arrière-plan, accessible en centre de contrôle. |
| D006 | Actée | Granola comme source principale des transcriptions ; traitement des nouvelles séances autant que possible sans intervention ordinaire. |
| D007 | Actée | Intégration d'un agent personnel/Dot au moyen d'un MCP métier ; orchestration et supervision. |
| D008 | Actée | Remplacer le système multi-fournisseurs du pipeline de génération par Claude API. |
| D009 | Actée (orientation) | Privilégier les supports visuels générés par code avec Claude plutôt que des images génératives contenant du texte. Le renderer exact doit être validé. |
| D010 | Actée | Préserver le patrimoine de cours et sa traçabilité ; ne pas sacrifier la rigueur des références religieuses à l'autonomie. |
| D011 | Actée | Mettre en place une documentation Markdown évolutive dans le repo pour assurer le suivi entre sessions et agents. |
| D012 | Choix de mise en œuvre | Isoler le chantier sur `refonte/v2` ; ne pas déployer ; utiliser `docs/ressources/refonte-v2/` comme dossier de pilotage. |
| D013 | Proposition | Conserver Firebase au départ, avec tâches durables et moteur graphique contrôlé. Toute migration nécessite décision et plan. |
| D014 | Proposition | Intégrer Kutub et Qaf pour la recherche de sources sous réserve d'accès et de droits réels. |
| D015 | Actée (11 décembre 2026) | Utiliser un projet ChatGPT « App Ilm » pour le pilotage, et GitHub comme source de vérité. Le propriétaire a confirmé la configuration du projet et de ses instructions. |

| D016 | Actée (11 décembre 2026) | Validation P00 et P01 (A, A.1, B, C), report des contrôles résiduels aux jalons de la [revue de clôture](audit/P01-BC-CLOTURE.md), lancement P02. Les défauts produit restent ouverts ; aucun accès privé ou déploiement autorisé par cette décision. |

| D017 | Actée (11 décembre 2026) | Le propriétaire valide P02 comme recherche documentaire de référence et les dix principes UX-01 à UX-10 comme cadre de conception ; il autorise explicitement le lancement P03-A. Le [découpage proposé de P03](design/P03-PLAN.md) structure la conception ; les solutions et lots suivants restent à instruire. Aucune validation implicite de DA, navigation, pédagogie détaillée, technologie, politique de publication, dépenses ou déploiement. D016 reste applicable. |

| D018 | Actée (11 décembre 2026) | Q-A06 : publication partielle contrôlée des seuls supports admissibles, isolement des éléments incertains, avertissement du propriétaire uniquement si son intervention est nécessaire. Alternatives de blocage systématique de toute la séance et d'alerte à chaque incertitude non retenues par défaut. D010 et D016 maintenues ; critères d'admissibilité, dépendances, modalités de reprise/alerte et droits à préciser en P03-E/T04/T05/T06/T07/T09. Aucun déploiement, accès ni relance payante autorisés. [Détail](design/P03-A-BESOINS-USAGES.md#86-publication-partielle-contrôlée-et-intervention-exceptionnelle--q-a06-confirmée). |

| D019 | Actée (11 décembre 2026) | Précision de D010 et D018 à la demande du propriétaire : l'enseignement du professeur auquel il accorde sa confiance est la référence pédagogique du cours. Une parole clairement enseignée ne doit pas être classée incertaine, bloquée ni exclue des supports fidèles du seul fait d'une référence bibliographique absente ou non retrouvée. La vérification externe complète le cours ; elle ne doit pas être confondue avec la fidélité de la transcription ou l'autorité pédagogique. Séparer et contrôler les apports IA, conserver les attributions et les divergences, ne jamais inventer une référence ou une preuve. Isolement réservé aux incertitudes réelles et aux dérivés non admissibles, intervention seulement si nécessaire. D019 prévaut sur toute interprétation incompatible de D018 ; détails et tests à instruire en P03-E/T04/T05/T06/T07/T09. [Pipeline](03-PIPELINE.md). |

| D020 | Actée (11 décembre 2026) | Le propriétaire valide P03-A et la cartographie consolidée des besoins et usages Q-A01–07, avec synthèse et critères, et autorise explicitement le lancement P03-B. Les besoins confirmés ne valident ni réalisation technique, ni priorités de livraison, ni navigation, ni DA. D016 à D019 maintenues. [Synthèse P03-A](design/P03-A-BESOINS-USAGES.md#11-consolidation-de-p03-a--proposition-de-clôture). |

| D021 | Actée, partiellement remplacée par D022 (11 décembre 2026) | Q-B01 : le propriétaire retient explicitement M1, architecture par destinations explicites (Accueil, Cours, Recherche, Révisions, Carnet ; contrôle en accès secondaire), comme base de conception mobile et ordinateur. Alternatives M2 (bibliothèque et recherche globale, quatre destinations) et M3 (intentions, trois destinations) comparées sur 11 tâches fictives, non retenues et conservées dans l'historique. Libellés finaux, présentation, détails et Q-B02–05 restent à arbitrer. Aucun écran, schéma technique, DA, dépendance ou mise en service approuvé. [Comparaison et choix](design/P03-B-ARCHITECTURE-NAVIGATION.md). |

| D022 | Actée (11 décembre 2026) | Révision de Q-B01 : le propriétaire demande l'accueil au centre de la navigation mobile, Cours et Révisions à gauche, Carnet et une autre destination à droite ; barre de recherche indépendante en haut à droite. M1-R remplace la composition initiale M1 (D021) sans abandonner le principe des destinations explicites ni la supervision en arrière-plan. Cinquième destination (Q-B01bis), ordre exact au sein de chaque paire, adaptation ordinateur, libellés et rendu restent ouverts. Aucun choix de DA, schéma technique, implémentation ou déploiement. [P03-B § 11](design/P03-B-ARCHITECTURE-NAVIGATION.md#11-révision-du-modèle-m1--m1-r-d022-11-décembre-2026). |

| D023 | Préférence conditionnelle actée (11 décembre 2026) | Q-B01bis : le propriétaire retient Vocabulaire si le lexique n'est pas déjà inclus dans le Carnet ; sinon Connaissances. La cartographie actuelle distingue B-A09/B-A32/B-A33 : Vocabulaire est donc la cinquième destination de travail, sous réserve de confirmer la frontière carnet/lexique en Q-B03/Q-B04. Connaissances est l'alternative conditionnelle, pas un sixième onglet. D022 maintenue ; aucun détail d'organisation, taxonomie, écran ou implémentation validé. [P03-B § 12](design/P03-B-ARCHITECTURE-NAVIGATION.md#12-vérification-ciblée-de-la-recherche-et-préférence-conditionnelle-q-b01bis-11-décembre-2026). |

| D024 | Actée (11 décembre 2026) | Q-B02 : modules en priorité à l'ouverture de Cours, filtres par professeur et discipline. Option B02-A retenue, sans navigation préalable obligatoire par professeur ou discipline. Modules actifs au premier plan dans cette option, accès aux modules à venir/terminés et liens historiques maintenus ; modalités de tri, présentation et filtres à préciser en P03-C. Pas de classement doctrinal automatique ni vue interchangeable supplémentaire décidés. [P03-B § 13](design/P03-B-ARCHITECTURE-NAVIGATION.md#13-q-b02--modules-en-priorité-d024-11-décembre-2026). |

| D025 | Actée (11 décembre 2026) | Q-B03 : un espace Carnet avec deux vues distinctes Connaissances et Favoris (B03-A). Recueil unifié B03-B non retenu comme organisation principale. Préserver la distinction entre sauvegarde rapide de passages et recueil personnel, leurs liens à l'origine/version et l'export ; aucune conversion automatique de favoris, obligation de classement, forme d'entrée ou implémentation validée. Vocabulaire reste la destination distincte du lexique global selon D023 ; détails d'accès en Q-B04. [P03-B § 14](design/P03-B-ARCHITECTURE-NAVIGATION.md#14-q-b03--carnet-à-deux-vues-d025-11-décembre-2026). |

| D026 | Actée (11 décembre 2026) | Q-B04 : recherche globale avec résultats regroupés par nature de contenu (B04-A). Regroupement principalement par module/séance B04-B non retenu ; conserver contexte, provenance, accès direct au cours/passage/version, et recherche FR/AR/translittération. D022/D023/D025 maintenues ; catégories précises, ordre, filtres, déduplication, indexation et comportement hors ligne à concevoir et tester. D018/D019 applicables ; aucune recherche extérieure en temps réel, technologie ou implémentation validée. [P03-B § 15](design/P03-B-ARCHITECTURE-NAVIGATION.md#15-q-b04--recherche-globale-par-nature-de-contenu-d026-11-décembre-2026). |

| D027 | Actée (11 décembre 2026) | Q-B05 : le propriétaire retient B05-A, accès contextuels et menu général pour la gestion transversale. Téléchargements dans Cours, PDF/graphiques auprès du support, progression dans Révisions, export dans Carnet ; menu général pour paramètres, sauvegarde/restauration et centre de contrôle, gestion globale des téléchargements ; accès contextuel aux exceptions réellement actionnables. B05-B non retenue comme organisation principale. D018/D019/D022–D026 maintenues ; placement précis du menu, politiques, technique et tests restent ouverts. [P03-B § 16](design/P03-B-ARCHITECTURE-NAVIGATION.md#16-q-b05--accès-contextuels-et-gestion-transversale-d027-11-décembre-2026). |

| D028 | Actée (11 décembre 2026) | Le propriétaire valide explicitement P03-B et la [référence fonctionnelle consolidée M1-R](design/P03-B-CONSOLIDATION.md), et autorise P03-C (parcours d'étude, lecture, bibliothèque et approfondissement). Six qualifications D022–D027 actées ; Vocabulaire est la cinquième destination dans le périmètre actuel D023/D025. Comparaisons historiques, 11 tâches révisées, compatibilité et couverture documentaire des 37 entrées et 24 scénarios ; détails, tests et choix techniques reportés. Aucun écran final, implémentation, accès privé, dépense ou déploiement validé. D016–D020 maintenues. [Plan P03-C](design/P03-C-PLAN.md). |

| D029 | Actée (11 décembre 2026) | Q-C01 : le propriétaire retient H2 — Accueil contextuel : suggestion principale adaptée à une situation réelle, explicable et facultative, avec accès stables à la reprise, préparation, nouveautés et révisions. H1/H3 non retenus comme hiérarchie générale. Ne pas réorganiser en permanence les accès ni imposer d'activité. Conditions exactes, priorité entre candidats, seuils, personnalisation, présentation, notifications et algorithme restent à concevoir et tester. D022–D028 et D018/D019 maintenues. [C.1 § 7](design/P03-C1-ACCUEIL-REPRISE.md#7-q-c01-actée--accueil-contextuel-h2-d029-11-décembre-2026). |

## Questions ouvertes

- Identité visuelle, nom final, condition D023 maintenue si le périmètre du carnet change, libellés/présentation, adaptation ordinateur, emplacement du menu et détails des surfaces D024–D027 à concevoir en P03-C–F puis phases visuelles ; H2 retenu D029, règles détaillées de suggestion à instruire ; Q-C02 (première ouverture volontaire d'une séance) ouverte.
- Méthodes pédagogiques, types de quiz/flashcards, métriques des acquis.
- Quels supports visuels produire automatiquement et avec quels contrats ?
- Quels modèles Claude, quotas, budgets et paramètres de contrôle ?
- Modalités effectives d'accès et de surveillance Granola par le Dot ; fallback backend.
- Autorisations MCP, accès Kutub/Qaf, mécanisme de preuve des sources.
- Critères détaillés d'admissibilité, dépendances, arbitrage des sources, requalification et déclenchement des sollicitations humaines dans le cadre D018.
- Stratégie de test, environnement de recette, migration et mise en service.

Pour une nouvelle décision : créer un ID stable, date, statut, contexte, alternatives, choix et conséquences. En cas de changement, marquer l'ancienne décision remplacée et relier la nouvelle. Ne pas supprimer l'historique.
