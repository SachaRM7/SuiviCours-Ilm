# Revue indépendante documentaire — cinq livraisons D057

Réception le 12 décembre 2026. **Avis favorable à validation limitée, accords du propriétaire attendus.** D057 demeure la dernière décision actée. Aucun P10-C/D, B1 ou service réel autorisé.

## Références et contrôle de périmètre

Base refonte/v2 f8da162c9aa2a2e771808b2dd761bc3dff40d98c. Têtes vérifiées, comparaison intégrale des arbres de blobs Git (non tronqués) :
- P10-B/T08 : [640484c](https://github.com/SachaRM7/SuiviCours-Ilm/tree/640484c0bfccea1f960246575148ba78736d97cd/docs/ressources/refonte-v2/missions/p10-b), 95 chemins (58 v2/, 37 docs).
- T05-A : [1eb3c55](https://github.com/SachaRM7/SuiviCours-Ilm/tree/1eb3c5579a2f1f8732191f517d7367ad94b335ab/docs/ressources/refonte-v2/missions/t05-a), 18 chemins (10 expérience, 8 docs).
- T06-A : [5ed3848](https://github.com/SachaRM7/SuiviCours-Ilm/tree/5ed3848cd909e063b0e943c6cdddca3c26a5190a/docs/ressources/refonte-v2/missions/t06-a), 39 chemins (11 expérience, 28 docs).
- T07-A : [31c56d9](https://github.com/SachaRM7/SuiviCours-Ilm/tree/31c56d990cd930a8006ce453b228143339943a0e/docs/ressources/refonte-v2/missions/t07-a), 19 chemins (11 expérience, 8 docs).
- T01-B0 : [5f66d69](https://github.com/SachaRM7/SuiviCours-Ilm/tree/5f66d694c2b024670eb3fc0fcd0be079524cf5b6/docs/ressources/refonte-v2/missions/t01-b0), 6 chemins documentaires.

Aucune modification V1, règles, workflow ou verrou racine dans ces diffs. Documents de pilotage et coordination consultés, rapports/contrats/matrices et relevés ciblés, extraits de local.mjs, authority.ts, store.ts. Pas de rejeu indépendant, inspection des captures/PDF, manipulation, audit exhaustif du code, recalcul des empreintes SHA-256, vérification indépendante des tarifs ou des pages publiques T05/B0. Avis sur preuves documentaires, non recette indépendante exécutée.

## P10-B / T08
Sept modules/13 séances annoncés ; lecture FR/AR, original et versions, recherche, Carnet, N3/O3/U3/E2, autorité simulée et commandes. Relevés navigateur : 159 vues par moteur, 35/34 assertions, 38 contrôles de continuité et 3 vues complémentaires par moteur ; erreurs et requêtes externes non listées dans les relevés concernés. 19 tests Node, 140 paires, 26 planches, 4 contrats T01-A rapportés ; trace restart confirme deux SIGKILL et récupération annoncés. Aucun réseau réel observé ne signifie pas isolation système. Diff confirme périmètre, pas sécurité. Coupure Chromium via service worker, WebKit basculement volontaire ; pas Safari physique ni PWA complète. A-13/14/16 restent défauts V1 reproduits, atomic sous admin émulateur ; A-27 oracle. Règles historiques, IAM réels, droits et sauvegarde restent D016. Les 21 liens sont un inventaire et un résolveur partiel avec replis, pas parité V1. Export ≠ sauvegarde. Sélection limitée au paragraphe, occurrences simples, K3 indisponible, fonctions hors lot réservées. Les comparaisons comprennent contenus différents, pas une preuve globale P11. Aucun examen indépendant des captures ni du PDF.

Point d'architecture : ilm.read/2 refuse ilm.read/1 au port B, adaptation interne asCatalog pour affichage A ; ilm.command/1 distinct. L'autorité filtrée est expérimentale. Le cache Web en clair, échéance 24 h et horloge locale, anciennes files isolées, révocation externe connue lors de requalification ne constituent pas une politique de sécurité finale. Aucun fichier exporté déjà remis n'est révocable. Avant connexion réelle : threat model, politique de copie/expiration, purge logique vs forensique, identité/auth réelle, synchronisation multiappareil, droits et conflits. Préserver modifications locales non confirmées. Avis favorable à validation P10-B/T08 local uniquement, T08 global ouvert.

## T05-A
17 tests listés ok. Port ilm.search/1, hits/passage/evidence/recheck versionnés, preuve simulée et états distincts ; D019 appliquée, enseignant clair non bloqué, pas de fausse preuve externe. Comparatif distingue notices, documentation et inconnues ; aucune qualification indépendante des affirmations publiques ou des accès/licences. Profil museum/1 fermé, séparation/attribution annotées, pas de qualification sémantique ou corpus réel, pas de stockage durable ni concurrence. Avis favorable documentaire et expérimental, accès backend, licences, confidentialité, coûts, authenticité/édition et lecteur compétent restent à qualifier. Une expérimentation connectée exige accord distinct.

## T06-A
Trace 44 refus et 5 formes admises, 20 configurations rapportées sans débordement/chevauchement des boîtes ; 8 SVG, 8 PNG et 5 TXT rapportés identiques dans environnement figé. Catalogue exact fermé, spécification bornée, alternative et requalification après rendu. Polices ATLAS non toutes disponibles, Chromium seul, pas de nuit/lecteur d'écran/zoom natif ni PDF, pas de comparaison P11. Le plus long témoin 3578 px à 320/200 % : accessibilité géométrique ne prouve pas confort ; prévoir lecture progressive, aperçu/zoom, alternative et test FR/AR. Aucun contenu inédit validé par égalité au catalogue. Avis favorable prototype seulement, bibliothèque finale et généralisation ouvertes.

## T07-A
Trace 15 tests ok, 12 validations et 3 rejets de schéma ; 22 réponses rapportées. Huit familles F2, R3 inerte, auto-évaluation distincte du rappel, G2/P2/I2/U3, requalification, reçu local et historique. Catalogue huit exemples + révision, un compte fictif ; aucune preuve d'efficacité pédagogique réelle, pas de FSRS calculé, ni politique durable de droits après redémarrage (parents/catalogue courants exigés). Priorité renforcement puis consolidation puis découverte peut affamer la découverte à faible volume ; comparer sensibilité/équité avant choix final, pas d'acquis déduits d'une consultation ni score global. Avis favorable prototype uniquement.

## Interface commune et convergence
Les blobs pu2.json (4715757a5e985fc7506e07c6c43be27097b51e8b), vectors.json (f03bea6e974f7b989fb779be2e47b01cefbf3410) et compat.txt (c8862b575687c13b0c5ec2bb89891a270202024f) sont identiques dans les trois branches ; trace 17 lignes, 1 admis/16 refus. Ce test n'établit pas l'interopérabilité transport, graphe complet ou fidélité de nouveaux contenus. Les propositions des laboratoires ciblent ilm.read/1 alors que P10-B utilise ilm.read/2. Avant intégration, matrice et adaptateur explicite read/2 ↔ parents pu2/1, graphic/1, practice/1, command/1 et chaîne B, mapping compte/professeur/module/séance/source/révision/unité/version/epoch, graphe transitif et version indépendante, refus fermé et requalification, aucune conversion implicite. Ne pas traiter des fixtures fermées comme preuve sémantique. Conserver read/1 historique A. Recommandation : autoriser P10-C avec premier sous-lot de concordance, puis intégration T06/T07 sur fixtures ; préparer P10-D local après contrat commun stabilisé et validation distincte. T05 peut être consommé via preuve simulée dans P10-D sans prétendre à qualification connectée ; service réel séparé. Aucun choix de stack final.

## T01-B0
Dossier de qualité suffisante pour validation documentaire, pas clôture des préconditions privées. Checklist, responsable/vérificateur à nommer, périmètres et exclusions, coûts par porte et bornes par opération, preuve de cohérence interservices, révocation, chiffrement et rétention. Les volumes, identités, droits effectifs, région et coûts réels inconnus. Calculs fictifs rapportés ; tarifs non revalidés ici. 2 € TTC, 2 h, 4 h, 30 jours restent propositions. B1 : privilégier mesure déclarative/métadonnées minimales ; ne pas assimiler comptage à inventaire exhaustif. Faire compléter hors Git et obtenir accord B1 séparé sur identité, portée, durée, budget, critères d'arrêt et preuves de retrait. B2–B4 chacun distinct. Aucun inventaire privé, sauvegarde ou restauration effectués. Pas de blocage P10-C local.

## Arbitrages soumis
1. Valider P10-B/T08 locaux avec réserves.
2. Valider séparément T05-A, T06-A, T07-A dans périmètres respectifs.
3. Valider la qualité du dossier T01-B0, maintenir B0 opérationnel ouvert jusqu'aux préconditions privées ; B1 non autorisé.
4. Autoriser P10-C/T08 local, avec concordance des interfaces comme porte interne préalable, pas de P10-D ni services réels implicites.
5. Autoriser au besoin préparation documentaire de P10-D et des qualifications externes, sans accès ni dépense ; aucune exécution avant décision distincte.
D016/P09/P11/P12 et autres T ouverts. D057 demeure active sans nouvelle décision, aucune fusion, mise en production ou dépense.

## Arbitrage propriétaire — D058

D058 (12 décembre 2026) : P10-B/T08 locaux validés avec réserves (640484c), T05-A documentaire/expérimental (1eb3c55), T06-A graphique expérimental (5ed3848), T07-A pédagogique expérimental (31c56d9) validés dans leurs limites ; dossier T01-B0 validé (5f66d69), préconditions privées ouvertes, B1–B4 non autorisés. P10-C/T08 local autorisés avec concordance préalable read/2–pu2/1 et ports associés ; préparation documentaire P10-D et qualifications externes autorisée sans accès ni dépense. [Coordination et mandats D058](D058-COORDINATION-CODEX.md). D016 et réserves D055/D057/P09/P11/P12 maintenues. Exécution P10-D, P10-E/F, P11–P13, services réels, fusion, migration et déploiement non autorisés. Exécution nouvelle non constatée.
Les réserves précédentes restent applicables ; aucune nouvelle preuve technique exécutée pour cet accord.
