# T02/T03-B et T04-B · Chaîne locale de recette

**12 décembre 2026 · Livrée pour validation.** [Code 26da3eb](https://github.com/SachaRM7/SuiviCours-Ilm/tree/26da3ebabaea210497532de34c38f013f304e057/experiments/chain) sur `codex/t02-t03-b-t04-b`, base `refonte/v2` à `7f3146d` (J0061, ATLAS D052, P05). [Procédure et messages au Dot](RECETTE-DOT.md) · [Claude, comparaison, prix et évaluation](CLAUDE.md) · [Publication fictive courte](proofs/planned.json).

Objectif atteint en local sur deux références fermées. Un client jouant le Dot découvre et lit les séances sur un serveur Granola simulé. Il transmet chaque page au serveur MCP Ilm par HTTP. La finalisation déclenche l'import durable, le rattachement, la file, la production simulée, les contrôles et la publication en base de recette. Aucun texte recopié manuellement entre ces étapes. La qualification distante reste à faire.

## Reproduire sans compte

Exécution vérifiée sous Linux, Python 3.12.14 et Node 24.22.3. Depuis la racine de cette branche, utiliser un environnement neuf. Seule l'installation des dépendances publiques nécessite un accès au registre, sauf cache local. N'ajouter aucun secret.

```bash
cd experiments/chain
lab=$(mktemp -d)
python3 -m venv "$lab/env"
export PYTHON="$lab/env/bin/python"
"$PYTHON" -m pip install --disable-pip-version-check -r requirements.txt
"$PYTHON" -m pip check
./run.sh | tee "$lab/run.log"
out=$(tail -1 "$lab/run.log")
proofs=../../docs/ressources/refonte-v2/missions/t02-t03-b-t04-b/proofs
for file in transfer.jsonl manifest.jsonl planned.json reopening.txt
do
  cmp "$out/$file" "$proofs/$file" || exit 1
done
```

Le script lance la suite, puis une démonstration distincte. Il imprime le répertoire temporaire SQLite et, en dernière ligne, celui des preuves. Les ports éphémères se ferment. Les bases fictives restent locales pour inspection. `"$PYTHON" demo.py` seul imprime deux traces et le répertoire à passer à `node verify.mjs`. Pour examiner un serveur indépendant, `"$PYTHON" serve_local.py` écoute exclusivement sur `http://127.0.0.1:18473/mcp`. Utiliser un client MCP Streamable HTTP local avec le Bearer de dix minutes lu dans le fichier privé indiqué (0600). Ne jamais le coller dans le chat. Arrêt par Ctrl-C puis retirer le fichier temporaire. Pas d'URL de prévisualisation publique.

## Preuves et résultats

Deux exécutions depuis `git archive 26da3eb experiments/chain`, environnement virtuel neuf, pip check réussi. [19 tests en 8,647 s](proofs/tests.txt), [19 tests en 8,866 s](proofs/repeat.txt). Les quatre fichiers comparés ci-dessus sont identiques octet par octet entre les deux exécutions. [Traces du trajet](proofs/transfer.jsonl) et [réouverture Node](proofs/manifest.jsonl) donnent les empreintes complètes. Le serveur indépendant a aussi été démarré puis arrêté, avec découverte de trois outils et lecture pending, 0 sur 4.

| Source fictive | Octets UTF-8 | Pages locales | Contrôle d'entrée | IM2 | Sortie |
|---|---:|---:|---|---|---|
| planned | 406 | 1 | 4 / 4 lignes | M1 existante | 15 parties, 9 familles, rejeu duplicate |
| extra | 92 568 | 33 | 1 028 / 1 028 lignes | M3 créée une fois | 15 parties, 9 familles, rejeu duplicate |

La différence « Le mot » / « Le terme » issue de chaque original apparaît dans la fiche de vocabulaire. Les 1 024 lignes techniques FR/AR de la seconde séance sont transportées et vérifiées, puis exclues de la matière pédagogique. Il s'agit d'une charge de transport, sans évaluation de compréhension d'un long cours. Les deux originaux sont intégraux, y compris le passage explicitement inaudible. La couverture pédagogique est partielle.

| Risque ou décision | Mise à l'épreuve | Résultat et portée |
|---|---|---|
| T01-A, D016 | Réouverture indépendante des originaux et des publications, liens de dépendance, empreintes, extraits de correction | Identité des octets avec les témoins, [original absent et LF supplémentaire rejetés](proofs/reopening.txt). Aucune sauvegarde réelle, restauration Firebase ou clôture D016 |
| T02/T03, IM2 | Deux clients HTTP concurrents, rejeu de toutes les pages et interruption brutale par sortie du processus enfant après un effet | Un seul travail par source. Reprise avec une nouvelle instance, état running puis done, 15 effets au total pour le travail repris. Sans preuve d'effet, aucun renvoi et réserve conservée |
| Autorisations | Absence, expiration, portée OAuth incorrecte, mauvais émetteur, audience ou sujet, révocation jti, retrait de droits par ressource, Origin étranger | 401, 403 ou denied selon couche. Brouillon modifié ou retrait du droit commit avant envoi → not_sent, retrait après envoi → late et publication interdite |
| Complétude et confidentialité | Blocs manquants, désordonnés, doublés, canari et suppression d'une voyelle arabe | Finalisation incomplète bloquée, altération refusée, aucun contenu ou jeton dans le journal applicatif contrôlé |
| J0060, AU2 et PU2 | Révision du seul vocabulaire, spécification graphique privée de condition visible, refus intégral d'exercice | Vocabulaire et graphique invalidés ensemble. 15 effets initiaux, 17 après les deux tentatives dont une rejetée, 18 après reprise du seul graphique. Refus explicite même sans partie disponible |
| Claude API | Requêtes préparées, transport HTTP simulé, refus, troncature, pause, 429, délai dépassé, droits, concurrence et rapprochement | Aucune publication issue de l'adaptateur. Aucune relance aveugle ou dépense. [Méthode](CLAUDE.md) |

## Composants et contrats

Les branches expérimentales antérieures sont restées séparées. Cette branche reprend les morceaux nécessaires pour être exécutable seule. Pas de nouvelle application produit.

- **T01-A** (`1ddd1d3`) — [verify.mjs](../../../../../experiments/chain/verify.mjs) reprend le principe de manifeste et réouverture sur copie. Le vérificateur indépendant relit les fichiers, compare chaque original à l'octet, contrôle les empreintes des parties et les liens aux versions parentes. La comparaison simplifiée des corrections ignore quelques signes de ponctuation, espaces et casse. Elle ne mesure aucune fidélité sémantique générale.
- **T02/T03** (`38f685f`, dossier `d3b4d08`) — [demo.py](../../../../../experiments/chain/demo.py), [gateway.py](../../../../../experiments/chain/gateway.py), [im2.py](../../../../../experiments/chain/im2.py) et import.sql. Deux serveurs FastMCP 1.29.0, sessions client SDK, requêtes sur sockets IPv4 réelles. `ilm_upload(resource,start,lines)` vérifie 1 à 32 lignes indexées à partir de zéro, 32 Kio maximum par requête, empreinte par position en liste fermée. `ilm_commit(resource)` vérifie l'ensemble, les octets et le SHA-256 avant la transaction d'import, IM2 et file. `ilm_status(resource)` expose des compteurs et, après rattachement, les identifiants fictifs, l'état et les empreintes. Le reçu queued décrit la transaction initiale, seul le statut done atteste la fin. Les clés planned et extra désignent des événements préautorisés, révision 1, contexte de professeur et module prédéfini. En cas d'identité incertaine, collision, ambiguïté ou contexte insuffisant, IM2 suspend. Aucune décision humaine exposée en écriture MCP.
- **T04-A** (`9806da4`) — [pipeline.py](../../../../../experiments/chain/pipeline.py), [lesson.py](../../../../../experiments/chain/lesson.py) et schema.sql. Le travail relit l'original exact de l'inbox, rattache la base d'autorisations et fige l'original dans la base de séance. Chaque demande dépend de l'extrait, de sa position en points de code, des versions, du brouillon, de l'intention et des parents. Vérifications en transaction avant effet simulé et à réception. Le dernier contrôle précède l'enregistrement de la publication locale. Le graphique consomme la connaissance d'aire et le vocabulaire arabe, avec la condition visible de conversion et l'unité carrée obligatoires. Aucun rendu T06.
- **D018, D019 et PU2** — enseignement clair exploitable sans bibliographie, formule rapportée sans attribution inventée, règle dont l'exception est inaudible entièrement isolée. Cours et correction partiels. Les autres supports sont complets pour les seules intentions retenues. `states` décrit chaque unité et famille, y compris en l'absence de support publié. Valeurs available, not_run, deferred, failed, refused et not_relevant. L'exemple IA et l'exercice se distinguent du professeur. Les connaissances du cours n'alimentent ni Carnet personnel K2/K3 ni R3.
- **AR2 et NO2** — aucun arbitrage engageant ou envoi de notification. Pour un conflit, conserver objet, version, preuve, limites, options et conséquences. Recommander la vérification de la source si les preuves le permettent. Reporter le choix au propriétaire sans présélection. Pour la disponibilité, statut consultable et bilan de recette regroupé sur demande. Aucun canal proactif activé.

## Limites et validation suivante

Les tests s'appuient sur un corpus fermé, un contexte IM2 fixé et un simulateur partageant des constantes avec le validateur. Le worker local est synchrone après mise en file durable. Il reprend sur rejeu d'un commit autorisé. Les essais ne prouvent ni ordonnanceur autonome, ni tolérance à toutes les pannes entre bases SQLite, ni verrouillage distribué. Les données synthétiques sont en clair dans des dossiers temporaires. Journal applicatif limité à date, alias, action, état et identifiant local. Logs génériques désactivés dans les lanceurs. Aucun audit d'une passerelle distante. Le serveur contrôle les droits par ressource en base, le retrait du droit commit suspend les travaux liés. La révocation du jeton bloque les nouvelles requêtes. Pour arrêter aussi un travail déjà accepté, retirer le droit du sujet.

Le contrat HTTP local et le vérificateur JWT sont testés. L'émetteur OAuth, l'hébergement sécurisé, la compatibilité effective ChatGPT/Dot et la connexion Granola demeurent à qualifier séparément. Le corpus Claude de six cas est indépendant du simulateur. Aucun modèle réel n'a produit de résultat. Aucune qualification de coût réel ou de fidélité.

**Arrêt pour validation du périmètre local.** Puis, seulement sur accords distincts, préparer l'identité et l'exposition de recette, autoriser les seules notes témoins et l'essai Dot, puis statuer sur la comparaison Claude. Aucune clé Granola requise à ce stade. T01-B demeure privé et à autoriser. T01, T02, T03, T04, T08 et D016 restent ouverts. Aucune modification du produit, P04/P05, migration, fusion, mise en service ou dépense.
