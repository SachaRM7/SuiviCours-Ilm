# T04 · Contrat Claude sur réponses simulées

**Livré pour revue le 12 décembre 2026, sans qualification connectée.** Branche `codex/t04-claude-contract-local`, base [e95206c864f283c22146ba70865657ac8955e9c7](https://github.com/SachaRM7/SuiviCours-Ilm/commit/e95206c864f283c22146ba70865657ac8955e9c7), [code cdf88231be119b946fe05adfd2e05ae7096fc325](https://github.com/SachaRM7/SuiviCours-Ilm/tree/cdf88231be119b946fe05adfd2e05ae7096fc325/experiments/t04-claude-contract-local).

**Résultat.** Un unique texte structuré final, éventuellement précédé des blocs opaques autorisés, peut atteindre la revue humaine. Le banc ne publie rien. Le registre ne conserve plus le corps HTTP. Une réponse écartée peut avoir une consommation comptabilisable. Aucun appel de comptage ou Messages, coût réel 0 USD, aucun modèle retenu.

[Mandat](../T04-CLAUDE-CONTRAT-LOCAL-CODEX.md) · [D059](../D059-COORDINATION-CODEX.md) · [réserves D058](../D058-REVUE-INDEPENDANTE.md) · [contrat et sources](CONTRAT.md) · [décisions futures A et B–F](DECISIONS.md) · [traces 1](replay-1.txt) et [2](replay-2.txt).

## Reprise sélective et diagnostic

Dans [claude.py de B](https://github.com/SachaRM7/SuiviCours-Ilm/blob/715932469d3ac69b17fc0da39b0a97f777b52eca/experiments/chain/claude.py#L168-L193), la comparaison des cardinalités ligne 170 écarte aussi le texte final unique précédé d'autres blocs. La colonne `response` (ligne 77) reçoit le corps intégral ligne 191 même si la réponse a été écartée. Le modèle renvoyé et l'identité de message n'y sont pas contrôlés. Le doublon de référence de requête interrompt le traitement sans marquer les deux opérations affectées. Diagnostic par lecture de la révision, sans réexécuter la chaîne.

- [claude.py](../../../../../experiments/t04-claude-contract-local/claude.py) reprend prix, consigne, schéma et demande B. Nouveau profil versionné, corps de demande figé avant contrôle, validation des blocs, usage séparé, aucun paramètre de clé, aucun client réseau. Le garde exige exactement `type(transport) is httpx.MockTransport` et rejette même une sous-classe. Le double reçoit en mémoire une requête dirigée vers un nom réservé .invalid, sans SDK, proxy, redirection ou relance.
- [ledger.py](../../../../../experiments/t04-claude-contract-local/ledger.py) reprend uniquement les fonctions de connexion SQLite, de transaction et de lecture de [pipeline.py](https://github.com/SachaRM7/SuiviCours-Ilm/blob/715932469d3ac69b17fc0da39b0a97f777b52eca/experiments/chain/pipeline.py). Bases neuves uniquement. Aucun changement de schéma sur les données antérieures.
- [test_claude.py](../../../../../experiments/t04-claude-contract-local/test_claude.py) adapte les sept essais ciblés B au nouveau profil. [doubles.py](../../../../../experiments/t04-claude-contract-local/doubles.py) définit indépendamment les réponses et montants attendus sans importer le moteur ni les grilles pédagogiques. [test_contract.py](../../../../../experiments/t04-claude-contract-local/test_contract.py) exerce mutations et incidents avec résultats littéraux.
- Les [six cas A–F](../../../../../experiments/t04-claude-contract-local/evaluation.json) conservent le blob Git de B `1feeb6466f62230d01470ba78631c9b622d78dbd`. Les demandes fictives excluent la grille. Les réponses sont fabriquées sans prétention de correspondance sémantique. Aucun des six cas n'a été soumis à Claude.

## Reproduire sur la branche

Linux x64, Python 3.12.14, SQLite 3.53.1, strace 6.13. Dépendances locales exactes dans [requirements.txt](../../../../../experiments/t04-claude-contract-local/requirements.txt). HTTPX local 0.28.1, différent du verrou 0.29.0 de B. Ne pas recopier le verrou général ni conclure à l’équivalence entre versions. Aucune installation automatique. Avec ces paquets déjà disponibles, depuis la racine du checkout propre ou de son archive Git, lancer

```sh
sh experiments/t04-claude-contract-local/replay.sh --trace
```

Sans strace, omettre `--trace` pour la suite seule. Le [lanceur](../../../../../experiments/t04-claude-contract-local/offline.py) interdit les événements Python socket avant import, le processus interrompu active le même garde. L'option de traçage suit les processus enfants et refuse toute opération système réseau observée. Le contrôle porte sur l'exécution du harnais. Les consultations des pages publiques et les opérations Git sont distinctes.

## Mesures et risques

Deux exécutions depuis une archive propre du code, **27 tests réussis chacune**, sorties identiques hors durée. Zéro événement socket et zéro appel système réseau observé pour les deux exécutions. Les quatre paires numériques finales des relevés sont des calculs synthétiques en micro-USD, estimation puis réservation.

| Risque | Contrôle reproduit | Résultat et limite |
|---|---|---|
| Transport non autorisé | Sentinelle BaseTransport, sous-classe, absence de transport, en-têtes, 302/401/429/503 et timeout | Aucune entrée dans les sentinelles. Un seul effet simulé en cas d'erreur, même au rejeu. Aucun émetteur réel testé |
| Blocs et schéma | Quatre modèles × quatre formes positives, mutations de type, nombre, position, JSON interne et externe, blancs, doublons, statut, fin de tour | Seul le candidat structuré atteint la revue. Un schéma ne démontre ni couverture ni fidélité |
| Compteurs et bornes | Décomposition de sortie, booléens, fractions, valeurs négatives, absentes, cache, supplément, substitution, dépassement de l’entrée seule | Aucun double compte du raisonnement. Défaut de tarif ou de preuve isolé. Dépassement bloquant même si le total est plus faible |
| Collision et concurrence | Deux connexions sous plafond, envois concurrents, deux rapprochements, identités de message et de requête réutilisées | Une seule réservation si budget insuffisant pour deux, un envoi par empreinte, une confirmation au plus. Collision mise en quarantaine |
| Interruption | Processus enfant arrêté brutalement après effet fictif, réouverture SQLite | Effet observé une fois, 18 000 micro-USD fictifs retenus, aucune seconde tentative. Pas de garantie distribuée |
| Confidentialité | Marqueur synthétique dans identifiants, en-tête auxiliaire, blocs ignorés, texte refusé, tardif, erreur HTTP et exception. Contrôle du dump logique, du fichier SQLite, WAL et SHM présents, après réouverture, des instructions SQL observées, de stdout, stderr et du logger racine | Aucun marqueur retrouvé. Une seule ligne avec candidat sur six. Absence de colonne de corps brut. Contrôle ciblé, sans garantie d’effacement mémoire, swap, crash dump, sauvegarde ou trace d’un autre logiciel |

**Portée.** Cadre local de confiance, doubles injectés maîtrisés et journal SQLite en clair sur données fictives. Les marqueurs ne détectent pas une fuite sémantique dans un passage par ailleurs conforme. La taille est contrôlée après mise en mémoire du double. Aucun test de réseau réel, secret, facturation, rétention fournisseur, performances ou fidélité linguistique. Le dossier [D préparé](https://github.com/SachaRM7/SuiviCours-Ilm/blob/da9335c5cf9d3d7ac1d48a7c1a9439e91939095c/docs/ressources/refonte-v2/missions/p10-d-preparation/CLAUDE.md) reste une référence documentaire. P10-D conserve son générateur simulé. Transfert sélectif éventuel seulement après revue et accord distinct. D016 et T08 global restent ouverts.
