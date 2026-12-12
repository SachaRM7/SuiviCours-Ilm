# App Ilm V2 · P10-E.0 en revue

12 décembre 2026 · [D060](../D060-COORDINATION-CODEX.md) · [Mandat](../P10-E0-ARCHITECTURE-ADAPTATEURS-CODEX.md) · [Réserves D059](../D059-REVUE-INDEPENDANTE.md). Livraison locale soumise à revue indépendante et arbitrage. V1 demeure seule en production.

**Décision à préparer.** Privilégier l’étude de la continuité Firebase sous autorité serveur pour limiter le risque sur les identités et les pièces. Vérifier d’abord la possibilité d’une cible cloisonnée, son coût et son arrêt. Garder PostgreSQL géré en alternative si le graphe, la sécurité, les coûts ou la restauration rendent cette continuité inadaptée. Aucun fournisseur, modèle, hébergement, budget ou langage serveur adopté.

| Sous-lot | Accès direct |
|---|---|
| E.0.1 | [Cartographie V1, comparaison, prix publics et quatre ADR proposés](ARCHITECTURE.md) |
| E.0.2 | [Frontières, écritures, droits, coûts et interfaces communes](INTERFACES.md) |
| E.0.3 | [Adaptateurs fermés](../../../../../v2/tools/adapters), [tests et mesures](T08.md), [preuves](proofs) |
| E.0.4 | [Bulletins d’arbitrage, preview iPhone et dépendances](RECETTE.md) |

## Essayer la livraison

[Guide de lancement](../../../../../v2/LIRE-MOI.md). Node 24, Python 3.12 et jsonschema 4.26.0. Depuis le ZIP précompilé extrait, exécuter **bash start.sh**. Depuis le dépôt déjà équipé, lancer **npm --prefix v2 run build** puis **bash v2/start.sh**. Ouvrir http://127.0.0.1:4178/?case=production sur l’ordinateur. Ce nom de scénario déclenche uniquement le cycle fictif. Attendre les deux séances accessibles, puis lire, étudier et vérifier l’historique. Remplacer production par incident pour observer les reprises. Ne fournir aucune donnée privée. Arrêt par Ctrl+C.

Le changement se situe derrière l’interface ATLAS. Les calculs sur copies des témoins passent hors transaction, avec contrôle du bail et des versions au retour. Le délai médian de rappel d’un minuteur sur le serveur passe de 54,49 à 1,56 ms. Le p95 de calcul complet augmente de 128,76 à 136,64 ms. Les résultats ne prédisent ni la latence mobile ni le débit connecté.

## Traçabilité

- Branche codex/p10-e0-local issue de refonte/v2 c58e7d0a77a845183167d1713c736f8bd331bf35. Consultation du pilotage AGENTS, instructions 08, README, vision, roadmap, décisions et journal, plan P10, D013/D016/D057, P03/E, ATLAS, mandats et revue D059. Références de coordination figées dans D060.
- Restauration sélective du seul répertoire v2 de cebdc4389e845a2f64eea36c8d2f8b2a947a15cc en 5b1bcbfdfc7b1c3d9417aace63f07f4d3b7876b0. Même objet Git bb7bda4cbf07a835681949e70ac0d78373e02efe. [Différence détaillée et contrôles](proofs/integrity.txt). Code et harnais 0b26a423a8b0ab2f57037428cdcc7997e48aefd4, guide d329812f5e0d9b25719889fc9854f771bd075c93. Aucune reprise des branches parallèles. Aucune modification du client, du laboratoire D, des dépendances ou de V1.
- Réserves maintenues. Premier démarrage par lecture, fenêtre de surveillance injectée, catalogue fermé. Le long teste la complétude, sans évaluation sémantique du long, ni audio transcrit, ni source religieuse confirmée. FE-08 seule sur les nouveaux cours. Stockage local en clair, aucune garantie distribuée. T08 global et D016 ouverts. P-F suspendu, P-L interdit. Ni E connecté, T09 connecté, F, P11–P13, B1–B4, qualification réelle, dépense, infrastructure, migration, fusion ou mise en service.
