# P03-E.4 — Exceptions, reprises et intervention humaine

12 décembre 2026. **Livré pour consolidation — Q-E04 actée (AR2/D048, 12 décembre 2026).** D018/D019, D044, D045/IM2, D046/AU2, D047/PU2 actées. [Plan E](P03-E-PLAN.md), [E.1](P03-E1-IMPORT-RATTACHEMENT.md), [E.2](P03-E2-PRODUCTION-SUPPORTS.md), [E.3](P03-E3-ADMISSIBILITE-PUBLICATION.md), [pipeline](../03-PIPELINE.md). Contrat fonctionnel proposé : aucun choix de seuil, nombre de retries, budget, canal de notification, technologie, droit ou implémentation.

## 1. Objectif et dépendances

B-A03/05/06/08/10/22–30, EX-01/02/05/06/07/08/12/15–22/24, UX-01/03/07/08/09/10. D005/D006/D007/D008/D010/D016/D018/D019 : autonomie et fidélité au professeur, interventions exceptionnelles. IM2 : rattachement autonome sous conditions, jamais un mauvais classement ; AU2 : production proactive sous limites ; PU2 : publication d'une partie cohérente seulement après contrôle de séparabilité. [P03-A](P03-A-BESOINS-USAGES.md) § 8.6/8.6.1 ; [P03-C](P03-C-CONSOLIDATION.md) PC-17/18, HC et CP/SU ; [P03-D](P03-D-CONSOLIDATION.md) préservation des activités et observations. Q-A03 écoute exclusive, D033/K3 et D041/R3 volontaires, D036/U3, D027 accès secondaire au contrôle maintenus.

[P01-A.1](../audit/P01-A1-COMPLEMENT.md) : A-13/14/16/17 (collision, versions, cohérence des objets, sauvegarde), A-21/22 (faux zéro et faux statut exact), A-23 (rejeu du job, attente et échec de mise en file sous VM), A-24 (résultat tardif écrasant le brouillon en émulation), A-25 (requalification et écritures incohérentes). Preuves historiques isolées, aucun défaut déclaré corrigé, aucun test du futur backend ou fournisseur réel. D016/T01 avant migration ; T02/T03/T04/T05/T06/T07/T08/T09 et CR2/D-F03 pour la qualification. Aucun accès privé, exemple réel ni appel externe.

## 2. Contrat commun : trois conduites et critères d'escalade

Ces niveaux sont des conduites proposées, non une échelle linéaire de gravité ni de fiabilité religieuse. Une anomalie technique critique peut nécessiter une suspension immédiate, sans action de l'étudiant si aucune intervention utile n'existe. Une exception bloquant un ajout facultatif peut rester isolée. Distinguer état du traitement, disponibilité du support, risque, nécessité d'une action humaine et fraîcheur des informations.

| Niveau | Conduite | Critères et limites |
|---|---|---|
| 1 — Résolution autonome | Reprise ciblée ou correction technique autorisée ; contrôle de résultat avant publication ; journal durable. | Erreur récupérable, cause/état suffisamment établis, action réversible ou idempotente, droits et limites autorisés ; aucun retry aveugle, dépassement ou modification de fond doctrinal. |
| 2 — Isolement contrôlé | Isoler élément et dérivés affectés, publier parties indépendantes cohérentes selon PU2, préserver traces ; réexaminer si une dépendance devient réellement disponible dans le cadre autorisé. | Pas d'action humaine actuellement nécessaire ; ne pas convertir absence de preuve en échec du professeur. Ne pas publier une règle amputée d'une condition ni créer un résultat fictif. |
| 3 — Intervention nécessaire | Demander une décision ciblée, préciser le motif, l'objet, les preuves, choix et conséquences ; conserver état et autres contenus. | Contrôles autorisés raisonnablement épuisés, décision hors délégation, ou action explicite du propriétaire indispensable pour une suite utile. Pour sécurité, droits et intégrité : suspendre d'abord le périmètre affecté, ne pas attendre les relances ordinaires. |

Un niveau 1 peut devenir niveau 2 ou 3 lorsque la récupération échoue ; un niveau 2 ne devient pas automatiquement niveau 3 avec le temps. La gravité, la cadence et les canaux restent à instruire E.5. Toute intervention proposée doit répondre à quatre questions : quel objet et quelle version sont affectés ; quelle action utile peut réellement être accomplie par le propriétaire ; pourquoi aucune solution autonome autorisée et sûre ne suffit ; quelles conséquences sur disponibilité, données et coût en cas d'action, d'abstention ou de report. Si aucune action humaine ne permet une suite utile, journaliser et isoler plutôt que demander une validation symbolique. Aucune obligation de confirmer une référence absente, d'arbitrer doctrinalement une divergence ou d'approuver chaque support.

## 3. Cas de référence (fictifs)

| Situation | Conduite cible et frontière d'intervention |
|---|---|
| Panne réseau ou fournisseur transitoire, échec de rendu | Reprise ciblée selon politique et budget autorisés, état durable ; autres résultats conservés. Si non récupérable, isoler ; solliciter seulement si une action réelle (p. ex. renouveler un accès) est nécessaire. |
| Granola sans transcription / document incomplet | Distinguer recherche exécutée, accès indisponible, capture inconnue, retard ou document partiel. Rechercher dans la fenêtre autorisée ; à son terme, secours hors séance ou attente selon politique. Demander original si nécessaire et disponible ; ne pas inférer annulation ni fabriquer un texte. |
| Rattachement avec deux modules candidats | Vérifications IM2 dans périmètre autorisé ; si ambiguïté résiduelle, présenter candidats et éléments discriminants ; attente sans génération dépendante. |
| Référence citée non retrouvée / divergence | D019 : préserver parole claire, attribution et statut documentaire exact ; aucune sollicitation pour le seul manque bibliographique ou la seule divergence. |
| Ajout IA non étayé | Isoler ajout et dépendants, PU2 si séparabilité qualifiée ; recherche/reprise autorisées seulement si utiles ; aucune validation humaine de convenance ni demande de confirmer une citation inventée. |
| Ambiguïté sur une condition substantielle | Suspendre résultats dépendants ; préserver original ; si le propriétaire détient l'élément de capture manquant, proposer de le fournir ou confirmer ce qu'il a effectivement entendu ; sinon abstention et isolement. Pas de choix religieux dicté par l'agent. |
| Sortie malformée ou contrôle non exécuté | Refuser la sortie, reprise ciblée si autorisée ; ne pas marquer vide/exact/prêt. A-21/22. |
| Accès retiré, budget atteint, résultat API incertain | Suspendre actions affectées ; ne pas contourner droits, changer fournisseur, dépasser plafond ou répéter un appel dont l'exécution/facturation reste inconnue. Vérifier état réel si possible ; décision humaine uniquement si un choix utile et autorisé est nécessaire. |
| Résultat tardif, édition concurrente, nouvelle version | Rattacher au job et à sa version, ne pas écraser saisie ou version courante. Conserver proposition/résultat et requalifier ; demander arbitrage si conflit irréductible. |
| Intégrité menacée ou tentative d'accès non autorisé | Interrompre les opérations affectées, préserver données et preuves selon droits ; ne pas supprimer, élargir permissions ou relancer automatiquement. Procédure de sécurité E.5/T03 ; intervention habilitée si nécessaire. |
| Problème sur une demande K3/R3 | Retour et reprise de cette demande volontaire distincte ; pas de déclenchement du pipeline ordinaire ni dépense implicite à la reconnexion. |

## 4. Reprise, décision et conservation

Le backend demeure responsable de l'état durable et des travaux en cours même sans Dot. Une reprise doit identifier précisément la séance, le job logique, ses entrées/version, les étapes achevées, le résultat contrôlé, l'état de la demande externe et les effets déjà enregistrés. Relancer seulement les opérations nécessaires, sous politique autorisée, en vérifiant les droits, la version, les dépendances et la limite de dépenses à chaque action. Reprendre après coupure sans recopier l'original ni doubler les résultats. En cas d'incertitude sur une exécution/facturation externe, rapprocher les éléments disponibles avant une nouvelle demande ; si impossible, conserver état incertain et bloquer la répétition aveugle. Ne pas promettre exactement une facturation côté fournisseur avant preuve. T04/T09 doivent qualifier idempotence, concurrence, plafonds, délais, délais de réconciliation et tentatives. Pas de nouveau nombre de tentatives ou fréquence fixé.

Une décision humaine est liée à une exception stable et à l'état/version effectivement présenté ; dédupliquer les sollicitations et actions, invalider une proposition obsolète, recontrôler le contexte après délai ou changement. Offrir report, abstention et voie de secours lorsque pertinentes. Fermer une alerte ne résout pas la cause et n'autorise aucune publication non admissible. Conserver historique, motif, preuves, décision, autorité, date, effets et résultat réel ; ne pas transformer une validation administrative en vérification religieuse. Une correction utilisateur ne remplace jamais l'original et une relance ne doit pas effacer l'historique ou les observations de révision. Si un conflit affecte une lecture/saisie en cours, ne pas la remplacer ; présenter les options et versions sans perte. Une annulation arrête les opérations encore annulables selon droits, sans prétendre annuler les effets déjà réalisés. Une action nécessitant permission ou budget nouveau reste explicitement autorisée et confirmée par le propriétaire ; aucune suppression, modification de politique ou mise en service implicite.

## 5. Q-E04 — Assistance à l'arbitrage des véritables exceptions (comparaison historique ; AR2 retenu D048)

Les deux options préservent les trois conduites, reprise autonome sous limites, isolement PU2, sollicitation uniquement nécessaire, preuve, choix et abstention. L'arbitrage porte sur la présentation d'une proposition de résolution lorsqu'une décision humaine est réellement requise ; pas sur la délégation doctrinale, l'activation d'un budget ou le canal de notification.

| Option | Comportement | Bénéfice / limite |
|---|---|---|
| AR1 — Arbitrage factuel | Exposer motif, preuves disponibles, incertitudes, options et conséquences sans recommander d'option. Le propriétaire choisit. | Neutralité maximale ; plus d'effort d'analyse lors de chaque exception. |
| AR2 — Arbitrage assisté avec proposition de résolution (recommandation) | Même dossier factuel, et lorsque les éléments le permettent, recommandation argumentée et révisable portant sur l'action opérationnelle (rattachement, reprise, maintien de l'isolement, secours). Indiquer pourquoi, les limites et alternatives, sans présélection engageante ni exécution avant décision. Si les preuves sont insuffisantes ou le choix religieux substantiel, s'abstenir de recommander et conserver AR1. | Moins de charge administrative, décision rapide et intelligible ; risque de biais d'automatisation, à réduire par preuves visibles, incertitude et confirmation explicite. |

Exemple fictif : deux séances candidates dans un module autorisé, l'une partage un intitulé et une date, l'autre reste possible en raison d'un report non confirmé. AR1 présente les deux ; AR2 peut proposer la première comme piste opérationnelle, avec motif et contradiction, si les éléments le justifient, et ne rattache rien avant choix. Si aucun indice ne distingue les deux, AR2 reste factuel. Autre exemple : deux restitutions possibles d'une condition religieuse mal captée ; ni AR1 ni AR2 ne tranche le fond. Le propriétaire peut apporter une information de capture réellement connue ou conserver l'isolement. Si l'accès est retiré, aucune option ne contourne le droit ; une proposition peut indiquer la démarche de réautorisation ou l'usage des autres supports, sans modifier la permission.

AR2 recommandée au regard de D005–D007/D018, B-A22/24/25 et UX-09, non actée. L'aide du Dot à une décision opérationnelle n'est pas une nouvelle génération doctrinale ni un mandat général ; les générations du pipeline restent exclusivement Claude selon D008. Aucun bouton, disposition, seuil, nombre de relances, coût ou notification décidé. **Q-E04 (arbitrage historique, résolu par D048) : AR1 — Arbitrage factuel, ou AR2 — Arbitrage assisté avec proposition de résolution ?**

## 6. États et contrôles futurs

| ID | Situation | Comportement proposé |
|---|---|---|
| EXC-01 | Anomalie détectée | Identifier objet/version, cause observée ou inconnue, effets et contrôles nécessaires ; état durable. |
| EXC-02 | Reprise autonome autorisée | Reprise ciblée, contrôle des droits/limites, journal et résultat réel. |
| EXC-03 | Reprise interrompue, résultat ou facturation inconnus | Réconciliation, aucune répétition aveugle ; attente/isolement si nécessaire. |
| EXC-04 | Partie isolable | PU2 contrôlée ; conserver la limite et les dépendants, autres supports accessibles. |
| EXC-05 | Exception non actionnable | Isoler et journaliser ; aucun arbitrage artificiel ni fausse résolution. |
| EXC-06 | Décision nécessaire | Dossier factuel avec preuves, choix et conséquences, AR2 si justifié, AR1 repli ; pas de validation forcée. |
| EXC-07 | Report, abstention ou refus | Maintenir état et autres supports ; respecter choix, pas de relance insistante ni publication automatique. |
| EXC-08 | Autorisation retirée, budget atteint ou intégrité menacée | Suspendre périmètre affecté, protéger données, intervention habilitée si utile. |
| EXC-09 | Décision reçue / devenue obsolète | Revalider identité, version, droits et dépendances avant exécution ; pas de double effet. |
| EXC-10 | Reprise ciblée après arbitrage | Contrôles E.3, publication seulement admissible, trace des effets et coûts disponibles. |
| EXC-11 | Conflit, arrivée tardive ou correction | Versions et brouillons préservés, pas d'écrasement, intervention si irréductible. |
| EXC-12 | Résolution confirmée / échec persistant / secours | État factuel, historique et disponibilité distincts, reprise manuelle autorisée sans doublon si besoin. |

Contrôles à qualifier : pannes/droits/budget et résultat externe incertain, répétition et limite atteinte, échec après import, source absente ou non retrouvée, faux zéro/exact, correction de version, conflit et arrivée tardive, publication PU2 et condition indispensable, absence d'action utile, regroupement des sollicitations et idempotence des décisions, report/abstention, sécurité, retour au cours, secours hors ligne et retour à l'original. P01 A-13/14/16/17/21–25, D016, EX-01/05–08/12/15–22/24, T01–T09 selon périmètre, P09/P12 et CR2. Aucune recette réelle, aucun test exécuté. E.5 engagé pour définir visibilité, centre de contrôle, notification, permissions et coûts ; E.6 consolidera E avant clôture F/P03. Aucun code, accès privé, appel Claude, dépense ou déploiement.

## 7. Q-E04 actée — Arbitrage assisté avec proposition de résolution (D048, 12 décembre 2026)

Le propriétaire retient AR2 ; AR1 reste le repli factuel lorsque les preuves sont insuffisantes ou qu'un choix religieux substantiel est en jeu. Pour une véritable intervention nécessaire E.4, présenter objet/version, motif, preuves disponibles et limites, alternatives et conséquences. Recommander une action opérationnelle uniquement si justifiable, sans présélection engageante, sans inventer de preuve ni choisir un avis religieux. L'étudiant conserve la décision finale, avec report, refus ou abstention. Aucun rattachement incertain, relance payante hors limites, changement de permission, suppression ni modification doctrinale exécutés par cette seule proposition.

Après décision explicite, revalider état, version, droits, dépendances et limites ; si obsolète, requalifier au lieu d'exécuter. Préserver original, historique, brouillons et observations, éviter double effet et répétition aveugle ; contrôles E.3/PU2 avant publication. Aucune sollicitation de routine ni pour référence absente seule ; les conduites de résolution autonome, isolement et intervention restent à qualifier selon § 2–4 et EXC-01–12. Aucun choix de nombre de retries, délai, coût, notification, canal ou technologie.

E.4 livré pour consolidation E.6 ; [E.5 supervision et contrôle](P03-E5-SUPERVISION-CONTROLE.md) engagé, Q-E05 ouverte. Aucun code, test, accès privé, appel Claude, dépense ni déploiement.
