# 03 — Architecture et pipeline autonomes (cible)

Statut : principes actés ; architecture détaillée proposée, non implémentée. Aucun accès de production nouveau n'a été testé.

## Responsabilités

| Composant | Rôle |
|---|---|
| Granola | Capturer et fournir la transcription originale et les métadonnées nécessaires. |
| Agent personnel / Dot | Détecter une séance, l'identifier, orchestrer via MCP, surveiller et signaler les anomalies. |
| Serveur MCP App Ilm | Fournir des outils métier authentifiés et limités ; ne pas exposer les accès bruts à la base. |
| Backend | Persister, mettre en file, reprendre, contrôler les traitements, gérer les erreurs et coûts. |
| Claude API | Fournisseur unique des générations IA du pipeline documentaire. Modèle configurable par étape. |
| Kutub / Qaf | Recherche documentaire et références, sous réserve d'accès et de droits effectifs. |
| Moteur graphique | Rendu déterministe, lisible et exportable des supports conçus par Claude. |
| Application | Consulter, étudier, réviser, afficher l'activité et les exceptions. |

L'orchestrateur ne doit pas être indispensable à chaque opération déjà déclenchée : les tâches backend doivent être durables et reprises indépendamment d'une conversation.

## Flux cible

1. Détection d'une transcription disponible. Fenêtres de surveillance et calendrier configurables côté privé ; arrêter la recherche de la séance une fois importée. Vérifier la compatibilité effective du Dot et du MCP.
2. Import du texte intégral, métadonnées utiles, provenance et identifiant externe ; association à un professeur/module/séance existants ; IM2/D045 : créer une séance unique dans un module existant si aucune fiche ne correspond et que la source, l'identité, l'absence de doublon et la politique privée autorisent la création. Aucune création automatique de professeur/module. En cas d'ambiguïté, mise en attente plutôt que mauvais classement. Voir [E.1 § 4](design/P03-E1-IMPORT-RATTACHEMENT.md#4-q-e01-actée--rattachement-et-création-contextuelle-contrôlée-d045-12-décembre-2026).
3. Déduplication idempotente et conservation immuable de l'original. Enregistrement de l'événement d'import et lancement durable du pipeline.
4. Correction fidèle Claude : ne pas inventer, ne pas modifier le sens, préserver la distinction entre interventions et signaler les véritables ambiguïtés de transcription ou d'attribution. Ne pas traiter une absence de référence externe comme une incertitude de transcription ou un défaut de l'enseignement (D019).
5. Structuration, synthèse et extraction des concepts/termes ; résultats structurés validés par schéma.
6. Recherche documentaire complémentaire via outils autorisés ; traçabilité des passages, citations, statut de vérification et choix de présentation. Distinguer enseignement fidèlement restitué, citation attribuée au professeur, référence externe effectivement consultée et enrichissement IA. Distinguer texte exact, paraphrase, allusion, référence non précisée et référence recherchée non retrouvée. Une référence non retrouvée ne bloque pas la restitution fidèle de l'enseignement (D019).
7. AU2/D046 : production proactive contextualisée du socle et des dérivés réellement utiles, compléments justifiés inclus, dans les limites autorisées, sans quota ni redondance. K3/R3 volontaires et distincts ; voir [E.2 § 6](design/P03-E2-PRODUCTION-SUPPORTS.md#6-q-e02-actée--production-proactive-contextualisée-d046-12-décembre-2026). Génération des fiches, exercices, cartes et vocabulaire à partir de l'enseignement fidèlement restitué, même si sa référence bibliographique n'est pas précisée ou retrouvée. Ne pas propager une référence incertaine comme vérifiée, une ambiguïté réelle comme une réponse certaine, ni un ajout IA insuffisamment étayé comme une parole du professeur. Les dépendances et états d'obsolescence actuels sont à préserver ou migrer explicitement (D019).
8. Claude conçoit les supports visuels selon des contrats structurés ; rendu serveur/client contrôlé via le design system.
9. Contrôle qualité (schémas, intégrité des sources, couverture, absence de troncature, rendu FR/AR) et publication partielle contrôlée (D018/D019/PU2-D047) : supports entiers admissibles ou versions partielles cohérentes dont la séparabilité est contrôlée, sans perte de sens, d'attribution, de condition, d'exception ni de contexte indispensable ; limites explicites et historique préservé. Isoler les éléments incertains et dérivés affectés sans altérer l'original. Voir [E.3 § 7](design/P03-E3-ADMISSIBILITE-PUBLICATION.md#7-q-e03-actée--publication-par-support-ou-partie-cohérente-contrôlée-d047-12-décembre-2026).
10. Disponibilité visible et journal consultable ; solliciter l'étudiant uniquement pour les exceptions nécessitant réellement une intervention humaine (D018). Les conduites de résolution autonome, isolement contrôlé et intervention nécessaire sont instruites en [E.4](design/P03-E4-EXCEPTIONS-REPRISES.md) (AR2/D048 actée) : proposition opérationnelle argumentée lorsque justifiée, abstention si preuves insuffisantes ou choix religieux substantiel, confirmation explicite et revalidation avant exécution. [E.5](design/P03-E5-SUPERVISION-CONTROLE.md) : NO2/D049 actée, information proactive facultative après activation, regroupée selon changement significatif et moments/canaux autorisés, distincte des sollicitations actionnables ; pas de notification technique de routine, confidentialité et repli interne. Droits, budget, canaux et mécanismes restent à qualifier et autoriser. [E.6 référence consolidée](design/P03-E-CONSOLIDATION.md) validée avec P03-E (D050) ; aucune activation ni autorisation nouvelle.

## Architecture technique proposée

Préserver Firebase au départ. Remplacer progressivement les fournisseurs de génération actuels par Claude derrière un adaptateur serveur. Ne pas exposer de clé API au navigateur. Définir les contrats des sorties, la version des prompts, le modèle utilisé, le coût estimé/réel, le statut et les références de chaque exécution.

Conserver l'original et les versions ; lier chaque artefact à sa séance, à ses entrées, à la version des prompts et aux sources. Une régénération ne doit pas écraser les résultats encore lisibles. Invalider les dérivés obsolètes et proposer leur recalcul contrôlé. Prévoir une migration non destructive et des tests de compatibilité des données historiques.

Modéliser les transitions : détecté → importé → en file → en traitement → contrôle → prêt, ou exception/reprise. Le principe de publication partielle contrôlée est acté (D018) : supports admissibles publiés, incertitudes isolées, avertissement uniquement si intervention nécessaire. Les libellés, granularité, critères d'admissibilité et règles exactes de dépendance, d'isolement, de requalification et d'alerte restent à définir et vérifier en P03-E/T04/T05/T06/T07/T09. Une dépendance substantielle non qualifiée (transcription réellement ambiguë, attribution incertaine, ajout externe non étayé ou référence précise indispensable à la conclusion générée) ne permet pas de publier le dérivé concerné comme fiable ; conserver l'original et les traces. Une référence bibliographique absente ou non retrouvée n'est pas en elle-même une dépendance bloquante d'un dérivé fidèle au cours (D019). Si aucun support n'est admissible, la publication reste suspendue. Voir [Q-A06 et scénarios](design/P03-A-BESOINS-USAGES.md#86-publication-partielle-contrôlée-et-intervention-exceptionnelle--q-a06-confirmée). Limiter les relances, gérer les quotas, timeouts, erreurs réseau et reprise après interruption ; empêcher la double facturation ou duplication lors d'un retry via identifiants de job et verrous adaptés. Définir des plafonds de dépenses et un suivi des coûts.

## Règle de confiance pédagogique et vérification documentaire (D019)

Le professeur choisi par le propriétaire constitue la référence d'enseignement du cours. Le rôle de Claude est de restituer, structurer et faciliter l'étude de cet enseignement, non de l'arbitrer doctrinalement ou de le remplacer par ses propres connaissances. Cette confiance pédagogique n'est pas une vérification bibliographique indépendante.

Distinguer au minimum trois dimensions conceptuelles (sans imposer un schéma technique à ce stade) :
- Fidélité au cours : passage clairement attribué et intelligible, ou ambiguïté effective de transcription/attribution. Ne pas reconstruire une parole inaudible ni présenter une paraphrase comme citation verbatim.
- Provenance du contenu : enseignement du professeur, reformulation fidèle, citation attribuée par lui, ou apport extérieur distinct de l'IA.
- État documentaire : référence non précisée, citée mais non contrôlée, recherchée non retrouvée, ou effectivement vérifiée avec preuve consultée ; divergence documentaire à examiner sans la confondre avec une erreur du professeur.

| Cas | Règle produit |
|---|---|
| Explication ou avis clairement enseigné, sans référence explicite | Restituer normalement ; générer des supports et exercices fidèles au cours. Aucune alerte ni blocage fondé uniquement sur l'absence de source bibliographique. |
| Citation ou référence évoquée par le professeur, non retrouvée ou non consultée | Conserver fidèlement l'attribution et les paroles ; recherche complémentaire si autorisée. Ne pas affirmer l'exactitude textuelle externe, l'authenticité ou une localisation non établies. Ne pas bloquer les dérivés fondés sur l'enseignement seul. |
| Référence externe précise nécessaire à une affirmation ajoutée | Vérifier réellement la source ; si ce contrôle échoue, isoler l'ajout ou le dérivé qui dépend de cette affirmation, pas l'enseignement indépendant. |
| Enrichissement IA | Séparer et étayer les informations religieuses ajoutées ; ne pas inventer de références ni attribuer l'ajout au professeur. |
| Transcription, langue ou attribution réellement ambiguë | Conserver l'original et signaler la difficulté de capture ; isoler les reformulations/exercices qui exigent un sens non établi ; solliciter seulement si une intervention est utile et nécessaire. |
| Divergence d'avis ou difficulté documentaire réellement constatée | Préserver l'avis enseigné et son contexte ; ne pas le remplacer, le déclarer faux ou déclencher une exception du seul fait d'une divergence. Une difficulté factuelle précise peut être documentée séparément avec preuves et sans réécriture silencieuse. |

Pour les exercices, le passage du cours est une source de provenance recevable pour une question portant sur ce que le professeur enseigne. Une question exigeant une attribution externe exacte, un texte verbatim extérieur ou une qualification d'authenticité doit disposer des preuves correspondantes. Une absence de citation externe n'empêche ni fiche ni révision fidèle. Les règles fonctionnelles et la granularité de publication sont instruites en [E.3](design/P03-E3-ADMISSIBILITE-PUBLICATION.md) (PU2/D047 actée) ; les preuves, tests de fidélité et qualifications techniques restent à instruire en T04/T05/T06/T07/T09 ; aucun accès, modèle, seuil, mécanisme d'alerte ou contrôle automatisé n'est validé techniquement par D019.

## Répertoire pédagogique contextualisé (D039 — cible à qualifier)

Q-D01 : F2 retenu, huit familles FE-01–08 décrites dans [D.1 § 7](design/P03-D1-FORMATS-EXERCICES.md#7-q-d01-actée--répertoire-complet-et-contextualisé-d039-11-décembre-2026). Les formats sont sélectionnés selon l'intention et la nature des connaissances admissibles, sans quota ni production systématique de toutes les familles. Préserver énoncé, réponse/critères, variantes, explication, contexte, provenance et version ; D018/D019 s'appliquent aux items et dérivés concernés. Ne pas inventer d'avis, de citation ou d'application religieuse non établie. D036 : correction et ressources locales qualifiées pour les activités hors ligne, aucune IA distante simulée. Contrats, contrôles, coûts et qualification indépendante des familles à instruire en P03-D/E/T04/T05/T06/T07/T08/T09 ; aucun modèle, appel, budget ni ordre de livraison technique décidé.

## Correction hybride et assistance pédagogique à la demande (D041 — cible à qualifier)

Q-D03 : R3 retenu. Voir [D.3 § 8](design/P03-D3-CORRECTION-FEEDBACK.md#8-q-d03-actée--correction-hybride-avec-assistance-à-la-demande-d041-11-décembre-2026). Les exercices F2 doivent disposer de réponses, variantes, critères et explications préparés lorsque pertinents. La correction déterministe et la comparaison/auto-évaluation ne nécessitent pas d'appel IA pendant la révision. L'assistance sémantique Claude est une capacité distincte et facultative, déclenchée uniquement sur demande explicite, à partir de la réponse et des passages/critères versionnés autorisés. Elle doit expliquer concordances et écarts, préserver nuances et attribution, s'abstenir si non évaluable ; D018/D019 s'appliquent, sans arbitrage doctrinal ni citation inventée. Conserver réponse, méthode, aides, résultat et version ; ne pas écraser les résultats ni doubler les tentatives. U3 : utiliser les modes locaux compatibles, jamais simuler une correction distante ni lancer un appel implicite à la reconnexion. D041 n'autorise aucun appel effectif, transmission de données privées, budget, modèle ou activation. Contrats de droits, coût, déduplication, reprise, contrôles et évaluation de fiabilité à qualifier en P03-E/T04/T07/T08/T09 ; ne pas introduire une validation humaine ordinaire du pipeline des cours.

## Assistance à la création de fiches personnelles (D033 — cible à qualifier)

Q-C04bis : K2 (recueil flexible) avec K3 facultatif, retenus le 11 décembre 2026. Voir [C.4 § 9](design/P03-C4-APPROFONDISSEMENT-CARNET.md#9-q-c04bis-actée--k2-avec-k3-facultatif-d033-11-décembre-2026).

- K2 : conserver des objets et passages existants avec contexte/provenance, organisation et remarques facultatives. Aucun appel de génération pour sauvegarder, ouvrir, classer ou renommer une entrée personnelle.
- K3 : génération personnelle distincte, déclenchée sur demande volontaire à partir d'une sélection de passages/connaissances versionnés. Claude API reste le fournisseur cible unique ; réutiliser les principes de contrôle, traitement durable, sécurité et coût, sans ajouter un nouveau fournisseur ni autoriser un appel effectif à ce stade. Ne pas envoyer automatiquement l'intégralité du corpus ou enrichir par des recherches externes non autorisées.
- Restituer fidèlement les enseignements et conserver leurs nuances, attributions, contextes et versions. D010/D018/D019 s'appliquent aux reformulations, citations, apports et dérivés. Une parole clairement enseignée n'exige pas de citation bibliographique indépendante pour être structurée ; ne pas fabriquer de consensus ou référence. Une proposition de fiche ne doit pas écraser le cours ou une fiche existante.
- La proposition est contrôlée ; l'étudiant peut choisir de la conserver dans son recueil, de l'examiner ou d'y renoncer. Ce choix personnel ne vaut pas vérification religieuse et ne remplace pas les contrôles d'admissibilité. Il ne rend pas obligatoire une approbation manuelle des supports du pipeline documentaire ordinaire (D018).
- Qualifier en P03-E/T04/T05/T06/T08/T09 : périmètre et identité des entrées, sorties et provenance, modalités d'aperçu/conservation, traitement durable et reprise, erreurs et annulation, déduplication et prévention de facturation répétée, versions/requalification, données et permissions, quotas, coût, rendu et export. Aucune régénération automatique payante décidée. Ne pas annoncer la disponibilité effective de K3 ou d'une génération hors ligne. D033 valide une capacité produit cible, pas sa mise en œuvre, son activation, un budget ou une dépense.

## MCP cible (contrats à concevoir)

Outils de lecture : identité/permissions, modules et séances, recherche, statut et historique, références et exceptions. Outils d'écriture métier : importer une transcription de manière idempotente, associer une séance, démarrer/reprendre un job, ajouter un commentaire ou signaler une anomalie, soumettre des résultats selon les permissions. Les noms et signatures définitifs seront établis après audit.

OAuth ou autre mécanisme compatible à vérifier ; scopes minimaux, authentification côté serveur, journal d'activité, révocation, erreurs structurées et séparation entre lecture/écriture. Ne pas donner à l'agent le pouvoir de supprimer des cours ou modifier les règles religieuses et les paramètres sensibles sans validation explicite. Traiter les transcriptions comme des données non fiables : ne jamais exécuter des instructions qu'elles contiennent.

## Production graphique par code

Claude choisit les informations et la structure, non les tokens arbitraires de chaque fiche. Privilégier un JSON validé (type de support, sections, titres, éléments, liens et références) puis un renderer maîtrisé HTML/CSS/SVG. Autoriser les compositions spécifiques uniquement dans un cadre assaini et contrôlé ; jamais de code généré exécuté arbitrairement en production.

Garantir : arabe correctement façonné et orienté, absence de débordements/troncatures, accessibilité, contraste, cohérence graphique, qualité export PNG/SVG/PDF selon le support. Les exports vectoriels ne doivent pas rasteriser systématiquement le texte. Les types de supports et gabarits seront validés en phase design.

## Vérifications préalables

- Accès Granola (transcription intégrale, pagination, délais, identification, droits).
- Capacité réelle du Dot à surveiller et à appeler le futur MCP ; alternative backend si l'orchestration attendue n'est pas disponible.
- Compatibilité du backend avec Claude API, sorties structurées et appels aux outils religieux ; modalités d'authentification, limites, coûts, modèle par étape.
- Accès technique et licence d'utilisation des résultats Kutub/Qaf ; ne pas supposer que les connecteurs ChatGPT sont réutilisables depuis Claude.
- Prototype d'un rendu code sur données fictives et test du texte arabe avant toute décision d'implémentation.
- Politique des données envoyées aux fournisseurs, conservation, consentement et confidentialité des enregistrements.
- Ne considérer aucune référence comme vérifiée sans preuve documentaire ; exceptions isolées et explicites.

## Frontière d'intégration actée D057

Projections de lecture filtrées et commandes engageantes sous autorité serveur (identité/compte, ressource, droits, version, idempotence, budget, publication et écritures personnelles), validation runtime et refus fermé. Pas de double écriture ; pas de CQRS lourd ou stack finale imposés. Requalification PU2 et non-propagation des dérivés inadmissibles sur toutes surfaces. T05-A/T06-A/T07-A autorisés seulement en documentation/fixtures ; B expérimentale validée sans Claude ni services réels. Voir [coordination et cinq mandats D057](missions/D057-COORDINATION-CODEX.md).

## État actif — D058

D058 (12 décembre 2026) : P10-B/T08 locaux validés avec réserves (640484c), T05-A documentaire/expérimental (1eb3c55), T06-A graphique expérimental (5ed3848), T07-A pédagogique expérimental (31c56d9) validés dans leurs limites ; dossier T01-B0 validé (5f66d69), préconditions privées ouvertes, B1–B4 non autorisés. P10-C/T08 local autorisés avec concordance préalable read/2–pu2/1 et ports associés ; préparation documentaire P10-D et qualifications externes autorisée sans accès ni dépense. [Coordination et mandats D058](missions/D058-COORDINATION-CODEX.md). D016 et réserves D055/D057/P09/P11/P12 maintenues. Exécution P10-D, P10-E/F, P11–P13, services réels, fusion, migration et déploiement non autorisés. Exécution nouvelle non constatée.
Les mentions historiques D056/D057 restent traçables ; D058 prévaut pour les seuls périmètres désormais validés ou autorisés.

## État actif — D059

D059 (12 décembre 2026) : P10-C/T08 validés localement avec réserves (d2062b0), dossier documentaire P10-D et qualifications externes validé (da9335c). P10-D/T08 local autorisés avec concordance D.0 préalable ; P-F exclusivement fictif, sans dépense, sous réserve d'une copie licite ultérieure ; qualification locale du contrat Claude sur doubles, aucun appel API ni dépense. [Coordination et mandats D059](missions/D059-COORDINATION-CODEX.md). D016 et réserves D055/D057/D058/P09/P11/P12 maintenues ; T08 global ouvert. P-L, B1–B4, services réels, P10-E/F, P11–P13, fusion, migration et déploiement non autorisés. Exécution nouvelle non constatée.
Les mentions historiques D056–D058 demeurent traçables ; D059 prévaut pour les seuls périmètres validés ou autorisés.

## État actif — D060

D060 (12 décembre 2026) : P10-D/T08 validés localement avec réserves (cebdc43), contrat Claude sur doubles validé (aaca282), résultats fictifs P-F validés (30da320), pilote mis en attente et P-L interdit. P10-E.0 architecture de convergence et préparation locale des adaptateurs autorisés sans connexion réelle ni stack finale ; transport Claude dédié préparé sur doubles uniquement, sans API ni dépense ; établissement des préconditions B0/Granola/MCP autorisé sans accès privé ni ouverture de service. [Coordination et mandats D060](missions/D060-COORDINATION-CODEX.md). D016 et réserves précédentes maintenues, T08 global ouvert. B1–B4, services réels, P10-E connecté/F, P11–P13, T09 connecté, choix majeurs, fusion, migration et déploiement non autorisés. Exécution nouvelle non constatée.
Les mentions historiques D056–D059 demeurent traçables ; D060 prévaut uniquement pour les périmètres validés ou autorisés.
