# P01-A — Tests, performances, PWA et risques de régression

Base `9ac1e0ed342f7fcf869580a43a4e1f1e790a0415` sur `refonte/v2`. Le 11 décembre 2026, `git ls-remote origin refs/heads/refonte/v2` et le clone dédié pointaient vers cette révision. Clone propre au départ. Build et recette ont utilisé des copies temporaires, sur Linux, Node 24.22.3, npm 11.19.1, Java 21, Firebase CLI 14.27.0, Chromium 156.0.8078.79, Playwright Core 1.66.0 et axe-core 4.14.1. Le workflow du projet utilise Node 22.

## Commandes et résultats

| Vérification | Commande, preuve ou protocole | Résultat et interprétation |
|---|---|---|
| Scripts et CI | Lecture de `package.json`, `functions/package.json`, `firebase.json`, `.github/workflows/deploy.yml`, `git ls-files` | `dev`, `build`, `lint`, `preview`, `seed` et `functions:install` au front. Backend sans scripts et CI sans suite d’intégration. `seed` exclu de la recette : Auth et Firestore publics dans le script (`scripts/seed.js:318–365`). |
| Installation front | `git archive HEAD` dans copie temporaire, puis `npm ci --ignore-scripts` | Réussie, 370 paquets. Lockfile utilisé, scripts d’installation désactivés pour la recette. |
| Lint | `npm run lint` | Réussi, aucune alerte affichée. La configuration cible le TypeScript ; ce contrôle n’établit pas la qualité du backend JavaScript, du seed et du service worker. |
| TypeScript et build | `npm run build` (`tsc -b && vite build`) | Réussis, 357 modules transformés, build Vite en 5,66 s. Build séparé avec seules substitutions locales Firebase, également réussi. |
| Tests du dépôt | `npm test` | Échec de commande `Missing script: "test"`. Aucun scénario existant trouvé dans les fichiers suivis ; aucune suite projet exécutée. |
| Syntaxe serveur | `node --check functions/index.js` | Réussi. Dépendances natives et runtime Functions non lancés. |
| Inventaire dépendances | Lecture des deux lockfiles et `npm audit --omit=dev --json`, avec et sans `--prefix functions` | Front : 8 paquets signalés (1 critique, 6 élevés, 1 modéré). Functions : 13 (3 critiques, 3 élevés, 7 modérés). Avis distants et transitifs comptés par paquet ; pertinence d’exécution à qualifier. |
| Règles et accès | Auth, Firestore et Storage émulés, Firebase SDK, UID fictifs, assertions `assert.rejects` | Écriture et lecture propriétaire réussies. Refus Firestore anonymes/autre compte, refus Storage métadonnée anonymes/autre compte, écriture Firestore autre compte refusée. Une première attente de code `storage/unauthenticated` a été ajustée au résultat observé `storage/unauthorized`. |
| Écrans | Navigation directe protégée puis 20 entrées URL avec sentinelles DOM par taille ; contrôle d’écran séparé | Toutes les 20 entrées de la sélection nominale sur desktop et mobile sont ouvertes, en plus de la connexion. Voir [matrice](P01-A-PARCOURS-UX.md). Une première passe a échoué sur des sélecteurs de prompt et de menu de téléchargement ; reprise réussie après ajustement du harnais. |
| Parcours écrits locaux | `node interactions.cjs` après fixture initiale | Dix scénarios exécutés : accès à un document absent, recherche vide, révision/marque, image clavier+dépôt, création+collage, restauration, édition+brouillon, relance+lot résiduel, extraction sans tableau, déconnexion. Tous les contrôles du harnais passent lors de la dernière exécution ; trois matérialisent des défauts de contenu (A-15, A-21, A-25). Les premiers essais ont nécessité d’attendre le montage des contrôles et de synchroniser les dialogues. |
| Accès et ergonomie | Horloge navigateur, chemins avec query string, audit axe, captures, événement Touch synthétique | Perte de query string, exception de refus Auth, séance passée présentée comme prochaine et geste horizontal annulé reproduits. Contrastes, langue AR et chevauchement recensés dans le [rapport UX](P01-A-PARCOURS-UX.md). |
| Parseurs | `node --experimental-strip-types`, import de `src/lib/pipelineParsers.ts` avec fixtures inline | Titre court, termes et glossaire extraits ; statut inconnu converti en `exacte`, pipe échappé décalant la source, zéro référence pour tableau absent. Collision de clé translittérée reproduite. |
| Export | Ouverture « Actions », téléchargement .md, contrôle du texte, export module et `unzip -l` ; Playwright `page.pdf` sous CSS print et `pdfinfo` | Markdown nommé `01-seance-fictive.md`, ZIP avec JSON, 3 Markdown et 2 PNG. PDF local d’une page A4. Aucune restauration globale, aucune boîte d’impression native exercée. |
| PWA hors ligne | Build prod local, `navigator.serviceWorker.ready` et contrôleur actif, passage hors ligne, rechargement du lecteur, requête vers le script | Cache `suivi-cours-ilm-v3` présent ; la requête JS retourne `text/html` (fallback sur la racine), corps de page vide. Échec de fonctionnement hors ligne. |
| Réseau faible simulé | CDP, fenêtre 390×844, cache désactivé, service worker désactivé, écran de connexion | 340 ms en boucle locale et 2 461 ms avec 150 ms de latence, 200 000 octets/s descendant et 93 750 octets/s montant. Une observation par profil jusqu’au bouton visible, hors authentification et polices distantes. |

## Protocole reproductible

Le harnais et ses relevés synthétiques sont fournis hors du dépôt avec la livraison. Le protocole est rejouable sur le commit ci-dessus :

1. Utiliser un clone propre. Mettre le code de `git archive 9ac1e0e` dans `base/`, installer le front avec `npm ci --ignore-scripts`, puis créer une seconde copie `runtime/` liée au même `node_modules`. Aucun fichier d’environnement de production.
2. Sur `runtime/`, remplacer uniquement l’UID comparé dans les deux règles par `audit-owner`. Déclarer le projet `demo-ilm-audit`, et ajouter `connectAuthEmulator` (127.0.0.1:19099), `connectFirestoreEmulator` (18080), `connectStorageEmulator` (19199) et `connectFunctionsEmulator` (15001, port sans service). Les variables Vite utilisent le projet fictif, son bucket local et le même UID fictif.
3. Démarrer `firebase emulators:start --only auth,firestore,storage --project demo-ilm-audit` et `npm run build && npm run preview -- --host 127.0.0.1 --port 14373 --strictPort`. Ni Functions, ni tâches, ni fournisseur IA ne sont lancés. Le navigateur coupe le proxy, bloque la résolution hors boucle locale et filtre ses requêtes. Les hôtes de police et un hôte Google de vérification navigateur/SDK ont été bloqués ; leur rôle exact n’a pas été attribué.
4. Exécuter `node fixture.cjs` depuis `tools/` : deux comptes fictifs, un professeur, un module, deux cours dont un sans titre, les cinq artefacts, deux versions, deux références, deux PNG Storage, un terme et un prompt. Exécuter `node browser.cjs` avant `node interactions.cjs`, qui modifie les fixtures. `node weak-network.cjs` rejoue la mesure lente. Repartir d’un émulateur frais pour les mesures comparables.
5. Pour A-09, fixer l’horloge de la page au vendredi 11 décembre 2026 à 21 h UTC. Affecter à la fixture vendredi 9 h et vérifier que la date affichée est toujours le 11 décembre. Pour A-32, charger en ligne, attendre le contrôleur, déconnecter le contexte, recharger puis constater le type MIME du script substitué.

Les seules connexions distantes nécessaires au setup étaient GitHub pour le dépôt et les registres de dépendances/outils. Les règles modifiées, identités fictives, artefacts de test et logs techniques restent hors du code versionné. Aucune entrée réelle, intégration distante ou tâche IA n’a été exercée.

## Empreinte et accès aux données

Build initial en Ko décimaux d’après Vite :

| Asset | Brut | Gzip |
|---|---:|---:|
| JS Firebase | 581,87 | 174,60 |
| JS application | 587,19 | 176,93 |
| JS React/routeur | 49,67 | 17,62 |
| CSS global | 71,15 | 12,77 |
| HTML | 1,25 | 0,60 |
| Total des lignes listées | 1 291,13 | 382,52 |

Les JS sont chargés sur le graphe initial, soit 1 218,73 Ko bruts et 369,15 Ko gzip pour les trois chunks, hors polices et médias. Les tailles gzip de Vite sont des estimations, le transfert du hosting réel n’a pas été mesuré. Les contrôles de rendu locaux des pages avec fixtures allaient d’environ 264 à 1 219 ms selon écran et fenêtre. Chaque chemin alternait un nouveau chargement document et une attente de sentinelle DOM. Ces valeurs ne mesurent ni Core Web Vitals, ni latence de production.

Pour `P` professeurs, `M` modules et `C` cours, appels logiques de collections par ouverture à partir du code : accueil `2 + P + M + C`, recherche `1 + P + M + 2C`, révision `3 + P + M + C`. Les décomptes correspondent aux requêtes de page, hors écoute de jobs, lectures individuelles et éventuelle réutilisation par le SDK. Documents transportés : additionner professeurs, modules, cours, artefacts, images et collections secondaires demandés par la page. Une requête de collection n’équivaut pas à une lecture facturée ; cache, requêtes vides, index et écouteurs affectent la facturation. Une URL de détail peut ajouter jusqu’à `M` recherches de document en série après lecture des modules (A-11). Détail/export rechargent les collections entières. Pas de métrique de production, de télémétrie de lectures ni de test de charge sur gros volumes.

## CI, dépendances et PWA

- Le workflow unique construit sur Node 22, installe le front et le backend, recompose le fichier d’environnement, lance lint puis build, s’authentifie vers Google Cloud et publie Hosting et Functions. Déclencheurs `push` sur `main` et `workflow_dispatch` sans condition de branche. Groupe de concurrence `deploy`, interruption des runs en cours désactivée. Le filtre de déploiement exclut les règles bien que le fichier Firebase les référence. Aucune vérification d’environnement de recette ni plan de rollback dans ce workflow.
- Dépendances résolues principales : React 19.2.8, React Router DOM 7.18.1, Firebase JS 12.16.0, JSZip 3.10.1, Vite 7.3.6 ; Firebase Admin 14.4.0, Functions 7.3.0 et ffmpeg-static 5.3.0 côté serveur. Les trois paquets backend signalés critiques sont `cross-spawn`, `proxy-addr`, `websocket-driver`. Ce dernier est aussi signalé critique dans le front. Les usages réels côté navigateur, exécution Functions et chaîne de build doivent être distingués.
- Le manifeste définit `start_url: /` et le mode standalone, avec icônes v3. Le SW précharge la racine, le HTML, le manifeste et les icônes, et supprime les autres caches à l’activation. Les chunks Vite ne sont ni précachés ni écrits lors d’un fetch réussi. Le fallback cache s’applique à tout GET intercepté et peut renvoyer du HTML pour une autre ressource. L’app initialise Firestore par `getFirestore` sans option de persistance IndexedDB. L’Auth et les données de bibliothèque ont donc des comportements hors ligne distincts.

## Constats qualité

| ID et domaine | Gravité · priorité · statut | Preuve et attendu → réel | Impact · recommandation · dépendances |
|---|---|---|---|
| A-07 · recette | Majeur · haute · reproduit | `package.json:6–13`, `npm test` → `Missing script`, aucun test suivi. Lint et build réussissent. | Régressions fonctionnelles non détectées par les contrôles existants. Établir une suite CI séparée du déploiement et intégrer en priorité les preuves de données et de sources. Dépend du harnais et des fixtures. |
| A-10 · déploiement | Majeur · haute · confirmé statiquement | `.github/workflows/deploy.yml:3–13,37–49` ; branches isolées → push `main` et action manuelle sans garde de cible, projet de production fixé. | Risque de publication depuis une branche de travail lors d’une action manuelle. Séparer recette/production et faire valider les permissions, approbations et restauration. Dépend des accès GitHub/Firebase. |
| A-32 · PWA hors ligne | Majeur · haute · reproduit | `public/sw.js:1–37`, `src/registerServiceWorker.ts:1–7` ; shell utilisable en rechargement offline → fallback donne `text/html` pour le JS et page vide. | Rupture sur trajet sans réseau et potentielle confusion lors d’une mise à jour des assets. Recetter précache des assets, navigation, isolation des contenus privés et comportement sans données. Dépend de A-12 et de la politique de session. |
| A-33 · dépendances | Majeur · haute · audit de dépendances reproduit, exposition applicative non établie | Deux lockfiles et résultats audit ci-dessus ; dossier de risque par dépendance absent du projet. | Avis critiques/élevés à qualifier sur les chemins réellement livrés. Prioriser un test de mise à jour et de compatibilité, vérifier les écarts entre dépendances front, transitives et runtime. Dépend de A-07 et du graphe de production. |
| A-34 · règles et artefacts CI | Majeur · haute · confirmé statiquement | `firebase.json:1–10`, `.github/workflows/deploy.yml:43–49` ; concordance règles/code → `--only functions,hosting`, sans preuve de la version des règles appliquées. | Dérive possible d’accès ou échec de fonctions selon la règle en place. Documenter versions et tester un processus de recette et de déploiement explicitement approuvé. Dépend de A-18/A-19 et du propriétaire. |

## Régressions à empêcher et vérifications restantes

| Priorité de revue | Scénario et critères de préservation |
|---|---|
| Haute · données | Sur instance jetable, créer simultanément même cours/numéros voisins depuis deux sessions, interrompre après upload et avant mise à jour du cours. Vérifier unicité, compteur, absence de documents/objets orphelins. Créer deux versions, écarter un courant, recréer et restaurer à partir d’une ancienne version. Comparer tous les IDs et contenus historiques. |
| Haute · références et production | Utiliser un faux fournisseur avec réponses retardées, mêmes requêtes répétées, succès partiels puis interruption. Vérifier états, erreurs, coût nul des stubs, une sortie publiable par génération, conservation par lot, sources traçables et transitions d’obsolescence aux quatre points d’édition, restauration, relance et fin de job. |
| Haute · export et compatibilité | Injecter un corpus strictement fictif de plusieurs versions de schéma, lancer chaque export puis relire et restaurer via une procédure indépendante. Contrôler inventaire, hachage des fichiers et visibilité des échecs. Faire vérifier les données privées et les règles réellement déployées sous autorisation dédiée. |
| Haute · lecteur/PWA | Comparer Chromium, Safari/iPhone physique, iOS installé, desktop et lecteur d’écran. Cas de zoom, tableau horizontal, contrôle de focus, impression multi-pages, partage d’image et politiques de cache privé. Refaire cache froid/chaud, rechargement offline et transition entre deux builds. |
| Normale · performance | Mesurer navigation, premier rendu et lectures sous caches froid/chaud, corpus de 10/100/1 000 cours et profils réseau comparables. L’actuelle mesure mono-passage locale n’établit aucun objectif de production. |
| Normale · intégrations | Vérifier indépendamment l’accès et les contrats Granola, Dot, Claude, Kutub et Qaf, puis proposer un plan de preuve. Aucune API de ces services, Cloud Tasks, modèle payant ni secret n’apparaît dans les essais. |

P01-A demeure soumis à la revue indépendante. La suite à exécuter appartient à P01, sous réserve de validation des arbitrages et des vérifications sur appareils/services qui restent ouvertes.

## Complément P01-A.1

Les scénarios de données, sources, jobs et export/restauration ont été exécutés sous Node 22. Le [rapport de complément](P01-A1-COMPLEMENT.md) qualifie les trois avis critiques identifiés par npm audit en reliant les dépendances aux chemins d’exécution. Le [harnais documentaire](P01-A1-RECETTE.md) et les [relevés synthétiques](P01-A1-RELEVES.md) sont versionnés pour permettre la revue indépendante.
