# Contrat de dépendance commun aux trois laboratoires · proposition D057

Le fichier `pu2.json` de chaque expérience est le même témoin synthétique. Le passage associé par l'autorité locale est « Le rectangle (مُسْتَطِيل) a quatre angles droits. Son aire est longueur × largeur si les longueurs sont dans la même unité. » Une partie fidèle peut dépendre de la propriété ou de la formule avec sa condition. Une nouvelle affirmation exige ses propres parents. La valeur `unspecified` porte sur la bibliographie. Le passage est clair (D019).

## Port de lecture proposé

`resolve(session, parent) → parent courant disponible | refus`. Schéma fermé `ilm.pu2/1` pour ce vecteur de compatibilité. Toutes les clés sont requises. Les chaînes et le booléen sont littéraux comme dans le fichier, les compteurs sont des entiers strictement positifs, ici 1. Seule la combinaison du témoin est admise par les trois lots pour cet échange. Les schémas propres à chaque expérience peuvent couvrir d'autres unités.

| Groupe | Sens et invariant |
|---|---|
| schema, synthetic | Version négociée, uniquement fictif. Aucune conversion implicite vers une preuve externe. |
| account, professor, module, course, source, revision | Compte puis identité complète de la leçon. Révision immuable de l'original. |
| unit, version | Unité de sens et version de son contenu. Jamais de résolution automatique vers la plus récente. |
| voice, reference | `teacher`, `unspecified`. Les ajouts IA et références externes ne peuvent pas emprunter cette identité. |
| status, epoch | `available` et génération de l'autorisation de diffusion. Un retrait invalide le parent et les anciens instantanés, même après réouverture. |

L'autorité simulée filtre compte, droit de lecture et ressource puis compare le parent demandé à son état courant, types et valeurs compris. Ne pas traiter une copie cliente comme une autorisation. Vérifier tous les parents et leurs propres dépendances avant projection, export ou reprise. Différer l'unité entière si une condition manque. Une partie autonome recontrôlée peut rester disponible avec limite explicite. Requalifier sous une nouvelle version, conserver l'historique séparément. Une opération engageante future doit revérifier identité et droit d'écriture, préconditions, clé d'idempotence liée au contenu, puis produire un reçu réconciliable et une trace expurgée.

## Compatibilité et tests à conserver

| Entrée | T05-A | T06-A | T07-A |
|---|---|---|---|
| Témoin exact avec droit courant | Projection fidèle possible | Parent graphique possible | Parent d'activité possible |
| Compte étranger, retrait (`withdrawn`, epoch 2), version 2 face à 1 ou champ ajouté | Refus | Refus | Refus |
| Preuve externe fictive seule, ajout IA | Isolés du passage | Aucun droit hérité | Aucun corrigé fondé sur cette seule preuve |

- P10-A `1718983c5974a70f07432b93b655e912544346dd`, `v2/src/domain.ts`. Conserver `ilm.read/1` intact. Proposer ce port compagnon facultatif avec négociation de version, relié aux cinq champs de Identity et à la version du document par une table d'autorité. Ne pas assimiler numéro de fragment, version d'unité et version de leçon. Sans port, garder la lecture initiale et masquer les nouveaux dérivés. Aucun champ libre injecté dans Catalog.
- B `715932469d3ac69b17fc0da39b0a97f777b52eca`, `experiments/chain/{lesson.py,schema.sql,pipeline.py}`. Conserver hors projection la chaîne original → correction → cours → connaissance et tous les parents exacts (dont vocabulaire si requis), empreintes des produits, autorisations, versions et release. Recalculer l'éligibilité côté serveur. Les trois fixtures ne prouvent ni cette résolution ni l'authentification.
- P10-C/D éventuels après accord distinct. Faire échouer en recette toute omission, substitution de version, perte de condition, réapparition sur une autre surface ou transfert d'acquis sans contrôle. Tester révocation en cours d'opération et reprise hors ligne. Aucune connexion interbranche ni modification du frontend ici.

## Rejeu du vecteur commun

Depuis le dossier de l'expérience, exécuter `python -B compat.py` pour T05-A et T07-A, ou `node compat.cjs` pour T06-A. Les 17 lignes de `vectors.json` donnent le nom, les substitutions sur le parent et le booléen attendu. T05-A vérifie la résolution du parent, T06-A la requête de carte et T07-A la disponibilité de FE-01 face au parent courant. Chacun s'exécute sans importer les autres lots.

[Trace locale](compat.txt) · un original admis, seize mutations refusées. SHA-256 commun de la trace UTF-8 avec fins de ligne LF `50fa63623199428ba04df7eb3dce3661777447eadbec44a3a407a8aa2b889cb3`. Cette concordance limitée ne démontre ni transport entre services ni identité de toutes les politiques.
