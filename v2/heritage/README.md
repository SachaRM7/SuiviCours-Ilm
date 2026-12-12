# D064 · Reprise privée

Le lecteur conserve les documents Firestore typés, les chemins, les identifiants, les états, les dates, les relations, les sous-collections et les générations Storage accessibles. Il ne contient aucun appel Claude, aucune commande de modification Firebase et aucun démarrage de tâche. La cible V2 affiche une projection en lecture seule. La sauvegarde source inclut aussi les champs techniques que la vue de lecture ne doit pas exposer.

## Chaîne de vérification

- Session Google Cloud temporaire du propriétaire. Ne copier aucune clé, identité, transcription, URL de téléchargement, archive ou résultat utilisateur dans le dépôt. Les répertoires privés de chaque capture et les clés de restauration sont distincts et hors Git.
- Les contrôles de droits Firestore et Storage sont distincts. Un test de droits au niveau du bucket ne détermine pas tous les droits objet par objet. Seule une lecture authentifiée de la génération exacte, avec contrôle du CRC32C et du SHA-256, valide le fichier. Les transferts ne suivent aucun lien fourni par les documents. La [classe régionale historique](https://cloud.google.com/storage/docs/storage-classes) équivaut à Standard dans une région unique.
- Les mesures agrégées de consommation ne constituent pas une facture. Leur lecture et les enveloppes d'opérations sont séparées. Toute reprise réseau après un échec exige de vérifier les opérations déjà consommées et la marge restante. Le contrôle par projet ne prouve pas l'absence de consommation sur d'autres projets d'un compte de facturation partagé.
- La capture des documents utilise un instant Firestore commun. L’inventaire des objets inclut les générations et est comparé avant et après lecture. La restauration isolée vérifie les empreintes des fichiers chiffrés, réouvre SQLite en mémoire puis recoupe les références, les générations et les identifiants. Une lacune de l'historique déjà présente dans la source reste signalée. Aucune version n'est fabriquée.
- La livraison contient une archive logique compressée et les pièces découpées, avec les correspondances nécessaires à la reconstruction. Les supports de lecture ont des identifiants stables propres à la reprise. La clé publique dédiée est intégrée uniquement dans la construction privée. Le fichier public vide du dépôt désactive toute nouvelle ingestion par défaut. Ne pas remplacer la source de l'instance par le checkout public.
- Le serveur réserve les lectures au propriétaire. Il ne sert jamais le paquet source brut. Le transfert requiert le contrôle Sites et une signature Ed25519 à durée limitée liée à l'origine. Écriture additive, déchiffrement et empreinte de chaque fragment avant admission. Le manifeste rend l'ensemble visible en une opération et ferme les écritures. Une nouvelle livraison différente ne peut pas écraser la précédente. Le contrôle final déchiffre chaque fragment, vérifie son empreinte et contrôle le cours initial avec son journal et sa copie. Aucune action sur le MCP ou la tâche de prochaine séance.

## Relecture locale sans accès à Firebase ni à Sites

Utiliser le poste privé et son instantané consolidé vérifié. Python 3.12 ou ultérieur avec cryptography, httpx et google-crc32c, Node 24, dépendances du dépôt et jsdom 26. Depuis v2, avec le chemin absolu du Worker privé construit et sa clé de test correspondante sur le poste, et le fichier privé de référence du cours initial.

```sh
npm run check
node host/build.mjs
python3 -B heritage/package_v1.py
python3 -B heritage/deliver.py local
```

Le dernier contrôle utilise ILM_TEST_WORKER et le chemin de résolution des modules du poste. Il traite la copie réelle en mémoire sans impression de contenu. Il teste la réinsertion, les accès interdits, le journal isolé, les supports, les pièces, le retour au cours actif et les ouvertures directes. Cette recette ne valide pas Safari physique. L’archive de déploiement Sites doit inclure .openai, dist et drizzle à sa racine. Conserver les migrations et la configuration en place.

## Bascule distincte

Attendre l'accord du propriétaire. Avant changement, conserver la version Hosting précédente, mettre fin aux écritures V1 de façon contrôlée et reprendre les dernières différences dans une nouvelle révision additive. Recontrôler le journal V2 et toute publication intervenue entre-temps. Ne pas démarrer de double écriture.

Une [redirection temporaire Firebase Hosting](https://firebase.google.com/docs/hosting/full-config#redirects) peut conserver le domaine historique comme point d'entrée. L'adresse finale affichée change. Pour les anciens liens, tester une page de compatibilité qui traduit les routes reconnues en fragments privés après authentification. Ne pas transmettre de paramètres, de jetons ni d'identifiants bruts. Valider les liens du lecteur, les anciens caches et le service worker sur Safari. En cas d'échec, rétablir la version Hosting conservée, laisser les archives intactes et réconcilier toute écriture avant de réouvrir une source. Conserver le même domaine dans la barre d'adresse demanderait de servir V2 sur cette origine et de revoir l'authentification.

### Suite autorisée après réception de la reprise

L’accord de bascule est désormais consigné dans les décisions. La publication privée et la bascule Hosting sont deux opérations distinctes.

- Le module privé de correspondance se construit avec `links.py` dans le checkout Sites du propriétaire. Ne jamais le commettre dans le dépôt public. Seul le fichier neutre `host/legacy-index.mjs` appartient au dépôt public. Les alias ne confèrent aucun droit. La résolution par le serveur exige une session du propriétaire. L’accueil, le lexique, les révisions, les modules, les cours, les supports, les références et les images ont leurs destinations. Les anciens éditeurs et traitements reviennent à la lecture. Les rayons reviennent au module. Une destination inconnue propose la bibliothèque. Les paramètres et fragments historiques sont abandonnés volontairement.
- Le texte original reste immuable. Le plan de lecture parcourt les supports disponibles. Les notes et favoris sont liés au support et à sa version, à la séance ou à la pièce consultée. Le journal et sa copie utilisent la même transaction que les cours courants, avec une édition distincte correspondant au manifeste vérifié. Un conflit exige relecture et confirmation. Une relance réseau emploie la même opération. Les autoévaluations du lexique distinguent rappel seul, avec aide et à reprendre. Une consultation ou une autoévaluation ne prouve aucune maîtrise.
- Les contrôles isolés `node heritage/bridge.test.cjs` et `heritage/bridge.webkit.cjs` vérifient le calcul des chemins et la navigation avec la politique de sécurité générée. Le test WebKit prend sur stdin un objet JSON avec les champs html et headers produits par `switch_host.build` pour une origine de test. Toutes ses requêtes sont interceptées. `deliver.py local` contrôle les destinations de la copie privée, la lecture et les actions d’étude dans SQLite en mémoire. `deliver.py audit` ne peut que vérifier et relire les fragments déjà publiés par le canal signé existant. Ne pas utiliser le mode live pour une vérification.

### Contrôle de bascule Hosting

Utiliser uniquement la session temporaire du propriétaire et le répertoire privé de l’opération. Le script `switch_host.py` ne lit aucun autre projet. Vérifier la marge gratuite avant les lectures. Ne jamais lancer la publication sans concordance récente.

1. `inspect` vérifie le canal live et la rétention, sauvegarde le manifeste et la configuration chiffrés, les restaure et conserve la référence de la version finalisée sur Hosting. La sauvegarde du manifeste ne remplace pas les octets conservés par Firebase.
2. `prepare` depuis le poste de restauration relit l’archive vérifiée et fixe l’origine de la V2. `reconcile` compare l’ensemble des chemins et empreintes des documents Firestore à instant commun et des métadonnées des générations Storage, avant et après lecture, dans une nouvelle restauration isolée. Aucun téléchargement supplémentaire des pièces inchangées. Au moindre écart, conserver la capture et différer la bascule pour une reprise additive.
3. Vérifier audience, tâche, cible et publication privée. L’opérateur lie une autorisation à ce seul plan de courte durée avec le marqueur privé publish-authorized. `publish` contrôle à nouveau le canal et la version avant de publier uniquement le relais temporaire et un service worker sans cache. Pas de push main, écriture Firestore, suppression des caches ou modification des règles. La navigation utilise location.replace afin de ne pas transmettre les paramètres de l’ancienne adresse. La V2 reste sur son origine authentifiée. Les deux alias Firebase du site partagent le même canal.
4. Si les contrôles HTTP échouent après publication, le script tente de rétablir la version précédente. En cas de réponse incertaine, relire le canal avant toute intervention. `rollback` vérifie les empreintes et exige que la version active soit celle du relais. Conserver les identifiants de secours hors Git. Aucune opération sur les journaux V2 lors du retour arrière.
5. `verify` recherche les écritures intervenues pendant la bascule. Les onglets V1 déjà ouverts et les écritures locales différées ne sont pas neutralisés par une redirection. Vérifier tout écart avant de considérer la reprise comme terminée. Confirmer sur Safari la conservation du chemin lors d’une nouvelle authentification et le renouvellement des anciens caches. Ne pas faire écrire la V2 dans les collections V1.
