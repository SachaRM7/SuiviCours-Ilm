# T02/T03 — Détecter, importer, rattacher et superviser une séance fictive

12 décembre 2026. **Expérience livrée pour validation.** Branche `codex/t02-t03-simulation` issue de la tête GitHub `refonte/v2` vérifiée à `7ee9111aafe49ed60ad2dbf78a0c00aac96b1f89`. [Code](../../../../../experiments/t02-t03) au commit `38f685f001020b8707a3ce0ef21c027ab2cdde95`. L'application, ses règles, les travaux P04 et le workflow restent inchangés. Seul workflow vérifié, déploiement sur push main ou action manuelle. Aucune fusion.

## Mandat et critères

Reprendre [T01-A](https://github.com/SachaRM7/SuiviCours-Ilm/blob/e3f1bb7/docs/ressources/refonte-v2/missions/t01-a/README.md) désormais validé sur fixtures uniquement. Passer des exemples A-23/24 en mémoire à des observations multi-processus, conserver l'exigence A-25 de contrôle de version avant décision. Démontrer le parcours de bout en bout jusqu'à la file et au retour simulé, l'absence de double effet observé, le refus après révocation et la reprise avec tous les processus applicatifs arrêtés. Respecter [IM2](../../design/P03-E1-IMPORT-RATTACHEMENT.md), [E.6](../../design/P03-E-CONSOLIDATION.md), les [états](../../design/P03-F4-ETATS-RECETTE.md) et la [matrice CR2](../../design/P03-F4-MATRICE-RECETTE.md).

## Exécuter depuis la racine

Linux Debian 13 x86_64, Python 3.12.14, SQLite 3.53.1, SDK officiel MCP Python 1.29.0. Dépendances figées dans le seul dossier de l'expérience. Accès réseau nécessaire pour télécharger les paquets publics si absents du cache. Les scénarios utilisent seulement des tubes locaux et des fichiers temporaires. Aucun compte, clé, service ou port à configurer.

```bash
set -eu
cd experiments/t02-t03
envdir=$(mktemp -d)
python3 -m venv "$envdir"
py="$envdir/bin/python"
"$py" -m pip install -r requirements.txt
"$py" -m pip check
"$py" client.py
"$py" -m unittest -v
"$py" replay.py > "$envdir/replay.json"
cmp "$envdir/replay.json" ../../docs/ressources/refonte-v2/missions/t02-t03/replay.json
```

`client.py` joue un passage complet, ferme la session Dot, lance les workers puis affiche les états MCP et le chemin de sa base. Chaque lancement initialise un bac neuf dans le répertoire temporaire, préfixe `ilm-mcp-`. Les bases de l'expérience restent sur le poste, en clair et uniquement fictives. Ne fournir aucune donnée privée. `replay.py` passe le même fichier entre quatre processus successifs et vérifie lui-même les résultats. Le superviseur de test ne garde aucune connexion SQLite ouverte entre ces quatre étapes.

## Ce qui fonctionne

- `source.py` simule une source unique, une fenêtre autorisée et des identités externes versionnées. Catalogue paginé de trois séances, transcription par deux fragments. Un résumé ne vaut jamais original. Vérification du marqueur final, de la progression du curseur, du nombre et de l'empreinte SHA-256 annoncés. Les fragments restent séparés en cas d'échec. Les données importées ne sont jamais interprétées comme commandes.
- `schema.sql` et `store.py` conservent les originaux, fragments, dossiers, droits, file, tentatives, reçus et événements en SQLite WAL. Identité locale unique par source et révision dans cet espace fictif. Le titre n'intervient pas. Une différence de contenu reçue sous la même identité est isolée. Une nouvelle révision conserve l'original et rend l'ancienne non courante. L'original est protégé contre les mises à jour par un déclencheur.
- Le stockage de l'original précède la demande de rattachement. Après coupure, la détection reprend les éléments stockés avant de parcourir les nouvelles séances. Dans une transaction `BEGIN IMMEDIATE`, IM2 vérifie identité, module, professeur et conflits, privilégie la fiche existante, sinon réserve un numéro et crée uniquement dans un module autorisé. L'association et le job sont validés ensemble. Un doute conserve l'original sans mise en file. Une décision explicite peut lever l'ambiguïté entre deux modules, après revalidation. Aucune recommandation quand les preuves manquent.
- Un worker séparé relit les droits et la pause. La prise en charge persiste l'état incertain avant l'effet. Un registre fictif du fournisseur simule ensuite l'effet dans une transaction distincte. Un retour est accepté une seule fois si version et brouillon restent courants. Sinon le reçu est conservé comme tardif. Sans preuve, le rapprochement reste en attente. Aucun déclenchement payant ou publication.
- `server.py` offre des outils MCP sur stdio. Le lanceur local lie le rôle au processus. Schémas fermés et contrôle transactionnel des autorisations à chaque appel, y compris si un client conserve une ancienne liste d'outils. Le journal conserve séquence, date UTC, rôle, action contrôlée, résultat et numéro local éventuel. Le texte, les paramètres libres, les erreurs internes et les identifiants externes sont exclus de ce journal.

| Rôle de démonstration | Outils et permissions |
|---|---|
| Tous | `whoami` retourne les droits actuels de la session |
| Dot | `detect` (detect), `ingest` (import), `enqueue` (queue), `status` (read) |
| Observateur | `status` (read) |
| Propriétaire | `status` (read), `history` (audit), `resolve` (decide), `pause` (control), `reconcile` (recover), `revoke` (revoke) |

Les permissions sont indépendantes. Retirer `queue` suspend aussi l'exécution et le rapprochement des jobs délégués par ce rôle. Retirer `read` ferme la supervision. La pause vise la distribution des travaux. La détection et le stockage restent distincts. Aucune méthode de requête libre, d'extension de droits ou de modification de la source.

## Preuves et résultats

[9 tests](tests.txt) réussis deux fois, en 6,405 s puis 6,419 s, depuis une archive Git propre du commit de code dans un environnement virtuel neuf. `pip check` réussi, Ruff 0.14.10 réussi sur les sources Python. [Extrait de la démonstration](demo.txt) et [trace de reprise](replay.json) sans dossiers locaux. Deux sorties de reprise identiques par cmp, SHA-256 `621fd75e65420a769bc4de6c7cc8fb501e64909ac0335ba6077047baaa81439f`. Tests sans écran, aucune recette UX.

| Parcours et contrôles partiels | Vérification et résultat observé |
|---|---|
| PE-01–04, IM-02–07, SF-28, EX-08/12, RC-08 | États non exécuté, indisponible et vide distincts. 13 séances sur 5 pages, une autre exclue. 9 originaux, 1 résumé, 3 réceptions incomplètes (troncature, boucle, empreinte incorrecte). Le passage suivant ignore les originaux acquis. La source corrigée permet de compléter le fragment. |
| PE-04/05, IM-06–09, B-A24, SF-28/29, EX-16 | Trois traitements acceptés dans la démonstration, dont séance prévue M1, création M3 et séance déplacée M2. Six suspensions, dont création interdite, contexte manquant ou contradictoire et doublon. Le test d'ordre inverse refuse aussi la collision. |
| PE-05/14, EXC-06/07/09, EX-16 | Report durable puis deux décisions concurrentes. Une seule crée et met en file, l'autre devient obsolète. Après retrait de queue, même un arbitrage propriétaire ne contourne pas la suspension. |
| PE-06, IM-09/11, GP-08, RC-06/08 | Deux serveurs MCP concurrents, un original et une création. Quatre processus workers, un accepté et trois ignorés. Arrêt forcé en transaction (code 71), aucune tentative validée, puis reprise réussie à la première tentative persistée. |
| PE-15, EXC-03, RC-08 | Arrêt avant effet (72), réponse non confirmée et aucun rejeu. Arrêt après effet avant réception (73), redémarrage en état incertain, réenvoi ignoré, rapprochement accepté puis doublon reconnu. La trace confirme une entrée, un job, un effet, un reçu et une base intègre. |
| PE-16, IM-10, GP-11, EXC-11, B-A27, EX-17 | Conflit de contenu isolé. Deux empreintes distinctes pour deux versions d'une séance. Deux retours tardifs conservés après nouvelle révision puis édition locale, compteur de brouillon préservé. |
| PE-18/19, CT-01/08/11, B-A25/29, SF-27–29, EX-07 | Visibilité filtrée, refus sur rôle usurpé ou droit insuffisant, révocation dans une session ouverte et après redémarrage. Pause, reprise du contrôle et blocage avant effet. Marqueurs factices absents du journal, du statut et de stderr contrôlé. |

Pendant la mise au point, six fermetures de sessions échouaient car le harnais quittait le contexte AnyIO depuis une autre tâche. Le décorateur de test assure désormais l'ouverture et la fermeture dans la même tâche. Le SDK client recopiait le nom d'un outil inconnu dans un avertissement. Filtre et assertion ajoutés. Une tentative de lancer la suite avant la fin de l'installation a échoué à l'import du SDK. Installation achevée et recette complète reproduite sur environnement propre. Aucun échec résiduel constaté sur cette suite.

## Limites, arbitrages et arrêt

- Horloge, fenêtres, attestations de complétude, identité de réunion, déplacement, autorisations et politiques sont des fixtures. Aucune preuve de capacité Granola ou Dot, de capture, d'abonnement, de cadence, d'identification réelle ou d'accès au texte intégral. Le catalogue est stable pendant chaque balayage. Après succès, une altération sans nouvelle révision n'est détectée qu'en cas de nouvelle livraison explicite.
- Lancement local de confiance, sans authentification distante. Le rôle du processus est choisi par le lanceur. Aucun isolement contre un utilisateur ayant accès au système de fichiers. Pas de chiffrement, de signature, de séparation de tenants ni d'audit complet des erreurs de transport. Les tests de confidentialité portent sur les marqueurs injectés. Définir scopes par ressource, révocation, rétention et contrôles de logs avant toute exposition.
- La file est pilotée à la demande. Ni ordonnanceur permanent, ni Cloud Tasks, ni réseau distribué. Les processus partagent un fichier et le fournisseur simulé dispose d'une clé unique. Aucune garantie globale d'effet unique, de reprise après perte disque ou de coût réel. Sans reçu, réconciliation complémentaire requise. L'état accepté n'indique aucune publication.
- Correction d'une association déjà publiée, graphe complet A-25, tentatives pédagogiques, notification NO2, secours manuel complet, génération, budget et admissibilité restent hors preuve. Aucune qualification T04/T09, aucun choix de stockage V2. D013 demeure une hypothèse et D016 reste ouvert.
- **Arrêt pour validation du propriétaire.** T02/T03 restent à qualifier. Arbitrer ensuite les garanties d'identité et de pagination, l'autorité des droits, les preuves externes de reprise et les limites de coût. [T01-B](../T01-B-PROTOCOLE-PRIVE.md) préparé séparément, sans exécution.
