# P01-A — Cartographie de l’existant

Base auditée `refonte/v2` · `9ac1e0ed342f7fcf869580a43a4e1f1e790a0415` · 11 décembre 2026. La comparaison avec le socle historique `a49c6f8` ne montre que onze ajouts documentaires, dont `AGENTS.md`. Les preuves ci-dessous portent sur cette base. Les chemins de preuve sont relatifs à la racine du dépôt.

## Démarrage et flux

1. `index.html` charge les polices externes, le manifeste et `src/main.tsx`. Le point d’entrée monte React, le routeur et le fournisseur Auth, importe le CSS global et inscrit le service worker en mode production.
2. `App` sélectionne la page, `AuthGate` attend Firebase Auth, puis `AppShell` installe navigation, déconnexion et indicateur de jobs. Les pages chargent elles-mêmes leurs données et rendent les états dans l’arbre React.
3. Les bibliothèques lisent directement Firestore et Storage avec le SDK navigateur. Les auteurs gèrent la plupart des transitions métier depuis le client. Les callables gèrent les requêtes IA et les tâches serveur écrivent le résultat dans Firestore. Le lecteur, les listes, la recherche et la révision relisent les artefacts publiés.
4. Le build statique est servi par Firebase Hosting avec réécriture vers `/index.html`. Le design des prototypes HTML reste indépendant du build. Voir la [matrice de routes et d’états](P01-A-PARCOURS-UX.md).

## Inventaire de l’arborescence

| Périmètre | Fichiers et responsabilités |
|---|---|
| Application | `src/main.tsx` amorçage, `app/App.tsx` graphe de routes, `app/AppShell.tsx` libellés, navigation responsive, gestion globale du toucher et jobs |
| Auth | `AuthContext.ts` contrat, `AuthProvider.tsx` écoute de session, UID et persistance, `AuthGate.tsx` décision de rendu, `LoginPage.tsx` formulaire, `useAuth.ts` consommation du contexte |
| Composants communs | `RepairPromptBox.tsx` compose et copie un prompt de réparation à partir du texte affiché, `ReviewToggle.tsx` lit et bascule une marque individuelle |
| Hooks | `useAsync.ts` charge une promesse, ignore les résultats périmés en démontage, conserve les données précédentes pendant la recharge et n’annule pas la requête ; `useAiJobs.ts` souscrit par utilisateur et remplace les résultats par un tableau vide en cas d’erreur |
| Domaine | `src/types/domain.ts` professeurs, modules, étapes, audio, cours, artefacts et versions, références, images, vocabulaire, prompts et réservation de slug ; types déclaratifs, contrôles d’exécution dispersés |
| Accès principal | `libraryRepository.ts` recherche de contexte, lectures par chemin, création, audio/image, versions, références, titre, vocabulaire, invalidation et préparation du ZIP |
| Référentiels locaux au produit | `promptRepository.ts` lit et substitue les prompts, enrichit de vocabulaire et sources ; `pipelineParsers.ts` extrait titre, termes et références ; `vocabularyRepository.ts` liste et arbitre les gloses ; `reviewRepository.ts` gère les marques ; `cloudStateRepository.ts` synchronise les brouillons |
| Frontières IA | `aiRepository.ts` callables directes ; `aiJobsRepository.ts` démarrage, écoute et accusés des jobs ; `functions/index.js` normalisation, fournisseurs, file, écriture Admin, transcription et conversion ; voir [pipeline](P01-A-PIPELINE.md) |
| Export | `exportLibrary.ts` noms de fichiers, téléchargement Markdown, impression navigateur, ZIP JSZip et JSON de métadonnées |
| Styles | `src/styles/global.css` 5 102 lignes. Variables de couleur/typo, reset et focus, primitives, navigation, cartes, lecteur Markdown, édition, visionneuse, traitement, sources, règles mobiles (560/640 px) et impression. Règles mobiles réparties par ajout successif, notamment en fin de fichier. |
| Configuration | `src/lib/firebase.ts` SDK par variables Vite, Functions en Europe ; `src/vite-env.d.ts` types ; `.env.example` modèle de build et seed ; `vite.config.ts` React et chunks manuels ; `tsconfig.json` références vers `tsconfig.app.json` et `tsconfig.node.json` ; `eslint.config.js` TypeScript/React ; `.gitignore` artefacts et environnement |
| Firebase et CI | `.firebaserc` cible, `firebase.json` ressources, en-têtes et fallback SPA, `firestore.rules` et `storage.rules` règles ; `.github/workflows/deploy.yml` workflow unique ; limites dans [tests et risques](P01-A-TESTS-RISQUES.md) |
| PWA | `src/registerServiceWorker.ts` inscription, `public/sw.js` cache, `public/manifest.webmanifest` identité/installabilité ; PNG v3 référencés, PNG et SVG d’icônes antérieurs encore présents |
| Scripts | `scripts/seed.js` lit le fichier d’environnement et les prompts historiques, ouvre une session via Auth REST, écrit vers Firestore REST ; `functions:install` installe le paquet backend ; inventaire complet des scripts dans [tests](P01-A-TESTS-RISQUES.md) |
| Documentation historique | `SPEC-suivi-cours-ilm.md`, `prompts-pipeline-ilm.md`, `docs/automatisation-ia.md` ; `prototype-v4.html`, `ecran-nouveau-cours.html`, `ecran-traitement.html`, `ecran-validation-sources-v2.html` restent des supports séparés |

## Couplages et éléments dormants

- Toutes les pages sont importées d’emblée par `App.tsx:1–23`. Route, lecture Firebase, rendu et vue de production partagent le même chargement initial. Le regroupement Rollup isole Firebase et une partie de React. La recherche, le lecteur Markdown et l’export ne sont pas chargés à la demande.
- `TreatmentPage.tsx:109–207,276–415,548–886` concentre le graphe d’étapes, les états, la configuration de modèles, l’autosave, la file, l’audio et la publication. Le graphe d’obsolescence est défini ailleurs dans `libraryRepository.ts:1180–1218`. `CourseCompletePage`, `DocumentReadPage` et `DocumentListPage` refont chacun des correspondances étapes/artefacts. Les intitulés, règles de compatibilité et états peuvent diverger.
- L’accès direct par URL de cours traverse tous les professeurs et modules et essaie les chemins un par un (`libraryRepository.ts:214–322`). La visionneuse refait cette recherche. L’éditeur résout le contexte deux fois (`1348–1361`). Le détail d’un module réutilise les lectures de l’export, puis le bouton ZIP reprend le même instantané de page. Le sommaire télécharge donc artefacts et images avant tout export.
- Le lecteur complet et le lecteur unitaire dupliquent la détection arabe sur les paragraphes. La prévisualisation éditeur emploie GFM sans le même composant de paragraphe. Trois parcours ont donc des rendus potentiellement différents pour le même Markdown.
- Recherche des références du code avec `rg -n 'PlaceholderPage|generateWithAi|ModuleSlugReservation|CourseResourcesPage'`. `PlaceholderPage.tsx` reste sans route. `generateWithAi` est déclaré sans appel front constaté, mais le callable synchrone demeure exporté. `ModuleSlugReservation` est un type et `slugs` est écrit par le seed, la résolution des routes parcourt les modules. `CourseResourcesPage` est un alias de compatibilité vers le cours complet.

## Écarts historiques

| Référence historique | Code audité et conséquence |
|---|---|
| SPEC §§ 2, 6.7 et 7.5 · copie manuelle, audio passif jusqu’à 200 Mo | Callables et jobs, Whisper/Muse, fichiers de 25 Mio, plusieurs parties ; le collage manuel demeure. Les seuils de la spec et les modèles réels doivent être distingués. |
| SPEC § 3 · original brute non conservée | Type `transcription_brute`, édition et versions ; les autres traitements peuvent commencer avec une correction déjà fournie. Conservation du fichier original conditionnelle, voir [données](P01-A-DONNEES-SECURITE.md). |
| SPEC § 3 · fiche et image indépendantes après les sources | `TreatmentPage.tsx:157–183` impose la fiche avant le prompt d’image ; `libraryRepository.ts:1180–1187` marque l’image obsolète à la relance de la fiche. |
| SPEC § 7 · relance non destructive | Reproduisible par scénario de relance. La sauvegarde en édition et la restauration n’appliquent pas le même graphe. |
| SPEC § 7 · export ZIP de consultation, audio absent | Structure nominale maintenue, versions et autres collections omises ; un ZIP de bibliothèque ne suffit pas à restaurer le système. |
| SPEC § 7 · recherche sur titres et contenus | Modules, cours, artefacts et métadonnées d’images en mémoire ; vocabulaire séparé, références non indexées ; plafond d’affichage de 50. |
| Automatisation IA · l’app appelle `generatePipelineStep` | Le flux texte de traitement appelle `startPipelineJob`, puis Cloud Tasks ; le callable documenté reste exposé. Les modèles et leur disponibilité sont des valeurs de code. |
| Guide de déploiement · rôle de la configuration | Le workflow ignore les règles par son filtre `--only functions,hosting`, bien qu’elles figurent dans `firebase.json`. La version appliquée des règles et l’IAM effectif restent inconnus. |
| Prompts historiques · six gabarits | Firestore est la source effective des prompts actifs. Le seed lit le Markdown historique, les modifications de prompt sont possibles en place. Correspondance exacte avec les prompts déployés non vérifiée. |

## Constats architecture

| ID et domaine | Gravité · priorité · statut | Preuve et attendu → réel | Impact · recommandation · dépendances |
|---|---|---|---|
| A-01 · CSS | Modéré · normale · confirmé statiquement | `wc -l src/styles/global.css` → 5 102 lignes, historique 5 103 ; styles partagés et règles d’écrans dans une même cascade. | Régressions transversales par spécificité. Dresser les dépendances de styles et conserver des captures de recette avant de répartir les règles. Dépend des écrans et gabarits existants. |
| A-02 · traitement | Majeur · haute · confirmé statiquement | `wc -l src/pages/TreatmentPage.tsx` → 1 399 lignes, historique 1 400 ; orchestration, effets et rendu partagent l’état local. | Risque de changement du contrat de publication lors d’une retouche d’interface. Tester séparément les transitions, la persistance et l’affichage avant découpage. Dépend des preuves pipeline et données. |
| A-05 · lectures | Majeur · haute · confirmé statiquement | `HomePage.tsx:54–68`, `SearchPage.tsx:64–89`, `RevisionPage.tsx:91–119` lisent la bibliothèque en éventail. | Temps et volume proportionnels au corpus, même pour des compteurs. Mesurer avec un corpus étagé, comparer un résumé matérialisé et des lectures limitées. Dépend de la compatibilité des données et de mesures Firestore. |
| A-08 · documentation | Majeur · haute · confirmé statiquement | Matrice ci-dessus ; attendus et implémentation divergent sur conservation, seuils et graphe. | Erreurs de recette ou de migration si la SPEC sert seule de contrat. Utiliser les rapports datés, puis faire valider les arbitrages par le propriétaire. Dépend des usages historiques et de la recette. |
| A-11 · résolution d’identifiants | Majeur · haute · confirmé statiquement | `libraryRepository.ts:241–322,1348–1361,1460–1518` ; attendu lien stable et peu coûteux ; recherche séquentielle du premier ID trouvé, y compris si doublon entre professeurs. | Temps croissant et cible ambiguë sur jeu ancien. Inventorier l’unicité et conserver les URL héritées avant d’étudier chemin explicite ou index. Dépend des slugs, marques, tags et sauvegardes. |
| A-12 · chargement | Modéré · normale · confirmé statiquement et build mesuré | `App.tsx:1–23`, `vite.config.ts:7–15` ; lecture, traitement et gestion entrent dans le même graphe initial. | Poids initial important sur mobile. Mesurer le premier rendu et les interactions avant découpage par route. Dépend du plan de cache PWA et des budgets de performance. |

Méthode : `git diff --stat a49c6f8 HEAD`, `git ls-files`, `rg`, `wc -l`, lecture des imports et des chemins Firestore. Les flux réels de services distants ne sont pas inférés de cette cartographie.
