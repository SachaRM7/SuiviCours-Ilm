# T04 · Transport Claude dédié sur doubles

**12 décembre 2026 · Livré pour revue D060. Activation impossible dans cette livraison.** Le banc contrôle la réception d'une réponse simulée et les écritures qui en découlent. Claude API directe reste la seule cible envisagée. Aucune clé, aucun compte, aucun comptage, aucun appel Messages et aucun coût réel. Aucune validation pédagogique ou de compatibilité effective.

[Mandat](../T04-CLAUDE-TRANSPORT-PREPARATION-CODEX.md) · [Coordination](../D060-COORDINATION-CODEX.md) · [Revue D059](../D059-REVUE-INDEPENDANTE.md) · [Interface et écarts E.0](TRANSFERT.md) · [Sécurité et décision A](OUVERTURE-A.md) · [Rejeu 1](replay-1.txt) · [Rejeu 2](replay-2.txt)

## Périmètre reproductible

Branche `codex/t04-claude-transport-local`, base [c58e7d0](https://github.com/SachaRM7/SuiviCours-Ilm/commit/c58e7d0a77a845183167d1713c736f8bd331bf35). [Code 50dbdec](https://github.com/SachaRM7/SuiviCours-Ilm/tree/50dbdecae2bf0d1b8788d0fb855cc9d1050551cf/experiments/t04-claude-transport-local). Les dix fichiers du [banc validé](https://github.com/SachaRM7/SuiviCours-Ilm/tree/aaca282d841f532a712c1ae16437f00ba1b90afa/experiments/t04-claude-contract-local) ont été repris à octets identiques, contrôlés par comparaison des dix blobs Git. Seuls [transport.py](../../../../../experiments/t04-claude-transport-local/transport.py) et [test_transport.py](../../../../../experiments/t04-claude-transport-local/test_transport.py) s'ajoutent à cette copie. Aucune modification du banc d'origine, de V1, de v2 ou du verrou général.

Le garde historique exige toujours le type exact `httpx.MockTransport`. Le nouveau chemin n'appelle ni cet émetteur ni HTTPX pour transporter des octets. Il accepte uniquement le type exact `Fixture`, des données passives. Aucun paramètre de destination, clé, SDK, transport de substitution ou fonction d'envoi. Le cas A sert localement au calcul de l'empreinte. Aucun cas n'est transmis à un fournisseur. Le fichier des six grilles conserve le blob `1feeb6466f62230d01470ba78631c9b622d78dbd`.

### Rejouer sans installation

Linux x86-64, Python 3.12.14, SQLite 3.53.1, strace 6.13. Utiliser les versions de [requirements.txt](../../../../../experiments/t04-claude-transport-local/requirements.txt) déjà disponibles hors ligne. À la racine du dépôt contenant cette branche, lancer dans Bash

```bash
set -eo pipefail
exp=experiments/t04-claude-transport-local
work=$(mktemp -d)
git archive 50dbdecae2bf0d1b8788d0fb855cc9d1050551cf "$exp" | tar -x -C "$work"
sh "$work/$exp/replay.sh" --trace
```

Omettre `--trace` si strace manque fait perdre la mesure des appels système. Le lanceur vérifie les versions, imprime l'empreinte SHA-256 du jeu et refuse un événement socket Python. strace suit le processus de tests et ses descendants, y compris les interruptions simulées. Les consultations Git et le précontrôle des versions avant la suite sont hors de cette mesure.

**Écart HTTPX.** Le [verrou de B](https://github.com/SachaRM7/SuiviCours-Ilm/blob/715932469d3ac69b17fc0da39b0a97f777b52eca/experiments/chain/requirements.txt) indique 0.29.0. Seule 0.28.1 a été trouvée dans le runtime et les caches consultés. Maintien isolé de la version validée 0.28.1 avec contrôle au lancement et dans la garde du port. Un test substitue l'étiquette 0.29.0 et constate la fermeture, sans prétendre exécuter cette distribution. Aucun téléchargement. Garder les environnements séparés. Pour changer de version, examiner provenance, empreintes et dépendances transitives, rejouer les deux suites, comparer les refus, compteurs, fuites et traces, puis soumettre l'écart avant tout regroupement.

## Preuves et résultats

Deux archives propres distinctes, **48/48 à chaque passage**, 27 régressions et 21 nouveaux tests. Résultats identiques hors durée. Zéro événement socket Python et zéro appel système réseau observé dans chaque suite. Les quatre paires numériques finales proviennent du banc historique en micro-USD fictifs, estimation puis réservation. Les témoins Haiku et Fable ne font pas partie du nouveau port.

| Contrôle | Oracle et observation |
|---|---|
| Garde | Sans mandat, avec identité, version, epoch ou empreinte incorrecte, double actif, sous-classe ou option de connexion, aucun effet. Variables factices de clé, cible et proxy sans influence. Client, constructeur de requête et envoi historique surveillés sur le nouveau chemin, zéro invocation. |
| Flux | JSON UTF-8 fractionné octet par octet accepté. Exactement 262 144 octets acceptés. Octet excédentaire écarté avant copie au fragment 33. Bloc de 8 193 octets refusé avec pic nul. Fragment 1 025 refusé. Longueur, format, en-têtes répétés, encodages ou version incohérents, flux interrompu et UTF-8 invalide écartés. |
| Arrêt | Délai initial ou cumulé de 60 s simulées, 301/307/401/429/500/503 sans suivi ni renvoi. Fenêtre expirée et retrait au retour, aucun candidat. Un corps complet tardif avec usage exploitable garde son estimation. |
| Budget et concurrence | Sonnet 1 200/600 dont 400 de raisonnement donne 8 400 micro-USD estimés, 18 000 réservés. Deux concurrents sur fichier, un effet et une confirmation. Référence ou message réutilisé retire les deux de la vue. Une confirmation après refus, 429 ou usage inconnu ne redémarre pas la campagne. |
| Persistance | SQLite en lecture seule avant remise, zéro effet. Échec injecté à l'insertion des compteurs après remise, transaction annulée, état incertain conservé. Arrêt brutal du processus par sortie 23 pendant la lecture du tampon marqué, réouverture avec 18 000 retenus, zéro candidat et aucune répétition. |
| Confidentialité | Marqueurs fictifs sur identifiants, préfixes opaques, exception, en-têtes, refus, retard, limites et interruption. Aucun résidu observé dans les fichiers inspectés dont SQLite/WAL/SHM, dump logique, SQL tracé, sorties, logger racine, représentations publiques et tampons inspectés après retour. Fichiers et sorties du fils vérifiés après arrêt brutal. |

## Limites de preuve

Les fragments d'entrée existent déjà chez le fabricant du double. La limite porte sur ce que le lecteur accumule. Elle ne mesure ni RSS ni copies temporaires du décodeur. Le tampon mutable est écrasé puis vidé sur retour normal ou erreur récupérable. Aucun nettoyage en mémoire garanti en cas d'arrêt brutal. Les marqueurs ciblés ne démontrent rien sur RAM, swap, core dumps, OS, sauvegardes, observabilité tierce ou contamination sémantique d'un passage valide. Les fixtures restent sous contrôle du test.

Le registre local est en clair sur données fictives. L'identité et la séparation des rôles sont simulées dans un processus de confiance. SQLite, son horloge et l'intégrité de la base sont supposés fiables. Pas de preuve distribuée, réseau, TLS, tarification, débit, chiffrement effectif, rétention fournisseur, fidélité FR/AR ou relecture religieuse. La panne injectée ne reproduit pas une perte de disque. Les simulations ne prouvent pas la capacité à interrompre une lecture bloquante réelle. T03, T08 global et D016 restent ouverts. Arrêt pour revue indépendante puis décision du propriétaire.
