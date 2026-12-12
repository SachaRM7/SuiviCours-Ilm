# D062 · Accès réservé au propriétaire

Le point d’entrée Online utilise les composants ATLAS et projette une seule édition vérifiée dans la bibliothèque. Le serveur requiert simultanément la politique Sites réservée au propriétaire, l’origine dédiée et l’identité de session transmise par la passerelle. Ne pas exposer directement ce serveur. Les chemins de connexion et déconnexion sont gérés par Sites.

Le cours et les événements sont chiffrés en AES-GCM. Chaque événement est lié au compte, à la version et à son rang. Attendre la confirmation avant de quitter. Une réponse incertaine exige une relecture. Le journal conserve les versions antérieures des annotations, y compris après effacement dans l’interface. La table de secours se trouve dans la même base et ne protège pas de sa perte totale. La lecture et les rappels déclarés ne certifient pas la maîtrise.

## Vérification privée hors réseau

Depuis v2, avec les dépendances du dépôt, Node 24, jsdom 26 disponible pour le test DOM et les fichiers privés D061 à leur emplacement initial. Ne jamais déposer ces fichiers dans le dépôt ou en CI.

```sh
npm run check
python3 host/export.py
node host/build.mjs
cd host
../../node_modules/.bin/esbuild worker.mjs --bundle --platform=browser --target=es2022 --format=esm --outfile=dist/server/index.js
node verify.mjs "$HOME/.ilm-d061/upload.json"
node dom.cjs
```

Le test utilise une base jetable et des identités locales. La construction de la cible privée avec pack.mjs est réservée à son propre répertoire Sites. Aucun import dans la version livrée. Pour fermer, suspendre uniquement cette instance ou activer ILM_LOCK à 1 sur celle-ci et appliquer le verrou. Conserver la clé de chiffrement, la base et la politique privée. Ne jamais rétablir une version contenant le canal d’import.

## D063 · Prochaine séance, désactivée par défaut

Une fois autorisée, la nouvelle séance du même module apparaît sous **Cours** après rechargement. Carnet, reprise et révisions concernent la séance active. Les extraits non étayés sont écartés. Les passages incertains reviennent à l’original. Les contrôles automatiques ne prouvent ni le sens, ni l’identité des voix, ni l’authenticité des références.

**Recette ciblée** depuis v2, après la construction ci-dessus, avec Python 3.12, httpx, jsonschema et cryptography, jsdom 26 et le commit D062 accessible. Aucune clé requise.

```sh
node private/test_dot.mjs
python3 -B private/test_next.py
```

Le premier test injecte uniquement les réponses du connecteur et du canal privé. Le second transmet un enregistrement bilingue de contrôle au Worker compilé avec signature réelle et SQLite jetable, puis rouvre le journal et le lecteur D062. Le fournisseur est remplacé dans ce test. Les deux tests ne constituent pas une exécution planifiée.

**Activation réservée à l'accord D063.** Conserver la cible privée, le manifeste et les liaisons existantes. Vérifier la copie D061, la récupération du journal et le rollback avant modification. Préserver la version 4 privée. Ajouter uniquement la capacité mcp du manifeste, intake.mjs et le schéma additif 0001 en plus du Worker et de la coque reconstruits. Ne pas rejouer 0000. Garder la clé et l’origine. En cas d’incident, suspendre, désactiver ILM_CATALOG et revenir au code v4 sans supprimer de tables. Ne pas revenir au chargeur initial.

- Premier accès exclusivement propriétaire. Le MCP Sites sur /mcp propose ilm_status et ilm_pause. Le client de tâche utilise le même protocole JSON-RPC sur /task avec accès de service Sites et signature Ed25519 liée à l’origine et à l’autorisation. Il ne peut pas lire les annotations. La copie de sûreté vérifiée en transaction avant admission reste dans la même base. La tâche requiert le même environnement Cloud et une autorisation Granola fonctionnelle en arrière-plan.
- Configuration privée uniquement après accord. Dans ~/.ilm-next (0700), runner.key contient 32 octets aléatoires privés et policy.json les paramètres approuvés (0600). ILM_RUNNER reçoit uniquement la clé publique brute en base64. ILM_NEXT reçoit le sous-ensemble JSON grant (32 octets aléatoires en hexadécimal), parent (ILM_DIGEST inchangé), module (terme du titre approuvé), start et end (millisecondes UTC, intervalle ≤ 24 h), zone IANA, cap (1200000 micro-EUR). Ajouter côté Cloud project, origin, keywords, enabled, prepaid et rateUntil uniquement après validation de la cible, du tarif et de la borne TTC. ILM_CATALOG vaut 1 pour l’activation. Retrait par STOP dans le dossier, suspension côté serveur par ilm_pause. Aucun secret dans les instructions de tâche.
- Après accord, qualifier sur la même instance le refus anonyme, le statut signé, puis le passage du connecteur via une tâche Cloud bornée. Lancer la fonction par défaut de private/dot.mjs avec les outils Cloud injectés depuis la révision vérifiée. Ne retourner que son état. Recherche limitée aux captures du propriétaire à la fin du créneau. Vérifier la pagination et le format réel avant toute transmission à Claude. Un titre ambigu, un format non reconnu ou une réponse incomplète arrêtent le traitement. Une tâche horaire limitée à 24 heures après le créneau est proposée, à interrompre dès publication ou exception. Si le Dot ne reprend pas les accès, l’unique repli proposé est une tâche Codex sur ce même environnement, avec le même script et les mêmes limites. Aucun second planificateur simultané.
- Une réservation de 1,20 € TTC maximum pour une émission avec le barème haut D061 (0,60 USD et borne de 2 EUR TTC par USD, à reconfirmer). Estimation en micro-USD, débit réel inconnu jusqu’au rapprochement. Un envoi incertain reste réservé. Seule la livraison d’une réponse déjà contrôlée et chiffrée peut reprendre automatiquement. Tout renouvellement suppose une autre autorisation et un plafond distinct.

### Activation D063

La version 5 et une seule tâche privée ont été activées après accord (J0093). Le contrôle signé de prévol vérifie la copie et le déchiffrement sans exporter d’événement. Le client accepte les réponses structurées et les enveloppes XML bornées. Seule la recherche vide a été observée sur Granola à l’activation. Les cas non reconnus doivent rester fermés. Une fois la publication annoncée, recharger puis ouvrir **Cours**, choisir la nouvelle séance et vérifier le Carnet de chaque séance. Ne pas déclencher une nouvelle génération en cas de retard.
