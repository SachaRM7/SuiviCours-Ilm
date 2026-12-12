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
