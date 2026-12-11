# P01-A — Audit technique et fonctionnel de référence

Statut : mission préparée, non exécutée. Responsable d'exécution proposé : Codex. Revue indépendante : ChatGPT ; validation finale : propriétaire.

## Mission

Audite en profondeur SuiviCours-Ilm avant la refonte V2. Ne développe pas la V2 et ne corrige pas les défauts constatés. Constitue un état de référence vérifiable, exhaustif et réutilisable pour éviter toute régression.

### 0 — Préconditions et sécurité

- Dépôt : https://github.com/SachaRM7/SuiviCours-Ilm. Branche autorisée : refonte/v2. Consulte le dernier commit distant, AGENTS.md et tous les documents de docs/ressources/refonte-v2/. Préserve les modifications locales et les autres branches ; si le worktree est sale, utilise une copie ou un worktree isolé. Ne rebase, ne force et ne supprime rien.
- Ne pousse jamais sur main, ne lance jamais le workflow de déploiement, ne déploie rien et ne modifie aucune donnée réelle. Le dépôt est public.
- Ne contacte aucun fournisseur IA payant ni service de production pour effectuer des tests sans accord explicite. Pas d'export réel, pas de secrets, de données personnelles, de transcriptions ou de captures sensibles dans les commits, logs ou rapports. Ne retranscris pas les valeurs des identifiants sensibles déjà présents : signale seulement leur emplacement et le risque.
- Utilise un environnement local isolé, données fictives, émulateurs Firebase si disponibles. Vérifie la configuration effective avant toute exécution : Auth, Firestore, Storage, Functions, tâches et réseau. Ne lance pas les seeds ou scripts tant que leur cible et leurs effets ne sont pas prouvés sûrs. Les mocks ne prouvent pas le fonctionnement des services réels.
- En cas d'accès indisponible ou de risque, poursuis les parties indépendantes et consigne précisément le blocage.

### 1 — Cartographie et état de référence

Inventorie exhaustivement routes et écrans, composants, hooks, styles, repositories, types, configuration, scripts, règles Firebase, Cloud Functions, PWA, dépendances, CI/CD et tests. Identifie les responsabilités, flux de données, couplages, doublons, code inutilisé et écarts entre spécifications historiques et code. Vérifie ou corrige les constats A-01 à A-10 de 02-AUDIT.md par preuves.

### 2 — Données et sécurité

Cartographie les collections, sous-collections, artefacts, fichiers Storage, identifiants, relations, versions, numérotation, obsolescence, sauvegarde/export/restauration, accès et suppressions. Analyse risques de perte, doublons, données orphelines, concurrence, compatibilité historique et règles d'autorisation. Vérifie les frontières Auth/Firestore/Storage/Functions, secrets, accès serveur, validation des entrées, contenu non fiable, XSS, liens et dépendances. Distingue risques de code et exposition réellement démontrée. N'effectue aucun test intrusif sur production. Analyse le déploiement automatique et manuel.

### 3 — Pipeline IA existant

Suis chaque étape, des entrées aux résultats : création, transcription, correction, synthèse, sources, fiche, image, vocabulaire, prompts, jobs asynchrones, persistance, versionnage, reprise, relance et invalidation aval. Pour chaque étape : déclencheur, fournisseur/modèle configuré, prompt/version, format, validation, coût potentiel, erreurs et limites. Analyse conservation de l'original, distinction professeur/IA et preuves des références. Identifie les composants réutilisables et obstacles à Granola, MCP/Dot, Claude exclusif, Kutub/Qaf et rendu graphique par code. Ne construis aucun de ces composants et ne présume aucun accès externe opérationnel.

### 4 — Parcours et UX observables

Inventorie tous les parcours existants (connexion, accueil, cours/modules, lecture et documents, images, création, traitement, validation, recherche, révision, vocabulaire, prompts, exports), y compris états vide, chargement, erreur, données anciennes, reprise, édition, annulation et exceptions. Vérifie les liens, navigation, gestes, scroll, zoom, focus, clavier, lecteur FR/AR, textes bidirectionnels, tableaux, citations, polices, contrastes, cibles tactiles, réduction du mouvement et responsive. Si possible, utilise un navigateur sur application locale alimentée exclusivement par fixtures fictives ; documente l'environnement, captures et écarts observés à des tailles mobiles et desktop représentatives. Un viewport iPhone émulé n'est pas une recette sur iPhone physique. Un écran sans accès authentifié reste non vérifié. N'invente ni captures ni résultats. Ne choisis pas de nouvelle DA.

### 5 — Qualité et mesures

Inspecte les scripts avant exécution. Sur copie isolée, lance lint, build/typecheck et tests existants ; si possible mesure bundles, latence, chargement, navigation, lectures Firestore (estimées ou mesurées, distinguer), cache PWA, réseau faible et hors ligne. Analyse couverture, architecture CSS, composants volumineux, accessibilité et maintenabilité. Pour les vérifications manquantes, fournis des scénarios reproductibles, pas des résultats inventés. Utilise des tests temporaires hors dépôt si sûrs ; ne change pas le code, la configuration, les dépendances ni les lockfiles versionnés.

### 6 — Conclusions et préservation de l'existant

Pour chaque constat, attribue un ID stable (conserve A-01 à A-10), domaine, gravité (bloquant/critique/majeur/modéré/mineur), preuve fichier:ligne ou scénario, résultat attendu/réel, impact, degré de certitude, recommandation, priorité et dépendances. Sépare confirmé statiquement, reproduit, hypothèse, non testé, non applicable. Inventorie les acquis à conserver, les risques de régression et les arbitrages. Ne transforme pas une recommandation en décision.

### 7 — Livrables et clôture

Dans docs/ressources/refonte-v2/ :
- Actualise 02-AUDIT.md en synthèse, en préservant les constats et leur historique.
- Crée audit/P01-A-CARTOGRAPHIE.md, audit/P01-A-DONNEES-SECURITE.md, audit/P01-A-PIPELINE.md, audit/P01-A-PARCOURS-UX.md et audit/P01-A-TESTS-RISQUES.md. Évite la redondance ; relie chaque preuve à son constat.
- Les rapports comprennent les commandes et résultats réellement obtenus, environnements, limites, tests non effectués, matrice de couverture des parcours, risques et recommandations.
- Actualise 05-ROADMAP.md et 07-JOURNAL.md ; registre 06-DECISIONS.md seulement si nécessaire et uniquement en distinguant propositions et validations.
- P01-A peut être marqué À valider après livraison documentée ; P01 reste En cours tant que revue indépendante et vérifications indispensables manquent. N'engage pas P02.
- Avant commit, vérifie le diff et l'absence de données sensibles : seules les modifications documentaires autorisées sont versionnées. Commit cohérent et push normal sur refonte/v2 si possible ; vérifie le commit distant. Si conflit ou permissions insuffisantes, ne force pas ; fournis le diff ou les chemins locaux et explique le blocage.

Rapport final : commit et branche audités, commit de livraison, fichiers, couverture, principaux constats et gravités, tests réussis/échoués/non exécutés, blocages et propositions de suite. Aucun changement applicatif, aucune action de production. La mission s'arrête à l'audit.
