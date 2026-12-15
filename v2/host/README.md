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

## Ajouter un cours dans la V2 privée

Depuis Accueil ou Cours, ouvrir **Ajouter un cours** (#add), choisir le module, renseigner le titre et coller le texte complet. Vérifier la première et la dernière phrase. Confirmer l’intégralité puis **Enregistrer et continuer**. L’original et le libellé sont chiffrés sur le serveur. Le contrôle automatique ne peut pas savoir si le presse-papiers contenait toute la séance. Un même texte normalisé ressaisi par ce canal retrouve le premier dépôt. Cela ne détecte pas toutes les variantes ni toutes les archives.

Sur la fiche du brouillon, confirmer séparément le comptage et une génération. Deux possibilités si la clé est réservée au fil Cloud.

- **Via mon fil Codex** puis **Confier à Codex**. Écrire « prêt » dans le fil de travail dans les 24 h. Le fil traite une seule offre via le relais signé. Le retrait est possible avant la prise en charge, sans annuler rétroactivement une lecture ou un comptage. Le délai limite le droit de prise en charge, pas la conservation du brouillon. Actualiser le statut ou revenir dans Cours.
- **Ici avec ma clé Anthropic**. Saisir la clé seulement dans l’application privée puis **Générer avec Opus 5.5**. Garder la page ouverte. Le serveur transmet la clé à Anthropic pour cette opération sans la persister. Ne pas envoyer de clé au fil.

Pour le relais, après demande explicite seulement, vérifier l’audience, l’origine, la cible et la présence du secret HTTP dans le même environnement autorisé. Depuis v2, exécuter une seule fois `python3 -B heritage/manual_relay.py approved-paste` avec l’accès technique Sites fourni sur stdin non journalisé, sans écho (objet JSON origin, project, token). La signature privée de livraison est hors dépôt. Le comptage transmet le texte au fournisseur. La réservation atomique précède la génération. Une réponse incertaine exige un rapprochement avant toute autre tentative. Ni planificateur ni réessai. Après confirmation du premier envoi, ne jamais répéter la commande pour contourner un contrôle.

Le modèle est claude-opus-5-5, au tarif standard retenu de 4 et 20 USD par million de jetons en entrée et sortie. Revérifier tarif et crédit prépayé avant usage. La borne de 5 USD correspond à 10 € TTC par séance manuelle confirmée sous l’hypothèse confirmée de 2 € TTC maximum par USD. Le plafond de sortie est calculé après comptage majoré, au plus 64 000 jetons. Aucun outil, cache demandé ou recharge. Il s’agit d’une estimation conditionnelle, la facture reste celle du fournisseur. Un texte trop long peut rester en brouillon. Les contrôles de structure et d’appui textuel ne garantissent pas la fidélité sémantique ou l’authenticité religieuse.

Contrôle ciblé hors ligne depuis v2 dans l’environnement privé équipé (Node 24, Playwright WebKit, Python avec httpx et cryptography). Utiliser l’assemblage privé local incluant le vrai vérificateur de signature et le paquet Online fraîchement construit, sans remplacer les fichiers publics de vérification spécifiques à la cible par les fichiers neutres du dépôt.

```sh
npm run check
node host/build.mjs
# Après assemblage local avec pack.mjs dans le répertoire privé
ILM_TEST_WORKER="$SITE/dist/server/index.js" node host/manual.test.cjs
```

Le test invoque test_manual_relay.py en local sur des tubes et remplace les appels au fournisseur. La commande de génération réelle n’est jamais nécessaire au test. Pour actualiser le contrat partagé après révision de D061, exécuter `python3 -B private/manual_contract.py` puis vérifier les différences.

## Réponses aux exercices de la V2 privée

L’élève peut enregistrer sa réponse sans note ou choisir **Préparer la correction avec Opus**. Le second choix enregistre une demande privée révocable pendant 24 h, tant que le relais ne l’a pas prise en charge. Pour la traiter, le propriétaire écrit « corrige mes réponses » dans son fil Codex Ilm. Dans **Révisions**, utiliser **Actualiser les corrections** puis **Historique**. Un exemple de réponse reste accessible indépendamment de l’analyse.

Depuis v2, avec le profil de livraison privé, fournir sur l’entrée standard protégée le même objet d’accès Sites que pour le contrôle de livraison (origin, project, token). Ne placer aucun secret en argument, dans le dépôt ou dans les journaux.

- Utiliser `python3 -B heritage/tutor_relay.py status` pour compter les demandes en attente sans appel au fournisseur.
- Uniquement après demande explicite du propriétaire, utiliser `python3 -B heritage/tutor_relay.py approved-answers N` pour au plus N réponses (1 à 10). Le relais vérifie le modèle, réserve la demande et compte les jetons avant l’envoi. Une tentative par réponse, arrêt à la première incertitude, sans relance automatique. Entrée limitée à 5 000 jetons et sortie à 1 200. Vérifier le barème de 4 et 20 USD par million de jetons et la borne de 2 EUR TTC pour 1 USD avant utilisation du plafond de 0,20 EUR TTC par réponse.
- Le passage source, la question, les attendus, la réponse de référence et celle de l’élève sont transmis. Les annotations et les autres cours restent privés. Une citation absente du passage invalide la correction.

La publication privée utilise le dépôt Git du Site. Conserver ses modules privés lors de la mise à jour, dont editorial.mjs. Le fichier du dépôt public est intentionnellement vide de contenu de cours. Le workflow Firebase de la V1 est indépendant.
