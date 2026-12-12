# T05-A · source, attribution et preuve

**À valider** sur `codex/t05-a-local`. Base `refonte/v2` et autorisation D057 `f8da162c9aa2a2e771808b2dd761bc3dff40d98c`. Code `b42877ed59c437ce43cd5ab9e3bba09eb1e27a5d`. Étude et harnais fictif livrés le 12 décembre 2026. Aucun accès aux corpus ni consultation religieuse, aucun choix de fournisseur.

Le [comparatif et protocole](SOURCES.md) distingue documentation publique, notices ChatGPT et inconnues. Le [contrat commun](CONTRAT.md) fixe le témoin et la compatibilité avec B et P10-A. Voir [code](../../../../../experiments/t05-a), [sortie synthétique](exemple.json) et [résultat brut](tests.txt).

## Reproduire depuis la racine de la branche

Python 3.12.14 et jsonschema 4.26.0 disponibles lors de l'essai. Si nécessaire, préparer hors exécution un environnement avec les paquets de `requirements.txt` et leurs dépendances. Aucun réseau requis pour le harnais.

```sh
cd experiments/t05-a
python -B -m unittest -v
python -B source.py | cmp - ../../docs/ressources/refonte-v2/missions/t05-a/exemple.json
```

17 tests réussis depuis une archive Git du code. SHA-256 de la sortie JSON reproduite au second passage `8ad36f6bbe6ea1ffc9302cfeb02c234d7c725cb9a240e55b09aeb22e27f39fb8`. Les assertions de [test_source.py](../../../../../experiments/t05-a/test_source.py) fixent motifs, effets par surface et empreinte attendue de la page séparément des règles du moteur.

## Ports, cas et limites

[Schémas exécutables](../../../../../experiments/t05-a/schema.py) JSON Schema 2020-12 sur valeurs Python JSON, clés fermées, types et profondeur contrôlés. Le profil de test épingle un seul corpus non religieux `museum/1`. Le modèle de requête et `pu2.json` composent `ilm.search/1`. L'adaptateur interne fournit `ilm.hits/1` et éventuellement `ilm.passage/1`. Le reçu `ilm.evidence/1` lie requête, parent, résultats, passage intégral effectivement comparé ou null, empreinte du JSON de la page, statut et motif. Une référence incomplète ne franchit pas le schéma de comparaison précise. Une leçon sans bibliographie suit directement la voie fidèle, sans requête. Une paraphrase ne passe jamais pour une citation.

| Risque ou exigence | Témoins dans la suite | Effet attendu et observé |
|---|---|---|
| A-21, D019 | no_bibliography, not_found, clarity_and_divergence | Enseignement clair conservé, y compris si avis différent. Capture ou locuteur incertain bloque l'unité entière. |
| Citation et provenance | exact_fiction, paraphrase_and_diacritics, snippet_only | Seul le texte exact du témoin complet produit `simulated_match`. Ni traduction ni normalisation permissive. |
| Faux positif de localisation | two_editions_or_namesakes, wrong_author, page_substitution | Homonymie ou édition indécidable, attribution contredite, page ou version substituée isolées. |
| A-22 et panne | denial_outage_timeout_quota, malformed_contracts, schemas | Motifs distincts, réponse inconnue ou incohérente refusée. |
| Injection | injected_page_and_snippet, snippet_cannot_change_the_text | Aucun contenu externe exécuté ou repris sur une surface. Contexte modifié rejeté, même si les mots recherchés restent présents. |
| A-25, D018, PU2 | identity_rights_and_strict_versions, requalification_and_no_tampering, withdraw_restore_replay | Rejeu sans second effet, conflit explicite, ancien reçu inutilisable après retrait et restauration, historique conservé. |

[Source et autorité](../../../../../experiments/t05-a/source.py) simulent session et droits côté autorité. `ilm.recheck/1` lie opération de retrait ou restauration, génération attendue et clé à une ressource unique. Le reçu rejoué rappelle l'effet original, la lecture doit résoudre à nouveau l'état courant. Journal de transitions sans contenu. Les [projections](../../../../../experiments/t05-a/projection.py) sont trois consommateurs fictifs appelés par la suite. Ils n'exposent que le passage complet autonome, indiquent la limite, différant entièrement un support qui aurait besoin d'une preuve externe. Les reçus d'audit séparés gardent le détail synthétique, même en cas de requalification. L'exemple JSON est une vue d'audit, jamais une projection publique.

**Limites.** La segmentation, la séparabilité, la fidélité, la divergence et l'identité de session sont annotées ou simulées. Comparaison exacte sur liste fermée, sans détecteur sémantique général d'injection, authentification, stockage durable, concurrence, acquisition réseau ni qualification linguistique. L'empreinte détecte une différence, sans authentifier un éditeur. Les défauts V1 restent ouverts. La prochaine étape proposée pour P10-D serait de résoudre ces parents à chaque surface sous autorité serveur après qualification et autorisations distinctes. Conserver l'abstention et limiter AR2 aux arbitrages nécessaires. Revue indépendante puis décision propriétaire requises.
