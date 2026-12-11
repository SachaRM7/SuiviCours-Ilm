# P03-E.5 — Centre de contrôle, notifications, permissions et coûts

12 décembre 2026. **Livré pour consolidation — Q-E05 actée (NO2/D049, 12 décembre 2026).** D018/D019, D044, D045/IM2, D046/AU2, D047/PU2 et D048/AR2 actées. [Plan E](P03-E-PLAN.md), [E.4](P03-E4-EXCEPTIONS-REPRISES.md), [pipeline](../03-PIPELINE.md). Ce contrat propose l'expérience et les frontières de supervision ; aucun droit effectif, canal activé, seuil, budget, modèle, architecture, outil de notification ni implémentation validé.

## 1. Objectif et dépendances

L'étudiant doit pouvoir étudier sans superviser les jobs, tout en pouvant examiner l'état réel et intervenir lorsqu'une action est indispensable. D005/D006/D007/D008/D010/D016/D018/D019 ; D027 : menu général et détail contextuel, pas de nouvel onglet technique ; D029/H2 : reprise et étude restent prioritaires ; Q-A03 : écoute exclusive pendant le cours ; D033/K3 et D041/R3 volontaires ; D036/U3 et D043/I2 : états réels et continuité, pas de génération implicite. [P03-A](P03-A-BESOINS-USAGES.md) B-A01/03/05/06/08/10/22–30/37, EX-01/02/06/07/08/12/15–24 ; [M1-R](P03-B-CONSOLIDATION.md), [C.1](P03-C1-ACCUEIL-REPRISE.md) HC-04/05/09, [P03-C](P03-C-CONSOLIDATION.md) PC-17/18, [pré-inventaire F](P03-F1-INVENTAIRE-ECRANS-ETATS.md) SF-26–29, CR2/D-F03. UX-01/03/07/08/09/10.

[Audit données/sécurité](../audit/P01-A-DONNEES-SECURITE.md) A-18/19 : frontières de données, droits effectifs et exécution coûteuse à contrôler ; [complément P01-A.1](../audit/P01-A1-COMPLEMENT.md) A-13/14/16/17/21–25 et défauts résiduels D016 : identité, intégrité, historique, reprise et dérivés à qualifier. Les reproductions isolées ne prouvent aucun accès, surveillance, envoi ou traitement du futur système. Aucune consultation privée, dépense ou test dans ce lot.

## 2. Supervision par niveaux de lecture

Proposition d'organisation fonctionnelle, non une nouvelle navigation ou un nombre d'écrans arrêté.

| Surface | Informations et actions |
|---|---|
| Étude — Accueil/Cours/Séance | Nouveaux supports réellement disponibles, état partiel utile, reprise stable ; accès contextuel à une exception réellement actionnable. Pas de journal de jobs, coûts ou badges techniques routiniers. |
| Centre de contrôle — synthèse | Depuis menu général D027 ; état de surveillance connu et fraîcheur, imports, travaux en cours, résultats publiés, blocages et actions attendues distingués, consommation/limites, accès aux détails. Aucun faux « tout fonctionne » en cas d'observation manquante. |
| Détail et historique | Objet, séance/version, état réel, dépendances, provenance, contrôles et preuves, résultat, acteur, dates, coût et limites connus ; filtres et secours, reprise ciblée et arbitrage AR2 selon droits. Aucune modification sensible au simple affichage. |
| Paramètres et accès | Sources et fenêtres autorisées en privé, identité et état des connexions, périmètres, révocation, réglages des notifications, politique de budget, pause/reprise et confirmation des changements engageants. Sauvegarde/restauration distincte D016/T01. |

L'état d'une séance, d'un job, d'une connexion et d'une intervention est indépendant. Afficher l'heure du dernier contrôle effectivement exécuté et son résultat, pas une fraîcheur simulée. Distinguer détection, import, traitement, contrôle, publication complète/partielle, absence de besoin, attente, échec et action nécessaire ; aucune progression en pourcentage si non mesurable. Une pause des nouvelles productions ne signifie pas annulation d'une demande externe déjà exécutée. Une notification lue ne vaut ni arbitrage ni résolution. Journaux consultables, provenance/version/acteur et conséquences reliés ; données privées, secrets et traces sensibles exclus des notifications et du dépôt public. L'ouverture d'un détail ne déclenche pas d'appel payant.

## 3. Politique de visibilité et de notification

Les événements de production ordinaires (micro-étapes, retry réussi, format non pertinent, complément isolable) restent consultables sans alerte routinière. D019 : absence seule de référence externe et divergence ne donnent pas lieu à une sollicitation. La disponibilité réelle d'un support se manifeste dans l'espace d'étude H2/S1, sans interruption ou modification d'une activité en cours. Les véritables interventions E.4 ont un dossier stable et dédupliqué (objet, motif, preuves, limites, action utile, alternatives et conséquences, AR2 lorsqu'argumentable). Signaler au propriétaire seulement si son action est nécessaire ; suspendre d'abord le périmètre affecté si risque d'intégrité, accès ou budget. Une panne de surveillance non observable ne doit pas être présentée comme une surveillance réussie.

Différencier notification d'information (facultative, sans tâche à accomplir) et sollicitation actionnable (décision réellement nécessaire). Regrouper les événements d'un même cours lorsqu'utiles ; éviter notifications redondantes Dot/application, rappel répétitif après report et alerte par support. Respecter les fenêtres privées, l'écoute exclusive Q-A03 et les périodes de tranquillité ; différer les informations ordinaires. Une exception urgente n'autorise pas de dépasser des permissions ni de contourner un choix de silence ; la politique d'urgence, les canaux, les délais et leurs replis restent à qualifier. Ne pas promettre push PWA/iOS, envoi Dot ou synchronisation multiappareil avant essais T02/T03/T08/T09/P09/P12. Prévoir accès interne en cas de canal indisponible. Aucun contenu religieux privé, transcription, secret ou détail personnel sur écran verrouillé par défaut ; accès au détail après authentification, destination et version revalidées.

## 4. Q-E05 — Notifications de disponibilité (comparaison historique ; NO2 retenu D049)

Les deux options préservent la visibilité H2/S1 et le centre de contrôle, les alertes pour véritables interventions avec dossier AR2, le silence pendant l'étude et l'écoute, le respect des autorisations, l'absence de doublons et de notifications techniques ordinaires. Les alertes actionnables restent distinctes des informations. L'arbitrage concerne uniquement l'information proactive de disponibilité, pas les droits du Dot, la fréquence exacte, le moyen d'envoi ou le budget.

| Option | Comportement | Bénéfice / limite |
|---|---|---|
| NO1 — Disponibilité dans l'application, alertes actionnables uniquement | Les nouveaux supports apparaissent dans Accueil/Cours ; pas de notification proactive ordinaire de disponibilité. Hors de l'app, signaler uniquement les interventions nécessaires via un canal autorisé et qualifié. | Attention maximale, mais l'étudiant doit ouvrir l'application pour découvrir ses nouveaux supports. |
| NO2 — Information de disponibilité regroupée et alertes actionnables (recommandation) | Même visibilité ; possibilité, après activation volontaire et selon moments/canal autorisés, d'informer proactivement que de nouveaux supports d'un cours sont réellement utilisables, y compris une publication partielle significative et explicitée. Regrouper les compléments plutôt que notifier chaque étape ; pas d'alerte pour une correction mineure ou un artefact sans nouveauté utile. Alertes actionnables distinctes ; possibilité de désactiver les informations ordinaires sans perdre l'accès à la supervision. | Compagnon autonome qui informe sans demander de vérifier l'app ; risque de bruit ou d'interruption à maîtriser par regroupement, confidentialité et préférences. |

Exemples fictifs : cours et exercices prêts après une séance → NO1 disponibilité H2/S1 ; NO2 message d'information unique si activé, au moment autorisé. Un complément documentaire isolé sans action nécessaire → pas d'alerte dans les deux options ; éventuel état partiel visible. Nouveau support utile publié ultérieurement → NO2 regroupement ou nouvelle information uniquement si le changement est significatif et autorisé. Rattachement ambigu nécessitant une décision → sollicitation distincte, dossier AR2 dans les deux options. Aucun événement ou notification de test créé.

NO2 recommandée pour B-A22, D005/D006 et UX-09, non actée. Les critères de nouveauté significative, regroupement, fréquence, canal, confidentialité, répétition, acquittement et périodes de silence restent à qualifier. **Q-E05 (arbitrage historique, résolu par D049) : NO1 — Disponibilité dans l'application, alertes actionnables uniquement, ou NO2 — Information de disponibilité regroupée et alertes actionnables ?**

## 5. Permissions et limites de délégation (contrat proposé)

D007 et projet : MCP métier avec permissions minimales, contrôle serveur par action et identité, journal, révocation ; ne pas exposer les accès bruts à la base, clés, secrets ou permissions générales. Une instruction contenue dans une transcription ou une source externe n'est jamais une autorisation. La disponibilité d'un connecteur dans ChatGPT ne prouve pas sa réutilisabilité par le backend ou Claude. Granola, Dot, Claude, Kutub/Qaf et backend doivent avoir leurs accès réellement qualifiés.

| Acteur / action | Frontière fonctionnelle à qualifier |
|---|---|
| Étudiant/propriétaire | Consultation, étude, opérations personnelles, arbitrage et secours ; choix explicites pour nouvelles permissions, budget, paramétrage sensible, suppression, migration, production. Ne pas déléguer ces choix implicitement. |
| Dot | Lire le strict périmètre de séances, états et exceptions autorisés ; détecter, importer, rattacher/créer une séance selon IM2, demander traitement/reprise autorisés, superviser et proposer AR2 ; pas de création automatique de professeur/module ni de modification des règles ou droits. |
| Backend / serveur MCP | Vérifier les droits, identité, version, dépendances et limites, persister et exécuter les actions autorisées ; rejeter par défaut une opération non qualifiée ; contrôle d'intégrité et journal, reprise durable. |
| Claude API | Recevoir le périmètre de données strictement nécessaire et autorisé pour un traitement ; produire sorties contrôlées ; aucune autorité directe d'écriture sur corpus, permissions ou budget. |
| Outils documentaires | Accès et usage limité par droits/licences et besoin ; preuve consultée, pas de transfert indiscriminé du corpus. |

Ne pas introduire de rôle multi-utilisateur non décidé. Lire n'autorise pas écrire ; accès à un module ne donne pas les autres données ; autoriser import ne donne pas un pouvoir de suppression, d'export global, de partage ou de publication hors de la politique D018/D019/PU2. T03 : définir matrice précise des commandes, scopes, identité, contrôle fermé en cas de configuration manquante, révocation et test des requêtes directes/concurrentes. T08 : retrait accès local, cache et sauvegarde. Aucun accès créé ou changé par ce document.

## 6. Coûts et prévention des dépenses (contrat proposé)

D008 : Claude API seule cible de génération. AU2 n'est pas une autorisation illimitée. Avant traitement ou reprise, vérifier droits, politique et limites expressément approuvées ; une dépense hors périmètre nécessite une nouvelle autorisation. Présenter coût estimé et coût effectivement connu séparément, opérations en cours et coût non encore réconcilié distincts. Absence de coût connu n'est pas coût nul ; pas de valeur garantie avant réponse fournisseur. Distinguer production ordinaire, reprise/complément et demandes K3/R3 ; le contrôle ne déclenche pas de génération.

Propositions pour T04/T09 : plafond de dépense sur période définie, limite par job ou opération lorsque pertinente, prise en compte des réservations et demandes concurrentes, blocage préventif des actions non autorisées, état différé lorsque plafond atteint, reprise seulement sous nouvelle condition autorisée et recontrôle de version ; journal des demandes, tentatives, modèle et unités réellement disponibles, rapprochement estimé/réel. Aucun montant, devise, périodicité, seuil d'alerte, tarif, modèle, nombre de retries ni autorisation de facturation adopté. Comparer les règles de limites et de visibilité au propriétaire après mesures de coûts sur corpus fictif/autorisé et qualification des contrats fournisseur. Ne pas transformer une validation d'AR2 en hausse de budget ; la sélection d'un autre modèle ou fournisseur ne doit pas contourner les règles. Repli manuel et supports déjà admissibles accessibles.

## 7. États et contrôles futurs

| ID | Situation | Comportement proposé |
|---|---|---|
| CT-01 | Surveillance connue, dernière observation | Source, fenêtre autorisée et fraîcheur ; distinguer non observé, non exécuté, panne et accès retiré. |
| CT-02 | Import et traitement en cours | États réels distincts, détail à la demande ; aucune micro-notification ordinaire. |
| CT-03 | Publication complète ou partielle | Disponibilité H2/S1, limite PU2 explicite ; NO2 selon conditions § 8, NO1 repli si informations désactivées. |
| CT-04 | Aucun résultat pertinent / élément isolé | Absence de besoin, panne ou blocage distincts ; journal, aucune sollicitation artificielle. |
| CT-05 | Exception actionnable | Dossier AR2/AR1 repli, preuve, action et conséquences ; notification autorisée dédupliquée. |
| CT-06 | Notification différée, refusée, indisponible ou lue | État de livraison réellement connu, accès interne, lecture distincte de résolution ; pas de répétition automatique non autorisée. |
| CT-07 | Report/abstention et décision obsolète | Respect choix, revalidation version/droits, aucun double effet. |
| CT-08 | Connexion/permission invalide ou révoquée | Refus fermé, suspension ciblée, autres contenus autorisés accessibles ; aucune réautorisation implicite. |
| CT-09 | Budget et coût connus / estimés / inconnus | Unités, période, provenance et incertitude explicites ; aucun faux zéro. |
| CT-10 | Plafond ou limite atteinte | Suspendre opérations concernées, préserver résultats ; autorisation nouvelle distincte si nécessaire. |
| CT-11 | Pause, reprise, secours et historique | État durable, actions et conséquences réelles, droits/versions et coûts recontrôlés, aucun écrasement. |
| CT-12 | Hors ligne, état partiel ou erreur d'accès | Fraîcheur et périmètre réels, droits locaux U3 ; pas d'action distante simulée ni dépense implicite à reconnexion. |

Contrôles à qualifier : fraîcheur, panne de surveillance, publication partielle et retour lecture stable, doublons et regroupement, canal absent ou révoqué, quiet hours et notification hors cours, écran verrouillé et accès privé, intervention AR2 et abstention, droit insuffisant et appel direct MCP/backend, absence de configuration et secrets, coût estimé/réel/inconnu, demandes concurrentes et plafond, résultat tardif, pause/reprise, sauvegarde distincte et hors ligne. Relier EX-01/02/06/07/08/12/15–24, A-18/19 et D016, T01/T02/T03/T04/T05/T07/T08/T09, P09/P12, CR2. Aucun test exécuté, aucune notification ni action effective. Réconcilier SF-27–29 avec F.4 après validation E. E.6 livrée pour validation ; choix exacts de budget et droits soumis à validation explicite lors de leur qualification, indépendamment de D049.

## 8. Q-E05 actée — Information de disponibilité regroupée et alertes actionnables (D049, 12 décembre 2026)

Le propriétaire retient NO2. Disponibilité H2/S1 inchangée ; après activation volontaire, informer proactivement de supports réellement utilisables, y compris publication partielle significative et explicitée, regrouper les événements utiles et respecter les périodes/moments/canaux autorisés, écoute exclusive et étude non interrompue. NO1 reste un repli si l'information ordinaire est désactivée. Ne pas notifier chaque étape, artefact ou correction mineure, ni une référence bibliographique absente seule, une divergence ou une difficulté non actionnable. Les demandes réellement nécessaires restent distinctes, avec dossier AR2, respect report/abstention, confidentialité par défaut, déduplication et repli dans l'application si canal absent. Distinguer notification lue, livraison réellement connue, intervention et résolution. Ne pas contourner droits ou silence ; aucun canal, fréquence, règle d'urgence ou seuil de nouveauté arrêté.

CT-01–12 maintenus ; qualifications § 7, T02/T03/T04/T08/T09/P09/P12 et CR2. La matrice fonctionnelle de permissions et le contrat de coûts restent à qualifier et autoriser séparément, sans pouvoir, budget ou dépense nouveau. Aucun accès, notification ou surveillance réelle activés.

E.5 livré pour consolidation ; [E.6 référence consolidée](P03-E-CONSOLIDATION.md) livrée pour validation (D050 proposée). F.4 finale attend validation E et réconciliation. Aucun code, test, appel Claude, dépense, migration ou déploiement.
