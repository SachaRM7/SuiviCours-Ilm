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

## Audit à compléter (phase 01)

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
