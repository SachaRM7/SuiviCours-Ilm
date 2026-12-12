# T01-A — Rapport de reprise et preuves fictives

12 décembre 2026 · [Mission](../T01-A-SOCLE-INTEGRITE-CODEX.md) exécutée sur demande du propriétaire. **À revoir, T01 et T08 restent ouverts.** Branche `codex/t01-a-integrite` dérivée de `refonte/v2` à `6b831547cd6d40a462344f88f06ba3ed43ea8c9e` vérifié sur GitHub. [Code expérimental](../../../../../experiments/t01-a) au commit `1ddd1d303efb79304f2f6cabe3057538ec002d53`. Aucun changement du produit, des règles, de la CI ou des dépendances du projet. Workflow unique vérifié (`deploy.yml`, push sur main ou déclenchement manuel). Aucune fusion ni mise en service.

Le critère technique était de retrouver chaque pièce attendue sur une nouvelle instance, de signaler toute divergence testée et de conserver une preuve séparée des défauts connus. La preuve se limite à une fixture fermée. D013 reste une hypothèse. D016 et D051 demeurent inchangées.

## Reproduire

Depuis la racine d'un clone propre avec l'historique de la branche, sous Linux avec Git, Bash, Python 3, curl, Java 21, Node 24, npm, Chromium à `/usr/bin/chromium`. Prévoir les ports locaux libres 14373, 18080, 19099, 19199 et ceux de la suite Firebase (dont 4400, 4500 et 9150). Le port Functions 15001 reste sans serveur.

```bash
npm ci --ignore-scripts --no-audit --no-fund
npm run build
bash experiments/t01-a/run.sh
```

Le script inclut `node --test experiments/t01-a/*.test.mjs`, exécutable seul sans émulateurs. Il vérifie la somme du [harnais P01-A.1](../../audit/P01-A1-RECETTE.md), en extrait les blocs utiles et copie les sources de la base par Git. Produit identique à la base P01-A.1 pour src, functions, règles et fichiers npm. UID fictif substitué dans la copie des règles seulement. Services Auth, Firestore et Storage de démonstration en boucle locale, navigateur filtré. Aucun compte Firebase, fichier d'environnement ou secret à fournir. Les téléchargements publics npm et des émulateurs nécessitent du réseau au premier passage. Installation des outils hors dépôt, versions directes fixées, transitives de la CLI non verrouillées.

Le dossier temporaire annoncé contient `evidence/{before,after,dump,integrity,zip}.json`, une copie incomplète, le dump natif et les journaux locaux. Garder ces fichiers locaux. Le script s'arrête sur erreur, y compris si un scénario P01 ne reproduit plus un défaut attendu. Requalifier alors le scénario avant de changer son assertion. Le refus Firestore de l'autre compte est intentionnel dans la fixture. Chaque exécution utilise un dossier neuf.

## Inventaire statique et limites de lecture

Reprise de [P01-A données](../../audit/P01-A-DONNEES-SECURITE.md), [complément](../../audit/P01-A1-COMPLEMENT.md) et [clôture](../../audit/P01-BC-CLOTURE.md). Points de contrôle dans `src/lib/*Repository.ts`, `src/app/App.tsx`, `src/pages/RevisionPage.tsx`, `scripts/seed.js` (lecture seule), `functions/index.js`. Les nombres concernent exclusivement le jeu T01-A.

| Périmètre | Patrimoine et liens à préserver | Échantillon et limites |
|---|---|---|
| professeurs → modules → cours, slugs | Chemin complet, ordre, horaires, slug et réservation, statut, compteur, numéro, titre, dates, validation, six étapes et obsolescence. ID de cours construit avec module et numéro. | 1 professeur, 1 module, 2 cours, 1 slug. Les routes par ID court peuvent être ambiguës. Contrôler collisions et champs de tri manquants. |
| artefacts → versions | Brut, correction, synthèse, fiche, prompt image, tête, texte, date, vN et restoredFromVersion. | 5 têtes et 10 versions comparées, même sans déduire la liste des versions de la tête. Une version déjà écrasée reste indétectable sans référence antérieure. |
| references, prompts | ref-NN, formulation, langue, attribution, choix et validation, lot d'origine à établir. Gabarit, version, modèle et activation. | 2 références et 1 prompt. Le rang seul ne garantit pas l'identité. Aucun contrôle religieux ni reconstruction des choix écrasés. |
| images, audio, Storage | Chemins sous le cours, IDs, ordre, taille, MIME, nom, URL et chemin historique, prompt et vérification. audioParts et alias de première partie. | 2 documents image, 2 PNG et 2 suites d'octets audio fictives. Parcours récursif du bucket. Aucun décodage, test d'URL ancienne seule ou contrôle de générations historiques. URL potentiellement sensible. |
| vocabulaire, reviewMarks | Clé, variantes, tags, occurrences et première apparition. Marque par kind et itemId nettoyé, href, méta et date. | 1 terme, 1 marque de cours. Contrôler collisions de nettoyage, marques document/source/image/terme, slug et liens croisés. |
| users/{uid}/appState et aiJobs | Clés new-course, treatment-…, artifact-…, image-upload-…, revision. Brouillons et révisions. Job, étape, session, statut, entrées restantes, modèle, résultat, erreur, dates et acquittement. | 2 états et 1 job minimal. Le curseur de révision (mode, index, face) ne fournit pas un historique de tentatives. Aucun registre durable de tentatives pédagogiques ou de chaque exécution distante identifié dans ces chemins. Préserver toute observation existante et son lien à la version. Tentative simulée uniquement dans le contrat A-25. |
| Liens et accès | /modules/:moduleId et rayons, /cours/:courseId et variantes complet, ressources, traitement, sources, lecture, édition, /images/:courseId/:imageId, ancres et liens Markdown. UID, règles et droits associés. | Reconnexion locale, contrôle de href et des chemins sur le jeu déclaré. Pas de recette exhaustive des routes, du stockage local, d'Auth ou des permissions effectives. |

## Résultats et périmètre CR2

Debian 13 x86_64, Node 24.22.3, Java 21, Firebase CLI 14.27.0, Firestore 1.19.8, runtime Storage 1.1.3, Vite 7.3.6, Playwright Core 1.66.0 et Chromium 156.0.8078.79, 1440 × 900 CSS pour P01, UTC. Les autres contrôles sont sans écran. Build TypeScript/Vite réussi (357 modules). [Extraits de sortie](execution.txt) du passage avec outils préinstallés via `T01_TOOLS=/tmp/ilm-tools` (chemin absolu vers le parent de node_modules). Aucune assertion en échec. Second passage complet avec installation par défaut réussi au commit du code ci-dessus. Même relevé ZIP, même relevé des défauts et égalité avant/après confirmée à nouveau par cmp.

### Restauration expérimentale réussie — B-A37, EX-24, PC-17, SF-26, RC-07

1. Fixture P01 enrichie sur instance fraîche, lectures SDK serveur et inventaire par chemins attendus dans 17 collections ou sous-collections. Vérification des relations explicites, numéros, versions et objets puis export natif à l'arrêt. [Manifeste commun](manifest.json) de 30 documents et 4 objets. SHA-256 des documents JSON à clés triées, tableaux ordonnés, octets Storage avec taille et MIME.
2. Contrôle SHA-256 des 15 fichiers exportés. Copie volontairement privée d'un blob refusée avec ENOENT avant tout import. Sur copies en mémoire, 11 refus attendus obtenus, dont référence ou version absente, parent cyclique, tête divergente, compteur bas, orphelin et empreintes altérées.
3. Nouvelle instance locale vide sur les mêmes ports, import officiel, reconnexion, aucune réinjection. Fichiers before.json et after.json identiques par `cmp`, SHA-256 des fichiers formatés `2b3080d65034017fb1b85b1e3dea2633bca07444960ba853a8f6f40ae8924f80`. La sortie console calcule le SHA-256 du JSON compact. Les URL générées varient entre exécutions, comparer au sein du même passage.

La liste Firestore est fermée, sans découverte de collections inconnues. Le manifeste ne généralise pas la sérialisation des types natifs. Les empreintes locales ne signent pas le dump et ne garantissent pas la cohérence entre services en activité. Une copie fidèle peut conserver des incohérences. Aucun diagnostic d'exhaustivité réelle.

### Critères produit échoués — défauts reproduits sur une troisième instance

[Relevé concurrence et coupures](integrity.json) et [relevé ZIP](zip.json). Les assertions de caractérisation ont réussi. L'entrelacement est imposé et les interruptions sont injectées. La fréquence en usage réel demeure inconnue.

| Risque · RC-02/06/07/08 | Attendu pour une future correction | Observé |
|---|---|---|
| A-13 | Réservation unique, compteur monotone | Même ID 40 renvoyé deux fois, titre B seul, compteur 43 puis 42 malgré les deux documents. |
| A-14 | Conflit explicite ou conservation des deux écritures, historique indépendant de la tête et reprise cohérente | v3 B remplace A, recréation et restauration écrasent v1 puis v2. Après interruption, tête différente de v3 et étape non faite. |
| A-16 | Rapprocher références et objets dans les deux sens avant toute reprise | Après dépôt interrompu, 1 objet sans partie. Après interruption inverse, une partie pointe vers un objet absent. Cas image équivalent non joué. |
| A-17 | Signaler les omissions et réserver la restauration à une sauvegarde contrôlée | 404 simulée, 3 images annoncées, 2 archivées. Trois Markdown identiques mais aucun brut, prompt image, audio, référence ni historique dans les fichiers du ZIP de consultation. |

### Contrats en mémoire réussis, intégration non exécutée

Selon [E.6](../../design/P03-E-CONSOLIDATION.md) et [F.4](../../design/P03-F4-MATRICE-RECETTE.md), 4 tests Node dont refus d'un substitut de ZIP et trois exemples synchrones. Aucun verrou distribué, coût ou mécanisme de reprise réel démontré.

- A-23, PE-06, IM-09/11 et GP-08. Même source, ID et révision après renommage ou coupure, conflit de contenu signalé, une prise en charge, aucun rejeu aveugle si résultat incertain ou terminal.
- A-24, PE-16 et EXC-11. Corréler job, entrée et brouillon. Conserver un résultat tardif en attente sans écraser la saisie, ignorer le doublon.
- A-25, PE-16, GP-11 et CPUB-11. Refuser lot périmé et mutation partielle. Ajouter une version à la restauration, conserver la tentative et requalifier uniquement les dépendants concernés.

## T01-B proposé, non autorisé et non exécuté

1. Faire valider séparément périmètre privé, responsable, emplacement, coûts, fenêtre cohérente, objectifs de perte et durée de reprise. Proposition à arbitrer pour l'exercice ponctuel, conservation chiffrée 30 jours avec revue au terme, sans purge automatique. Fréquence future à décider.
2. Autoriser des accès temporaires minimaux en lecture sur la source et en écriture sur une cible distincte. Séparer garde des clés, stockage privé versionné et vérification. Journaliser les accès. Aucun dump, jeton, URL ou identifiant dans Git. Qualifier à part Auth, règles, index, IAM, secrets et configuration.
3. Inventorier toutes les collections et sous-collections, y compris sous parents absents, objets et générations disponibles, états locaux, droits et dépendances. Fixer un point de cohérence ou rapprocher les deltas. Relever les lacunes initiales. Conserver les orphelins. Comparer les totaux, tailles, types et empreintes par chemin, sceller le manifeste indépendamment.
4. Restaurer dans une cible vide isolée, traitements, files, notifications et sorties désactivés. Vérifier exhaustivité, empreintes, droits, liens hérités, téléchargements, historiques, brouillons et reprise après déconnexion. Chronométrer et documenter les écarts. Bloquer la qualification en cas de pièce absente ou divergence inexpliquée.
5. Validation distincte du propriétaire sur les résultats privés et le devenir des copies. Toute migration, écriture de masse, suppression, remise en service ou modification d'architecture nécessite une autre autorisation.

## Prochaine mission proposée, sans lancement

T02/T03 sur interfaces factices uniquement. Simuler une source paginée Granola, une boîte de réception Dot, une file et un service MCP à droits minimaux. Tester texte incomplet contre résumé, double livraison simultanée, rattachement ambigu, révocation avant reprise, refus hors périmètre, réponse incertaine et journal expurgé. Reprendre les contrats PE-06/16 avec deux clients, coupures et redémarrage effectif. Arbitrer identité, scopes, limites et rétention avant toute connexion. T03/T08 avant exposition, T04/T09 avant autonomie, P10 pour intégration, P09/P12 pour appareils physiques. Aucun accès aux données réelles, fournisseur, file distante ou service payant dans T01-A.
