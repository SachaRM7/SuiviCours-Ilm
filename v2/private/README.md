# Lecture privée D061

Une seule séance hors Git, sur ordinateur personnel protégé. Les fichiers de lecture contiennent le texte en clair. Ne jamais les publier. Aucune écoute réseau ou installation PWA. La V1 et le banc fictif restent indépendants.

Depuis v2 avec dépendances du verrou racine, Node 24, Python 3.12, jsonschema 4.26.0 et httpx 0.28.1, lancer `npm run check`, `node private/build.mjs`, puis `python3 -B private/course.py /chemin/prive/source.txt` pour une première copie UTF-8. Sans argument, réutilisation de la copie protégée. Ouvrir **~/.ilm-d061/Lecture.html** localement. Le contrôle `node private/read.cjs` utilise Playwright et les navigateurs locaux sans capture. Pour l’iPhone, utiliser le PDF privé, sans site à ouvrir. Une consultation interactive hébergée demanderait un accord distinct.

Pour une liaison HTTP protégée du runtime Cloud, vérifier au préalable sa restriction à api.anthropic.com. La commande `ILM_D061_HTTP_SECRET=1 python3 -B private/direct.py access` utilise le routage et les certificats gérés pour demander uniquement les métadonnées du modèle, sans ouvrir la source ni le registre. Conserver cette option pour la génération si la liaison a été confirmée. Un refus 401 suspend la suite. Ne jamais journaliser la valeur ou la réponse brute.

L’émetteur serveur est indépendant du lecteur. `python3 -B private/direct.py status` ne contacte aucun service. Il lit le registre unique dans le même dossier privé. Ne jamais le réinitialiser ou changer de poste pour relancer un effet incertain. Le secret du projet existant est lu uniquement à la demande via Google Cloud CLI, version latest, sans affichage. Un secret d’environnement protégé peut aussi le fournir. Aucun secret en argument, dans le navigateur ou dans Git.

Avant la génération payante, l’opérateur vérifie les droits de transmission, le compte, la rétention, les conditions, le tarif et la provision existante sans recharge. Les variables locales ILM_D061_AUTHORIZED=1, ILM_RATE_CHECKED (jour vérifié AAAA-MM-JJ) et ILM_PREPAID_BOUND=2 attestent ces contrôles, y compris au maximum 2 EUR TTC par USD tous frais inclus. Sans preuve, ne pas les définir. La commande `python3 -B private/direct.py generate` vérifie le modèle, utilise le comptage puis réserve avant une seule émission. Hypothèse ponctuelle Claude Haiku 5.5 pour le contexte long et la borne au tarif supérieur, 1 million de jetons d’entrée à 0,50 USD et 40 000 de sortie à 2,50 USD par million, soit 0,60 USD et 1,20 EUR au maximum sous ces conditions. Estimation d’usage en micro-USD distincte de la facture. Aucun renvoi automatique. STOP dans le dossier privé ferme l’admission.

Le sous-ordre `python3 -B private/direct.py count` **transmet le texte** au seul endpoint de comptage gratuit. Il exige l’autorisation de transmission, le contrôle du tarif et les mêmes vérifications de confidentialité. Il s’arrête sans génération. Le résultat daté reste hors dépôt. La génération le réutilise le même jour uniquement pour une opération identique. Le registre de facturation reste indépendant. Le contrôle des métadonnées et le comptage ne renseignent ni le crédit disponible ni la recharge automatique.

Après validation structurelle, relire en privé le candidat en regard de chaque passage, avec les conditions, les termes FR/AR, les voix, les incertitudes et les références. Ne libérer qu’après concordance. L’empreinte du candidat relu dans ILM_REVIEWED_SHA256 lie `python3 -B private/direct.py release` à cette version. L’édition Claude dispose de sa propre sortie privée Etude-Claude.html. Après libération, exécuter `node private/study.cjs Etude-Claude.html` puis `node private/print.cjs Etude-Claude.html`. Le lecteur et le PDF éditoriaux préexistants restent indépendants. Une réponse même rejetée après décodage peut rester en quarantaine privée pour analyser son texte final et sa consommation sans nouvel envoi. En cas d’écart, suspendre, conserver l’original et le reçu. Les schémas seuls ne prouvent pas le sens. La révision locale utilise l’auto-évaluation sur la session.

Consultés le 12 décembre 2026, [modèles](https://platform.claude.com/docs/en/models/overview), [tarifs](https://platform.claude.com/docs/en/about-claude/pricing), [comptage](https://platform.claude.com/docs/en/build-with-claude/token-counting), [sortie structurée](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) et [rétention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention). Ces indications publiques ne prouvent ni les droits ni le régime du compte concerné.

## Édition locale indépendante du transport

Le propriétaire a demandé de poursuivre sans connexion au fournisseur. La vérification ultérieure de l’accès au modèle n’a transmis aucun document. Le parcours ci-dessous consomme une édition de travail préparée dans le dialogue, attribuée à Codex, sans appeler de service. Il ne valide ni ne déclenche la génération Claude. Il n’écrit aucun reçu API.

- Sur iPhone, télécharger le PDF personnel, le conserver dans Fichiers sur l’appareil et ouvrir le sommaire de la deuxième page. Les questions et les corrigés sont séparés et reliés. Les annotations dépendent du lecteur PDF.
- Pour les interactions, télécharger le HTML autonome sur un ordinateur personnel, puis l’ouvrir dans un navigateur autorisant les fichiers locaux. Le lecteur garde les réponses en mémoire pour la session. Une nouvelle ouverture réinitialise la session. Le bouton Fermer masque la lecture, sans supprimer le fichier. Les copies sont en clair. Ne pas les mettre sur un hébergement ni dans le dépôt. La présence d’un fichier STOP suspend les nouveaux exports, sans effet rétroactif sur les exemplaires remis.
- Reproduction locale depuis v2, avec les dépendances indiquées plus haut et Playwright pour les contrôles et l’impression. Conserver hors dépôt dans ~/.ilm-d061 la copie d’origine protégée et editorial.json, objet contenant title, subtitle, sha et result au format course.schema. Après examen du texte, des réserves et des liens, indiquer l’empreinte SHA-256 exacte du fichier éditorial relu dans ILM_EDITORIAL_REVIEW. Exécuter successivement les commandes ci-dessous. Le nom numéroté permet de conserver la livraison précédente. Aucun écrasement du PDF.

```sh
npm run check
node private/build.mjs
python3 -B private/editorial.py Etude-2.html
node private/study.cjs Etude-2.html
node private/print.cjs Etude-2.html
```

Le contrôle exige la correspondance des passages et des locuteurs, les extraits littéraux du texte brut et la conservation des séquences arabes en lecture corrigée. Le contrôle Playwright relit la copie et les supports, parcourt les exercices, le retour aux sources et les largeurs de 320 à 1024 px. WebKit ouvre le fichier local. Chromium utilise une réponse en mémoire sur un domaine réservé, sans serveur. Le contrôle ne prouve ni l’exactitude audio, ni la validité des références, ni la compatibilité avec un iPhone physique.
