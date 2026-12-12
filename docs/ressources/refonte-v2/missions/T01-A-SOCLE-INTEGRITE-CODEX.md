# Mission Codex proposée — T01-A / socle d'intégrité et tests isolés

12 décembre 2026. **Validée dans son périmètre expérimental selon le mandat du propriétaire consigné par Codex (D-T01-A).** D051 valide P03 et autorise P04. Le propriétaire a lancé Codex sur le périmètre expérimental. Branche `codex/t01-a-integrite`, code `1ddd1d3`, [rapport et preuves](https://github.com/SachaRM7/SuiviCours-Ilm/blob/e3f1bb7/docs/ressources/refonte-v2/missions/t01-a/README.md) au commit `e3f1bb7`. Revue documentaire favorable à la validation limitée de T01-A, sans réexécution indépendante ; validation et lancement T02/T03 consignés dans le mandat Codex. Le protocole T01-B est préparé, non exécuté. T01/T08 et D016 restent ouverts ; aucune autorisation de T01-B, de connexion réelle, de dépense, de fusion ou de déploiement. Le périmètre initial ci-dessous est conservé comme contrat de mission.

## Objectif

Avancer concrètement pendant la conception visuelle, sans nouvel audit général et sans attendre la DA. Transformer les risques d'intégrité déjà identifiés en un socle exécutable de qualification sur données entièrement fictives ; préparer T01/T08 et les futures frontières du pipeline. Ne pas présenter cette preuve comme une sauvegarde de production.

## Lecture et limites impératives

Lire AGENTS.md, les sept documents de pilotage (README, vision, roadmap, décisions, journal, instructions et fichiers utiles) et [P03-F.4](../design/P03-F4-CONSOLIDATION.md) / annexes, [E.6](../design/P03-E-CONSOLIDATION.md), [clôture P01/D016](../audit/P01-BC-CLOTURE.md), [complément et harnais P01-A.1](../audit/P01-A1-COMPLEMENT.md). Partir de la tête vérifiée de refonte/v2. Préserver la branche de référence ; isoler le travail sur une branche de mission dérivée, sans fusion ni déploiement. Aucun accès aux données Firebase réelles, aucun secret, aucune transcription privée, aucune migration, suppression, écriture de masse, appel API payant ou modification d'une règle de production. Vérifier les workflows avant toute publication de branche et ne déclencher aucun déploiement. Firebase reste une hypothèse (D013), pas un choix d'architecture définitif.

## Actions et livrables

1. Réutiliser les preuves et harnais existants plutôt que refaire l'audit P01. Inventorier statiquement les collections, objets, versions, identifiants, références, audio, marques, tentatives et liens à préserver ; signaler lacunes et limites.
2. Produire un prototype **isolé, non intégré au produit** de manifeste d'inventaire et sauvegarde/restauration sur fixtures et émulateurs locaux. Contrôler décomptes, empreintes, références, objets, versions, erreurs partielles et orphelins. Restaurer sur cible isolée ; échec explicite si une pièce manque. Distinguer export de consultation et sauvegarde restaurable.
3. Produire ou adapter des tests de non-régression reproductibles sur fixtures pour A-13/14/16/17, et préparer les contrats de test de A-23/24/25 : concurrence, identité stable, historique non destructif, coupure, reprise et résultats tardifs. Distinguer tests constatant un défaut connu, tests réussis sur prototype et contrôles non exécutés. Ne pas corriger massivement l'application ni imposer un nouveau modèle de stockage.
4. Livrer le code expérimental/testable, les commandes d'exécution, résultats réellement observés et rapport de reprise. Proposer le protocole de sauvegarde privée T01-B (inventaire, stockage, droits, durée, restauration, empreintes et validation distincte) sans l'exécuter. Identifier les dépendances et la prochaine mission T02/T03 sur interfaces factices.

## Contrôle de sortie

Build/tests pertinents exécutés sur environnement isolé ou limites documentées ; preuve reproductible d'une restauration fictive et cas négatif fichier/objet manquant ; trace des invariants et risques ; aucun contenu privé ni modification de production. Préserver les défauts ouverts D016 jusqu'aux preuves requises. Compte rendu avec branche/commit, fichiers, commandes, tests réussis/échoués/non exécutés, décisions à arbitrer et limites. S'arrêter pour validation avant T01-B ou tout changement d'architecture/intégration. Mettre à jour la documentation de mission sans prétendre avoir clôturé T01/T08. Aucun merge main ou déploiement.
