# 02 — Audit de l'existant

Date : 11 décembre 2026. Source : lecture du dépôt sur main, commit de référence `a49c6f8e3608e96b96354a42aa917b8013dc2b98`. Audit statique initial ; aucun essai authentifié, aucune inspection des données en production et aucun test d'exécution n'ont encore été réalisés.

## Inventaire vérifié

- Projet Firebase `suivi-cours-ilm` : `.firebaserc`, `firebase.json`.
- React 19, TypeScript, Vite, React Router, Firebase 12 ; PWA ; version déclarée 0.1.0.
- Auth, Firestore, Storage, Cloud Functions ; accès mono-utilisateur dans les règles existantes.
- Routes : accueil, cours, modules, rayons, lecture de documents, cours complet, édition, images, création de cours, traitement, validation des sources, recherche, révision, vocabulaire, prompts.
- Production : transcription/correction/synthèse/sources/fiche/image ; dépendances en aval et obsolescence ; sauvegarde, versions et restauration.
- Fournisseurs IA multiples ; tâches serveur asynchrones et suivi des résultats ; export Markdown/ZIP et impression PDF.
- Flashcards de vocabulaire et extraits de fiches, marques à revoir et état de révision synchronisé.
- Spécification historique et prototypes HTML conservés.

## Constats prioritaires

| ID | Observation statique | Risque / action |
|---|---|---|
| A-01 | `src/styles/global.css` : 5 103 lignes | Découpler tokens, primitives, composants et styles d'écrans ; inventaire CSS avant refonte. |
| A-02 | `src/pages/TreatmentPage.tsx` : 1 400 lignes | Extraire les responsabilités de production ; réduire le traitement manuel. |
| A-03 | `src/app/AppShell.tsx` neutralise certains gestes horizontaux au niveau document | Revoir la gestion gestuelle, préserver swipe, zoom, défilement et accessibilité ; vérifier sur iOS réel. |
| A-04 | Navigation utilisant surtout des caractères Unicode | Concevoir iconographie et navigation cohérentes. |
| A-05 | `HomePage.tsx` charge les cours et artefacts par module | Mesurer latences/lectures Firestore ; envisager résumés matérialisés ou chargement sélectif. |
| A-06 | `RevisionPage.tsx` : cartes et extraits, pas de planification de répétition espacée constatée | Concevoir une vraie boucle d'apprentissage et des métriques fiables. |
| A-07 | `package.json` expose lint/build mais aucun script de test | Construire tests unitaires, intégration et parcours critiques avant refonte. |
| A-08 | Documentation historique partiellement dépassée : stockage brut, fournisseurs, limites audio | Établir la source de vérité à partir du code et du comportement réel. |
| A-09 | `HomePage.tsx` calcule le prochain jour de séance sans vérifier si l'heure du jour est dépassée | Tester le calendrier, le fuseau et les transitions de jour ; ne pas déduire d'horaires personnels de la spec. |
| A-10 | Workflow de déploiement automatique sur main et lancement manuel possible sur toute branche | Isoler la V2 ; ne jamais lancer ce workflow sur la branche de refonte. Prévoir un environnement de recette distinct. |

## Périmètre à compléter relevé par l’audit initial

- Cartographie exhaustive : routes, composants, états, règles et dépendances ; parcours réels création/import → traitement → consultation → révision.
- Captures authentifiées de chaque écran et états loading/vide/erreur ; mobile iOS/PWA et ordinateur. Pas de publication de données privées.
- Audit lecture FR/AR : bidi, polices, sélection, citations, tableaux, zoom, impression et téléchargement.
- Accessibilité, clavier, focus, contrastes, lecteur d'écran, tailles tactiles, réduction des animations.
- Performance initiale et réseau faible, chargement, navigation, lectures Firestore, gestion offline et cache PWA.
- Audit modèle de données, permissions, exports/sauvegarde, intégrité des historiques, règles Firebase, Cloud Functions, traitements asynchrones et coûts.
- Cartographier précisément les variantes IA et leurs prompts ; vérifier ce qui peut être conservé lors du passage à Claude.
- Vérifier le comportement réel et la cohérence entre documentation, code et production ; inventorier les régressions potentielles.
- Produire preuves, niveaux de gravité, priorités et recommandations. Ne pas annoncer l'audit complet avant cette recette.

## Sources de référence

- [Spécification historique](../../../SPEC-suivi-cours-ilm.md)
- [Automatisation actuelle](../../automatisation-ia.md)
- [Routes](../../../src/app/App.tsx) · [Navigation](../../../src/app/AppShell.tsx)
- [Accueil](../../../src/pages/HomePage.tsx) · [Révision](../../../src/pages/RevisionPage.tsx)
- [Modèle de domaine](../../../src/types/domain.ts) · [Stockage métier](../../../src/lib/libraryRepository.ts)
- [Traitement](../../../src/pages/TreatmentPage.tsx) · [Backend](../../../functions/index.js)
- [CSS](../../../src/styles/global.css) · [Déploiement](../../../.github/workflows/deploy.yml)

## 11 décembre 2026 — P01-A, audit de référence

Révision auditée sur `refonte/v2` : `9ac1e0ed342f7fcf869580a43a4e1f1e790a0415`. L’inventaire et les constats ci-dessus constituent la trace de l’audit initial de `main`. Les preuves P01-A qui les précisent sont accessibles ci-dessous.

| Rapport | Couverture et identifiants |
|---|---|
| [Cartographie](audit/P01-A-CARTOGRAPHIE.md) | Architecture, fichiers, graphe des routes, couplages et comparaison historique. A-01, A-02, A-05, A-08, A-11, A-12. |
| [Données et sécurité](audit/P01-A-DONNEES-SECURITE.md) | Collections, Storage, versions, compatibilité, règles, sauvegarde et frontières. A-13 à A-20, A-31. |
| [Pipeline](audit/P01-A-PIPELINE.md) | Étapes et contrats effectifs, relances, validation, provenance, coûts potentiels et préparatifs des intégrations. A-21 à A-27. |
| [Parcours et UX](audit/P01-A-PARCOURS-UX.md) | Routes et états, desktop/mobile, FR/AR, accessibilité et captures fictives. A-03, A-04, A-06, A-09, A-28 à A-30, A-35. |
| [Tests et risques](audit/P01-A-TESTS-RISQUES.md) | Environnement et reprise de recette, résultats, performance, dépendances, PWA, CI/CD et régressions. A-07, A-10, A-32 à A-34. |

Les comptages POSIX par `wc -l` donnent **5 102** lignes CSS et **1 399** lignes pour la page de traitement (A-01/A-02). A-03 est reproduit par événement tactile synthétique, A-09 par horloge fictive, A-07 par absence de script de test. A-04, A-05, A-06, A-08 et A-10 sont étayés par les sources à cette révision. La volumétrie Firestore reste estimée et le déploiement effectif n’a pas été inspecté.

### Risques à examiner en premier

- **Intégrité des sources, critique.** Une extraction plus courte laisse visible une référence de l’ancien lot. Une sortie sans tableau valide peut rendre l’étape « Fait ». Un statut inconnu peut être classé « exacte ». Ces reproductions locales s’ajoutent à l’absence de preuve documentaire dans le schéma (A-15, A-21, A-22).
- **Patrimoine, critique.** La numérotation des versions peut écraser des historiques lors d’une recréation ou d’une concurrence. Le ZIP vérifié omet notamment le brut, l’audio et les versions. Les risques de versions sont établis par lecture du code et restent à reproduire intégralement, tandis que le périmètre du ZIP a été constaté (A-14, A-17).
- **Qualité de consultation, majeure.** Une édition amont peut laisser les dérivés affichés à jour. Le chargement hors ligne échoue. Le lien de retour du lecteur et le titre se chevauchent sur les deux fenêtres testées (A-25, A-28, A-32).
- **Sécurité et mise en service, majeure.** Une configuration d’UID attendue vide modifie le comportement du garde serveur. Les règles versionnées donnent des droits larges au compte autorisé, la CI déploie Hosting et Functions sans les règles. L’exposition en production et l’IAM restent inconnus (A-18, A-19, A-34).

### Acquis à préserver

| Acquis | Critère de continuité pour la revue |
|---|---|
| Bibliothèque et URL existantes | Retrouver cours, modules, rayons, documents et images depuis les accès connus, y compris les routes de compatibilité et les liens des marques. |
| Parcours de production manuel et par tâches | Préserver création sans audio, audio en plusieurs parties, collage de texte et de prompts, accès à un résultat lorsqu’il arrive et publication après relecture. |
| Versions, contenus anciens et obsolescence | Maintenir original et dérivés accessibles, faire apparaître leur état, restaurer avec historique et préserver les choix opérés. |
| Sources et rigueur documentaire | Conserver texte du cours, texte exact/arabe, statut, choix et décisions, avec distinction visible entre données du professeur et enrichissements. |
| Lecture et liberté d’export | Maintenir lecture FR/AR, tableaux, citations, historique, impression, Markdown, archives de module et image d’origine. |
| Étude et vocabulaire | Conserver cartes, extraits, marques à revoir, occurrences, tags, variantes de glose et liens vers le cours concerné. |
| Accès privé et contrôle utilisateur | Conserver déconnexion, préférence de persistance, reprise des brouillons, contrôle des transitions et protection des contenus. |

### Vérifications ouvertes avant validation

Revue indépendante des preuves et des gravités. Recette des courses concurrentes, sauvegarde/restauration complète, usage physique iPhone/Safari/PWA, accessibilité manuelle et comportement sur gros corpus. Vérifier ensuite, sous accès et protocole autorisés, règles/IAM réellement appliqués et services ou contrats externes. Le code, les règles, les dépendances et la configuration applicative restent ceux de la révision auditée. **P01-A à valider ; P01 en cours.**

## Revue indépendante intermédiaire

[Rapport de revue ChatGPT](audit/P01-REVUE-INDEPENDANTE.md) : livraison vérifiée, six cas exécutés sur le parseur exact, lecture ciblée des risques critiques et inspection des deux captures. Les rapports Codex sont recevables mais la couverture reste à compléter. [Complément P01-A.1 proposé](missions/P01-A1-COMPLEMENT-CODEX.md), sans correction applicative. P01-A à valider ; P01-B en cours ; P01-C à faire.

## Complément P01-A.1 livré pour revue

[Rapport ciblé](audit/P01-A1-COMPLEMENT.md) sur la base `a574741`. Les preuves sous Node 22 confirment l’écrasement de créations et de versions, le recul du compteur, la désynchronisation Storage après une interruption, la validation partielle des sources et le remplacement d’un brouillon par un résultat tardif. La restauration d’un export d’émulateur a préservé les empreintes contrôlées. Le ZIP applicatif reste un export de consultation, avec une omission d’image observée après réponse 404 fictive.

[Galerie Chromium/WebKit](audit/P01-A1-GALERIE.md) · [Harnais reproductible](audit/P01-A1-RECETTE.md) · [Relevés synthétiques](audit/P01-A1-RELEVES.md)

P01-A.1 **À valider**. P01 demeure **En cours**. La revue finale doit arbitrer les contrôles privés, physiques et les vérifications Cloud Tasks qui restent ouverts.

## Proposition de clôture

Voir [revue P01-B/C](audit/P01-BC-CLOTURE.md) : preuves complémentaires examinées, huit captures inspectées, limites et jalons proposés. Validation propriétaire attendue ; les défauts produit restent ouverts.

## Validation du propriétaire

11 décembre 2026 : P01 validé comme audit de référence, avec report des contrôles selon D016. Les défauts restent ouverts.
