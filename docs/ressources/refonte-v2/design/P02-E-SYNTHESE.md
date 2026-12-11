# P02-E — Synthèse transversale et proposition de clôture

Date : 11 décembre 2026. Base consultée : `8df2ee9a5fc61c946ad224d968b655599a05fa20` sur `refonte/v2`. Statut : recherche documentaire P02-A/B/C/D/E livrée pour validation du propriétaire. P03 non engagé. Les principes déjà actés sont distingués des recommandations nouvelles ; les propositions ci-dessous ne valent pas validation d'une architecture, DA, méthode pédagogique, technologie ou fonctionnalité.

## 1. Objet et sources

Transformer les recherches en un cadre de conception cohérent, priorisé et testable, sans juxtaposer les fonctionnalités des produits étudiés. Le travail s'appuie sur les dossiers exacts de P02, les exigences de conception, la vision, le pipeline cible et la revue P01. Aucun nouveau benchmark externe ni nouveau test réalisé lors de cette synthèse ; les liens, dates et qualifications de preuve sont dans les dossiers sources.

| Source de recherche | Couverture | Nature des preuves et limites |
|---|---|---|
| [P02-A](P02-A-ACCUEIL-IMMERSION.md) | 11 produits, HIG, 10 situations d'accueil, 5 modèles de navigation | Documentation, aperçus publics parfois historiques, hypothèses de transfert ; pas de manipulation |
| [P02-B](P02-B-LECTURE-BIBLIOTHEQUE.md) | 7 nouveaux produits, Things réutilisé, Apple/W3C, lecture, recherche, FR/AR | Documentation et captures publiques ; pas de test physique ni certification |
| [P02-C](P02-C-APPRENTISSAGE-MEMORISATION.md) | 10 nouveaux produits/outils, 5 publications scientifiques, exercices, progression et visualisation | Résultats de recherche généraux, documentation éditeur et aperçus ; pas d'efficacité démontrée pour App Ilm |
| [P02-D](P02-D-MOTION-SUPERVISION.md) | 5 nouveaux produits/surfaces, 5 références réexaminées, 2 conférences Apple, 2 designers, standards et technologies candidates | Transcriptions, documentations, portfolio et démonstrations localisées mais non exécutées ; pas de mesures d'animation |

Total selon la convention des dossiers : 33 produits/outils/surfaces distincts (11 + 7 + 10 + 5), plus cinq publications scientifiques, guides et conférences non comptés comme produits. Ce nombre mesure l'étendue de la collecte, pas la qualité ou une couverture de tests. Les niveaux D/V/S/T/P/L/H définis dans les dossiers sources restent applicables. Un témoignage professionnel, un écran promotionnel et une mesure expérimentale ne sont pas des preuves équivalentes. Le corpus ne constitue pas un classement des applications ni un audit de leurs versions actuelles.

Sources projet : [vision](../01-VISION.md), [exigences UI/UX](../04-DESIGN-UX.md), [pipeline cible](../03-PIPELINE.md), [audit initial et complément](../02-AUDIT.md), [revue de clôture](../audit/P01-BC-CLOTURE.md), [décisions](../06-DECISIONS.md). D016 maintient les contrôles résiduels et n'autorise aucun accès de production.

## 2. Sélection critique des références

| Famille | Références principales | Mécanisme transférable | Ce qui ne doit pas être repris |
|---|---|---|---|
| Identité et immersion | A-R01 Flo, A-R03 Portal, A-R02 Gentler Streak | Atmosphère contextualisée, cohérence graphique, feedback accueillant | Mascottes/êtres animés, marque, univers santé, décor envahissant, score spirituel |
| Attention quotidienne | A-R04 Structured, A-R05 Things, A-R06 Day One ; A-R07/08/09/11 en complément | Date et reprise, information du moment, choix libre, redécouverte | Transformer l'étude en agenda, obligation quotidienne, économie virtuelle, pression de série |
| Lecture | B-R01 Apple Books, B-R02 Kobo, B-R04 Quran.com | Texte prioritaire, outils contextuels, reprise, profondeur FR/AR | Interface de liseuse copiée, pagination imposée, modèle par verset inadapté au cours |
| Bibliothèque et provenance | B-R03 Readwise, B-R05 Zotero, B-R06 Obsidian, B-R07 LiquidText | Recherche locale/globale, ancrages, annotations séparées, liens de retour, comparaisons | Bibliothèque complexe à administrer, graphe géant, inférence de relation doctrinale |
| Rappel et consolidation | C-R01 Anki, C-R02 RemNote, C-R04 Khan Academy ; C-R05/06/07 en complément, C-S01–05 | Rappel avant réponse, feedback, espacement, suivi circonscrit des tentatives | QCM comme unique preuve, score global, niveau religieux certifié, algorithme imposé |
| Compréhension et supports | C-R03 Brilliant, C-R08 NotebookLM, C-R09 Heptabase, C-R10 CmapTools | Interactions pertinentes, transformation des documents en supports, relations explicites et réutilisation | Génération non contrôlée, envoi des cours à un autre fournisseur, arbre arbitraire ou tableau blanc obligatoire |
| Fluidité et micro-interactions | D-M01–05 Apple/Kowalski/Freiberg, D-R01 Flo (portfolio), D-R02/03/04/05 Things/Structured/Books/Linear | Interruption, continuité, réaction au geste, menus contextuels, assets à états séparés de l'UI | Rebond partout, attente artificielle, gestes exclusifs, reproduction d'assets ou de stack supposée |
| Supervision et résilience | A-R10 Flighty, D-R05 Linear, D-R07 Dropbox, D-R08 n8n, D-R09 GitHub Actions | Notification utile, distinction disponibilité/fraîcheur, journal et reprise ciblée | Console de production en accueil, pourcentage fictif, relance arbitraire, publication trompeuse |
| Assets réactifs (candidat transversal) | D-M06 Rive, D-R01 portfolio Flo, D-R10 LinkedIn Year in Review | Composer des éléments originaux à états et réutilisables, pilotés par données | Conclure que Rive explique tout Flo, l'imposer ou rendre le texte accessible uniquement en canvas |

Les autres références des dossiers conservent leur utilité ponctuelle ; la sélection principale est une priorité de conception, pas une exclusion définitive. Les standards et guides d'accessibilité ne sont pas des choix de style. Le corpus contient des exemples de fonctionnalités propriétaires : ne pas en reproduire les assets, slogans, contenu ou interface à l'identique.

## 3. Dix principes directeurs

Les contraintes validées D001–D012/D016 et les exigences des documents de référence prévalent. Les traductions concrètes, les critères proposés et la hiérarchie sont soumis à la validation de P02-E, puis aux décisions de P03 et phases suivantes.

| ID | Principe | Base | Traduction et critères à explorer |
|---|---|---|---|
| UX-01 | Étude avant production | Acté D001/02/05 | Accueil, bibliothèque, lecteur et révision orientés intentions d'étude ; accès technique séparé, jamais préalable obligatoire à la lecture. |
| UX-02 | Identité exclusive et immersion utile | Acté D003/04 ; contraintes 04-DESIGN-UX | Explorer 3–5 directions distinctes non figuratives ; l'ambiance doit rester compatible avec une lecture longue, contraste et ressources limitées. |
| UX-03 | Accueil contextuel et liberté | Proposition A | Une action d'étude pertinente, reprise ou prochaine séance ; états coexistants, accès libre à tout contenu, pas de série punitive. Priorisation à décider. |
| UX-04 | Lecteur éditorial et contextualisation | Proposition B répondant à D005/D010 | Texte visible dès l'ouverture ; notes, sources, termes, sommaire, recherche et versions accessibles à la demande ; retour au passage et version. |
| UX-05 | Apprentissage actif et consolidé | Proposition C fondée sur C-S01–05 | Rappel avant réponse, feedback fidèle, révision ciblée/espacée à évaluer, distinction activité/rappel/compréhension, sans obligation ni score de maîtrise globale. |
| UX-06 | Connaissances reliées et représentations adaptées | Proposition B/C, orientation D009 | Liens vers passages et occurrences, arbres/tableaux/frises selon contenu ; relations documentées ou explicitement proposées, alternatives textuelles. |
| UX-07 | Provenance, versions et fiabilité visibles | Acté D010 | Original préservé ; distinction parole/correction/synthèse/enrichissement/note ; ancien et obsolète identifiables ; aucune référence inventée ou « vérifiée » sans consultation. |
| UX-08 | Interactions continues et accessibles | Acté D004/04-DESIGN-UX ; modalités D | Geste local et facultatif, réaction rapide, interruption, retour stable, réduction du mouvement ; spécification et preuve vidéo/recette, pas une image seule. |
| UX-09 | Autonomie observable et intervention exceptionnelle | Acté D005–D008/D010 ; présentation proposée D | Séparer information étudiant, détail et contrôle ; état réel, fraîcheur et actions autorisées ; aucun résultat tardif écrasant la lecture/saisie. |
| UX-10 | FR/AR, accessibilité, performance et continuité multi-écrans | Exigences 01/04 ; critères B/D proposés | Lecture bidi, diacritiques, zoom et reflow, clavier/VoiceOver, gestes natifs, états secondaires, appareil courant ; budgets et conformité à valider/tester. |

Il n'y a pas de nouvelle palette, typographie, nom, mascotte, architecture de navigation, règle d'ordonnancement ou moteur de rendu validés dans cette liste.

## 4. Arbitrages et tensions transversales

| Tension | Recommandation | Risque évité | Point restant à décider |
|---|---|---|---|
| Immersion / espace de lecture | L'univers artistique s'efface lorsque le contenu devient principal ; densité appropriée par usage | Texte relégué hors écran, contraste faible | Variantes visuelles accueil/lecteur en P04/P05 |
| Cohérence / diversité des usages | Même identité, compositions différentes ; pas de grille de cartes par défaut | Uniformité stérile ou incohérence | Composants et layouts P07 |
| Motion / latence | Retour immédiat, mouvements brefs et interruptibles ; aucune attente de fin d'animation obligatoire | Impression de lourdeur, clic perdu | Courbes, durées et budgets P08/P09 |
| Gestes / accessibilité | Geste local, alternative visible, scroll/zoom natifs préservés | Blocage des mouvements, exclusion clavier/VoiceOver | Comportement Web/iOS réel P08/P09/P12 |
| Personnalisation / liberté | Recommandations explicables et contournables ; reprise et bibliothèque toujours disponibles | Parcours contraignant, urgence artificielle | Règles d'accueil et priorités P03 |
| Richesse / simplicité | Révélation progressive ; détails et fonctions rares sur demande | Surcharge, multiplication d'écrans | Organisation de l'information, accès administration P03 |
| Automatisation / vérité documentaire | Préserver le cours même si une étape échoue ; isoler ce qui est incertain, ne publier que selon politique approuvée | Propagation de citation erronée, faux succès | Publication partielle, statuts, arbitrages P03/T04/T05/T09 |
| Progression / illusion de maîtrise | Séparer disponibilité, lecture, activité, rappel et compréhension évaluée | Fausse compétence et culpabilisation | Évaluations, libellés, échéances P03/T07 |
| Relations / exactitude | Relier aux passages et nommer les relations ; signaler hypothèses et homonymes | Fusion de concepts, lien doctrinal inventé | Taxonomie, versions et schémas P03/T05/T06 |
| Continuité / vie privée | Reprise versionnée et synchronisée ; hors ligne, notification, partage sous politique explicite | Cache de données sensibles, notification indiscrète | T01/T03/T08, P09/P12 |
| Autonomie / coûts et contrôle | Relances bornées, historique, autorisations, budget ; pas d'exposition au détail de routine | Facturation répétée, exécution non autorisée | Plafonds, scopes, reprise T03/T04/T09 |

Principe d'arbitrage : en cas de conflit, priorité à l'intégrité, à la rigueur religieuse et à la capacité d'étudier ; esthétique et automatisation doivent les renforcer. Ne pas réduire l'ambition graphique pour autant : explorer des compositions riches dont le coût et la lisibilité sont maîtrisés.

## 5. Priorisation du périmètre à concevoir (proposition)

Cette hiérarchie concerne l'ordre de conception et de preuve, pas un plan de livraison logicielle ou une réduction du périmètre validé. Préserver les fonctionnalités historiques même si leur emplacement et mode d'accès changent.

### Socle indispensable (priorité S)

- S1 — Accès à l'étude : accueil utile, reprise, bibliothèque/modules/séances, lecture FR/AR, recherche vers cours et passage, accès aux supports historiques.
- S2 — Confiance et intégrité : original, versions, provenance, distinction des enrichissements, états réels et exceptions, protection de l'historique, export de consultation distinct de sauvegarde.
- S3 — Autonomie : étude des interfaces d'import automatique, cours disponible, erreur/exception et centre de contrôle, avec accès manuel de secours. Les intégrations restent à vérifier dans T02–T06/T09.
- S4 — Mémorisation : étude des exercices essentiels (rappel ciblé, vocabulaire, feedback contextualisé), reprise des marques existantes et progression interprétable.
- S5 — Finition transversale : hiérarchie visuelle, identité non figurative, mobile et ordinateur, continuité du retour, zoom, bidi, focus, chargement/vide/erreur/hors ligne et mouvement réduit.

### À expérimenter et sélectionner (priorité X)

- X1 — Accueil évolutif avec contexte temporel, illustrations originales réactives ; modèles de navigation et hiérarchie à comparer.
- X2 — Surlignage, annotations, panneaux de source, lexique contextuel et comparaison de passages ; vérifier reprise/version et valeur d'usage.
- X3 — Répétition espacée simple ou adaptative, reformulation, discrimination, exercices sur schémas et séances cumulatives ; sélectionner les formats utiles et soutenables.
- X4 — Visualisations structurées et interactives par code : fiche, arbre, tableau, carte locale, frise ; schéma de provenance, alternative textuelle et export.
- X5 — Motion et transitions spatiales, gestes naturels, assets à états, Rive/Motion/SVG/CSS comme candidats ; décision après prototype et mesures.
- X6 — Notifications web et état synchronisé, présentation des résultats partiels selon politique approuvée ; capacité PWA et consentement à vérifier.

### À ne pas retenir par défaut (priorité D, différer ou écarter après examen)

Graphe global obligatoire, éditeur visuel complexe, réseau social, classements/XP/vies/score spirituel, grande mascotte figurative, répétition mécanique de tous les formats pour chaque cours, agenda général complet, décor/animation permanente du lecteur, console de pipeline en accueil, solutions natives inaccessibles via la PWA promises sans preuve, technologie ou fournisseur supplémentaire sans bénéfice démontré. Ce sont des non-priorités proposées ; la conservation des données et accès existants reste actée. L'interdiction de références inventées et les contraintes de représentation ne sont pas des options.

## 6. Traçabilité de l'audit P01 vers la conception

La matrice couvre les 35 identifiants historiques A-01…A-35, sans changer leurs gravités et sans prétendre les corriger. Les regroupements sont des familles de prise en charge ; les preuves des anomalies et compléments R-01…R-04 restent dans P01. Les jalons D016 restent bloquants pour les vérifications correspondantes.

| Constats P01 | Traduction UX / exigence | Phase de conception / contrôle |
|---|---|---|
| A-01 CSS, A-02 traitement, A-04 navigation | Identité et système cohérents, composants et comportements séparés des opérations métier ; outils de gestion discrets | P03/P04/P05/P07/P08 ; P10/P11/P12 |
| A-03 gestes, A-28 lecteur, A-29 accessibilité/bidi | Texte prioritaire, geste local, zoom/reflow, FR/AR sémantique, focus et alternatives | P03/P05/P07/P08/P09 ; P11/P12/T08 |
| A-05 lectures, A-11 identifiants, A-12 chargement, A-35 recherche | Bibliothèque et recherche sélectives, navigation stable, liens hérités, contenu accessible sans charger le corpus entier | P03/P05 ; T01/T08/P10/P12 |
| A-06 pédagogie, A-20 vocabulaire et héritage | Révision active, occurrences et sens contextualisés, progression honnête, conservation des marques/aliases ; pas de fusion abusive | P03/T07 ; P09/P10/P12 |
| A-09 calendrier, A-30 retour Auth | Repères temporels réels, heure passée et fuseau, restauration du contexte et de la destination complète | P03/P08/P09 ; P10/P12 |
| A-13 numérotation, A-14 versions, A-16 Storage, A-17 sauvegarde | Préserver toute donnée, identité stable, conflits visibles, restauration vérifiée, export distinct | T01 avant migration, P03 états, P10/T08/P13 |
| A-15 références résiduelles, A-21 publication, A-22 provenance, A-25 obsolescence (R-01) | Séparer détection/validation/publication, preuve effective, version et dérivés obsolètes, ambiguïtés isolées | P03, T04/T05/T06/T07/T09 ; P10/P12/P13 |
| A-23 jobs, A-24 brouillons, A-26 traçabilité/coûts, A-27 audio (R-02) | Historique, reprise, déduplication, résultat tardif non destructif, information fiable, budget et original | P03, T02/T03/T04/T09 ; P10/P12 |
| A-18 autorisation Functions, A-19 données, A-31 contenu externe | Accès/permissions et retrait explicites, origine des ressources, confidentialité des vues et notifications | P03, T03/T08 ; P10/P12/P13 |
| A-32 PWA hors ligne | Vrai état offline/erreur/fraîcheur, cache privé sous politique validée ; pas de page vide ni faux état nominal | P03/P09, T08/P10/P12 |
| A-07 tests, A-08 écarts doc, A-10 déploiement, A-33 dépendances, A-34 règles/CI (R-03/R-04) | Preuves reproductibles, recette indépendante et non-régression, couverture des états et risques ; déploiement contrôlé | P05/P07/P08/P09/P11/P12 ; T03/T08/P10/P13 |

Vérification de couverture : A-01 à A-35 figurent chacun dans au moins une famille. Les risques critiques (A-14/15/17/21/22) et les contrôles de production/privés ne sont pas abaissés par P02. L'absence de test de production n'est pas une preuve de sécurité ou de perte réelle de cours. Aucune action sur la production ni correction n'a été effectuée.

## 7. P03 — Architecture d'expérience : proposition de découpage, non engagée

P03 doit définir ce que l'application permet et comment l'utilisateur s'y déplace, avant que P04 définisse son apparence. Un parcours peut être décrit par flow ou wireframe basse fidélité à données fictives, sans DA choisie ni prototype produit. Ne pas transformer les références en une navigation figée par défaut.

| Lot proposé | Question principale | Livrable attendu et contrôle |
|---|---|---|
| P03-A | Quelles activités et quels besoins réels ? | Inventaire intentions (préparer, reprendre, lire, comprendre, réviser, rechercher, contrôler), fréquence/contexte, priorités et contraintes ; distinguer besoins confirmés, hypothèses et questions à arbitrer. |
| P03-B | Où placer les fonctions ? | Taxonomie du savoir (professeur, module, séance, document, passage, terme, source, notion, annotation), au moins deux modèles de navigation et recherche comparés sur tâches mobiles/desktop ; pas de schéma de données définitif. |
| P03-C | Comment vivre une séance ? | Parcours du cours disponible à la lecture, reprise, outils contextuels, provenance, bibliothèque/recherche ; états et accès historique, liens croisés et transitions de retour. |
| P03-D | Comment apprendre et réviser ? | Boucles d'étude, types d'activités à sélectionner, réponses/feedback, progression et reprise ; alternatives de planification et limites de fiabilité ; renvoi à T07 pour validation technique/pédagogique. |
| P03-E | Comment l'automatisation reste en arrière-plan ? | Parcours de détection/import/publication/exception, supervision par niveaux, accès manuel, conditions d'arbitrage, états et limites ; alternatives de publication sans décider prématurément les mécanismes techniques. |
| P03-F | L'ensemble est-il cohérent ? | Architecture d'expérience consolidée, inventaire des écrans et états, matrice des parcours et besoins, critères de recette, décisions et validation explicite avant P04. |

### Scénarios de référence à traiter dans P03

| ID | Scénario fictif | Preuve attendue au stade conception (pas test exécutable) |
|---|---|---|
| EX-01 | Jour de cours, séance passée et aucun nouveau support | Trouver contexte, reprendre ou étudier sans faux statut horaire |
| EX-02 | Un cours nouveau arrive pendant une autre lecture | Accès à la nouveauté, sans interruption ni perte de position |
| EX-03 | Lecture longue française/arabe ; terme, citation puis retour | Chemin de lecture et approfondissement, provenance et reprise versionnée |
| EX-04 | Rechercher une notion dans plusieurs séances | Distinction terme/passage/document, résultat groupé, contexte et retour |
| EX-05 | Révision avec oubli, indice, réponse partielle puis reprise | Feedback compréhensible, données d'activité distinctes et continuité |
| EX-06 | Une ancienne référence devient obsolète après correction | Signalement, accès à l'historique, dérivés concernés, pas de propagation silencieuse |
| EX-07 | Import ambigu, échec transitoire, accès révoqué ou budget atteint | Exception réelle et action proportionnée ; accès aux autres cours et journal |
| EX-08 | Chargement lent, réseau absent, contenu vide ou erreur | États différenciés, retour, données accessibles selon politique |
| EX-09 | Passage mobile vers ordinateur, clavier ou lecture agrandie | Intentions équivalentes, navigation cohérente, pas de dépendance au geste seul |
| EX-10 | Consultation d'un ancien cours et export | Conservation des acquis, distinction export/restauration, liens hérités |

Les wireframes et scénarios resteront fictifs. P09/P12 vérifieront les comportements réels et les appareils selon D016. Les ressources et contrats de production sont instruits dans les chantiers techniques sans mise en service anticipée.

## 8. Questions à arbitrer et limites de preuve

- P03 : destination d'accueil et modèle de navigation, rôle du calendrier, priorité des recommandations, lecture libre/guidée, niveaux d'organisation des connaissances, rôle des annotations, formats essentiels d'exercices et définition des indicateurs ; gestion des exceptions, visibilité et politique de publication partielle. Confirmer les usages avec le propriétaire plutôt que d'inférer des habitudes à partir des applications étudiées.
- P04 : univers artistique, composition, couleurs, typographies, style d'illustration et éventuels éléments emblématiques. Flo n'est pas une DA. Aucune sélection visuelle avant la phase.
- P07/P08/P09 : motion, gestes, variantes d'état, accessibilité, performance, choix de bibliothèques et assets. Rive est une piste issue d'un portfolio, pas une décision technique. Lottie n'a pas été approfondi. Aucun enregistrement ou essai direct des animations externes n'a été réalisé. Prévoir des essais ciblés de références et des prototypes sans données privées ; ne pas assimiler leurs observations à une recette produit.
- T01–T09 : sauvegarde réelle/restauration, intégrations, MCP, modèles/coûts, vérification religieuse, schéma/renderer, politiques de révision, sécurité, preuves d'autonomie. Aucun transfert de données à un nouveau fournisseur ni autorisation de dépenses.
- La recherche pédagogique ne démontre pas d'efficacité sur les cours du propriétaire ; les mesures d'activité ou de rappel ne sont pas une mesure de compétence religieuse.
- Le corpus ne couvre pas toutes les versions, tous les écrans ni tous les états des applications externes. Les démonstrations sont principalement documentaires ; des liens et captures publiques servent à la conception, non à une certification. La recette physique et les contrôles d'intégrité/production sont maintenus, non déclarés accomplis.

## 9. Proposition de validation de P02

Le plan P02 demandait une collecte argumentée couvrant les quatre axes, une comparaison reliée à P01 et une validation du propriétaire. Les livrables couvrent la collecte et cette synthèse ; les limites de preuve sont explicites. Le corpus est suffisant pour commencer la définition des parcours sans choisir la DA ni la technologie. Une collecte supplémentaire illimitée ne serait pas une condition nécessaire à P03 ; approfondissements ciblés restent autorisés si un arbitrage les exige.

Proposition D017 : valider P02 comme recherche documentaire de référence, accepter les dix principes UX-01…UX-10 en tant que cadre de conception (sans approuver d'emblée les solutions proposées), et autoriser P03 avec le découpage ci-dessus. La validation de P02 ne valide aucun écran, aucune méthode pédagogique détaillée, aucun algorithme, aucune politique de publication, aucune migration, aucun outil ni dépense. P00/P01 restent validés, D016 reste applicable. Jusqu'à accord explicite du propriétaire : P02 et ses sous-lots **À valider**, P03 **À faire**. Aucun code ni déploiement.

## 10. Validation actée

11 décembre 2026 : le propriétaire valide explicitement P02 et les dix principes UX-01…UX-10 comme cadre de conception, et demande d'engager P03-A. D017 est actée. Les limites et choix détaillés restent ouverts. Le [plan P03](P03-PLAN.md) est créé ; [P03-A](P03-A-BESOINS-USAGES.md) est en cours. P03-B à F ne sont pas engagés ; D016 reste applicable. La proposition de clôture ci-dessus reste la trace antérieure à cette validation.
