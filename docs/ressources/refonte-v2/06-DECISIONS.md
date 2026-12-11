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

| D020 | Proposition (11 décembre 2026) | Valider P03-A comme cartographie de référence des besoins et usages confirmés en Q-A01–07, avec synthèse et critères, et engager P03-B (comparaison d'au moins deux architectures de l'information et de navigation). Les besoins Q-A07 sont explicitement confirmés ; leur réalisation technique, les priorités de livraison et les choix détaillés restent ouverts. D016 à D019 maintenues. [Synthèse P03-A](design/P03-A-BESOINS-USAGES.md#11-consolidation-de-p03-a--proposition-de-clôture). Accord de clôture attendu. |

## Questions ouvertes

- Identité visuelle, nom final et navigation.
- Méthodes pédagogiques, types de quiz/flashcards, métriques des acquis.
- Quels supports visuels produire automatiquement et avec quels contrats ?
- Quels modèles Claude, quotas, budgets et paramètres de contrôle ?
- Modalités effectives d'accès et de surveillance Granola par le Dot ; fallback backend.
- Autorisations MCP, accès Kutub/Qaf, mécanisme de preuve des sources.
- Critères détaillés d'admissibilité, dépendances, arbitrage des sources, requalification et déclenchement des sollicitations humaines dans le cadre D018.
- Stratégie de test, environnement de recette, migration et mise en service.

Pour une nouvelle décision : créer un ID stable, date, statut, contexte, alternatives, choix et conséquences. En cas de changement, marquer l'ancienne décision remplacée et relier la nouvelle. Ne pas supprimer l'historique.
