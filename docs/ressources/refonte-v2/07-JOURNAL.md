# 07 — Journal du chantier

Journal chronologique append-only. Ne consigner que des faits vérifiés, propositions identifiées et décisions explicites.

## 2026-12-11 — J0001 : cadrage V2

- Dépôt identifié : SachaRM7/SuiviCours-Ilm ; projet Firebase confirmé par `.firebaserc`.
- Lecture statique de l'arborescence et des fichiers centraux sur le socle `a49c6f8e3608e96b96354a42aa917b8013dc2b98` : architecture, pages, CSS, domaine, règles, IA, stockage et workflow de déploiement.
- Audit initial consigné dans [02-AUDIT.md](02-AUDIT.md). L'application authentifiée et les données de production n'ont pas été examinées.
- Orientations actées : apprentissage au premier plan, UI/UX de niveau commercial, méthode de studio, autonomie documentaire avec Granola et Dot, migration du pipeline vers Claude API, génération graphique par code.
- Dossier de pilotage initialisé ; branche `refonte/v2` créée depuis main pour séparer le chantier de la production.
- Aucun changement applicatif, aucun déploiement, aucun traitement de cours exécuté.
- Prochaine action : P01, audit approfondi et inventaire des parcours ; préparer une recette isolée et des données fictives.

## 2026-12-11 — J0002 : proposition d'instructions permanentes

- Un modèle d'instructions d'un autre projet a été transmis comme référence, sans demande de transposition intégrale.
- Instructions App Ilm adaptées : consultation obligatoire du dépôt, actualisation proactive, posture critique, rigueur religieuse, exigences UI/UX et limites d'autonomie. Proposition à relire et à coller dans le projet ChatGPT.
- Point d'entrée AGENTS.md ajouté pour Codex ; README mis en cohérence.
- Aucun changement applicatif ni déploiement ; P00 reste à valider, P01 en cours. Aucun projet ChatGPT ni automatisation créé par cette intervention.
- L'écriture groupée initiale a échoué sur l'arbre Git ; les fichiers ont été enregistrés par opérations individuelles. Consulter l'historique de la branche pour les preuves.

## 2026-12-11 — J0003 : espace de pilotage configuré

- Le propriétaire confirme avoir configuré le projet ChatGPT App Ilm et ses instructions. D015 passe de proposition à actée. La confirmation est déclarative ; aucun contrôle technique de la configuration du compte n'a été effectué.
- Référentiel consulté sur `refonte/v2` au commit `31be0943fcc2a52b04323994cde87db39676232a` : AGENTS.md, README de pilotage, vision, roadmap, décisions, journal et instructions agents.
- Le cadrage documentaire P00 reste distinct de la configuration de l'espace de travail ; l'audit P01 demeure en cours. Aucun code ni déploiement modifié.

## 2026-12-11 — J0004 : préparation de la mission P01-A

- Mission d'audit Codex préparée dans [missions/P01-A-AUDIT-CODEX.md](missions/P01-A-AUDIT-CODEX.md) : cartographie, données/sécurité, pipeline, parcours et UX, tests isolés, preuves, préservation des acquis et livrables.
- Proposition de découpage P01-A (Codex), P01-B (revue produit/UX), P01-C (contrôle croisé et validation). Roadmap actualisée sans annoncer le début de l'exécution de P01-A.
- Aucun test nouveau, aucun code modifié, aucun déploiement, aucune intervention sur les données. P01 demeure en cours ; P00 reste à valider.
- Base consultée : `d4655f9f85a5e98382ff2e044157d9bc3d46a8d9`. Prochain geste : lancer la mission dans Codex puis examiner les preuves produites.

## 2026-12-11 — J0005 : livraison documentaire P01-A

- Base auditée : `refonte/v2` sur `9ac1e0ed342f7fcf869580a43a4e1f1e790a0415`. Lecture intégrale d’`AGENTS.md` et du dossier de refonte avant investigation.
- [Synthèse](02-AUDIT.md) actualisée et cinq rapports liés. Deux captures de lecture sur données fictives. Roadmap et index documentaire actualisés.
- Lint, typecheck, build et syntaxe du backend réussis. Auth/Firestore/Storage en émulateurs et recette Chromium à deux tailles. Markdown, ZIP et PDF testés sur fixtures. `npm test` indisponible ; rechargement hors ligne en échec.
- Risques prioritaires : références résiduelles et statut exact en cas d’incertitude, validation contournée par les états de workflow ordinaires, historique susceptible d’écrasement, ZIP partiel, données dérivées conservant un état à jour après édition.
- Aucun test de production, aucun déploiement, aucune génération IA. Restent notamment concurrence, audit iPhone/Safari, restauration complète, IAM et contrats externes. Le registre des décisions reste applicable sans nouvel arbitrage.
- P01-A passe de **À faire** à **À valider** ; P01 reste **En cours**, P02 **À faire**. Prochaine action : revue indépendante de ChatGPT et validation finale par le propriétaire.

## 2026-12-11 — J0006 : revue indépendante intermédiaire

- Livraison `2cea88aea05e46cd6340a4d5b0f0ff1e180707c0` vérifiée sur GitHub : 11 fichiers documentaires, 0 workflow associé, main inchangée. Référentiel et cinq rapports lus ; deux captures effectivement inspectées.
- Six cas du parseur exécutés indépendamment avec Node 22.16.0, blob exact vérifié ; risques critiques confirmés statiquement pour le reste, sans prétendre avoir rejoué la recette navigateur/émulateurs.
- [Revue](audit/P01-REVUE-INDEPENDANTE.md) : compléments R-01 à R-04, distinction export/sauvegarde, hiérarchie de lecture mobile, limites de couverture. Archive externe non accessible dans cette session.
- [Mission complémentaire P01-A.1 proposée](missions/P01-A1-COMPLEMENT-CODEX.md). P01-A reste à valider ; P01-B passe en cours ; P01-C et P02 restent à faire.
- Aucun changement applicatif, génération payante, accès aux données réelles ou déploiement ; aucune décision d'architecture ou DA actée. Prochaine action : preuves ciblées puis revue de clôture.

## 2026-12-11 — J0007 : complément P01-A.1

- Base `a57474116bb993fd67fe017e43a013412bd64c00` après lecture de la revue intermédiaire et de la mission. Code applicatif identique à la base de P01-A.
- [Complément](audit/P01-A1-COMPLEMENT.md) livré avec preuves Node 22, [galerie](audit/P01-A1-GALERIE.md) de 32 captures fictives et [harnais documentaire](audit/P01-A1-RECETTE.md). Les cinq rapports d’origine restent accessibles.
- Écrasements de cours et de versions, compteur décroissant, échecs intermédiaires Storage/Firestore, décisions de sources partielles et résultat tardif reproduits. Les scénarios de file utilisent des stubs. Restauration d’émulateur réussie sur les empreintes contrôlées ; ZIP de consultation incomplet.
- Aucun déploiement, accès de production ou appel IA. Restent notamment l’exercice privé de sauvegarde/rétablissement, l’IAM et le runtime Cloud Tasks, Safari/iPhone physique et la revue finale.
- P01-A.1 **À valider**, P01 **En cours**, P02 **À faire**. Prochaine action : revue des preuves et arbitrage des vérifications restantes par ChatGPT et le propriétaire.

## 2026-12-11 — J0008 : revue de clôture proposée

- Livraison dc22d1c vérifiée, rapport complémentaire et relevés consultés, huit captures mobiles inspectées. Harnais non rejoué indépendamment ; empreinte ZIP annoncée non recalculée.
- [Revue P01-B/C](audit/P01-BC-CLOTURE.md) : recommandation de clôturer l'audit après accord propriétaire et de reporter les vérifications privées/physiques aux jalons bloquants appropriés. P01-B/C à valider, P01 en cours, P02 non engagé.
- Aucun code, accès de production, déploiement ni choix architectural ou esthétique nouveau.

## 2026-12-11 — J0009 : validation et lancement P02

- Accord explicite du propriétaire : P00/P01 validés, report des contrôles résiduels selon D016, P02 engagé.
- Plan de recherche créé ; aucune direction artistique ni architecture d'expérience arrêtée. Aucun code ni déploiement.

## 2026-12-11 — J0010 : première collecte P02-A

- Validation D016 et lancement P02 déjà présents et vérifiés au commit `2e11637524db803470388a3092b037fe16639445` ; aucune duplication de décision.
- Recherche publique réalisée : [P02-A, accueil et immersion](design/P02-A-ACCUEIL-IMMERSION.md), 11 produits de secteurs différents et HIG Apple. Sources officielles/entretiens, aperçus visuels sélectionnés, date, mécanismes, limites, hypothèses de transfert liées à P01. Aucun produit manipulé ni animation testée ; captures publiques parfois historiques, non copiées dans le dépôt.
- Plan et roadmap actualisés ; P02-A en cours, P02-B/C/D/E à faire, P03/P04 non engagés. Aucun nouveau choix de DA, navigation ou pédagogie, aucun code, accès privé, achat ou déploiement.
- Suite : enrichir P02-A en états et interactions, puis étudier les autres axes.

## 2026-12-11 — J0011 : deuxième passe P02-A et recherche P02-B

- Reprise vérifiée au commit `7cab065b935f65854949febfbca3345b33e5052f`. Recherche documentaire publique : Structured, Things et HIG (navigation, état vide, chargement) ; matrice de dix situations et cinq modèles de navigation dans [P02-A](design/P02-A-ACCUEIL-IMMERSION.md).
- [P02-B](design/P02-B-LECTURE-BIBLIOTHEQUE.md) : sept nouvelles applications (Apple Books, Kobo, Readwise Reader, Quran.com, Zotero, Obsidian, LiquidText), Things en référence transversale ; captures publiques de quatre produits examinées ; sources Apple et W3C, critères proposés de lecture FR/AR, provenance, recherche et accessibilité.
- P02-A/B livrés pour validation lors de P02-E ; P02-C prochain lot, P02 reste en cours. Aucun choix majeur acté ; aucun test externe sur appareil, aucune certification d'accessibilité, aucun asset propriétaire copié, aucune modification applicative ni action de production. Les références et limites sont consignées dans les dossiers.

## 2026-12-11 — J0012 : recherche P02-C

- Reprise vérifiée au commit `f0641ffc4e2765d6f7b7b6136936b24d1fa81237`. [Dossier P02-C](design/P02-C-APPRENTISSAGE-MEMORISATION.md) : cinq publications scientifiques sur les techniques d'apprentissage ; dix nouveaux produits/outils (Anki, RemNote, Brilliant, Khan Academy, Quizlet, Brainscape, Duolingo, NotebookLM, Heptabase, CmapTools), cinq captures publiques examinées.
- Comparaison des mécanismes de rappel, espacement et feedback, propositions de boucle d'apprentissage, formats d'exercices, progression multidimensionnelle, visualisations et exigences de provenance/version. 28 produits/outils distincts recensés sur A/B/C. Aucun algorithme, format obligatoire, règle pédagogique, modèle ou architecture validé.
- Plan, roadmap et journal actualisés. P02-C livré pour validation en P02-E ; P02-D prochain lot. Aucun test pédagogique sur App Ilm ni manipulation physique des produits, aucune donnée privée, aucun code ni déploiement.

## 2026-12-11 — J0013 : recherche P02-D

- Reprise vérifiée au commit `6d01b9d8df96d811b2971eecfbb860a3ec8bb4da`. [Dossier P02-D](design/P02-D-MOTION-SUPERVISION.md) : transcriptions des conférences WWDC 2018/2023, HIG, essais et démos publiques de Kowalski/Freiberg localisés, portfolio Flo/Rive (témoignage non confirmé indépendamment), cinq nouveaux produits/surfaces (Linear, Dropbox, n8n, GitHub Actions, LinkedIn Year in Review) et cinq références réexaminées. 33 produits/surfaces distincts sur A/B/C/D ; candidats Rive/Motion et recommandations Web/WCAG séparés du comptage.
- Matrices de mouvements, gestes, supervision et états ; comparaison d'approches Web, règles de non-interruption, critères de performance et recette ; tous les transferts et paramètres restent proposés. Documentation et liens accessibles ; vidéo/démos non visionnées ni exécutées, aucune mesure d'animation externe. Site documentaire Lottie inaccessible lors de cette passe, comparaison à compléter en P08 si pertinent.
- Plan, roadmap et journal actualisés. P02-D livré pour validation en P02-E ; P02-E prochain lot. Aucun choix majeur, achat, dépendance, test physique, code ou déploiement. Contrôles reportés D016 maintenus.

## 2026-12-11 — J0014 : synthèse P02-E et proposition de clôture

- Reprise vérifiée au commit `8df2ee9a5fc61c946ad224d968b655599a05fa20` ; référentiel, dossiers P02-A/B/C/D, exigences UI/UX, pipeline et rapports P01 consultés pour consolider les recherches.
- [Synthèse P02-E](design/P02-E-SYNTHESE.md) : 33 produits/surfaces selon les dossiers, 5 publications scientifiques, sélection des références, 10 principes, tensions, priorités proposées, matrice couvrant A-01 à A-35, 6 sous-lots P03 proposés et 10 scénarios de référence.
- P02 et ses cinq sous-lots livrés pour validation. Proposition D017 enregistrée ; P03 reste à faire. Les choix majeurs restent ouverts et les contrôles D016 maintenus.
- Plan, roadmap, registre, README et exigences design reliés à la synthèse. Aucun nouveau benchmark externe ni test physique/technique, aucune DA, solution pédagogique ou technologie sélectionnée, aucun code, accès privé ou déploiement.

## 2026-12-11 — J0015 : validation P02 et lancement P03-A

- Accord explicite du propriétaire : P02 et les dix principes directeurs validés, lancement P03-A autorisé. D017 passe de proposition à actée ; P02-A/B/C/D/E validés comme recherche, non comme solutions définitives. D016 maintenue.
- Reprise vérifiée au commit `a4387169a57b0027a40b5a6ea22676ef292a0879`. [Plan P03](design/P03-PLAN.md) et [première cartographie P03-A](design/P03-A-BESOINS-USAGES.md) créés : 30 besoins B-A01…B-A30, trois intentions fondamentales, situations et responsabilités, critères, acquis, sept arbitrages et traçabilité EX-01…10.
- Besoin central confirmé par cadrage ; usages concrets, fréquence, ordre des activités et préférences détaillées restent à qualifier. P03-A en cours ; P03-B à faire. Aucune hypothèse d'usage transformée en décision.
- AGENTS.md, README, exigences design, plan P02, synthèse P02-E, roadmap, décisions et journal mis en cohérence. Aucune donnée personnelle de cours publiée, aucun test, changement applicatif, achat, choix de technologie ou déploiement.

## 2026-12-11 — J0016 : première préférence d'étude confirmée (P03-A)

- Q-A01 : le propriétaire souhaite choisir librement selon le cours et le moment, consulter les fiches et schémas visuels et disposer d'un parcours d'étude guidé. Aucun mode par défaut ni ordre préférentiel exprimé.
- [P03-A](design/P03-A-BESOINS-USAGES.md) : B-A13 précisé, B-A31 ajouté (guidage facultatif et coexistence avec consultation libre), EX-11 proposé. Les modalités de navigation, de guidage et de pédagogie restent à instruire en P03-B/C/D ; ne pas interpréter les autres options non sélectionnées comme des refus.
- Plan P03, roadmap et journal actualisés. P03-A reste en cours ; Q-A02 (contextes d'usage) prochaine qualification. Aucun choix technique, artistique, écran ou parcours détaillé validé, aucun code ni déploiement.

## 2026-12-11 — J0017 : contextes d'usage prioritaires (P03-A)

- Q-A02 : trois intentions principales déclarées, recherche ponctuelle d'une connaissance, préparation du prochain cours et lecture en mobilité/temps libres. Aucun ordre, fréquence, appareil préféré ou besoin offline précis déduit. Les usages de révision et d'étude approfondie restent dans le périmètre.
- [P03-A](design/P03-A-BESOINS-USAGES.md) : conséquences proposées sur recherche contextuelle, accès aux séances précédentes, lecture et reprise ; critères associés aux besoins existants, sans création d'un écran ou choix de navigation. Q-A01 maintenue.
- Plan, roadmap et journal actualisés. P03-A en cours, Q-A03 prochaine qualification ; P03-B non engagé. Aucun choix technique, artistique, pédagogique détaillé ni changement applicatif.

## 2026-12-11 — J0018 : écoute exclusive pendant la séance (P03-A)

- Q-A03 : le propriétaire souhaite uniquement écouter, sans utiliser App Ilm pendant le cours. Préparation et étude hors séance maintenues ; aucun écran ou geste de suivi en direct retenu dans le parcours nominal.
- [P03-A](design/P03-A-BESOINS-USAGES.md) : B-A03 précisé, hypothèse B-A04 écartée en séance et conservée comme question éventuelle après le cours, EX-12 proposé. La possibilité de différer les notifications ordinaires reste à instruire en P03-E, exceptions en Q-A06 ; capture Granola et accès Dot non présumés opérationnels.
- Plan, roadmap et journal actualisés. P03-A en cours ; Q-A04 prochaine qualification. Aucun choix de navigation, de DA, d'intégration ou de politique de notification arrêté ; aucun code ni déploiement.

## 2026-12-11 — J0019 : capitalisation personnelle et sources (P03-A)

- Q-A04 : favoris de passages, consultation des sources religieuses associées et carnet personnel de connaissances confirmés comme besoins. Aucun classement, écran, alimentation automatique du carnet ni suppression d'outils existants approuvés.
- [P03-A](design/P03-A-BESOINS-USAGES.md) : B-A10 précisé, B-A32/33 ajoutés (favoris/carnet), B-A12 clarifié et EX-13 proposé. 33 entrées, provenance/version et accès à l'original maintenus (D010). Les outils non sélectionnés ne sont pas considérés comme refusés ; organisation du carnet à instruire en B/C.
- Plan, roadmap et journal actualisés. P03-A en cours, Q-A05 prochaine qualification ; P03-B non engagé. Aucun choix technique, artistique ou pédagogique détaillé ni modification applicative, accès à un corpus privé ou déploiement.

## 2026-12-11 — J0020 : révisions recommandées automatiquement (P03-A)

- Q-A05 : recommandations automatiques selon les acquis et difficultés confirmées. Ni fréquence quotidienne, ni algorithme, ni format, score ou obligation de révision choisis. Liberté de consultation Q-A01 et accès existants maintenus.
- [P03-A](design/P03-A-BESOINS-USAGES.md) : B-A16 précisé, EX-14 proposé ; garde-fous sur les observations, la provenance, la version et la distinction activité/rappel/compréhension. Modalités à arbitrer en P03-D/T07 en s'appuyant sur P02-C.
- Plan, roadmap et journal actualisés. P03-A en cours ; Q-A06 prochaine qualification. Aucun code, test pédagogique, technologie, accès aux données privées ou déploiement.

## 2026-12-11 — J0021 : publication partielle contrôlée (P03-A)

- Q-A06 : accord explicite du propriétaire sur la publication des supports admissibles, l'isolement des éléments incertains et l'avertissement uniquement si son intervention est nécessaire. Principe acté D018 ; blocage global systématique et alerte pour chaque incertitude non retenus par défaut.
- [P03-A](design/P03-A-BESOINS-USAGES.md) : besoins B-A06/22/23/24 précisés, EX-15 à EX-17 proposés. Préservation de l'original, provenance, dépendances, requalification et absence de propagation trompeuse ; aucun critère technique définitif ni mécanisme de notification validé. Pipeline cible mis en cohérence avec D018.
- Plan, roadmap, décisions et journal actualisés. P03-A reste en cours ; Q-A07 dernière qualification prévue. P03-B non engagé. Aucun accès privé, test d'intégration, traitement de cours, code, achat ou déploiement.

## 2026-12-11 — J0022 : précision de la confiance pédagogique (D019)

- Le propriétaire demande explicitement de ne pas classer les paroles du professeur comme incertaines du seul fait d'une référence non précisée. D019 actée : distinction entre fidélité à l'enseignement, provenance et vérification documentaire indépendante ; la confiance pédagogique accordée par le propriétaire n'est pas une preuve bibliographique. La recherche complémentaire ne doit pas se substituer à l'enseignant.
- D018 maintenue avec cette précision. P03-A, besoins B-A06/10/14/23, Q-A06 et scénarios EX-15/18–20 mis en cohérence ; vision, pipeline, instructions agents et contrat de qualité pédagogique P02-C précisés. Les références non retrouvées ne bloquent pas les dérivés fidèles au cours ; les ambiguïtés réelles et ajouts IA insuffisamment étayés restent contrôlés.
- Plan, roadmap, registre et journal actualisés. Q-A07 reste à instruire ; P03-A en cours. Aucun nom de professeur ni détail privé de cours ajouté au dépôt public. Aucun code, contrôle de source réel, test, accès privé ou déploiement.

## 2026-12-11 — J0023 : Q-A07 et consolidation de P03-A

- Q-A07 : six besoins explicitement confirmés (consultation hors ligne, progression iPhone/ordinateur, PDF des fiches et cours, sauvegarde complète restaurable, téléchargement individuel des supports graphiques, export du carnet). Aucun format additionnel, technologie de cache/synchronisation ou protocole de sauvegarde décidé ; D016/T01 avant migration maintenus.
- [P03-A](design/P03-A-BESOINS-USAGES.md) : B-A11/21/28/30 précisés, B-A34–37 ajoutés ; 37 entrées, 24 scénarios, Q-A01–07 consolidées, critères P03-B et arbitrages reportés. EX-21–24 proposés, non testés. Vision alignée sur les usages confirmés.
- P03-A livré pour validation ; proposition D020 de clôture et lancement P03-B, qui reste à faire. Plan, roadmap, registre, journal actualisés. D018/D019 préservées. Aucun code, donnée privée, test de restauration, accès de production ou déploiement.

## 2026-12-11 — J0024 : validation P03-A et lancement P03-B

- Accord explicite du propriétaire : validation P03-A et cartographie consolidée ; lancement P03-B. D020 actée ; D016/D018/D019 maintenues. Reprise au commit `9f79d4846531ae72f281721fb1ce186615af218b`.
- [P03-B](design/P03-B-ARCHITECTURE-NAVIGATION.md) : architecture conceptuelle commune, 18 familles d'objets, trois modèles M1/M2/M3, 11 tâches sur papier et comparaison qualitative mobile/desktop, recherche, compatibilité des accès P01, couverture des 37 entrées et 24 scénarios. M1 recommandé en proposition D021, sans décision unilatérale ; M2 et M3 restent des alternatives.
- AGENTS.md, README, plan, roadmap, décisions, journal et statut P03-A actualisés. P03-B en cours : choix de modèle puis arbitrages B02–B05 et consolidation. P03-C non engagé.
- Aucun nouveau benchmark externe, test d'usage, prototype, écran final, choix technique, donnée privée, code, achat, accès ou déploiement. Longueurs de parcours proposées, non mesurées en situation réelle.

## 2026-12-11 — J0025 : choix de navigation M1 (Q-B01)

- Le propriétaire retient explicitement M1 — Destinations explicites. D021 actée ; cinq destinations d'étude, supervision en accès secondaire, mêmes destinations fonctionnelles mobile/ordinateur. M2/M3 conservés comme alternatives comparées non retenues. D016–D020 maintenues.
- [P03-B](design/P03-B-ARCHITECTURE-NAVIGATION.md) : décision et limites précisées, trois options pour Q-B02 (entrée par modules, professeurs, disciplines) avec recommandation modules d'abord, non actée. Aucun classement doctrinal imposé.
- Plan, roadmap, registre, README, vision et journal actualisés. P03-B reste en cours ; Q-B02–05 ouverts. P03-C non engagé. Aucun choix de DA, schéma technique, prototype, test, accès privé, code ou déploiement.

## 2026-12-11 — J0026 : révision de la composition de navigation (D022)

- Le propriétaire corrige le modèle M1 : accueil au centre, Cours et Révisions à gauche, Carnet et une destination à définir à droite, barre de recherche indépendante en haut à droite. D022 actée ; D021 partiellement remplacée pour la composition, principe de destinations explicites et séparation du contrôle maintenus.
- P03-B mis en cohérence avec M1-R ; comparaisons historiques conservées, Q-B01bis ouvert (Vocabulaire, Connaissances/Explorer, Progression, Calendrier proposés, Vocabulaire recommandé sans validation). Ordre exact au sein des paires et adaptation ordinateur non arrêtés. Q-B02–05 restent ouverts. Recalcul des parcours après consolidation ; aucun test réalisé.
- Vision, README, plan, roadmap, registre, journal actualisés. P03-B en cours, P03-C non engagé. Aucun choix artistique, technique, accès privé, code, achat ou déploiement.

## 2026-12-11 — J0027 : vérification des patterns de recherche et choix conditionnel de la cinquième destination

- Le propriétaire demande une justification documentée de l'onglet Recherche initial et indique sa préférence conditionnelle : Vocabulaire si non compris dans Carnet, sinon Connaissances. D023 enregistre cette condition ; dans la cartographie actuelle, le lexique global et la collection personnelle sont distincts, Vocabulaire devient la base de travail à confirmer en Q-B03/Q-B04.
- P03-B § 12 : vérification HIG Apple (juin 2026), transcription WWDC26, exemples Kitchen Stories et Robinhood récompensés puis documentés à d'autres dates, Apple Books et Things. Distinguer onglet, bouton et champ ; la récompense ne prouve pas l'optimalité du pattern. La recommandation initiale était insuffisamment reliée aux preuves et alternatives. D022 reste actée. Capture Stanford PDF indisponible via outil, non comptée comme preuve visuelle ; FAQ éditeur suffisante. Aucun test d'application ou observation directe.
- Exigences de méthode renforcées dans 04-DESIGN-UX : justifier les arbitrages structurants par sources, alternatives, bénéfices et limites, préciser les niveaux de preuve et les contrôles futurs. Vision, README, plan, roadmap, registre, journal et P03-B actualisés. Q-B02–05 restent ouverts, P03-C non engagé. Aucun choix technique, code, accès privé ni déploiement.

## 2026-12-11 — J0028 : entrée de Cours par modules (D024)

- Q-B02 : le propriétaire retient les modules en priorité et les filtres par professeur et discipline. D024 actée, option B02-A ; alternatives conservées, aucune duplication ni hiérarchie obligatoire par professeur/discipline. Tri, présentation et comportement détaillé à préciser.
- P03-B § 13 : chemin principal et limites, justification reliée aux références déjà documentées Things/Readwise de P02, propositions Q-B03 (deux vues Carnet/Favoris ou recueil unifié), inspirées des mécanismes de provenance de Readwise/Zotero sans les assimiler à des tests. La séparation de travail Carnet/Vocabulaire selon D023 est maintenue, aucune organisation détaillée du carnet validée.
- Plan, roadmap, registre, README, vision et journal actualisés. P03-B en cours ; Q-B03 prochaine qualification. Aucun nouveau benchmark, prototype, test, accès privé, code ou déploiement.

## 2026-12-11 — J0029 : Carnet à deux vues (Q-B03/D025)

- Q-B03 : le propriétaire retient un espace Carnet avec deux vues distinctes Connaissances et Favoris. D025 actée (B03-A) ; alternative de recueil unifié conservée dans l'historique. Aucun classement, conversion automatique de favoris ou forme d'entrée imposés. Distinction avec le lexique global D023 maintenue.
- P03-B § 14 : limites, provenance/version, export et contrôles EX-13/23 ; préparation de Q-B04 (résultats par nature ou par cours/séance, recherche globale et accès contextuel au vocabulaire), avec références documentaires P02-B. Aucun nouveau benchmark ou test réel. D022 (placement indépendant de la recherche) non rouvert.
- Vision, README, plan, roadmap, registre, journal actualisés. P03-B en cours, Q-B04–05 ouverts. P03-C non engagé ; aucun code, accès privé, achat ou déploiement.

## 2026-12-11 — J0030 : recherche globale par nature de contenu (Q-B04/D026)

- Q-B04 : le propriétaire retient la recherche globale et le regroupement par nature de contenu. D026 actée (B04-A) ; alternative par module/séance conservée dans l'historique, provenance et accès aux passages maintenus. Catégories, ordre, index, filtres et déduplication non arrêtés ; aucune recherche externe en temps réel présumée.
- P03-B § 15 : règles de contexte, FR/AR, admissibilité D018/D019 et contrôles futurs ; préparation de Q-B05 (accès secondaires contextuels et point stable de gestion, ou gestion principalement centralisée), référence aux sources déjà documentées P02-A/B/D. Aucun nouveau benchmark ni test réel.
- Vision, README, plan, roadmap, registre, journal actualisés. P03-B en cours ; Q-B05 dernière qualification avant consolidation. P03-C non engagé. Aucun code, accès privé, achat ou déploiement.

## 2026-12-11 — J0031 : Q-B05 et consolidation de P03-B

- Q-B05 : le propriétaire retient B05-A, accès contextuels et menu général pour la gestion transversale. D027 actée ; accès d'étude et opérations rares séparés ; D018/D019, D022–D026 maintenues. B05-B conservée comme alternative historique.
- [P03-B](design/P03-B-ARCHITECTURE-NAVIGATION.md) § 16 et [référence fonctionnelle consolidée M1-R](design/P03-B-CONSOLIDATION.md) : six qualifications, carte fonctionnelle, 11 parcours théoriques révisés, compatibilité de l'ensemble des accès recensés P01, vérification de couverture des 37 IDs de besoins et 24 IDs de scénarios, contrôles et reports. Vocabulaire distinct du Carnet dans le périmètre actuel D023 ; placement du menu, ordre au sein des paires et adaptation ordinateur encore ouverts.
- Plan, roadmap, registre, README, vision et journal actualisés. P03-B livré pour validation (D028 proposée) ; P03-C non engagé. Comparaisons sur papier, aucun nouveau benchmark, prototype exécuté, test utilisateur, contrôle de restauration, accès privé, code, achat ou déploiement. D016 maintenue.

## 2026-12-11 — J0032 : validation P03-B et engagement P03-C

- Accord explicite du propriétaire : validation P03-B et référence fonctionnelle consolidée M1-R, lancement P03-C. D028 actée ; D016/D018/D019/D020/D022–D027 maintenues. Reprise au commit `bae0f16d80b36545be8f8db375c70323b345dcc7`.
- [Plan P03-C](design/P03-C-PLAN.md) : découpage de travail proposé C.1–C.6, périmètre, dépendances et critères de sortie ; [C.1](design/P03-C1-ACCUEIL-REPRISE.md) : trois hiérarchies H1 reprise dominante, H2 suggestion contextualisée et accès stables (hypothèse recommandée), H3 préparation temporelle dominante ; 12 situations, coexistence, parcours de reprise et contrôles. Q-C01 ouverte, aucun modèle adopté unilatéralement. Références P02-A/B/D/E et constats P01 relus ; aucun nouveau benchmark externe ou test d'usage.
- AGENTS.md, README, vision, roadmap, registre, plan P03, journal et statut des documents B actualisés. P03-B validé, P03-C en cours, P03-D non engagé. Aucun choix de DA, schéma technique, seuil de recommandation, prototype exécuté, accès privé, code, achat ou déploiement.

## 2026-12-11 — J0033 : accueil contextuel H2 (Q-C01/D029) et engagement C.2

- Le propriétaire retient explicitement H2. D029 actée ; suggestion contextualisée et accès stables, H1/H3 conservés comme alternatives historiques. C.1 § 7 : propositions d'éligibilité, coexistence et reprise, sans ordre de priorité, seuils, algorithme ni personnalisation arrêtés. D018/D019 et M1-R maintenus.
- [C.2 modules/séances](design/P03-C2-MODULES-SEANCES.md) créé : filtres et contexte module selon D024, accès aux supports/versions, deux voies libres/guidage, liens directs, comparaison S1 sommaire éditorial et S2 lecteur d'abord sur première ouverture générique (Q-C02 ouverte), états et contrôles. S1 recommandée comme hypothèse, non actée. Références documentaires P02-A/B/C/D, P01 et P03-A/B relues ; pas de nouveau benchmark ni test.
- Plan P03-C, plan P03, roadmap, registre, README, vision et journal actualisés. C.1 livré pour consolidation C.6 ; C.2 en cours ; P03-C reste en cours, D/E non engagés. Aucun choix artistique/technique, test physique, prototype exécuté, donnée privée, code, dépense ou déploiement.

## 2026-12-11 — J0034 : sommaire éditorial S1 (Q-C02/D030) et engagement C.3

- Le propriétaire retient S1. D030 actée ; S2 conservé comme alternative historique. C.2 § 7 : contrat d'entrée générique, accès direct sur reprise/lien ciblé, choix libre et guidage facultatif, disponibilité réelle, continuité, provenance, contrôles. Aucun ordre précis ni écran final imposé ; D018/D019 et M1-R maintenus.
- [C.3 lecteur/visuels](design/P03-C3-LECTEUR-SUPPORTS-VISUELS.md) créé : hiérarchie fonctionnelle et outils, comparaison L1 (immersion/outils révélables, hypothèse recommandée) et L2 (outils courants visibles), Q-C03 ouverte ; critères FR/AR, zoom, bidi, sélection, version, retours, familles graphiques et 9 états de contrôle. Sources P02-B/C/D, P03-A/B et audit P01 relues ; aucun nouveau benchmark externe ou test d'usage. B-A12 notes/surlignage non décidé, accès historiques préservés, T06/T08/D016 maintenus.
- Vision, README, plan P03-C, plan P03, roadmap, registre, journal actualisés. C.2 livré pour consolidation C.6 ; C.3 en cours ; P03-D/E non engagés. Aucun choix supplémentaire acté, DA, renderer, test physique, prototype exécuté, accès privé, code, dépense ou déploiement.

## 2026-12-11 — J0035 : lecture immersive L1 (Q-C03/D031) et engagement C.4

- Le propriétaire retient L1. D031 actée ; L2 conservé comme alternative historique. C.3 § 8 : contrat proposé des outils à la demande et du retour, sélection/zoom, provenance, états et supports visuels. Aucune forme de menu, geste exclusif, DA ou technologie décidés. D018/D019 et M1-R maintenus ; A-03/A-28/A-29/A-30/A-32 restent ouverts.
- [C.4 approfondissement/carnet](design/P03-C4-APPROFONDISSEMENT-CARNET.md) créé : contrats de recherche par nature, vocabulaire et sources contextuelles, distinction Favoris/Connaissances, provenance, comparaison A1 (détail contextuel puis fiche complète, hypothèse recommandée) et A2 (page de détail directe), Q-C04 ouverte. Notes/surlignages et modalités de capitalisation non décidés ; acquis de révision préservés. Références P02-B/D, P03-A/B et pipeline relues, aucun nouveau benchmark externe ni consultation de source religieuse réelle.
- Vision, README, plan P03-C, plan P03, roadmap, registre, journal actualisés. C.3 livré pour consolidation C.6 ; C.4 en cours. P03-D/E non engagés. Aucun test physique, prototype exécuté, accès privé, code, dépense ou déploiement.

## 2026-12-11 — J0036 : consultation contextuelle A1 (Q-C04/D032)

- Le propriétaire retient A1. D032 actée ; A2 conservée comme alternative historique. C.4 § 8.1 : détail court, accès complet, retour au passage/version/focus, gestion des limites et provenance, continuité L1/H2 ; aucun composant, geste ou moteur arrêté. D018/D019 et M1-R maintenus.
- C.4 § 8.2 : préparation de Q-C04bis (K1 sélection simple, K2 recueil flexible, K3 fiche assistée à la demande à instruire). K2 proposée, non actée. Distinction Carnet/Favoris/Vocabulaire préservée ; pas de rédaction ou classement obligatoire, nouvelle génération ni annotation du lecteur validés. Sources P02-B et besoins Q-A04/Q-A07 relus ; aucun nouveau benchmark, test ou consultation religieuse réelle.
- Vision, README, plan P03-C, plan P03, roadmap, registre, journal actualisés. C.4 reste en cours ; C.5/C.6 et P03-D/E non engagés. Aucun accès privé, code, prototype exécuté, dépense ou déploiement.

## 2026-12-11 — J0037 : recueil flexible et assistance facultative (Q-C04bis/D033)

- Le propriétaire retient K2 + K3 facultatif. D033 actée ; K1 inclus comme conservation simple sans appel IA. C.4 § 9 : parcours d'ajout, organisation facultative, fiche assistée sur demande à partir de passages choisis, attribution, provenance/version, contrôle d'admissibilité, conservation volontaire et états. Ne pas étendre le recueil automatiquement ni introduire un arbitrage religieux routinier. D018/D019 et M1-R maintenus.
- Pipeline cible complété : K3 est une fonction distincte du pipeline autonome de cours, Claude API cible unique, périmètre de données, droits/coûts, reprise et preuve à instruire en P03-E/T04/T05/T06/T08/T09. Aucune génération, activation ou dépense autorisée. Références P02-B/C et exigences P03-A/B relues ; aucun nouveau benchmark, essai ou vérification religieuse réelle.
- Q-C04ter proposée : N1 conservation seule, N2 surlignage facultatif, N3 surlignage et notes contextuelles facultatifs hors séance. K2 ne décide pas les annotations attachées au texte ; marques historiques à revoir préservées. N3 recommandation conditionnelle, aucune nouvelle fonctionnalité d'annotation actée.
- Vision, README, plan P03-C, plan P03, roadmap, registre, journal, pipeline et C.4 actualisés. C.4 reste en cours, C.5/C.6 et P03-D/E non engagés. Aucun accès privé, appel Claude, code, test, achat ou déploiement.

## 2026-12-11 — J0038 : annotations facultatives N3 (Q-C04ter/D034) et engagement C.5

- Le propriétaire retient N3. D034 actée ; surlignage et annotations facultatifs après le cours, distinction avec favoris/connaissances/marques à revoir, liens de version et retrait non destructif. C.4 § 10, C.3 et B-A12 mis en cohérence ; 37 entrées/24 scénarios préservés, historique Q-A04 conservé. Aucune génération/transmission de notes implicite, aucun onglet ajouté. C.4 livré pour consolidation, D033 maintenue.
- [C.5 continuité/portabilité](design/P03-C5-CONTINUITE-PORTABILITE.md) créé : trois options O1/O2/O3 (O3 recommandation de conception non actée), 8 états locaux, contrats proposés de reprise/synchronisation, exports distincts de sauvegarde et contrôles EX-21–24. Q-C05 ouverte ; périmètre des écritures hors ligne reste à arbitrer. Références P02-B/D, P03-A/B, rapports P01/A1 relus ; échec offline A-32 et limites ZIP A-17 non corrigés, D016/T01 maintenus. Aucun nouveau benchmark, test ou restauration réelle.
- Vision, README, plans, roadmap, registre, journal, cartographie et dossiers C.3/C.4/C.5 actualisés. C.1–C.4 livrés pour consolidation, C.5 en cours, C.6 et D/E non engagés. Aucun accès privé, code, appel Claude, dépense ou déploiement.

## 2026-12-11 — J0039 : préparation locale mixte et contextuelle (Q-C05/D035)

- Le propriétaire retient O3. D035 actée ; distinction entre préparation automatique limitée autorisée et sélection manuelle, disponibilité/version réelles, limites réseau/stockage et retrait local. O1/O2 conservées comme alternatives historiques. Aucun quota, algorithme, collecte de localisation, accès privé ou téléchargement en arrière-plan validé. C.5 § 8.1, CP-01–08 maintenus.
- Q-C05bis proposée : U1 lecture/reprise, U2 lecture active et carnet avec écritures locales, U3 ajoute les activités guidées/révisions préparées ne dépendant pas d'IA en ligne. U3 recommandée sous réserve de qualification ; aucune option actée. D033/D034, D018/D019, séparation des états, droits/conflits/reprise non destructifs et EX-21–23 maintenus. Références documentaires P02-B/C/D et constats P01/A1 relus ; aucun nouveau benchmark ni test. A-32/A-17 et D016/T01 restent ouverts.
- Vision, README, plans, roadmap, registre, journal et C.5 actualisés. C.5 reste en cours, C.6 et P03-D/E non engagés. Aucun téléchargement, restauration, accès privé, code, appel Claude, dépense ou déploiement.

## 2026-12-11 — J0040 : étude étendue hors ligne (Q-C05bis/D036)

- Le propriétaire retient U3. D036 actée : U1/U2 inclus, lecture/reprise, K2, N3, guidage et révisions préparées compatibles hors ligne ; contenus, droits, dépendances et feedback disponibles localement. U1/U2 restent des replis explicités, pas un remplacement du choix. C.5 § 9 : éligibilité et six états SU de sauvegarde/synchronisation, distinction CP et progression pédagogique, contrôles EX-21/22, pas d'appel IA/traitement externe hors ligne ni de job payant implicite. D035/D033/D034, D018/D019 maintenus.
- Q-C05ter préparée : E1 supports propres et export personnel séparé ; E2 export propre par défaut avec choix explicite des annotations et périmètre du carnet, recommandation non actée. Sauvegarde complète séparée et acquis historiques préservés ; aucune nouvelle politique de partage, format ou rendu arrêté. Références P02-B/C/D, P03-A/B et rapports P01/A1 relus ; aucun nouveau benchmark, essai ou vérification réelle. A-14/A-17/A-25/A-32 et D016/T01 restent ouverts.
- C.5, vision, README, plans, roadmap, registre, journal actualisés. C.5 en cours ; C.6 et P03-D/E non engagés. Aucun code, téléchargement, export, restauration, accès privé, appel Claude, dépense ou déploiement.

## 2026-12-11 — J0041 : exports personnalisables E2 et consolidation P03-C

- Q-C05ter : le propriétaire retient E2. D037 actée ; PDF propre par défaut, inclusion volontaire des marques/annotations, carnet global/ciblé et périmètre explicite. C.5 § 10 et C.4 mis en cohérence ; sauvegarde restaurable distincte, provenance, version, confidentialité et acquis historiques préservés. Aucun format final ni export effectué.
- [C.6 consolidation](design/P03-C-CONSOLIDATION.md) : neuf qualifications D029–D037, 18 parcours détaillés, surfaces et états HC/CP/SU, couverture documentaire vérifiée des 37 IDs de besoins et 24 IDs de scénarios, lien aux dix principes UX, compatibilité M1-R, risques, critères de sortie et reports. Les sources P03-A/B, C.1–C.5, P02-E, P01 et pipeline relues selon périmètre ; aucune nouvelle observation externe ni test utilisateur. P03-A précisé par trace ultérieure D035–D037 sans changer les IDs.
- C.1–C.5 livrés ; C.6 livré pour validation (D038 proposée), P03-C à valider, P03-D/E non engagés. Vision, README, plans, roadmap, registre, journal actualisés. A-17/A-32 et autres défauts P01 restent ouverts ; D016/D018/D019 maintenues. Aucun code, génération, téléchargement, accès privé, sauvegarde réelle, achat ni déploiement.

## 2026-12-11 — J0042 : validation P03-C et engagement P03-D

- Accord explicite du propriétaire : validation P03-C et de sa référence fonctionnelle consolidée, lancement P03-D. D038 actée ; D016/D018/D019/D028–D037 maintenues. Reprise au commit `38df51e60be54fab39eaa14fa675680fa5646653`.
- [Plan P03-D](design/P03-D-PLAN.md) créé : six sous-lots proposés D.1–D.6, périmètre, dépendances et critères de sortie. [D.1](design/P03-D1-FORMATS-EXERCICES.md) : huit familles candidates issues de P02-C § 5, matrice nature/intention, contrats proposés de provenance/correction/U3, comparaison F1 socle ciblé et F2 répertoire complet contextualisé, Q-D01 ouverte. F2 recommandée comme hypothèse, non actée. La séance cumulative est une composition, non une neuvième famille. Aucun format ni algorithme choisi unilatéralement.
- Références P02-C (cinq publications, mécanismes produits), P03-A/B/C, P01, pipeline et règles UI/UX relues ; pas de nouvelle consultation externe ni essai d'efficacité. Exemples fictifs, aucun cours réel. D.1 en cours, D.2–D.6 et P03-E/F non engagés.
- AGENTS.md, README, vision, roadmap, registre, journal, plans et statut de consolidation C actualisés. P03-C validé, P03-D en cours. Aucun accès privé, code, test, appel Claude, dépense ou déploiement.

## 2026-12-11 — J0043 : répertoire pédagogique F2 (Q-D01/D039) et engagement D.2

- Le propriétaire retient F2. D039 actée : huit familles FE-01–08 comme capacités cibles, sélection contextualisée et admissibilité, aucun quota ni génération systématique ; F1 conservé comme alternative historique, qualification progressive possible. D.1 § 7 précise les garde-fous, la provenance, U3 et les contrôles par famille, sans mécanisme de correction ou ordre technique arrêté.
- [D.2 étude guidée](design/P03-D2-ETUDE-GUIDEE.md) créé : contrat commun, G1 grandes étapes et G2 blocs cohérents de connaissances (hypothèse recommandée), dix situations GD, maintien de la lecture libre, retour et reprise, contrôles et limites. Q-D02 ouverte. Références documentaires P02-C, P03-A/C et pipeline relues ; aucun nouveau benchmark, test ou essai d'efficacité. D018/D019/D036/D038 maintenues.
- Vision, pipeline, README, plans, roadmap, registre, journal et D.1 actualisés ; D.1 livré pour consolidation D.6, D.2 en cours, D.3–D.6 et P03-E/F non engagés. Aucun accès privé, code, appel Claude, exercice réel, achat ou déploiement.

## 2026-12-11 — J0044 : guidage par blocs G2 (Q-D02/D040) et engagement D.3

- Le propriétaire retient G2. D040 actée ; G1 conservé comme alternative historique. D.2 § 7 : blocs cohérents avec compréhension, rappel et retour, vue d'ensemble, accès libre, reprise, contexte/version, consolidation si pertinente et contrôles GD-01–10. Aucun découpage fixe, quota, ordre technique ou test bloquant ; D018/D019/D036/D039 maintenus.
- [D.3 correction/feedback](design/P03-D3-CORRECTION-FEEDBACK.md) créé : contrat commun, modes de correction candidats pour FE-01–08, R1 comparaison/auto-évaluation, R2 assistance systématique sur réponses ouvertes écrites, R3 hybride à la demande (hypothèse recommandée), dix cas CF, conditions U3, provenance et contrôles. Q-D03 ouverte. Aucune politique de correction, dépense ou appel IA validé. Références P02-C, P03-A/C, D.1, pipeline et audit P01 relues ; aucun nouveau benchmark, essai ou correction réelle.
- Vision, README, plans, roadmap, registre, journal, D.2 et D.3 actualisés. D.1/D.2 livrés pour consolidation D.6 ; D.3 en cours ; D.4–D.6 et P03-E/F non engagés. Aucun accès privé, code, appel Claude, exercice réel, achat ou déploiement.

## 2026-12-11 — J0045 : correction hybride R3 (Q-D03/D041) et engagement D.4

- Le propriétaire retient R3. D041 actée : correction déterministe lorsque possible, comparaison/auto-évaluation volontaire, analyse Claude à la demande, abstention et provenance/version. D.3 § 8 : distinction des résultats et conditions/modes d'évaluation, garde-fous, reprise et conditions U3 ; R1 repli autonome, R2 non retenue comme règle générale. Aucun barème, appel IA, droit ni coût décidé. D018/D019/D036/D039/D040 maintenues.
- [D.4 révisions](design/P03-D4-REVISIONS-RECOMMANDEES.md) créé : trois intentions (découverte, difficulté, consolidation), comparaison P1 recommandations séparées et P2 séance mixte contextuelle (hypothèse recommandée), dix cas RV, accès libre, observations et reports T07. Q-D04 ouverte ; Q-A05 déjà actée, aucun algorithme ou calendrier sélectionné. Sources P02-C, P03-A/C et règles/pipeline relues ; aucun nouveau benchmark, essai ou correction réelle.
- Vision, pipeline, README, plans, roadmap, registre, journal, D.3/D.4 actualisés. D.1–D.3 livrés pour consolidation D.6, D.4 en cours, D.5/D.6 et P03-E/F non engagés. Aucun code, accès privé, appel Claude, exercice réel, achat, test ou déploiement.

## 2026-12-11 — J0046 : révision mixte contextuelle P2 (Q-D04/D042) et engagement D.5

- Le propriétaire retient P2. D042 actée ; P1 conservé comme alternative historique, accès ciblés maintenus. D.4 § 7 : composition proposée selon observations et admissibilité, découverte/renforcement/consolidation, charge ajustable sans ratio imposé, contexte, reprise et états RV-01–10. Q-A05, H2, R3, U3, D018/D019 maintenus. Aucun algorithme, quota, calendrier ou score choisi ; qualification T07 à effectuer.
- [D.5 progression/historique](design/P03-D5-PROGRESSION-HISTORIQUE.md) créé : dimensions indépendantes de consultation, parcours, tentative, rappel/reconnaissance, compréhension et consolidation ; comparaison I1 qualitatif et I2 qualitatif + indicateurs factuels (hypothèse recommandée), distinction des unités/dénominateurs, dix situations PR, historique et reprise. Q-D05 ouverte ; aucune mesure de maîtrise religieuse ni échelle arrêtée. Références P02-C, P03-A/C, D.3/D.4, pipeline et audit P01 relues ; aucun nouveau benchmark ni test.
- Vision, README, plans, roadmap, registre, journal, D.4/D.5 actualisés. D.1–D.4 livrés pour consolidation D.6, D.5 en cours ; D.6 et P03-E/F non engagés. Aucun code, accès privé, appel Claude, donnée réelle, achat, test ou déploiement.

## 2026-12-12 — J0047 : progression I2 (Q-D05/D043) et consolidation P03-D

- Le propriétaire retient I2. D043 actée ; I1 alternative historique, suivi qualitatif contextualisé et indicateurs factuels interprétables. D.5 § 7 : unités, périmètres, périodes et dénominateurs, observations et modes d'évaluation distincts, historique/version et U3. Aucun score global, seuil, métrique définitive, échelle ou algorithme choisi.
- [D.6 consolidation](design/P03-D-CONSOLIDATION.md) créée : cinq décisions, huit familles FE, quinze parcours PD, conservation des quarante états GD/CF/RV/PR, traçabilité ciblée P03-A et références C/B/P02-E, garde-fous et reports explicites T07/T08/E. Consultation intégrale des instructions, du plan D et de D.5, extraits ciblés des autres documents de pilotage et D.1–D.4, P03-A/B/C et P02-E. Pas de nouvelle recherche externe ni recette. Base : `dd266c9a73ff22cdafad2b79d8f54af82f35f41b`.
- Vision, README, plans, roadmap, registre, journal, D.5 et D.6 actualisés. D.1–D.5 livrés pour consolidation ; D.6 livrée pour validation (D044 proposée) ; P03-E/F non engagés. Aucune implémentation, donnée réelle, accès privé, appel Claude, dépense, migration ou déploiement.

## 2026-12-12 — J-F01 : engagement parallèle de P03-F (pré-cadrage)

- Demande explicite du propriétaire : passer à Q-F01 dans cette conversation pendant le traitement de E dans une autre. Reprise au commit `dd266c9a73ff22cdafad2b79d8f54af82f35f41b`. Mise à jour concurrente refusée, réconciliation sur `b3386ddd7a7111733f6e91c42100c0bdcb250395` (D043 I2 actée, D.6 livrée pour validation D044 proposée). D/E non validés. Le travail parallèle ne vaut pas leur clôture.
- [Plan F.1–F.4](design/P03-F-PLAN.md) créé et [F.1](design/P03-F1-INVENTAIRE-ECRANS-ETATS.md) engagé : pré-inventaire, contrat de catalogue, Q-F01 ouverte (IF1/IF2, IF2 recommandation non actée). Préserver les états C/D et réserver les surfaces/politiques E ; F.4 et P04 bloqués jusqu'à réconciliation et validation D/E puis validation P03.
- Consultation ciblée des documents de pilotage et P02-E/P03-A/B/C/D/pipeline ; aucun nouveau benchmark ni test produit. README, roadmap, registre (question ouverte seulement), plan P03 et journal actualisés. Aucune modification du code, accès privé, dépense, génération ou mise en production. Identifiant de journal propre à F pour éviter collision avec les lots parallèles.

## 2026-12-12 — J-F02 : IF2 acté (Q-F01/D-F01) et engagement F.2

- Choix explicite du propriétaire : IF2. Reprise au commit `eb8aef80a04ed1819eb09ac0c926b22a04cf920f`. D-F01 actée, IF1 conservée comme alternative historique. Catalogue de travail SF-01–29 dans F.1 § 5, états/variantes et références PC/PD, réserves E ; F.1 livré pour consolidation partielle, pas de catalogue final validé.
- [F.2](design/P03-F2-PARCOURS-INTERACTIONS.md) créé : contexte d'espace, retours contextuels et état durable séparés ; comparaison NT1/NT2 sur changement volontaire de destination, Q-F02 ouverte ; FT-01–13, contrats et contrôles futurs. Références M1-R, C.1/C.2/C.6, D.6 et P02-A/D/E relues de manière ciblée ; aucun nouveau benchmark ni test produit.
- README, roadmap, registre, plan P03, plan F et journal actualisés. IDs D-Fxx/J-Fxx distincts pour éviter collisions avec lots D/E. D/E à réconcilier avant clôture F/P03 ; aucune nouvelle fonctionnalité majeure, DA, code, génération, dépense, accès privé, migration ou déploiement.

## 2026-12-12 — J0048 : validation P03-D et engagement P03-E

- Accord explicite du propriétaire : P03-D et référence consolidée validés, D044 actée, D039–D043 maintenues. Base initiale b3386ddd7a7111733f6e91c42100c0bdcb250395 ; deux mises à jour concurrentes F détectées avant écriture, réconciliation sur `af9f448f61f603d81854b1fe6a5c7cee0ced0ad8`. Pré-cadrage F et décisions F préservés.
- [Plan E](design/P03-E-PLAN.md) : six sous-lots proposés et critères de sortie. [E.1](design/P03-E1-IMPORT-RATTACHEMENT.md) : surveillance privée, import intégral, identité/version, rattachement, secours, douze états IM, IM1/IM2 ; IM2 recommandée non actée, Q-E01 ouverte. Aucun élargissement de surveillance ou création de professeur/module présumés.
- Instructions et référentiel de pilotage consultés, sections pertinentes pipeline, P03-A/B/C/D, P02-E et audits A-13/14/16/17/23 revues ; contrôles D016 maintenus. Aucun benchmark externe, test de connecteur ou accès privé. Réglages personnels non publiés.
- AGENTS.md, README, vision, roadmap, décisions, journal, plans et D.6 actualisés. P03-D validé, E.1 en cours, E.2–E.6 à faire, F pré-cadré. Aucun code, appel Claude, dépense, migration ou déploiement.

## 2026-12-12 — J-F03 : NT2 acté (Q-F02/D-F02) et engagement F.3

- Choix explicite NT2 ; base initiale `af9f448f61f603d81854b1fe6a5c7cee0ced0ad8`, changement concurrent détecté avant écriture ; réconciliation sur `a9c491506322c28f6bd2898412b6d252b760f185` (D044 actée, E.1 en cours). D-F02 actée, NT1 conservée ; F.2 § 6 et FT-01–13, livré pour consolidation partielle.
- [F.3](design/P03-F3-COUVERTURE-RECETTE.md) créé : neuf groupes RC de travail, matrices 37 besoins/24 scénarios, conditions de passage D016, réserves E et IM-01–12 ; Q-F03 ouverte (CR1/CR2, CR2 hypothèse recommandée). Sources A/B/C/D/F, E.1/plan E, clôture P01 et 04-DESIGN-UX consultées de manière ciblée ; aucun nouveau benchmark, test produit ni contrôle physique.
- README, roadmap, registre, plan P03, plan F, F.1/F.2 et journal actualisés. Aucune clôture E/F, DA, choix technique, code, accès privé, dépense, migration ou déploiement.

## 2026-12-12 — J0049 : création contextuelle IM2 (Q-E01/D045) et engagement E.2

- Le propriétaire retient IM2. D045 actée ; IM1 alternative historique. E.1 § 4 : rattachement existant prioritaire, création unique de séance dans module existant seulement sous conditions établies, pas de professeur/module nouveau ni élargissement de surveillance, attente/arbitrage ciblé, original/version et reprise. IM-01–12 maintenus, T01/T02/T03/T09 à qualifier.
- [E.2](design/P03-E2-PRODUCTION-SUPPORTS.md) : familles de résultats, socle fidèle et dérivés contextualisés, dépendances, D018/D019, indépendance K3/R3, douze états GP, comparaison AU1 compléments à la demande / AU2 production proactive contextualisée (recommandation non actée), Q-E02 ouverte. Aucun quota, modèle, coût, ordre technique ni format final décidé.
- Référentiel et instructions, sections pertinentes des documents de pilotage, du pipeline, P03-C/D et audit P01-A.1 consultés ; A-13/14/16/17/21/22/23/25 et D016 restent ouverts. Reprise initiale a9c491506322c28f6bd2898412b6d252b760f185 ; écriture réconciliée sur `301119830315f6a3a7851a6defb6d0d589e0f0c8`, travaux F parallèles préservés.
- README, vision, pipeline, roadmap, registre, journal, plans et E.1/E.2 actualisés. E.1 livré pour consolidation, E.2 en cours, E.3–E.6 à faire. Aucun nouveau benchmark externe, test, accès privé, appel Claude, achat, activation, code, migration ou déploiement.

## 2026-12-12 — J-F04 : CR2 acté (Q-F03/D-F03) et préparation de F.4

- Choix explicite du propriétaire CR2 ; base initiale 301119830315f6a3a7851a6defb6d0d589e0f0c8, changement concurrent détecté avant écriture ; réconciliation sur `d458b7ff9dff1d9bf6079236a3f0427b0f8095eb` (IM2/D045 actée, E.2 en cours). D-F03 actée, CR1 conservée ; F.3 § 7 : matrice centrale, niveaux de preuve, risques et dépendances, T07 maintenu ; F.3 livré pour consolidation partielle.
- Contrôle documentaire des IDs : 37/37 besoins et 24/24 scénarios présents dans F.3, aucun ID manquant ; SF 29, FT 13, RC 9 ; P02-E § 6 mentionne les 35 constats A-01–35. Aucun test produit ni preuve de complétude sémantique. [F.4 préparation](design/P03-F4-PREPARATION-CONSOLIDATION.md) créée : socle A–F, onze groupes P01 reliés aux RC/jalons, liste de reprise après E.6 ; consolidation finale bloquée par E. Aucun nouveau Q-F04 inventé.
- Documents de pilotage, F.1–F.3, E.1/E.2/plan E, D.6, P02-E, A, audit et clôture P01 consultés de manière ciblée ; README, roadmap, registre, plan P03, plan F, F.3 et journal actualisés. Aucune validation F/P03, DA, choix technique, code, accès privé, dépense, migration ou déploiement.

## 2026-12-12 — J0050 : production proactive AU2 (Q-E02/D046) et engagement E.3

- Le propriétaire retient AU2. D046 actée ; AU1 alternative historique. E.2 § 6 : socle fidèle et dérivés réellement utiles, compléments justifiés inclus, pas de quota ni redondance, limites autorisées et K3/R3 volontaires maintenues. GP-01–12 maintenus, sélection, coûts, preuves et reprise à qualifier.
- [E.3](design/P03-E3-ADMISSIBILITE-PUBLICATION.md) : dimensions de provenance/fidélité/état documentaire/admissibilité/version, chaîne de contrôle, cas fictifs, douze états CPUB et comparaison PU1 publication par support entier / PU2 publication par partie cohérente contrôlée (recommandation non actée). Q-E03 ouverte, D018/D019 maintenues, aucune validation doctrinale ni vérification réelle présumée. Règle de séparabilité : ne jamais publier une règle amputée d'une condition ou exception essentielle.
- Référentiel et instructions, sections pertinentes des documents de pilotage, du pipeline, P03-A/C/D, E.2, audit A-14/21/22/25 consultés ; D016 et CR2/D-F03 maintenus. Base `19e0f5ea75927c5ba2ea651a673a60520dd70752`, travaux F parallèles préservés. Aucun accès privé, nouvelle recherche externe, test, source religieuse consultée ni contenu réel.
- README, vision, pipeline, roadmap, registre, journal, plans et E.2/E.3 actualisés. E.1/E.2 livrés pour consolidation ; E.3 en cours, E.4–E.6 à faire ; F pré-cadré. Aucun appel Claude, dépense, code, migration ou déploiement.

## 2026-12-12 — J0051 : publication par partie cohérente PU2 (Q-E03/D047) et engagement E.4

- Le propriétaire retient PU2. D047 actée ; PU1 alternative historique et repli si séparation non admissible. E.3 § 7 : version partielle cohérente contrôlée, limite explicite, aucun sens/attribution/condition/exception/contexte indispensable perdu ; original, versions, preuves et observations préservés, pas de propagation par dérivés/recherche/export/offline. CPUB-01–12 maintenus, preuve de séparabilité et contrôles futurs.
- [E.4](design/P03-E4-EXCEPTIONS-REPRISES.md) : trois conduites proposées (résolution autonome, isolement, intervention nécessaire), critères d'escalade, reprise durable sous droits/limites, résultat externe incertain et absence de répétition aveugle, arbitrage et abstention, douze états EXC ; AR1 factuel / AR2 assisté avec proposition opérationnelle argumentée (recommandation non actée). Q-E04 ouverte. D018/D019 maintenues ; aucun arbitrage doctrinal autonome ni permission/dépense nouvelle.
- Référentiel et instructions, sections pertinentes documents de pilotage, pipeline, E.3, P03-A/C et audit A-13/14/16/17/21–25 consultés ; D016 et CR2/D-F03 maintenus. Base `6b0ea555cb8536b548cc41785215d2f38983d362`, travaux F préservés. Aucun accès privé, nouveau benchmark, source religieuse consultée, test ou contenu réel.
- README, vision, pipeline, roadmap, registre, journal, plans et E.3/E.4 actualisés. E.1–E.3 livrés pour consolidation ; E.4 en cours, E.5–E.6 à faire ; F pré-cadré. Aucun appel Claude, dépense, code, migration ou déploiement.

## 2026-12-12 — J0052 : arbitrage assisté AR2 (Q-E04/D048) et engagement E.5

- Le propriétaire retient AR2. D048 actée ; AR1 repli factuel. E.4 § 7 : proposition argumentée, preuve, limites et choix, confirmation explicite, abstention/report, revalidation et reprise ciblée, aucune décision doctrinale autonome. EXC-01–12 maintenus, conduites et seuils à qualifier.
- [E.5](design/P03-E5-SUPERVISION-CONTROLE.md) : supervision par niveaux de lecture, état réel et fraîcheur, séparation information/sollicitation, NO1 disponibilité dans l'app / NO2 information proactive regroupée et alertes actionnables (recommandation non actée), Q-E05 ouverte. Matrice fonctionnelle des frontières de permissions et contrat proposé de limites/coûts, douze états CT, qualification T02/T03/T04/T08/T09 et P09/P12, aucun montant/droit/canal arrêté. SF-27–29 et CR2 à réconcilier avec F après E.
- Référentiel et instructions, sections pertinentes des documents de pilotage, du pipeline, E.4, P03-A/B/C, pré-inventaire F et audit A-18/19 consultés ; D016 et D018/D019 maintenus. Base `0c6519e354dbb34ce40f102410bfc584c3ad990f`, travaux F préservés. Aucun accès privé, benchmark, test ou notification.
- README, vision, pipeline, roadmap, registre, journal, plans et E.4/E.5 actualisés. E.1–E.4 livrés pour consolidation ; E.5 en cours, E.6 à faire ; F pré-cadré. Aucun appel Claude, dépense, code, migration ou déploiement.

## 2026-12-12 — J0053 : notifications NO2 (Q-E05/D049) et consolidation P03-E

- Le propriétaire retient NO2. D049 actée ; NO1 repli si information proactive désactivée. E.5 § 8 : disponibilité regroupée et facultative, changements significatifs, périodes de tranquillité, sollicitation actionnable AR2 distincte, confidentialité et repli interne. CT-01–12 maintenus ; aucun canal, seuil, fréquence, droit ou budget fixé.
- [E.6](design/P03-E-CONSOLIDATION.md) livrée : D045–D049, chaîne fonctionnelle, contrats de fidélité, PU2, reprise et AR2, NO2, droits et coûts ; 20 parcours PE et correspondance des 60 états de E.1–E.5 avec les parcours et repères CR2 (contrôle documentaire des IDs : 60 attendus, 60 retrouvés, aucun manquant/supplémentaire ; pas de recette). Traçabilité des besoins et scénarios A, surfaces B/C/D et réserves IF2/NT2/CR2 F ; critères et reports T01–T09 et phases visuelles. D050 proposée.
- Référentiel et instructions, sections pertinentes des documents de pilotage, du pipeline, E.1–E.5, P03-A/C et préparation F.3/F.4, clôture audit D016 consultés. Base `436e343492fa05282bf493e9cebfa85e6fc55ef3`. Aucune nouvelle observation externe ni test de connecteur, aucune donnée privée ou preuve religieuse consultée. Les réserves techniques restent ouvertes.
- README, vision, pipeline, roadmap, registre, journal, plans et E.5/E.6 actualisés. E.1–E.5 livrés pour consolidation ; E.6 livrée pour validation. F.4 finale et P03 non clos, travaux F préservés ; attendre validation explicite E puis réconciliation. Aucun appel Claude, notification, dépense, code, migration ou déploiement.

## 2026-12-12 — J0054 : validation P03-E et engagement F.4

- Accord explicite du propriétaire : validation P03-E/E.6, autorisation F.4. D050 actée ; D045–D049 maintenues. Base `2abc0f1bdff90e0e6f32da3d1ecf8e80f7b392e5`. IF2/NT2/CR2 actées, réserves E à réconcilier. Aucun P04 autorisé.
- AGENTS.md, README, vision, pipeline, roadmap, décisions, journal et plans actualisés ; P03-E validé, F.4 engagée. Contrôles documentaires de consolidation à mener ; aucun accès privé, test applicatif, appel Claude, dépense, code, migration ou déploiement.

## 2026-12-12 — J0055 : consolidation finale F.4 livrée pour validation

- D050 actée au commit `50cdcff32034a504b88218aad892188ce86d8b81` ; [catalogue IF2](design/P03-F4-CATALOGUE-IF2.md) et [matrice CR2](design/P03-F4-MATRICE-RECETTE.md) au commit `074c116492028952698f768eeea9568ab59b6e4d` ; [index états](design/P03-F4-ETATS-RECETTE.md) au commit `fde6fe0d61391fd5f1a12c909168f22e21a37a88`. Première tentative de regroupement interrompue par limite du nombre d'appels du connecteur, avant écriture ; séparation des livrables en commits cohérents et conservation de l'historique.
- [F.4 référence finale](design/P03-F4-CONSOLIDATION.md) livrée avec trois annexes. Réconciliation IF2/NT2/CR2, réserves E, 29 repères SF préservés, sous-vues historiques et variantes, entrées/retours, PE et états, risques et reports. Aucun Q-F04 indépendant nécessaire identifié ; D051 proposée, P04 reste soumis à accord distinct.
- Contrôles documentaires exécutés : comparaison des 37 IDs B-A (source A/F.3) et 24 EX (C.6/F.3), comptage 29 SF/9 RC, 18 PC/15 PD/20 PE/13 FT, 8 FE, 11 tâches B, 10 UX, 35 constats P01 distincts ; extraction de 126 états numérotés C/D/E et 126 lignes uniques dans index, liens SF/RC/PC/PD/PE/FT vérifiés dans le périmètre des scripts. Contrôle documentaire et liens proposés seulement, pas couverture sémantique exhaustive ni recette. États qualitatifs non numérotés repris au catalogue ; variantes/non-applicabilité à contrôler.
- Instructions et référentiel, sections pertinentes des documents de pilotage, références A/B/C/D/E, F.1–F.4 et P02-E, audit et D016 consultés. D013/D014 propositions, D016 maintenue, aucun défaut déclaré corrigé. Préservation du pré-cadrage et comparaisons historiques.
- AGENTS.md, README, vision, roadmap, décisions, journal, plans et E.6/F.1–F.4 actualisés. P03-A–E validés ; P03-F/P03 livrés pour validation, P04 à faire. Aucun code, nouvelle recherche externe, test applicatif, accès privé, source religieuse réelle consultée, achat, appel Claude, notification, migration ou déploiement.

## 2026-12-12 — J0056 : validation P03 et engagement P04

- Accord explicite du propriétaire : P03-F.4, trois annexes et P03 validés ; P04 autorisé. D051 actée, base `8bb02744088cb652aa42425bb22c89bdb0f384c3`. P00–P03 validés comme conception/audit selon leurs limites, aucune recette V2 ni DA sélectionnée.
- [Plan P04](design/P04-PLAN.md) créé : brief ancré P03/P02, exploration 3–5 DA comparables, corpus documentaire déjà validé et pistes de recherche non sélectionnées. P04-A engagé au cadrage, nouvelle recherche artistique et rendus à produire. Aucun code/maquette/benchmark externe revendiqué.
- Le propriétaire exprime le souhait de lancer Codex sans attendre l'ensemble des phases visuelles. La roadmap permet déjà des études techniques parallèles. [Mission T01-A](missions/T01-A-SOCLE-INTEGRITE-CODEX.md) proposée : socle d'intégrité/restauration et tests sur fixtures isolées, réutilisation P01, pas de nouvel audit général, préparation T01-B sans accès privé. Proposition non lancée, aucune réorganisation de jalons, autorisation technique ou dépense présumée.
- AGENTS.md, README, vision, roadmap, registre, journal, plans et référence F.4/annexes actualisés. Aucune modification applicative, accès privé, appel Claude, achat, migration ou déploiement. D016 et validations majeures maintenus.

## 2026-12-12 — J0057 : réception et revue documentaire T01-A

- Le propriétaire transmet la livraison Codex. Comparaison GitHub de `refonte/v2` à `codex/t01-a-integrite` : base `6b831547cd6d40a462344f88f06ba3ed43ea8c9e`, deux commits supplémentaires `1ddd1d3` (code expérimental) et `e3f1bb7` (documentation/preuves), 15 fichiers modifiés ou ajoutés, exclusivement expérimentation et documentation. Aucun changement de src/functions/règles/workflows dans le diff. Workflow unique à la base : push main ou déclenchement manuel.
- [Rapport et preuves T01-A](https://github.com/SachaRM7/SuiviCours-Ilm/blob/e3f1bb7/docs/ressources/refonte-v2/missions/t01-a/README.md) consultés : inventaire fermé de 17 collections/sous-collections, 30 documents, 4 objets ; sortie avec empreintes avant/après identiques, refus de dump incomplet, 11 anomalies détectées. Deux exécutions complètes et build réussis rapportés par Codex ; extraits publiés, pas de réexécution indépendante lors de cette revue. A-13/14/16/17 reproduits, non corrigés ; A-23/24/25 contrats synchrones en mémoire, non intégrés. Couverture des données réelles, types natifs et cohérence interservices non démontrées.
- Recommandation de ChatGPT, non actée : valider T01-A au seul niveau expérimental, conserver sa branche et ses preuves ; préparer T01-B (sauvegarde privée autorisée et restauration distincte) et proposer T02/T03 sur interfaces factices en parallèle de P04, sans connecter les services réels. D013 reste une hypothèse ; D016, T01 et T08 restent ouverts. Pas de décision d'architecture, accès privé, dépense, fusion, migration ou déploiement. README, roadmap et fiche de mission actualisés uniquement pour la réception et l'état de validation.

## 2026-12-12 — J0058 : P04-A recherche artistique complémentaire

- Référentiel repris sur `7ee9111aafe49ed60ad2dbf78a0c00aac96b1f89` ; D051 et T01-A livré pour validation maintenus. Recherche publique complémentaire : [dossier P04-A](design/P04-A-RECHERCHE-ARTISTIQUE.md), douze repères en édition/typographie bilingue, architecture, géométrie et visualisation des connaissances, distinction D/V, sources, dates, limites et droits. Aucun asset tiers copié ni licence présumée.
- Trois axes de travail ENCRE, LUMIÈRE, ATLAS : compositions, couleurs candidates, typographie, matières, motion, application aux surfaces et risques ; aucun choix artistique acté. Comparaison arithmétique limitée de trois paires texte/fond, sans revendication d'accessibilité. Brief fictif commun pour H2, S1, L1/A1, F2/R3, contrôle et desktop ; P04-A livré, P04-B engagé au cadrage, planches à produire. P04-C et sélection explicite à faire.
- README, roadmap, plan P04, journal actualisés. Aucune maquette générée, aucun prototype, test applicatif, source religieuse réelle consultée, accès privé, dépense, modification applicative ni déploiement. Aucun changement de statut T01-A ou d'autorisation technique.

## 2026-12-12 — J0059 : réception et revue documentaire T02/T03

- Référence vérifiée `13f4d5707f1cabf79073fe259ef4b440ffe5921f` ; P04-A et P04-B (brief) préservés. Branche `codex/t02-t03-simulation` à `d3b4d08bb369980150daefc6751073ada57e195b`, deux commits supplémentaires depuis la base commune `7ee9111`, 19 fichiers de documentation/expérimentation, aucun changement produit, règles ou workflow dans le diff. D-T01-A reprise du mandat consigné par Codex, pas de nouvelle validation T02/T03.
- [Rapport et preuves](https://github.com/SachaRM7/SuiviCours-Ilm/blob/d3b4d08bb369980150daefc6751073ada57e195b/docs/ressources/refonte-v2/missions/t02-t03/README.md), tests, trace replay, sources Python/SQL, protocole T01-B et contrats E.1/E.6/pipeline consultés. Codex rapporte 9 tests d'intégration réussis deux fois, 13 séances/5 pages, 9 originaux, 4 contenus incomplets/résumé écartés, 2 clients MCP/4 workers, 3 arrêts forcés. Trace : 1 original/job/effet simulé/reçu, intégrité SQLite ok. Aucune réexécution indépendante de la suite. SDK MCP stdio et SQLite locaux, registre fournisseur simulé dans la même base ; pas de garantie distribuée, d'authentification distante, de facturation unique ni de surveillance réelle. A-25 complet, NO2 et intégration produit non démontrés.
- Réserves de revue : la détection filtre les versions déjà reçues, donc un changement sous même révision exige une nouvelle livraison explicite ; requalification de l'identité et de la pagination à instruire. L'état incertain sans reçu reste suspendu ; distinguer non-envoi prouvé, effet inconnu et reçu tardif, sans relance aveugle. Lecture statique de store.py : avant l'effet simulé, recontrôle droits et version source, mais pas du brouillon capturé (contrôlé à la réception) ; tester modification entre prise en charge et envoi afin d'éviter une génération devenue inutile. Permissions par ressource et frontière réelle de révocation/rapprochement à qualifier. Aucun défaut D016 déclaré corrigé.
- [T01-B](https://github.com/SachaRM7/SuiviCours-Ilm/blob/d3b4d08bb369980150daefc6751073ada57e195b/docs/ressources/refonte-v2/missions/T01-B-PROTOCOLE-PRIVE.md) préparé : portes B0–B4, droits temporaires, cohérence, chiffrement, restauration distincte, coûts à chiffrer avant chaque engagement ; 2 h d'accès, cible 4 h de restauration et revue 30 jours sont des propositions non actées. Aucune donnée réelle consultée, sauvegarde ni dépense.
- Recommandation non actée : valider uniquement l'expérience T02/T03, puis qualifier les interfaces réelles par documentation et préparer une recette fictive autorisée distincte ; T04-A sur fournisseur simulé pour contrats de sortie, fidélité D018/D019, AU2/PU2, versions, contrôles et budget/reprise. T01-B à engager en B0 sur accord distinct ; T01/T02/T03/T08 restent ouverts. Aucun déploiement, fusion, modification du produit ou choix d'architecture. README, roadmap, registre, journal et mission T01-A réconciliés sans écraser P04.

## 2026-12-12 — J0060 : réception et revue documentaire T04-A

- Référence vérifiée `ecbe626f140ca0dec6be31cfcecd149410ce423f`. Branche `codex/t04-a-pipeline` à `b9bd375e484c4f4686d4bed60907416efaa6c031`, deux commits supplémentaires depuis cette base, 17 fichiers de documentation/expérimentation, aucun changement produit, règles ou workflow dans le diff ; P04 préservé. D-T02-T03 reprise du mandat consigné par Codex, pas de validation T04-A à la place du propriétaire.
- [Rapport T04-A](https://github.com/SachaRM7/SuiviCours-Ilm/blob/b9bd375e484c4f4686d4bed60907416efaa6c031/docs/ressources/refonte-v2/missions/t04-a/README.md), exemple, tests, JSON de publication et de preuve, code Python/SQL, contrats AU2/PU2 et pipeline consultés. Codex rapporte 15 tests réussis deux fois, 11 variantes défectueuses refusées ; trois sorties identiques. JSON vérifié en lecture : 15 parties dans neuf familles, correction/cours partiels, sept autres familles complètes pour les intentions retenues ; une révision ciblée conserve dix résultats et en régénère cinq selon rapport. Relevé : 21 tentatives, 42 unités de coût fictif, scénario de reprise séparé avec une issue incertaine et réserve 3. Pas de réexécution indépendante ni de mesure réelle de fidélité/coût.
- Réserves : fixture fermée annotée, fournisseur/validateur partageant des constantes, un parent direct, une seule famille F2 illustrée ; pas d'intégration exécutable avec T02/T03, de rendu graphique ou de preuve distribuée. Lecture statique de publish : support sans aucune partie disponible absent de la projection ; conserver le statut explicite des supports attendus mais indisponibles (non exécuté, différé, échec, refus, non pertinent), sans conclure à une couverture exhaustive. Le contrat graphique d'aire encode les nœuds et la multiplication, la condition de conversion est dans l'alternative textuelle : T06 devra la rendre visible dans le visuel aussi. Connaissances automatiques du cours distinctes du Carnet personnel K2/K3 ; aucun remplissage personnel ni R3 automatique. D016 reste ouvert.
- [Qualification des interfaces](https://github.com/SachaRM7/SuiviCours-Ilm/blob/b9bd375e484c4f4686d4bed60907416efaa6c031/docs/ressources/refonte-v2/missions/t04-a/INTERFACES.md) consultée ; recoupement public Granola MCP (https://docs.granola.ai/help-center/sharing/integrations/mcp), webhooks (https://docs.granola.ai/webhooks), OpenAI MCP Events (https://developers.openai.com/plugins/build/mcp-events) et erreurs/reprises Claude (https://platform.claude.com/docs/en/api/errors). Le verbatim MCP est conditionné par offre et droits ; création d'une note privée à partir d'une transcription fournie documentée, à autoriser si retenue ; note.generated signale le résumé ; disponibilité d'événements pour Dots documentée mais pas de preuve du connecteur Granola pour ce compte ni de transfert sans perte ; SDK Claude relance par défaut jusqu'à deux fois pour certains échecs. Aucun compte consulté ni outil connecté appelé, aucun envoi ou appel facturable.
- Recommandation non actée : valider T04-A dans son périmètre, préparer une recette T02/T03-B de transport MCP distant sur données fictives et un passage exécutable entre les prototypes ; tester le Dot/Granola existant uniquement après accord de périmètre, puis T04-B avec adaptateur Claude, corpus indépendant, validation humaine de fidélité et chiffrage avant tout appel. T05/T06 peuvent être préparés sur contrats, T01-B reste prioritaire avant migration/écritures de masse. Pas d'accès privé, dépense, exposition distante, fusion, modification du produit ou déploiement autorisés. README, roadmap, registre, journal réconciliés sans écraser P04.

## 2026-12-12 — J0061 : sélection ATLAS (D052), récupération P04-B et formalisation P04-C

- Référentiel repris sur `4870fee9f61d5098336143b25a1e896763daa974`, travaux techniques parallèles conservés. Le propriétaire choisit ATLAS puis confirme de poursuivre la formalisation ; D052 actée, Encre/Lumière historiques.
- Source originale des trois planches statiques récupérée et archivée : `design/p04-b/P04-B-planches.html`, blob Git `3e8987777865192afae2ce13f06df9fa9abfd4d7` identique au fichier local. Inspection des trois PNG récupérés ; premier comparatif généré trop similaire/hors brief non retenu. Aucun PNG publié, aucun nouveau test navigateur ni physique. Les planches ne sont ni des maquettes finales ni un prototype interactif.
- [P04-C ATLAS](design/P04-C-ATLAS.md) : manifeste, palette/tokens candidats, contrastes arithmétiques sur aplats, typographie et rythme à tester, grammaire des repères/relations, intentions par surface, limites et motion candidate. Risque du mini-schéma visible avant rappel indépendant signalé, indice seulement volontaire. Aucune nouvelle fonction ni paramètre fin validés.
- [P05](design/P05-PLAN.md) : organisation proposée des 29 SF, P05-A cadré sur accueil/séance/lecteur/détail/révision/feedback/contrôle, mobile/desktop et états secondaires. Maquettes à produire, aucune P05 validée.
- README, vision, roadmap, décisions, journal, méthode et plans actualisés. Aucune modification applicative, accès privé, test produit, dépense, appel Claude ou déploiement.

## 2026-12-12 — J0062 : transfert de la réalisation design ATLAS à Codex (D053)

- Demande explicite du propriétaire : confier désormais la réalisation du design à Codex avec un prompt complet. D053 actée. P03/D051 et ATLAS/D052 maintenues ; les premiers concepts ne valent pas maquettes finales. L'accueil P05-A n'a pas été produit avant ce changement de répartition.
- [Mandat maître P05–P09](missions/P05-P09-ATLAS-DESIGN-CODEX.md) créé : lecture/concordance, autonomie sur choix réversibles, périmètre isolé, invariants fonctionnels, liberté artistique ATLAS, couverture IF2/CR2, maquettes, assets/licences, design system, motion, prototype et preuves, gates de validation et reprise documentaire. ChatGPT conserve pilotage et revue ; propriétaire valide les choix majeurs. P10 exclu, aucune mise en production autorisée.
- Référentiel repris sur `7f3146d98c307b8bd62c651014528a7cda2e0066` ; AGENTS.md, instructions, sections pertinentes des documents de pilotage, formalisation ATLAS et plan P05 consultés. README, roadmap, décisions, journal, instructions, AGENTS.md et plan P05 actualisés. Travaux techniques parallèles préservés ; aucune exécution Codex constatée pour ce mandat, aucun nouveau code, maquette, test, accès privé, achat, migration ou déploiement.

## 2026-12-12 — J0063 : réception de la chaîne intégrée et pause technique

- Référence vérifiée `74ac77d55b702afb07104e35008ae04cf95724e5`, mandat design D053 préservé. Branche `codex/t02-t03-b-t04-b` à `715932469d3ac69b17fc0da39b0a97f777b52eca`, code `26da3eb`, deux commits supplémentaires depuis base commune `7f3146d`, un commit de coordination design sur refonte/v2 depuis cette base. Diff de mission limité à expérimentation/documentation, aucun changement produit/règles/workflow. D-T04-A réconciliée à partir du mandat consigné par Codex.
- [Rapport et preuves](https://github.com/SachaRM7/SuiviCours-Ilm/blob/715932469d3ac69b17fc0da39b0a97f777b52eca/docs/ressources/refonte-v2/missions/t02-t03-b-t04-b/README.md), deux relevés de tests, traces de transfert, [recette Dot](https://github.com/SachaRM7/SuiviCours-Ilm/blob/715932469d3ac69b17fc0da39b0a97f777b52eca/docs/ressources/refonte-v2/missions/t02-t03-b-t04-b/RECETTE-DOT.md) et [protocole Claude](https://github.com/SachaRM7/SuiviCours-Ilm/blob/715932469d3ac69b17fc0da39b0a97f777b52eca/docs/ressources/refonte-v2/missions/t02-t03-b-t04-b/CLAUDE.md) consultés : 19 tests réussis deux fois rapportés par Codex, 4 fichiers de preuves identiques selon rapport, 406 et 92 568 octets (1 et 33 pages), 15 parties/9 familles pour chacune des deux fixtures, rejeu duplicate et status done, 15 effets par source. Revue documentaire favorable à validation locale, décision distincte du propriétaire attendue ; aucune réexécution indépendante ni audit exhaustif du code. Les 1 024 lignes techniques du témoin long ne testent pas la compréhension pédagogique ; émetteur OAuth distant, compatibilité réelle Dot, lecture Granola et cadence, ordonnanceur, fidélité Claude et garanties distribuées non démontrés. Réserves J0060 traitées expérimentalement selon rapport ; aucune clôture D016.
- **Point de reprise figé :** conserver les branches T01-A, T02/T03, T04-A et chaîne B sans fusion. À reprise explicite : valider le périmètre local si non fait ; autoriser séparément environnement/identité/exposition de recette et tests Dot sur témoins courts/longs via liaison Granola existante, puis essais Claude sur corpus indépendant avec droits, modèle, rétention, coût maximal et relecteur approuvés. Estimation Codex 0,0252 USD pour deux appels Sonnet/Opus sur cas A seulement, réserve indicative 0,054 USD, à revalider ; dépense rapportée 0 USD, transport réel verrouillé. Pas de prix ni de budget validé. T01-B privé (B0–B4) reste indispensable avant migration/écritures de masse ; T05/T06/T07/T08/T09 restent à qualifier selon roadmap et D016.
- **D-T-PAUSE :** demande du propriétaire de mettre en pause la suite technique et de privilégier le build design ATLAS, maxi-prompt en préparation dans une autre discussion. D052/D053 maintenues ; réalisation P05–P09 selon mandat, P10 non autorisé par ce changement. Pas de nouveau prompt technique, de reprise automatique, de connexion, d'accès privé, de fusion, de dépense ou de déploiement. README, roadmap, registre, journal actualisés uniquement pour assurer la continuité ; aucun changement du mandat design.

## 2026-12-12 — J0064 : réception et revue indépendante de la première édition P05

- Base documentaire `9a52c59dd9aa4a6a6c2bedbc4e1f84f43462afad`, branche design `codex/atlas-design` à `3bfe4fb12176af62ce49fa3ecf5d090899adf7af`. Comparaison intégrale des arbres : 457 chemins de blobs modifiés/ajoutés, 412 JPEG ; périmètre laboratoire/docs exclusivement, aucun changement produit/règles/workflow dans ce diff.
- [Revue indépendante](design/P05-E-REVUE-INDEPENDANTE-ED1.md) : rapport, matrice, parcours, relevés, documentation et extraits de scripts consultés ; 21 captures réelles inspectées. Décomptes confirmés dans les fichiers : 29 SF/126 états, 725 et 609 configurations uniques, 36 séquences par moteur, 0 erreur listée. Aucune réexécution indépendante des essais, manipulation du prototype, lecture intégrale du PDF ni recette physique.
- Appréciation favorable à l'identité ATLAS ; proposition de consolidation ciblée sur équilibre mobile, corpus et sous-vues complexes, états sémantiques/PU2 et coexistences, continuité NT2 et qualité/accessibilité. Pas de nouvelle DA, de validation de P05 ou de clôture de P06–P09. Attendre essai/validation propriétaire ; pas d'intégration P10.
- README, roadmap, suivi décisions, plan P05 et revue actualisés ; D053/D052/D051/D016 et D-T-PAUSE préservées. Aucune fusion, modification de la branche Codex, nouvelle mission technique, dépense, accès privé ou déploiement.

## 2026-12-12 — J0065 : réception et revue indépendante de P05-E ED2

- Référentiel `b1b858e38f0c198e04c895780cfbd40051892754`, ED2 `330d9de914a9bf9f526dc9dcbfa85dfcd72e411a` sur `codex/atlas-p05-e2`, ED1 vérifiée à `3bfe4fb12176af62ce49fa3ecf5d090899adf7af`. Comparaison intégrale des arbres : 66 chemins différents, 11 JPEG ED2, uniquement laboratoire/docs ; aucun code produit, règle ou workflow modifié.
- [Revue ED2](design/P05-E-REVUE-INDEPENDANTE-ED2.md) : rapport, matrice, parcours, variantes, relevés et extraits de scripts consultés ; 11 captures inspectées. Décomptes confirmés : 731/615 configurations uniques, 36 séquences et 41 vérifications ciblées par moteur, 0 erreur listée, 29 SF/126 états/66 parcours/24 EX et 176 variantes. Pas de réexécution indépendante, manipulation du prototype, lecture exhaustive PDF, test physique ou conformité globale.
- Cinq axes ED1 approfondis : accueil mobile, corpus et sous-vues, PU2/états métier, continuité et contrôles d'accessibilité. Recommandation non actée : validation limitée P05 avec ED2 référence principale et ED1 pour vues non remplacées, approfondissements aux jalons suivants, sans troisième revue générale. Accord propriétaire attendu ; P06/P07 non engagés, D-T-PAUSE/D016 maintenues, aucun P10 ou déploiement.
- README, roadmap, suivi décisions, plan P05 et revue actualisés ; aucun changement de branche de mission, aucune fusion, dépense ou accès privé.

## 2026-12-12 — J0066 : validation P05 et autorisation de la continuation P06–P09

- Accord explicite du propriétaire : validation P05 sur la base d'ATLAS ED2 et poursuite P06–P09 par Codex selon le mandat maître. D054 actée. Référence relue `dcd290504ce01a765b4e5f069f4d6c79d0c6577f`, branches de livraison vérifiées ED1 `3bfe4fb12176af62ce49fa3ecf5d090899adf7af` et ED2 `330d9de914a9bf9f526dc9dcbfa85dfcd72e411a`. P05 validé comme référence de conception, ED2 principale ; ED1 et preuves historiques préservées, index actif à maintenir.
- [Référence validée](design/P05-REFERENCE-VALIDEE.md) créée, réserves et jalons P06–P09/P12/D016 tracés ; [mandat de continuation](missions/P06-P09-ATLAS-CONTINUATION-CODEX.md) prêt à transmettre à Codex, sans remplacement de D053. P06 autorisé, exécution non encore constatée ; P07–P09 selon dépendances et validations. Pas de troisième édition générale P05 ni nouvelle recherche P04. Choix locaux réversibles en autonomie, décisions majeures au propriétaire.
- AGENTS.md, README, vision, roadmap, registre, journal, plan P05 et revue ED2 actualisés. Aucune nouvelle inspection de rendu, réexécution de test ou réalisation P06–P09 dans ce lot documentaire ; aucune fusion, modification des branches de mission, code applicatif, accès privé, achat, migration ou déploiement. D-T-PAUSE maintenue ; P10–P13 non autorisés. Le rapport historique P01-A.1 transmis juste avant cet accord ne rouvre pas P01 : D016 reste actée et contrôles résiduels ouverts.

## 2026-12-12 — J0067 : réception et revue indépendante ATLAS P06–P09

- Référentiel `e7a9bdadc93d093967d3d2bb5e85dbdc2c3b3bd0`, livraison `cd8ac75be99cca3931570536e42e66e904ad286e` sur `codex/atlas-p06-p09`, laboratoire `3c9f171611b21706e54353bd81cdbc0fbe2d22f6`. Comparaison intégrale des arbres : 211 chemins différents exclusivement laboratoire/docs. Aucun changement de code produit, règles ou workflows.
- [Revue indépendante](design/P06-P09-REVUE-INDEPENDANTE-ATLAS.md) créée. Documents de pilotage/mandats, rapport et P06/P07/P08, recette et matrices, manifestes, index, reçus et scripts ciblés consultés ; six captures examinées. Comptages confirmés : 66 SVG/48 842 octets (tailles et sources concordantes), 37 exemples, 20 fiches et 15 trajets, 206 entrées actives, 734/618 configurations, 36 séquences/41 contrôles ED2, 66 parcours ciblés ok et 31 contrôles complémentaires ok par moteur. 29 SF/126 états/37 besoins/8 FE/9 RC/24 EX tracés, EX partiels. Aucun recalcul exhaustif des empreintes, rejeu indépendant, manipulation du prototype, visionnage indépendant du film ni lecture exhaustive du PDF.
- Avis favorable à la validation groupée limitée à la conception et au prototype simulé, propriétaire seul décide. Pas de nouvelle refonte générale recommandée ; limites, seuils et protocole physique, recettes P11/P12 et contrôles D016 maintenus. P10 et reprise technique soumis à autorisations distinctes. D054 demeure la dernière décision actée ; D-T-PAUSE conservée.
- README, roadmap, suivi décisions, journal, référence P05, mandat de continuation et revue actualisés. Aucune modification du produit ou des branches de mission, aucune fusion, dépense, migration, accès privé ou mise en service.

## 2026-12-12 — J0068 : validation ATLAS D055 et préparation du passage P10

- Accord explicite du propriétaire : validation P06–P09 sur livraison `cd8ac75be99cca3931570536e42e66e904ad286e`, laboratoire `3c9f171611b21706e54353bd81cdbc0fbe2d22f6`, avec réserves documentées. D055 actée ; [référence convergée](design/ATLAS-REFERENCE-VALIDEE.md) créée, D051–D054 et toutes limites conservées. Aucun test matériel, service, conformité ni intégration V2 déclaré validé.
- Base `5ac036169506dab3fb7668e955e10bd8c4838c6e`, têtes de branches ATLAS, T01-A et chaîne B contrôlées ; documents de pilotage, revue ATLAS, clôture D016, pipeline, rapports T01-A/T02-T03/T04-A/B, protocole privé B0–B4, recettes Dot et Claude, package.json, functions/package.json, routes/shell/Firebase et workflow consultés. React/TypeScript/Vite/Firebase existants ; prototypes Python/SQLite distincts, D013 hypothèse. Aucun nouveau choix de stack.
- [Plan de passage P10 et reprise](P10-PLAN-INTEGRATION-REPRISE.md) proposé : P10-A–F, intégration/ intégrité/automatisation parallèles, première autorisation locale P10-A/T08 et revue B, protection T01-B par portes, qualification externe séparée, P11/P12/P13. [Mission P10-A](missions/P10-A-SOCLE-INTEGRATION-CODEX.md) prête, non lancée. D-T-PAUSE maintenue ; B non validé, aucune ouverture de service, permission, dépense ou architecture approuvée par D055.
- AGENTS.md, README, vision, roadmap, registre, journal, référence P05, revue et continuation design actualisés. Aucune modification du produit ou des branches de mission, aucune nouvelle exécution de tests, fusion, accès privé, appel réel, migration ni déploiement.

## 2026-12-12 — J0069 : plan P10 validé et lancement local autorisé (D056)

- Le propriétaire valide explicitement le plan P10 et autorise P10-A, T08 local et reprise locale de la chaîne B selon les limites documentées. D056 actée. D-T-PAUSE levée seulement pour ce périmètre ; aucune validation B ni architecture de production présumée, T01-B/B0–B4 et services réels à autoriser séparément.
- Référentiel relu sur `19c5e73d6ee820ad7c8846b95f88bddec7363327`, branches ATLAS `cd8ac75` (laboratoire `3c9f171`) et chaîne B `7159324` (code `26da3eb`) vérifiées, documents de pilotage, plan, mission, référence ATLAS et D016 consultés. [Plan validé](P10-PLAN-INTEGRATION-REPRISE.md) et [mission autorisée](missions/P10-A-SOCLE-INTEGRATION-CODEX.md) actualisés : tranche React/TypeScript/Vite isolée sur fixtures, T08 local, réexamen/rejeu B, cadrage B0 documentaire et note d'architecture. Arrêt avant intégration engageante suivante ; validation propriétaire distincte.
- AGENTS.md, README, vision, roadmap, décisions, journal, plan, mission et référence ATLAS actualisés. Aucune exécution Codex constatée, aucun code modifié, test rejoué, accès privé, dépense, fusion, migration ou déploiement. D016 et réserves P09/P12 maintenues.

## 2026-12-12 — J0071 : réception et revue indépendante P10-A/T08/B

- Base `f6c64a5eed01613fa9378f866cc7cc4872dcc7fa`, livraison `1718983c5974a70f07432b93b655e912544346dd` sur codex/p10-a-local, code 94a5f6a ; chaîne B 7159324 préservée. Diff intégral : 73 chemins, uniquement v2/ et documentation, aucun changement V1/règles/workflow.
- [Revue](missions/P10-A-REVUE-INDEPENDANTE.md) : documents de pilotage, rapports, reçus, code ciblé et six captures examinés. Décomptes des relevés confirmés : 11 tests, 82 vues par moteur, 35/34 parcours, 4 contrats T01-A et 19 tests B ; aucune erreur/requête externe listée dans les contextes testés. 70 paires consignées, 16 planches annoncées. Aucun rejeu indépendant, manipulation du produit, recalcul des empreintes, lecture exhaustive PDF ou test physique. A-13/14/16 reproduits, essai conditionnel distinct sous administrateur émulateur ; D016 ouvert.
- Avis favorable limité à P10-A/T08 local et B expérimentale. Recommandations non actées : V1/V2 séparées temporairement, projections filtrées et commandes sous autorité serveur, aucun choix de stack final ; P10-B/T08 et T05–T07 locaux à autoriser, B0 documentaire distinct, B1–B4 et services réels hors périmètre. Aucun nouveau défaut de V1 déclaré corrigé ni recette complète validée.
- AGENTS.md, README, roadmap, suivi décisions, journal, plan, mandat et revue actualisés. Aucune modification du produit/branche de mission, fusion, accès privé, dépense, migration ou déploiement.

## 2026-12-12 — J0072 : validation P10-A/T08/B et autorisation vague D057

- Accord propriétaire explicite sur les sept décisions ; D057 actée. Base c0db958f2e4c3016c558122e22dd180e7aa95c65, têtes P10-A 1718983 et chaîne B 7159324 vérifiées. Documents de pilotage, plan, revue, mandat A, D016, protocole B0–B4, pipeline et workflow Deploy consultés.
- D057 (12 décembre 2026) : P10-A et résultats T08 locaux validés avec réserves, chaîne B validée expérimentalement. Deux entrées V1/V2 temporaires (V1 seule production), projections de lecture et commandes distinctes sous autorité serveur ; aucun choix de stack final. P10-B/T08 local, T05-A/T06-A/T07-A documentaires ou fictifs et T01-B0 documentaire autorisés selon [coordination et cinq mandats D057](missions/D057-COORDINATION-CODEX.md). B1–B4, services réels, P10-C–F, P11–P13, fusion, migration, dépenses et déploiement non autorisés. D016 et réserves P09/P12 maintenues ; exécution des nouveaux lots non constatée.
- Mandats et prompts autonomes P10-B/T08, T05-A, T06-A, T07-A, T01-B0 préparés ; trois flux coordonnés, branches de mission disjointes, contrats versionnés et arrêt pour revue. Les noms de branches et l'organisation sont des recommandations opérationnelles.
- Aucune réexécution des essais, nouveau test, accès privé, dépense, changement de code, fusion des branches de mission, migration ni déploiement. Réserves de la revue J0071 conservées ; les nouvelles missions restent à lancer dans Codex.

## 2026-12-12 — J0073 : réception des cinq livraisons D057

- Base f8da162c9aa2a2e771808b2dd761bc3dff40d98c, têtes et arbres complets vérifiés ; 95/18/39/19/6 chemins respectivement, exclusivement dans périmètres locaux/docs. Cinq livraisons D057 reçues : P10-B/T08 `640484c`, T05-A `1eb3c55`, T06-A `5ed3848`, T07-A `31c56d9`, T01-B0 `5f66d69`. [Revue indépendante documentaire](missions/D057-REVUE-INDEPENDANTE.md) favorable à validations limitées avec réserves, accords propriétaire attendus. Concordance `ilm.read/2` / `ilm.pu2/1` à éprouver avant intégration. B0 documentaire livré, préconditions privées inconnues ; B1–B4 interdits. P10-C/D et services réels non autorisés.
- Relevés, contrats et rapports ciblés examinés, trois blobs de compatibilité identiques. Aucun rejeu indépendant, examen des captures/PDF, vérification externe des tarifs ou sources, audit exhaustif, accès privé, dépense, modification applicative, fusion ou déploiement. Recommandations non actées, D057 dernière décision.

## 2026-12-12 — J0074 : validation des livraisons D057 et autorisation D058

- Accord propriétaire explicite sur sept décisions. Base 5a39efdd0944c49053a7c5299d6d8dab97249ea4, documents de pilotage, plan P10, revue D057, contrats P10-B/T05–T07, dossier B0, recettes Dot/Claude et D016 consultés.
- D058 (12 décembre 2026) : P10-B/T08 locaux validés avec réserves (640484c), T05-A documentaire/expérimental (1eb3c55), T06-A graphique expérimental (5ed3848), T07-A pédagogique expérimental (31c56d9) validés dans leurs limites ; dossier T01-B0 validé (5f66d69), préconditions privées ouvertes, B1–B4 non autorisés. P10-C/T08 local autorisés avec concordance préalable read/2–pu2/1 et ports associés ; préparation documentaire P10-D et qualifications externes autorisée sans accès ni dépense. [Coordination et mandats D058](missions/D058-COORDINATION-CODEX.md). D016 et réserves D055/D057/P09/P11/P12 maintenues. Exécution P10-D, P10-E/F, P11–P13, services réels, fusion, migration et déploiement non autorisés. Exécution nouvelle non constatée.
- Mandat P10-C/T08 local C.0–C.5 et mandat documentaire P10-D/qualifications préparés. Organisation proposée : deux flux parallèles, priorité à un parcours local inspectable, aucune échéance ne dispense des portes ni ne vaut autorisation de données réelles. B0 reste ouvert pour paramètres privés.
- Aucune réexécution des essais, aucun accès privé, coût, changement de code, fusion, migration ni déploiement ; missions à transmettre à Codex. Réserves J0073 conservées.

## 2026-12-12 — J0075 : réception P10-C/T08 et préparation P10-D

- Base aa60dbd7e32b72d85a0655d66fe8790604a0e26a, têtes C d2062b0 et D da9335c, arbres intégraux comparés : 134 et 13 chemins, v2/docs uniquement. Livraisons D058 reçues : P10-C/T08 `d2062b0` et préparation documentaire P10-D/qualifications `da9335c`. [Revue indépendante documentaire](missions/D058-REVUE-INDEPENDANTE.md) favorable à validations limitées, accords propriétaire attendus. Concordance C.0 éprouvée localement sur témoins fermés, chaîne B et T05 non raccordées ; D.0 à traiter. Pilote P-F et correction locale du contrat Claude proposés, non autorisés. P-L, B1–B4, exécution P10-D et services réels non autorisés ; D016/T08 global ouverts.
- Documents et relevés ciblés consultés : 24 Node, 15 T07, 44 refus T06, 134/133 contrôles, 206 vues par moteur et 164 paires. C.0 sur témoins fermés, D.0 à réconcilier ; pas de qualification connectée. Recommandations non actées.
- Aucun rejeu indépendant, manipulation, inspection captures/PDF, recalcul SHA-256, vérification externe tarifs/contrats, audit exhaustif, accès privé, dépense, modification applicative, fusion ou déploiement. D058 dernière décision.

## 2026-12-12 — J0076 : validation des livraisons D058 et autorisation D059

- Accord propriétaire explicite sur cinq décisions. Base cb1af971260944f523728b06ae1bc5dc2914c4f0, pilotage, plan, revue D058, C.0, mandat D et oracles référencés, pilote, fiche Claude et adaptateur B consultés. Le code B conserve response.text brut ; le nouveau mandat demande de tester son remplacement par une persistance expurgée sur doubles, sans modifier B historique.
- D059 (12 décembre 2026) : P10-C/T08 validés localement avec réserves (d2062b0), dossier documentaire P10-D et qualifications externes validé (da9335c). P10-D/T08 local autorisés avec concordance D.0 préalable ; P-F exclusivement fictif, sans dépense, sous réserve d'une copie licite ultérieure ; qualification locale du contrat Claude sur doubles, aucun appel API ni dépense. [Coordination et mandats D059](missions/D059-COORDINATION-CODEX.md). D016 et réserves D055/D057/D058/P09/P11/P12 maintenues ; T08 global ouvert. P-L, B1–B4, services réels, P10-E/F, P11–P13, fusion, migration et déploiement non autorisés. Exécution nouvelle non constatée.
- Trois mandats préparés, flux indépendants proposés ; C validé, D.0 porte interne préalable, P-F fictif distinct de P-L, contrat Claude sur doubles sans ouverture du transport. Fenêtres de cadrage proposées et noms de branches réversibles ; aucun choix engageant adopté.
- Aucun test réexécuté, accès privé, appel, dépense, code modifié, fusion, migration ou déploiement. Réserves J0075 maintenues.

## 2026-12-12 — J0077 : réception des trois livraisons D059

- Base e95206c864f283c22146ba70865657ac8955e9c7, têtes et arbres intégraux comparés : 187/17/21 chemins, v2/expérience/pilote/docs seulement. Livraisons D059 reçues : P10-D/T08 `cebdc43`, contrat Claude sur doubles `aaca282`, pilote P-F `30da320`. [Revue indépendante documentaire](missions/D059-REVUE-INDEPENDANTE.md) favorable aux validations locales/fictives avec réserves, accords propriétaire attendus. P-L non qualifié (Linux/Qt, entrée fermée A, poste et résidus hors preuve). P10-E.0 préparatoire et transport Claude dédié désactivé proposés, non autorisés. B1–B4, services réels, P10-E/F, P11–P13 et déploiement non autorisés ; D016/T08 global ouverts.
- Rapports/contrats/relevés et code ciblé consultés : 30 Node, 8 Python, 159/158 contrôles, 259 vues, 192 paires ; Claude deux traces 27/27 et 0 syscalls réseau ; P-F six parcours par mode, contrôle ciblé sur fichiers et traces. Aucun rejeu indépendant, inspection visuelle ou ZIP, audit exhaustif, vérification publique des tarifs/contrats ou recalcul d'empreintes.
- Propositions non actées, D059 dernière décision ; aucun accès privé, appel, dépense, changement de code, fusion, migration ou déploiement.

## 2026-12-12 — J0078 : validation des livraisons D059 et autorisation D060

- Accord propriétaire explicite sur six décisions. Base 16747434c3317345fa9914364444ec91f64a3b65, têtes D cebdc43/Claude aaca282/P-F 30da320 vérifiées ; pilotage, plan, revue D059, D016, D.0/T08, décisions Claude, fiches Granola/MCP/B0 consultés.
- D060 (12 décembre 2026) : P10-D/T08 validés localement avec réserves (cebdc43), contrat Claude sur doubles validé (aaca282), résultats fictifs P-F validés (30da320), pilote mis en attente et P-L interdit. P10-E.0 architecture de convergence et préparation locale des adaptateurs autorisés sans connexion réelle ni stack finale ; transport Claude dédié préparé sur doubles uniquement, sans API ni dépense ; établissement des préconditions B0/Granola/MCP autorisé sans accès privé ni ouverture de service. [Coordination et mandats D060](missions/D060-COORDINATION-CODEX.md). D016 et réserves précédentes maintenues, T08 global ouvert. B1–B4, services réels, P10-E connecté/F, P11–P13, T09 connecté, choix majeurs, fusion, migration et déploiement non autorisés. Exécution nouvelle non constatée.
- Trois mandats et coordination préparés ; flux indépendants proposés, E.0 priorité de convergence, transport désactivé et préconditions sans accès. P-F mis en attente, aucun P-L. Préparation de preview mobile fictive proposée uniquement à arbitrer, pas d'hébergement ni ouverture.
- Aucun test réexécuté, accès privé, appel, dépense, changement de code, fusion, migration ou déploiement. Réserves J0077 conservées.

## 2026-12-12 — J0079 : réception des livraisons D060 et rapprochement des préconditions

- Base c58e7d0a77a845183167d1713c736f8bd331bf35, têtes et arbres complets vérifiés ; 167/19/3 chemins v2/expérience/docs, P-F inchangé. Livraisons D060 reçues : E.0 `b66cdf0`, transport Claude `74bc6ef`, préconditions `9edc3a9`, arrêt P-F confirmé `30da320` inchangé. [Revue indépendante documentaire](missions/D060-REVUE-INDEPENDANTE.md) favorable aux validations limitées, accords propriétaire attendus. Orientation Firebase/React sous autorité serveur prioritaire proposée, pas stack finale ; transport et E.0 cohérents sur documentation, raccordement non éprouvé. Préconditions rapprochées, cinq questions propriétaire et cible encore ouvertes. Preview protégée et émetteur distinct préparatoires proposés, non autorisés. D016/T08 global ouverts ; aucune porte réelle autorisée.
- Rapports/contrats/relevés/code ciblé : 35 Node, 159/158 contrôles, 259 vues, 4 reprises ; 48 mesures par mode de latence ; Claude deux traces 48/48, 0 syscalls réseau, 10 blobs historiques identiques ; feuille préconditions rapprochée de RECETTE E.0. Recommandations non actées.
- Aucun rejeu indépendant, inspection ZIP/HTML/captures, recalcul SHA-256, audit exhaustif, vérification publique prix/contrats, accès privé, appel, dépense, changement de code, fusion, migration ou déploiement. D060 dernière décision.

## 2026-12-12 — J0080 : recentrage sur le premier cours réel

- 12 décembre 2026 — Réorientation demandée par le propriétaire : priorité à l'utilisation de son vrai cours enregistré dans Granola, plutôt qu'à la multiplication des essais fictifs, des dossiers et des rôles de contrôle disproportionnés pour une application personnelle. Proposition de travail : un seul parcours réel borné (cours choisi → transcription intégrale → Claude → supports dans V2), réutiliser les acquis E.0 et T04, contrôler concrètement la fidélité et l'intégrité, corriger les défauts rencontrés ; aucun nouvel essai fictif général ni recrutement de vérificateurs comme préalable à ce premier usage. Maintenir les garanties essentielles : original intact, séparation des enrichissements, aucune référence inventée, aucune donnée privée dans Git, V1 préservée et aucune migration/écriture de masse. Les modalités d'accès au cours choisi, de traitement Claude, de coût et de mise à disposition restent à préciser et autoriser au périmètre nécessaire ; cette réorientation ne valide pas D061 ni n'ouvre implicitement un service. D016 reste applicable aux opérations concernées.
- Référentiel c9206c1 consulté ; aucun accès privé, appel, dépense, modification applicative ni déploiement effectué. Aucune nouvelle décision architecturale actée.

## 2026-12-12 — J0081 : accord sur un premier cours réel

- D061 (12 décembre 2026) — Premier cours réel : accord explicite du propriétaire pour traiter une seule transcription de cours qu'il a fournie en privé, issue de Granola, via Claude API directe, plafond cumulé 2 € TTC, et préparer sa consultation dans une V2 privée séparée de V1. Priorité au résultat d'usage, pas à une nouvelle campagne fictive ni à la constitution d'une équipe de contrôle. Cette décision remplace le projet de D061 présenté dans la revue D060 ; elle ne vaut pas validation générale de ses six propositions, ni accord architectural définitif. Réutiliser E.0 et le contrat/transport Claude livrés comme bases locales à consolider pour ce parcours ; garder les réserves D016 et contrôles indispensables à l'opération. Aucun accès aux autres cours, nouvelle souscription, migration, écriture de masse, fusion sur main, ouverture publique ou déploiement non explicitement autorisé. Aucun secret, original, identifiant de cours, titre privé, extrait ou dérivé dans le dépôt public. L'accord autorise le premier traitement mais ne prouve ni disponibilité d'un compte API ni exécution. [Mandat unique](missions/D061-PREMIER-COURS-REEL-CODEX.md).
- Base 8e89a78, pilotage/pipeline/D016/revue D060 consultés. Aucun connecteur Claude API directe disponible dans cette session ; recherche ciblée de la note choisie via Granola sans résultat, texte déjà fourni par le propriétaire. Aucun appel Claude, dépense, modification applicative ou déploiement effectué. Mandat unique préparé sans donnée privée.

## 2026-12-12 — J0082 · D061, lecture disponible et génération bloquée

- Branche codex/premier-cours-reel issue de e351bd2. Reprise sélective de v2 de b66cdf0 en 5799149, contrôle de continuité avec cebdc43, fonctions pures de aaca282 et 74bc6ef. [Lecteur et émetteur](../../../v2/private/README.md) en 6dcc3c6.
- Copie privée hors Git, texte et ordre vérifiés dans le lecteur sur Chromium et WebKit, recherche arabe et retour, aucune sortie du lecteur. Contrôle du PDF privé. Construction, types et lint réussis. Pas de comparaison avec le service source ni de Safari physique.
- Lecture du seul secret visé bloquée avant accès faute de session Google. Aucun envoi à Claude, aucune réservation ou dépense, aucun support généré. Émission, fidélité des résultats et parcours d’étude encore à éprouver. Aucun changement de V1, migration, ouverture ou déploiement. Reprendre après authentification et vérification des conditions de la seule opération autorisée.

## 2026-12-12 — J0083 · D061, contrôle d’accès sans texte

- Sur codex/premier-cours-reel, [contrôle de disponibilité](../../../v2/private/README.md) isolé du chargement du cours. Liaison HTTP gérée disponible, authentification refusée sur les métadonnées (HTTP 401). Client contrôlé sur ce chemin et lint Python réussi. Aucun texte envoyé au fournisseur, aucune réservation ou génération. D061 reste bloqué sur l’authentification.

## 2026-12-12 — J0084 · D061, consultation hors ligne

- Sur demande du propriétaire, poursuite sans génération API. Édition locale distincte attribuée à Codex, [lecteur, recette et export](../../../v2/private/README.md) sur codex/premier-cours-reel. Original et dérivés personnels conservés exclusivement hors dépôt. La vérification ultérieure des métadonnées confirme l’accès au modèle depuis le chat. Aucun texte envoyé au fournisseur, aucune dépense ni validation du parcours Claude.
- Contrôles réussis sur la copie privée. Types et lint, construction, conformité des extraits et des voix, égalité des octets de l’original, lecture bilingue, liens, rappel, reprise et fin de session. WebKit en fichier local et Chromium en mémoire, sans requête externe du lecteur. Rendu de toutes les pages du PDF et vérification de chaque destination interne après export.
- Aucune écoute audio ni authentification religieuse. Pas de test sur appareil physique ni de suivi intersessions. Aucun changement de V1, hébergement, fusion ou déploiement. La génération directe reste distincte et suspendue.

## 2026-12-12 — J0085 · D061, reprise du traitement direct

- Reprise demandée par le propriétaire. Métadonnées vérifiées et transmission autorisée au comptage gratuit d’Anthropic. Résultat conservé hors dépôt pour cette opération. Aucune génération payante à cette étape. Les paramètres de facturation restent à confirmer pour exclure une recharge qui dépasserait le plafond.
- Séparation des fichiers de sortie pour préserver l’édition de lecture. Contrôles de syntaxe et de schéma, concordance de la copie existante et refus de l’export avant libération. Aucune écriture V1 ni ouverture de service.

## 2026-12-12 — J0086 · D061, édition privée révisée

- Après confirmation de la provision mensuelle par le propriétaire, une seule requête de génération directe. Arrêt normal du fournisseur et mesure d’usage disponible. Le contrôle de provenance a bloqué la diffusion du candidat brut. Révision locale avec les originaux et l’édition antérieure, sans nouvelle émission. Les deux versions et leurs empreintes sont distinctes. Aucun détail du cours dans Git.
- Lecteur et export personnel vérifiés. Construction, types, lint, contrôle des séquences arabes, rattachements, refus d’un doublon avant tout transport et d’une empreinte invalide. Parcours des supports et du rappel sous Chromium et WebKit. Rendu et vérification de chaque destination interne du PDF. Aucun hébergement ni changement de V1.
- Restent hors preuve la facturation TTC finale, le réglage de recharge du compte, l’audio, la validation religieuse et l’iPhone physique. Aucune automatisation récurrente engagée.

## 2026-12-12 — J0089 · D062, accès privé au premier cours

- [Accord D062](missions/D062-V2-PRIVEE-CODEX.md) sur refonte/v2 à cd4c515. Branche codex/v2-privee-d062 depuis 15867dc. Intégration du seul contenu relu dans le catalogue et les parcours ATLAS. Original et édition antérieure conservés hors Git. Aucun nouvel appel de génération.
- Instance Sites distincte réservée au propriétaire. HTTPS, accès anonyme refusé (401), service sans visiteur refusé sur le lecteur et les API (403), canal d’import retiré. Contrôle signé de relecture et des deux empreintes (204). Écriture et relecture chiffrées de contrôle sur la cible dans un périmètre éphémère avec vérification de la copie de secours. Aucun test avec le compte réel du propriétaire ou un autre compte réel.
- Types, lint, compilation, intégrité de l’édition, refus de compte étranger sur le Worker isolé, conflit, répétition, fermeture, réouverture et reprise du parcours contrôlés. Le test DOM ne valide pas le rendu physique. Restent à confirmer la connexion du propriétaire et l’usage sur Safari iPhone. Hors ligne désactivé. Copie logique dans la même base. Aucune souscription, coût facturé non observable. V1, main et son workflow inchangés. D016, T08 global et P13 restent ouverts.

## 2026-12-12 — J0090 : accès V2 confirmé par le propriétaire

- D062 — accès confirmé par le propriétaire le 12 décembre 2026 ; livraison `codex/v2-privee-d062` à `5276be477a26cfe31ea8273af8546b17c64d3e36`. Validation d'accès uniquement ; retouches UI reportées à sa demande. J0089 de la branche et code v2/host consultés : instance Sites privée, édition unique, événements chiffrés, persistance par compte/version rapportée ; sauvegarde logique dans la même base, hors ligne désactivé, coût facturé non observable. Aucune vérification indépendante de l'instance ou de la persistance dans cette revue. Ne pas inscrire URL personnelle, identités ni contenu privé dans Git. Priorité suivante : raccordement de l'arrivée des prochains cours Granola à l'instance V2 existante, réutiliser D061/D062, sans refaire les campagnes fictives. [Mandat de continuation](missions/D063-IMPORT-AUTOMATIQUE-PROCHAIN-COURS-CODEX.md). Le propriétaire autorise la poursuite du chantier ; le budget d'une nouvelle génération, les nouvelles permissions et toute extension de déploiement restent à autoriser précisément. D063 est une proposition de périmètre opérationnel, pas une autorisation récurrente implicite. D016 et protections de V1 maintenues.
- Base cd4c515, sept documents de pilotage et pipeline/mandat D062 consultés ; tête de mission 5276be4, arbres comparés (166 chemins, 160 v2 et 6 docs). Rapport J0089, schéma SQL et extraits hôte/lecteur consultés. Aucun accès à l'instance, test indépendant, appel métier, modification de code ou déploiement effectué. Aucune nouvelle dépense engagée.

## 2026-12-12 — J0091 · D063, raccordement technique local

- Référentiel c40ce03 et base 5276be4. Branche codex/import-prochain-cours. Accès D062 confirmé par le propriétaire. Métadonnées Sites consultées, version 4 privée, seul propriétaire, aucune tâche liée. Déclarations Granola et Sites disponibles. Ni note ni historique d’étude en ligne consultés.
- Catalogue multi-séances, journal par édition, copie logique transactionnelle et retour au lecteur D062. MCP propriétaire et service signé, pagination Granola et reprise Claude D061. Une autorisation, un original et une émission au plus. [Contrôles et limites](../../../v2/host/README.md) dans la branche applicative.
- Compilation, types, lint applicatif, concordance de la copie privée locale, Worker, DOM et parcours ciblés réussis. Rejet de résumé, trou de pagination, changement de révision, rattachement ambigu, accès étranger, fausse signature et édition croisée. Simulation de coupure après génération, reprise sans deuxième émission, isolement tardif, retrait et publication partielle. Relecture des deux carnets et retour au code D062, avec écritures de contrôle uniquement locales.
- Hors ligne pour les effets réels. Aucun changement de V1 ou de l’instance active, appel Granola ou Claude, dépense ou programmation. À autoriser pour un créneau précis et une génération bornée. L’exécution planifiée, les formats privés réels et les droits en arrière-plan restent à éprouver.

## 2026-12-12 — J0092 : réception technique D063

- D063 — réception technique : branche codex/import-prochain-cours à be0cc434d32db85db6a16248c698af329136e79d vérifiée. J0091 et documentation hôte, schéma additif et extraits des modules de réception consultés. Diff depuis D062 limité aux 17 chemins docs/v2. Catalogue multi-séances, journal par édition, réception signée, garde budgétaire et reprise éprouvés localement selon Codex ; aucune activation réelle, aucun appel ni dépense. Le fonctionnement planifié du Dot, la disponibilité effective de Granola en arrière-plan, les formats réels et les droits restent à vérifier. Copie logique dans la même base : préserver une copie privée récupérable et vérifier le retour arrière avant modification. Demande reçue : mise à jour privée existante avec MCP, surveillance temporaire ciblée sur le prochain cours et transmission à Claude, une génération au plafond de 1,20 EUR TTC sans nouvelle souscription ni recharge automatique. Proposition d'arrêt dès publication ou exception et au plus tard 24 h après la fin du créneau ; aucun second planificateur simultané. Accord explicite du propriétaire attendu sur les trois effets ; aucune activation autorisée par la réception. Horaires, identités et paramètres personnels restent dans le circuit privé. D016 et protection V1 maintenues. Aucun nouveau cycle général de tests demandé.
- Base c40ce03 et documents de pilotage consultés ; tête de mission et arbres complets comparés. Aucun rejeu indépendant, aucune lecture de cours, test de l'instance ou activation effectués. Pas de nouvelle décision d'autorisation.

## 2026-12-12 — J0093 · D063, activation bornée

- Accord direct du propriétaire postérieur à la réception f95689d. Mise à jour de la seule instance privée avec MCP, une fenêtre de recherche et une seule génération plafonnée à 1,20 EUR TTC sans nouvelle souscription ni recharge. Horaires, cible, compte, secret de signature, paramètres de recherche et sauvegarde hors dépôt.
- Sauvegarde privée chiffrée hors base restaurée en mémoire. Édition de lecture locale conforme à l’empreinte en ligne, événements chiffrés conformes à la table de récupération. Le service de lecture des tables tronque les longs champs. Le serveur a donc aussi contrôlé le déchiffrement de l’édition, la transcription et le journal complet, avec seconde copie logique en transaction. Retour au lecteur précédent testé sur base isolée. Aucun changement de clé, d’identité ou de journal existant.
- Version privée 5 publiée avec MCP. Propriétaire seul. Site, chemins directs, MCP et service signés refusés aux anonymes. Contrôle signé et preuve de sauvegarde sur la cible. Nouvelle relecture des deux copies du journal conforme. V1, main et workflow inchangés. Aucun changement de permission globale.
- Branche codex/import-prochain-cours, activation c0ceaf3 puis correctif connecteur 86b2083. Types, lint applicatif, génération de la coque, tests Worker, DOM, reprise et isolement réussis. Format XML observé sur la seule recherche autorisée vide et pris en charge. Cas non vides et verbatim XML testés uniquement sur données de contrôle. Connexions Granola et Ilm enregistrées. Déclarations Claude et tarif public contrôlés sans génération. Pas de relevé de facturation.
- Une tâche liée au Site, horaire et bornée, relue active avec la révision corrigée. Premier passage après la fin du créneau. Arrêt sur publication, exception ou échéance maximale. Contrôle préalable signé en attente. L’environnement hérité, les permissions sans présence du propriétaire, le format réel du futur enregistrement et la publication de la prochaine séance restent à confirmer en exécution. Ne pas élargir la recherche ni renouveler le budget.

## 2026-12-12 — J0095 · D064, sauvegarde indépendante V2 et accès V1 en attente

- Référentiel 85369e9, pilotage, mandat D064, P10, D016, audit des données, T01-A/B et livraisons D062/D063 consultés. Branche isolée depuis a92d1aa. Accord de reprise consigné dans les décisions. Aucune intervention sur la cible ou la tâche D063.
- V2 privée contrôlée en lecture seule. Sauvegarde logique AES-GCM hors dépôt et hors Sites, clés locales séparées sur le même poste. Restauration en mémoire depuis le disque, contrôle des empreintes, de l’original, du schéma, des copies du journal et de l’intégrité SQLite réussis. Édition reconstituée à partir des octets privés correspondant à l’empreinte en ligne car la projection du corps distant est tronquée. Le journal reste chiffré, sa lecture dépend de la clé serveur non exportée. La sauvegarde reste liée à la durée de conservation du poste. Refaire le point des écritures avant tout ajout.
- V1 identifiée par la configuration publique et les règles. Aucune session Google Cloud temporaire active. Lecteur et index hors ligne dans v2/heritage, arrêt contrôlé sans authentification. Volumes, droits effectifs, absence de surcoût, données, relations et liens privés V1 non vérifiés. Aucune copie vers V2, régénération, intervention sur V1 ou mise en ligne.
- Après accord final uniquement, une [redirection temporaire Firebase](https://firebase.google.com/docs/hosting/full-config#redirects) permettrait de garder le point d’entrée historique. Safari afficherait l’adresse de destination. Prévoir une correspondance des anciens liens authentifiés sans transfert de jetons, vérifier la session, les caches et le retour arrière vers la version Hosting conservée. Avant bascule, arrêter les écritures V1 après accord, rapprocher le dernier delta et les nouvelles éditions V2, puis ouvrir une seule voie d’écriture. Conserver exactement l’origine affichée demanderait une autre intégration.

## 2026-12-12 — J0096 · D064, séparer les accès aux documents et aux pièces

- La connexion temporaire a fonctionné. Le contrôle des trois permissions Firestore au niveau projet a réussi. Le même contrôle ne confirme pas les droits Storage au niveau projet et ne tranche pas les droits du bucket. Le premier lanceur a clos la session à cette étape, avant tout parcours des données.
- Contrôles dissociés. Vérification du filtre Firestore sur le résultat réel précédent, formatage et analyse statique réussis. Une archive de documents seuls indique explicitement que les pièces restent à vérifier. Le test IAM direct du bucket est une [opération de classe B](https://cloud.google.com/storage/pricing) réservée à une enveloppe gratuite vérifiée.
- Restent à établir la nouvelle session temporaire, les quotas, les lectures et la restauration V1 avant copie privée. Aucun changement de V1, V2 ou D063.

## 2026-12-12 — J0097 · D064, précontrôle de la capacité gratuite

- Session temporaire rétablie. Les métadonnées confirment l’éligibilité de la base au quota gratuit, la localisation du stockage dans une région éligible et la facturation active du projet. Les descripteurs récents ne quantifient ni les lectures ni le transfert disponible. Aucun document ni objet privé V1 lu à ce stade.
- Le lecteur réserve une marge pour le volume Firestore et distingue les requêtes des transferts. Les six mesures agrégées éventuelles sont séparées du contrôle de session, sans accès à d’autres projets. Collecte désactivée en attente de confirmation du quota de mesure ou d’un accord distinct. Les mesures sont indicatives, décalées et limitées à un seul projet. Les quotas partagés et les transferts demandent une vérification complémentaire avant capture. Aucun changement de cible ou de tâche.
- Tarifs consultés le 12 décembre 2026 pour [Monitoring](https://cloud.google.com/stackdriver/pricing), [Firestore](https://cloud.google.com/firestore/pricing) et [Storage](https://cloud.google.com/storage/pricing). Aucune autorisation de dépassement déduite des seuils publiés.

## 2026-12-12 — J0098 · D064, reprise privée vérifiée

- Référentiel 85369e9. Accord spécifique de mesure consigné. Lecture des agrégats, vérification des marges et plafonds locaux avant capture. Les agrégats Storage sans point ne prouvent pas une consommation nulle. Aucune dépense de transfert identifiée. La facture effective reste non observable.
- Les deux contrôles IAM n’ont pas suffi à caractériser les droits effectifs sur les objets. La lecture autorisée de chaque génération a abouti après reconnaissance de la classe historique Regional. Les inventaires concordent, tous les médias référencés sont présents et leurs empreintes sont vérifiées. Restauration isolée, vérification des versions disponibles et de l’original typé, copie chiffrée hors cible et fermeture de la session Google. Les copies chiffrées, chiffres personnels et liens restent hors Git.
- Déploiement limité à la cible privée. Première version sans les nouvelles tables, import arrêté avant écriture. Correction de la structure du paquet et nouvelle révision vérifiée. Le lecteur privé est en ligne, la copie additive a été publiée et intégralement relue. Identité, politique propriétaire, paramètres serveur, MCP et tâche conservés. Comparaison des tables antérieures, contrôle du déchiffrement du cours initial et des événements du journal, refus anonyme confirmé. Aucun accès à Granola, appel Claude, changement de V1, fusion ou déclenchement du workflow Deploy.
- TypeScript, ESLint, Ruff, construction, relecture des pièces et des fragments, intégrité SQLite, test du lecteur et des liens directs sur les données restaurées réussis. Une incompatibilité de signal entre jsdom et Node a été corrigée dans le harnais. Les essais du lecteur utilisent le Worker livré en isolation. La session Safari physique reste à vérifier par le propriétaire. L'historique hérité peut ne pas inclure de versions antérieures et certaines séances n'avaient aucun support. Les états non publiés restent distincts.
- [Procédure et retour arrière](../../../v2/heritage/README.md). Les données postérieures à l’instant de lecture, les éléments exclusivement locaux sur les appareils et les éléments déjà perdus restent hors preuve. Refaire le dernier rapprochement avant bascule. Aucune validation propriétaire de la bascule déduite. D016 reste ouvert.

## Modèle pour les prochaines entrées

### AAAA-MM-JJ — JXXXX : intitulé

- Lot / IDs concernés :
- Objectif et périmètre :
- Travaux réellement effectués :
- Fichiers / livrables :
- Décisions actées ou propositions (IDs) :
- Tests effectués, résultats et preuves :
- Tests non réalisés / limites / blocages :
- État avant → après :
- Référence branche, commit, PR ou capture autorisée :
- Prochaine action :

Un commit ne prouve pas qu'une fonctionnalité a été testée. Ne jamais présenter comme déployé un changement simplement poussé sur une branche.

## 2026-12-12 — J0100 · D064, étude des anciens cours activée en privé

- Référentiel a8013a8, réception J0099, mandat D064 et décision directe de bascule consultés. Continuité du lot 3158cc1 sur codex/reprise-patrimoine-d064. L’accord couvre la redirection réversible après rapprochement et exclut toute suppression, régénération, dépense supplémentaire ou modification de D063.
- Livré sur la même V2 privée, après comparaison de la sauvegarde restaurée avec les tables correspondantes. Journal d’étude sur édition distincte avec double enregistrement chiffré, lecture guidée, notes, favoris, rappel du vocabulaire et progression. Table des alias générée hors du dépôt public, résolution réservée au propriétaire. Aucun changement de schéma, de tâche, d’origine, de configuration MCP ou de droits.
- Vérifiés localement avec la reprise existante : TypeScript, lint, build, correspondances et variantes, ouvertures directes, notes bilingues, réouverture, conflit et rejeu, copie du journal, isolation du cours initial. Navigation simulée sous WebKit mobile avec en-têtes et contenu du relais, sans paramètres ni référent. En service, publication privée confirmée, accès anonyme refusé, contrôle de l’audience, de l’automatisation et des tables préexistantes, relecture signée de tous les fragments de la reprise, empreintes et journal vérifiés. Aucun contenu, alias personnel ni chiffre de patrimoine dans Git.
- Limite : la session Google de la sauvegarde a été fermée. Le contrôle final des écritures V1, la vérification authentifiée de la version de repli, la redirection et le contrôle après bascule restent à faire après reconnexion. V1 sert encore son contenu, sans modification de données ni du canal. Le parcours de reconnexion sur Safari physique et les caches anciens restent à vérifier.

## 2026-12-12 — J0101 · D064, bascule de l’entrée historique

- Branche codex/reprise-patrimoine-d064, suite de 8f2ff11, référence a8013a8 vérifiée. Accord explicite du propriétaire enregistré dans les décisions. Session temporaire réouverte, projet de quota précisé après refus initial du contrôle Hosting.
- Dernière version V1 finalisée conservée sur Hosting. Sauvegarde chiffrée hors cible et restauration du manifeste, de la configuration et de chaque fichier avec contrôle intégral des empreintes. Reçu privé de secours hors dépôt. Le retour effectif vers V1 n’a pas été déclenché.
- Rapprochements des documents à instant commun et des générations Storage avant et après publication, deux restaurations isolées concordantes avec la sauvegarde initiale. La vérification des pièces s’appuie sur les générations, les métadonnées et les empreintes des fichiers sauvegardés. Aucune modification des collections, objets, règles ou fonctions. Aucune régénération, nouvelle souscription ou modification de D063.
- Bascule par le canal Hosting uniquement, sans workflow V1. Un agrégat transitoirement absent et les fichiers réservés de Firebase ont interrompu le contrôle avant publication. Reprise du même candidat finalisé, comparaison de tous les chemins et empreintes, y compris les fichiers réservés inchangés, puis publication unique. Relecture de la version de repli, des routes publiques, des en-têtes et du service worker. Contrôle du refus anonyme et de la V2 privée, de son manifeste, du journal et de sa copie, de l’audience et de la programmation D063.
- Scripts et procédure dans v2/heritage. WebKit mobile a rejoué les chemins historiques de la copie avec les octets du relais déployé en interceptant les destinations. La session physique Safari, la reconnexion après expiration, les caches anciens, les écritures uniquement locales ou différées après le dernier instant et la facture définitive ne sont pas prouvés. Utiliser uniquement la V2 pour les nouvelles saisies. D063 reste à constater au moment prévu.

## 2026-12-13 — J0102 · Saisie privée et traitement sur demande

- Branche codex/ilm-import-manuel depuis 9c6e5a6, référence documentaire a8013a8 vérifiée. Après le blocage signalé au contrôle Git de D063, le propriétaire a retenu le collage. L’état des fichiers du processus interrompu reste non établi. Aucun changement de sa tâche.
- Ajout dans Accueil et Cours. Brouillon chiffré, module vérifié, confirmation distincte, voie directe ou relais signé limité à une séance, contrôle des sorties avec le contrat D061. Utilisation de la file et du lecteur existants sans migration. Voir v2/host/README.md pour la procédure et les limites.
- TypeScript, lint, assemblage, contrôles Python et WebKit mobile local à 390 × 844 réussis. Rechargement, retrait, signature, concurrence, doublon, limite, réponse tronquée, justification absente, coût incertain, publication et lecture avec fournisseur simulé. Restauration et lecture isolées de la reprise, vérification des liens et du suivi avec le harnais existant.
- Version privée 9 publiée après vérification signée de la bibliothèque. Même adresse, même révision des accès, propriétaire seul, MCP présent et automatisation inchangée en pause. Relecture signée concordante après publication. Refus anonymes HTTP 401 sur accueil et routes manuelles. Les routes ont refusé le seul accès technique sans identité propriétaire ni signature (403). Aucun appel à Granola ou Claude pour cette livraison. Aucun essai facturable ni validation sur iPhone physique de cette version.

## 2026-12-13 — J0103 · Cours longs et rapprochement

- Accord direct sur la limite manuelle de 10 € TTC par séance. Versions privées 10 et 11, audience inchangée, D063 suspendue. Le plafond de sortie du canal manuel passe à 64 000 jetons sous réserve du modèle et du calcul préalable. TypeScript, lint, assemblage, test WebKit et relais local réussis.
- Première réponse réelle retenue pour examen. Le contexte littéral manquait dans des supports. Rattachement des conditions issues du même bloc, élargissement de la preuve dans ce bloc, puis contrôles inchangés. Réexamen signé de la seule réponse chiffrée, sans accepter de texte de remplacement ni nouvel appel. Publication confirmée et exclusions concordantes avec le contrôle isolé. Le reçu original est conservé. Aucune certification de la fidélité sémantique ou des références. Vérification Safari physique à faire.

## 2026-12-14 — J0104 · Contexte réservé à la source

À la demande du propriétaire, retirer de la lecture les suffixes automatiques reproductibles depuis les contraintes du passage. Projection après vérification des éditions précédentes et avant calcul de la nouvelle édition pour les futurs supports manuels. Les conditions indispensables doivent être formulées naturellement. Aucun changement de texte original, preuve, index, annotation ou identité existante. Dans Source, masquer les contraintes déjà présentes dans la citation. Vérifications TypeScript, lint, build et WebKit mobile réussies. Comparaison hors ligne sur réponse scellée, concordance des deux modes, aucun suffixe résiduel et même preuve pour le cas signalé. Aucune régénération. La fidélité sémantique complète ne découle pas de ce contrôle.

## 2026-12-15 — J0105 · Relecture pédagogique locale

Six gabarits actifs de la copie V1 rapprochés de prompts-pipeline-ilm.md. Distinction correction, rédaction, lexique, références, mémorisation, représentation dans les instructions de la génération manuelle. Une requête structurée, sans relancer les étapes audio ou image de V1. Le vocabulaire interséances reste à raccorder. Essai éditorial privé de lecture séparé du document. Réponse enregistrable sans note et correction conditionnelle désactivée. TypeScript, lint, build, WebKit mobile et réouverture SQLite réussis. Évaluation sur double local uniquement, avec refus sans activation, rejeu bloqué et preuve étrangère rejetée. Aucun appel de génération ni publication. Le coût des corrections, la connexion du fournisseur et la qualité sur cours réel restent à qualifier avant activation.

## 2026-12-15 — J0106 · Publication privée des corrections sur demande

Version 13 publiée sur le Worker privé après vérification de la version 12. Accès propriétaire inchangé, MCP présent et D063 toujours suspendue. La branche GitHub de travail conserve le code sans les éditions privées. Aucun lancement du déploiement Firebase.

Sur les deux séances, 33 éléments disposent d’une rédaction comparable à la première. Contrôle local des blocs et des 21 questions inchangées. Sur les futurs imports manuels, six consignes spécialisées issues de l’étude de la V1 sont réunies dans une requête. Enregistrement sans auto-évaluation et relais signé sur demande explicite, révocable avant prise en charge. Le traitement direct par clé serveur reste désactivé sur le Site.

TypeScript, lint, assemblage, contrôles du tuteur et du journal, WebKit mobile et réouverture réussis. Fournisseur simulé. Après publication, contrôle de présence de la bibliothèque, refus anonyme HTTP 401 et lecture signée de la file vide réussis. Aucune régénération, aucun appel facturable. La qualité des futures générations et des corrections réelles ainsi que le rendu sur iPhone physique restent à observer.

## 2026-12-15 — J0107 · Connexion personnelle à Anthropic dans Ilm

Le propriétaire demande à créer les supports et obtenir une correction directement dans la V2 privée. Le secret HTTP du fil Cloud est limité au domaine d’Anthropic. Le site propose une saisie unique depuis le compte (#opus), avec contrôle du modèle, remplacement et retrait. Nouvelle table dédiée sans modification des tables existantes. La clé est chiffrée côté serveur avec AES-GCM et liée au compte. Aucun transfert depuis le fil. Le traitement ne se déclenche que sur action de l’élève. Les plafonds conditionnels restent de 10 € TTC par cours et 0,20 € TTC par réponse. Conservation de l’essai avant analyse et relecture après coupure, sans renvoi automatique.

Version privée 14 puis 15. Le premier contrôle signé sans clé a révélé une incompatibilité du mode de redirection error avec le Worker. En version 15, refus de ce mode confirmé à la construction de Request. Le mode manual permet la requête et empêche le suivi des redirections. Réponse d’authentification attendue du fournisseur sans clé, après correction. Accès anonyme refusé, identité technique seule refusée pour la gestion de la clé. Présence de la table, signal de publication de la bibliothèque, audience propriétaire, MCP et pause D063 vérifiés. V1 inchangée.

TypeScript, lint, assemblage, contrôles de correction et essai WebKit ciblé réussis avec fournisseur simulé. Connexion, rechargement, isolation, refus d’une redirection, remplacement refusé, import direct, correction, reprise de brouillon, retrait et réouverture couverts. Consultation du modèle depuis Cloud sans contenu privé. Aucun appel de génération. Restent à effectuer la saisie personnelle dans Ilm et le premier traitement authentifié depuis le site.
