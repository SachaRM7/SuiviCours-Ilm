# App Ilm V2 · découverte P10-E.0

Sur un ordinateur avec Node 24, Python 3.12 et jsonschema 4.26.0 disponibles dans le terminal. Environnement de démonstration local sur données inventées. Aucun identifiant à fournir.

- Archive de découverte déjà compilée, ouvrir le dossier extrait puis exécuter `bash start.sh`.
- Dépôt complet, installer le verrou à la racine avec `npm ci --ignore-scripts --offline --no-audit --no-fund` si le cache est prêt. Construire avec `npm --prefix v2 run build` puis lancer `bash v2/start.sh`.
- Ouvrir **http://127.0.0.1:4178/?case=production** dans une nouvelle fenêtre privée. Attendre « 2 sur 2 accessibles ». Ouvrir **Mesurer un rectangle → Ouvrir la séance → Lire le calcul**. Passer par **Étudier cette séance → Des dimensions à l’aire → Étudier le calcul → S’exercer**. Saisir « 6 cm² », vérifier puis consulter l’historique. Menu → Continuité → Synchroniser localement confirme les écritures auprès du banc.
- Remplacer `production` dans l’adresse par `incident`, `ambiguous` ou `manual` pour voir les exceptions. Ne jamais saisir de contenu privé. Fermer avec Ctrl+C. Pour conserver le banc entre deux lancements, définir au préalable `export ILM_LAB_DIR="$(mktemp -d)"` une seule fois dans le terminal et garder le même profil navigateur. Sinon un nouveau répertoire temporaire est créé à chaque démarrage. Aucun effacement automatique des données du navigateur.
- Le serveur écoute sur la boucle locale de cette machine uniquement. Un téléphone ne peut pas s’y connecter. Ne pas exposer le port.

La livraison reste soumise à revue et décision du propriétaire. Guide et résultats dans `docs/ressources/refonte-v2/missions/p10-e0` sur la branche `codex/p10-e0-local`.
