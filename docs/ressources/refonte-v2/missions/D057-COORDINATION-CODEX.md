# Vague locale D057 — coordination des missions Codex

12 décembre 2026. Accord explicite du propriétaire : P10-A/T08 local validés avec réserves, chaîne B validée expérimentalement ; coexistence temporaire V1/V2 et séparation logique lecture/commandes avec autorité serveur retenues ; P10-B/T08, T05-A/T06-A/T07-A et B0 documentaire autorisés. D016 et D055 restent applicables. Exécution non constatée.

## Règles communes impératives
Lire AGENTS.md et les six documents de pilotage obligatoires sur la dernière tête refonte/v2, D057, plan P10, revue P10-A, D016, référence ATLAS et les références fonctionnelles utiles. Relever les SHA exacts, signaler contradictions et relire avant écriture. Branche isolée par chantier ; ne pas fusionner les branches de laboratoire en bloc ni écraser les docs de pilotage. P10-B reprend v2/ depuis 1718983c5974a70f07432b93b655e912544346dd, en conservant la documentation actuelle ; la chaîne B à 715932469d3ac69b17fc0da39b0a97f777b52eca reste témoin distinct, pas d'intégration frontend B avant P10-D autorisé. Vérifier les workflows avant tout push ; ne jamais pousser main, déclencher Deploy, exposer un service, ouvrir un compte privé, faire un appel facturé, modifier des règles de production, migrer, supprimer ni dépenser. Données fictives uniquement, aucun secret ou contenu privé dans Git. Aucun choix majeur de stack, stockage, bibliothèque définitive, politique pédagogique ou coûts. Claude API reste fournisseur cible unique ; aucun appel réel. Ne pas solliciter un nouvel accord sur le travail déjà autorisé ; arrêter sur arbitrage majeur ou sortie de périmètre.

## Frontière commune
Lecture = projection filtrée par identité/compte, ressource, droits, version et admissibilité PU2, validée à l'exécution ; refus fermé des champs/versions/dépendances invalides. Commande = identité et droits vérifiés côté autorité serveur simulée, préconditions de version, idempotence, résultat explicite, journal expurgé et réconciliation ; pas de double écriture, pas d'autorité de sécurité confiée au client. Les ports et schémas sont versionnés, exemples positifs/négatifs et matrice de compatibilité fournis. Proposer des extensions rétrocompatibles à ilm.read/1 ou version suivante justifiée ; ne pas changer les contrats des autres branches sans coordination. Pas de CQRS lourd imposé. V1 seule production ; deux entrées temporaires, patrimoine unique cible. D013 reste hypothèse ; Python/SQLite témoins.

## Organisation proposée
Trois flux : P10-B/T08 (frontend isolé) ; T05-A/T06-A/T07-A (qualifications indépendantes, livraisons séparées et interfaces partagées documentées) ; B0 (documents seulement). Branches suggérées codex/p10-b-local, codex/t05-a-local, codex/t06-a-local, codex/t07-a-local, codex/t01-b0-doc ; noms adaptables sans collision. T05-A et T06-A/T07-A peuvent avancer en parallèle avec contrats fictifs explicites ; ne pas intégrer leurs moteurs dans le frontend avant P10-C/D autorisé. B0 ne bloque pas P10-B sur fixtures. Chaque mandat ci-dessous contient un prompt autonome à transmettre.
- [P10-B/T08](P10-B-CORPUS-CONTINUITE-CODEX.md)
- [T05-A](T05-A-SOURCES-CODEX.md)
- [T06-A](T06-A-RENDU-CODEX.md)
- [T07-A](T07-A-PEDAGOGIE-CODEX.md)
- [T01-B0](T01-B0-CADRAGE-CODEX.md)

## Livraison commune
Livrer code exécutable lorsqu'autorisé, commandes reproductibles depuis checkout propre, schémas et fixtures synthétiques, matrices exigences/risques/tests, résultats bruts expurgés, écarts, non-testés, dépendances, limites et décisions proposées. Distinguer preuves de défaut, correctif local, validation propriétaire et production. Rapport avec base/branche/SHA, fichiers et instructions de reproduction ; conserver les preuves antérieures. Aucun auto-accord ni fusion ; revue ChatGPT puis décision propriétaire. Les seuils non actés restent propositions. P10-C–F, P11–P13, B1–B4 et services connectés non autorisés.

## Réception

Cinq livraisons D057 reçues : P10-B/T08 `640484c`, T05-A `1eb3c55`, T06-A `5ed3848`, T07-A `31c56d9`, T01-B0 `5f66d69`. [Revue indépendante documentaire](D057-REVUE-INDEPENDANTE.md) favorable à validations limitées avec réserves, accords propriétaire attendus. Concordance `ilm.read/2` / `ilm.pu2/1` à éprouver avant intégration. B0 documentaire livré, préconditions privées inconnues ; B1–B4 interdits. P10-C/D et services réels non autorisés.

## Arbitrage propriétaire — D058

D058 (12 décembre 2026) : P10-B/T08 locaux validés avec réserves (640484c), T05-A documentaire/expérimental (1eb3c55), T06-A graphique expérimental (5ed3848), T07-A pédagogique expérimental (31c56d9) validés dans leurs limites ; dossier T01-B0 validé (5f66d69), préconditions privées ouvertes, B1–B4 non autorisés. P10-C/T08 local autorisés avec concordance préalable read/2–pu2/1 et ports associés ; préparation documentaire P10-D et qualifications externes autorisée sans accès ni dépense. [Coordination et mandats D058](D058-COORDINATION-CODEX.md). D016 et réserves D055/D057/P09/P11/P12 maintenues. Exécution P10-D, P10-E/F, P11–P13, services réels, fusion, migration et déploiement non autorisés. Exécution nouvelle non constatée.
Les réserves précédentes restent applicables ; aucune nouvelle preuve technique exécutée pour cet accord.
