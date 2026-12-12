# Contrats locaux et compatibilité • P10-B

Proposition d’interface expérimentée sous D057. Le [serveur de boucle locale](../../../../../v2/tools/local.mjs) instancie les [fixtures d’autorité](../../../../../v2/src/authority.ts). Le navigateur ne charge ni ce module ni les fixtures A. Il consomme les [schémas et décodeurs exécutables](../../../../../v2/src/corpus.ts) via le [port local](../../../../../v2/src/store.ts). Le serveur et le navigateur vérifient chacun les structures. Le navigateur ne constitue jamais une autorité de publication.

| Producteur | Lecteur | Compatibilité |
|---|---|---|
| A, ilm.read/1 | Domaine A | Contrat historique conservé pour ses essais |
| A, ilm.read/1 | Port B | Refus. Une séance et une révision commune ne décrivent ni le compte, ni les graphes, ni les révisions indépendantes |
| Autorité locale, ilm.read/2 | B | Décodage strict. Adaptation interne asCatalog pour réemployer les contrôles d’affichage A sur le sous-ensemble déjà admis. La révision commune de cette vue interne ne sert jamais de clé d’écriture |
| B, ilm.command/1 | Autorité locale | Commandes personnelles et tentatives seulement. Incompatible avec un service non qualifié |
| T05/T06/T07, chaîne B et V1 | B | Aucun connecteur. Aucune conversion automatique, double écriture ou mutation de leurs contrats |

## Transport et projection

Même origine exacte, POST /local en application/json, objet strict {type,scenario,body}. Lire avec {"type":"read","scenario":"normal","body":null}. Premier accès par cookie aléatoire HttpOnly SameSite Strict valable un jour. Compte synthétique distinct par session et scénario. L’option Auth du lien froid est un écran préalable, sans identification réelle. Les commandes de recette withdraw (ancre), revoke et restore (null) ne concernent que cet espace fictif. L’autorité ne déduit jamais le compte du corps de commande.

Réponse {data,entries,revoked}. data porte schema, account, epoch, expires en ms, modules et books. Les modules portent le professeur. Une édition relie professeur, module, séance, source, révision source, version du cours, tête, nombre de parties et table des révisions par famille. Les identifiants sont opaques. L’ancre concatène le tuple JSON de ces cinq identifiants initiaux, @version, famille, révision propre et partie séparées par des barres. Le compte et l’époque d’accès encadrent chaque usage. Une entrée personnelle porte id, rev, op, parent, value et removed. Une suppression logique conserve le reçu.

| Famille sur une partie | Parents exacts et ordonnés de cette partie |
|---|---|
| original | aucun |
| course | original |
| summary, term | course |
| sheet | course, term |
| image | course, term, summary |
| recall | course, sheet |

Sur le témoin central, original v1, cours v2 avec v1 consultable, synthèse v5, fiche v4, terme v2, schéma v1 et rappel v3. Les références restent liées à leur édition. Le serveur parcourt les fixtures dans l’ordre des dépendances, exclut les éléments retirés et leurs descendants, puis filtre les entrées personnelles avant sérialisation. Les métadonnées autorisées de la séance et les numéros de révision peuvent rester présents. Une partie autonome ne donne aucun droit sur ses voisines. Un mot peut exister dans un passage ou une autre édition encore admise. Le retrait cible la ressource et ses dérivés. D018/D019 maintiennent l’enseignement fidèle sans référence explicite. La démo ne fait aucune vérification religieuse ou sémantique.

## Commandes, conservation et reprise

Dans [les cas positifs et négatifs](../../../../../v2/tests/b.test.mjs), note() construit une commande réelle sur l’ancre exacte du terme. Son enveloppe contient schema, account, epoch, op, id, base, parent, remove, value. value contient kind, anchor, quote et text. La citation doit appartenir à un paragraphe de la ressource. Types admis knowledge, favorite, note, highlight, flag et attempt. Le dernier requiert la ressource recall et l’identité de tentative de la séance. Saisie personnelle limitée localement à 3 000 caractères JS. Un rappel terminé est append-only. Pas d’import, de génération, de score distant ni de restauration par ce port.

- Création avec base 0 et parent null. Mise à jour ou retrait avec la révision courante et l’identifiant exact de l’opération précédente. Un concurrent perdant ne peut fournir la base d’une suite valide, même à numéro identique.
- Dans une transaction SQLite, relecture des droits, graphes, citation, version, type, collision et préconditions. confirmed et replayed comportent rev. Rejeu strict du même corps après requalification. Nouvelle valeur sous le même op refusée. conflict pour base ou parent dépassé, refused pour commande inadmissible. HTTP 403 pour origine ou enveloppe incorrecte. Aucun texte dans stdout.
- Écriture locale par opération avant confirmation visuelle. Rapprochement explicite en ordre de base et nouvelle lecture avant retrait de la file confirmée. Si la réponse manque, rejeu possible. Conflit de fiche ou note, comparaison puis copie distincte au choix. Pas de fusion silencieuse. Les retraits en conflit, tentatives concurrentes ou droits périmés restent conservés sans résolution automatique.
- O3 stocke les ancêtres nécessaires des sélections et les marques admises correspondantes. Préparation automatique du dernier rappel sur option. Une nouvelle époque invalide la copie précédente et rend inaccessibles via l’application les brouillons et opérations d’époque antérieure. Le retour des droits ne rejoue rien. L’application recharge lors d’un changement de droits observé sur le même stockage, à expiration ou lors d’une coupure. Le retour du réseau seul ne synchronise rien.
- Limites de laboratoire. Cookie et échéance de 24 h, stockage Web en clair, horloge du navigateur, cache de l’enveloppe statique par service worker et SQLite sur disque sont des choix réversibles. Aucun chiffrement applicatif, résistance aux altérations du poste, notification instantanée à un poste déconnecté, purge forensique ou récupération multiappareil garantie. Une révocation externe ne devient connue qu’à la prochaine requalification. Utiliser un profil jetable dédié.

## Liens historiques

[Inventaire des 21 chemins dans l’ordre V1](../../../../../v2/tests/routes.json) · [Résolveur](../../../../../v2/src/links.ts) · [Garde V1 et inventaire vérifiés](../../../../../v2/tests/routes.test.mjs).

Le banc reçoit le chemin encodé dans legacy. Aucun changement de route ou redirection V1. Résolution sur la projection du compte, version courante par défaut ou version exacte, module, professor, source, revision de famille, part ou #part-N. q réservé à recherche et vocabulaire. Une ambiguïté, un objet absent ou retiré, un paramètre inconnu ou répété, une URL externe ou une ancre incompatible provoquent un repli explicite. Après Auth simulée, la même intention est résolue sur la projection disponible. Les piles et le retour navigateur restent propres à la session.

| Entrées de l’inventaire | Comportement B |
|---|---|
| 1, 5, 10, 13, 14, 16, 20 | Login V1, à terminer, traitement, édition, nouvel objet, nouveau cours et consignes restent dans V1. Aucune exécution |
| 2–4 et 6 | Accueil, bibliothèque, module, rayon parmi syntheses, fiches, transcriptions, images |
| 7–9 | Ressources, complet et alias vers S1, passage explicite vers L1 |
| 11–12 | Sources vers original disponible, type parmi transcription_brute, transcription_corrigee, synthese et fiche. Aucun arbitrage ou éditeur |
| 15 | Schéma fictif schema-1 si admissible |
| 17–19 | Recherche, révision locale, vocabulaire |
| 21 | Repli sans ouvrir une autre séance |

Cette correspondance prépare la compatibilité. Les identifiants réels, médias, filtres historiques exhaustifs, restaurations d’éditeur et notifications n’ont pas été testés.
