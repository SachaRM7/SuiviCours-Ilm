# P03-E.2 — Production autonome des supports et dépendances

12 décembre 2026. **Livré pour consolidation — Q-E02 actée (AU2/D046, 12 décembre 2026).** D044 valide P03-D ; D045/IM2 actée pour E.1. [Plan E](P03-E-PLAN.md), [import et rattachement](P03-E1-IMPORT-RATTACHEMENT.md), [pipeline cible](../03-PIPELINE.md) étapes 4–9. Ce document décrit l'expérience cible et les frontières de traitement, pas une architecture, un prompt définitif, une quantité de supports, un coût ni une implémentation.

## 1. Objectif et preuves documentaires

B-A06–10/13–16/20–25/27/30/31, EX-02/05/06/07/08/11/14/15/17–22 ; UX-01/04–07/09/10. D005/D008/D009/D010/D018/D019 : étude prioritaire, Claude API seul fournisseur cible de génération, visuels par code, provenance, publication partielle contrôlée. D030/S1, D031/L1, D032/A1, D033/K3 facultatif, D036/U3, D039/F2, D040/G2, D041/R3, D042/P2 et D043/I2 maintenues. [P03-C](P03-C-CONSOLIDATION.md) PC-04/07/09/14/18, [P03-D](P03-D-CONSOLIDATION.md), [D.1](P03-D1-FORMATS-EXERCICES.md).

L'audit P01 a documenté les supports historiques et la boucle de traitement existante ; ne pas les supprimer sur la base de cette conception. [P01-A.1](../audit/P01-A1-COMPLEMENT.md) : A-21 (zéro référence vs sortie malformée), A-22 (statuts transformés en exact), A-23 (rejeu en VM), A-25 (dérivés non requalifiés après modification/restauration), A-14 (historique écrasé). Ces défauts et risques restent ouverts D016 ; leurs reproductions isolées ne prouvent pas le fonctionnement de Claude, Granola, Kutub/Qaf ou des tâches réelles. Aucun nouvel essai ni accès privé.

## 2. Contrat commun : socle fidèle puis dérivés contextualisés

L'import autorisé et intégral, l'identité de séance et la version de l'original constituent les prérequis communs. L'original reste préservé même si les traitements échouent ; ne jamais corriger en place ni transformer une reformulation en verbatim. Le socle éditorial restitue l'intégralité des enseignements intelligibles, avec nuances, conditions, exceptions, avis et attribution ; un résumé ne remplace jamais le cours complet. Les ambiguïtés réelles sont isolées ; ne pas combler une lacune par une supposition. Les éléments ajoutés sont distingués du cours et étayés selon D019/E.3. Le catalogue des connaissances est un repère de couverture et de liens, pas un découpage arbitraire ou un graphe religieux imposé.

| Famille de résultat | Intention / déclencheur proposé | Dépendance et garde-fou |
|---|---|---|
| Original et transcription corrigée | Archive source et restitution fidèle lisible | Original immuable ; correction traçable, passages ambigus identifiés ; ne pas faire passer une correction pour original exact. |
| Cours complet structuré | Compréhension détaillée, étude longue, retour au passage | Couverture des enseignements et de leurs nuances ; structure sans perte ni troncature silencieuse ; pas de synthèse substituée. |
| Synthèse et fiche de révision | Vue condensée, préparation puis mémorisation | Distinguer intentions et recouvrements ; sélectionner la forme utile, ne pas éliminer une capacité historique ni fabriquer un contenu redondant. |
| Connaissances et vocabulaire FR/AR | Notions, termes, occurrences et relations utiles | Graphie, sens, contexte et variantes ; aucune fusion automatique d'homonymes, ni import arbitraire dans le Carnet personnel. |
| Références et compléments documentaires | Préserver les références citées et étayer les ajouts utiles | Recherche via sources autorisées, preuve consultée pour vérification ; aucune obligation de référence externe pour une parole claire (D019). |
| Visuels | Fiches visuelles, tableaux, frises, cartes mentales et diagrammes selon pertinence | Relations réellement établies, renderer contrôlé par code D009/T06, FR/AR, alternative textuelle, export ; pas de décor ou diagramme inventé. |
| Exercices et étude guidée | F2 et G2 : activités adaptées, blocs de connaissances cohérents | Choix selon intention et admissibilité, huit familles cibles sans quota ; critères de réponse préparés et retour à la source ; aucun score religieux. |

Ces familles ne sont pas un manifeste fixe de fichiers à générer par séance. L'étendue exacte, la distinction synthèse/fiche, la taxonomie visuelle, les formats et gabarits restent à qualifier en T04/T06/T07 et phases design ; préserver les résultats historiques. La couverture des connaissances est contrôlée par rapport à l'original, non par nombre d'artefacts. Un résultat vide doit être justifié et distinct d'une sortie malformée, d'une tâche non exécutée ou d'un échec.

## 3. Dépendances fonctionnelles (propositions)

- Réception complète et rattachement IM2 → correction fidèle versionnée et inventaire des passages/ambiguïtés → structuration du cours et des connaissances → choix contextualisé des dérivés (synthèse/fiche, vocabulaire, visuels, exercices, guidage) → contrôles et mise à disposition des résultats admissibles. Cette description n'impose ni exécution séquentielle stricte ni graphe technique.
- Recherche documentaire complémentaire lorsqu'utile et autorisée : elle peut se dérouler indépendamment des dérivés fidèles au cours. Un élément dépendant d'une citation exacte, d'une attribution externe ou d'un ajout religieux doit attendre ses preuves ; les autres ne sont pas bloqués par une référence absente/non retrouvée. E.3 précisera les critères de publication.
- Chaque résultat relie original/version, passages/connaissances, entrées effectivement utilisées, prompt/modèle et sources applicables. Une édition, restauration ou nouvelle version requalifie les dérivés substantiellement affectés ; préserver les résultats précédents et observations pédagogiques, ne pas relancer tout le cours sans nécessité.
- D009 : Claude produit la structure et le contenu du visuel selon contrat ; moteur de rendu contrôlé. Pas d'exécution arbitraire de code généré ; tester graphies, bidi, absence de troncature, alternatives et formats. Un défaut de rendu ne rend pas les autres supports inadmissibles.
- Le backend conserve l'état durable des jobs, les résultats validés, les coûts et les dépendances ; reprise indépendante du Dot, déduplication et contrôle des limites autorisées. Aucun appel effectivement autorisé par cette conception. T04/T09 doivent qualifier limite, timeout, résultat tardif, interruption, contrat fournisseur, ambiguïté de facturation et stratégie de reprise ; ne pas promettre exactement une facturation côté fournisseur si elle ne peut être démontrée.
- K3 et R3 restent des demandes volontaires distinctes. K2, ouverture d'un support déjà produit, recherche locale, auto-évaluation et synchronisation ne déclenchent pas une génération payante implicite ; U3 seulement pour ressources et correction compatibles. P2 et I2 exploitent les observations pédagogiques, pas la simple quantité de supports.

## 4. Q-E02 — Jusqu'où produire automatiquement les dérivés ? (comparaison historique ; AU2 retenu D046)

Les deux options préparent automatiquement un socle réellement exploitable et les supports ordinaires d'étude/révision pertinents, sans étape manuelle routinière. Elles préservent les huit familles F2, les formats historiques, G2, le libre accès et D018/D019. L'arbitrage porte sur le déclenchement des variantes ou supports complémentaires justifiés, pas sur le nombre de formats disponibles ni sur le contrôle religieux.

| Option | Politique de production | Bénéfice / limite |
|---|---|---|
| AU1 — Socle et supports prioritaires automatiques, compléments à la demande | Produire automatiquement les résultats essentiels et les dérivés prioritaires pertinents ; réserver les compléments utiles mais non prioritaires (p. ex. représentation alternative, fiche thématique transversale, approfondissement pédagogique supplémentaire) à une demande explicite. | Contrôle du volume et des coûts ; un support pertinent peut rester absent jusqu'à ce que l'étudiant le demande. |
| AU2 — Production proactive contextualisée (recommandation) | Produire automatiquement le socle et l'ensemble des dérivés jugés réellement utiles pour l'étude de la séance selon ses connaissances, ses intentions pédagogiques et les limites autorisées. Inclure les compléments justifiés sans sollicitation routinière. Écarter les formats sans bénéfice distinct ; conserver demandes volontaires K3/R3 et demandes exceptionnelles de complément/régénération. | Expérience prête à étudier, y compris les visuels/exercices variés ; exige sélection et couverture explicables, limites de coût, contrôle de redondance et reprise ciblée. |

Exemples fictifs :
- Une séance courte expose une distinction simple et quelques termes : socle, synthèse/fiche selon intention, vocabulaire et exercices pertinents ; aucun diagramme complexe artificiel dans les deux options.
- Une séance dense comporte plusieurs classifications, relations et étapes clairement enseignées : socle complet, tableaux, schéma ou frise si structure établie, exercices F2 et guidage contextualisé. AU1 peut réserver une seconde représentation complémentaire à la demande ; AU2 la prépare si elle apporte un bénéfice distinct, dans les limites autorisées.
- Une recherche externe indisponible ne bloque pas la synthèse, le cours et les exercices fidèles indépendants ; le complément dépendant de la preuve est isolé dans les deux options. Un plafond atteint laisse une tâche explicitement différée et les supports admissibles accessibles ; ni dépassement implicite ni fausse absence pédagogique.
- Une nouvelle demande K3 ou une correction R3 reste volontaire dans les deux options. Ne pas anticiper des fiches personnelles ou analyser les réponses de l'étudiant sans demande.

AU2 est recommandée au regard de D005–D008, B-A13/14/16 et Q-A01 ; elle reste une hypothèse non actée. L'autonomie n'implique pas production exhaustive de chaque format, quantité minimale, génération sans contrôle ni budget illimité. Les règles de sélection et les limites seront qualifiées dans T04/T06/T07/T09 et E.5 ; aucune dépense autorisée par cet arbitrage. **Q-E02 (arbitrage historique, résolu par D046) : AU1 — Socle et supports prioritaires automatiques, compléments à la demande, ou AU2 — Production proactive contextualisée ?**

## 5. États et contrôles futurs

| ID | Situation | Comportement proposé |
|---|---|---|
| GP-01 | Original importé/rattaché et admissible au traitement | File durable sous politique autorisée, référence de version. |
| GP-02 | Correction et structuration en cours | État réel, accès à l'original selon droits, aucun faux pourcentage. |
| GP-03 | Ambiguïté substantielle sur un passage | Isoler passage/dérivés concernés, autres résultats indépendants possibles. |
| GP-04 | Dérivé pertinent sélectionné | Motif, intention, dépendances et version ; contrôle avant publication. |
| GP-05 | Format non pertinent / absence réelle de contenu | Motif distingué d'un échec, pas d'artefact vide fabriqué ni obligation de relance. |
| GP-06 | Dépendance documentaire ou ressource en attente | Identifier dépendance réelle, continuer les travaux indépendants ; D019. |
| GP-07 | Sortie malformée, tronquée ou rendu défectueux | Non admissible jusqu'à contrôle/reprise ciblée ; préserver résultat et cause, pas de faux zéro. |
| GP-08 | Interruption, erreur transitoire, réponse tardive | Reprise durable, rattachement au job/version, limites et absence de doublons à qualifier. |
| GP-09 | Budget/droits insuffisants | Suspendre seulement les opérations affectées, état explicite et accès aux supports admissibles. E.4/E.5. |
| GP-10 | Supports contrôlés disponibles / partiels | Publication D018/D019, accès S1/H2, sans attendre tout le lot ni remplacer une lecture en cours. E.3. |
| GP-11 | Entrée corrigée ou nouvelle version | Préserver ancien résultat et requalifier uniquement dérivés dépendants ; pas de relance massive implicite. |
| GP-12 | Demande volontaire K3/R3 ou complément | Flux distinct avec périmètre, coûts/droits et conservation contrôlés, aucune exécution implicite hors ligne. |

Contrôles à qualifier : couverture source/enseignement sans perte de nuances, cours long/pagination/troncature, sortie vide vs invalide A-21/A-22, pertinence et redondance, support FR/AR, preuve absente vs ajout non admissible, erreur d'un rendu, changement/restauration source A-25, reprise après interruption/double envoi A-23, budget et refus de droits, absence de génération à simple ouverture/reconnexion, maintien des versions et des acquis. EX-02/05/06/07/08/11/14/15/17–22, D016, T01/T04/T05/T06/T07/T08/T09, P09/P12. Aucun test exécuté, aucun modèle, quota, coût ou durée arrêtés. E.3 engagé ; voir § 6. E.4–E.6 à faire. P03-F reste pré-cadré en parallèle, réconciliation obligatoire avant clôture.

## 6. Q-E02 actée — Production proactive contextualisée (D046, 12 décembre 2026)

Le propriétaire retient AU2 ; AU1 reste alternative historique non retenue comme organisation générale. Produire automatiquement, après import/rattachement autorisés, le socle fidèle couvrant les enseignements intelligibles et les dérivés dont l'utilité pédagogique est réellement justifiée, y compris les compléments pertinents. Ne pas obliger l'étudiant à demander les formats utiles, mais ne pas fabriquer un format, une relation, une citation ou un nombre d'exercices pour remplir un quota. Distinguer couverture des connaissances et quantité de supports ; compléter sans perte de nuances, ni redondance sans bénéfice distinct. Les demandes spécifiques de complément et de reprise ciblée restent possibles. D033/K3 et D041/R3 sont volontaires et distinctes, aucun appel implicite à l'ouverture, l'auto-évaluation ou la reconnexion.

AU2 ne constitue ni une autorisation de dépenses, ni un choix de modèle, d'architecture, de volume, de rendu, de quota ou de mécanisme de sélection. Les limites autorisées, état différé faute de ressources/droits, coûts et contrôles restent à qualifier E.4/E.5/T04/T05/T06/T07/T09. GP-01–12 maintenus, D016, D018/D019, IM2, F2, G2, P2, I2 et U3 maintenus ; aucune relance globale implicite ni fausse publication complète. La publication contrôlée demeure indépendante du déclenchement de production.

E.2 livré pour consolidation E.6 ; [E.3 admissibilité et publication](P03-E3-ADMISSIBILITE-PUBLICATION.md) engagé, Q-E03 ouverte. Aucun code, test, accès privé, appel Claude, dépense ni déploiement.
