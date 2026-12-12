# Dossier de preuves et conditions de reprise

[Retour](README.md) · Ces modèles décrivent les sorties attendues en privé. **Aucune étape B1–B4 ouverte.** Un accord et un plafond distincts pour chacune, avec identités temporaires, journal, arrêt et retrait vérifié à chaque sortie selon la [fiche B1](DECISION-B1.md). Aucun droit reporté d’une porte à la suivante.

## B1 · Relevé privé de mesure

Une fiche par ligne autorisée. Inscrire référence de décision, opérateur, vérificateur, portée effective, région, méthode et version, début/fin UTC, pages attendues et lues, dernière borne de reprise privée, totaux par collection et type, quantités et tailles par génération, champs non observables, doublons, liens cassés, orphelins et mutations détectées. Séparer **mesuré**, **déclaré**, **inconnu** et **exclu avec motif**. Aucune copie des contenus. Ajouter durée, coûts estimés et confirmés, statut de retrait, avis motivé, lacunes et chiffrage B2 à instruire. Une page manquante rend le relevé partiel.

## B2 · Capture à autoriser séparément

Le propriétaire examine B1, valide portée et exclusions, méthode qualifiée sur données fictives, lieu, clés, coûts de conservation, objectifs de reprise et protocole de cohérence. Toute suspension technique nécessite un accord spécifique. Pas de modification des documents source. Une exportation gérée ordinaire peut inclure des changements survenus pendant l’opération.

1. Définir l’instant de référence T et les horloges. Recenser dans le périmètre approuvé les auteurs possibles, y compris clients hors ligne, uploads en cours, workers, tâches retardées et écritures administratives. Distinguer états locaux non confirmés et écritures serveur acquittées.
2. Choisir soit une fenêtre sans écriture **démontrée** sur tous les services concernés, avec opérations en vol soldées, soit un journal complet des créations, modifications et suppressions avec ordre, versions et bornes de début/fin. Dans ce dernier cas, reconstruire T sur la copie uniquement et vérifier l’absence de trou ou de doublon. Une consigne de ne pas saisir ou deux totaux égaux ne suffisent pas.
3. Comparer les inventaires initial et final par chemin, version, génération et métagénération. Rapprocher chaque référence Firestore de la génération réellement lue et inversement. Consigner séparément les pièces orphelines initiales, les changements expliqués et les pertes nouvelles. Si une génération change sans preuve, si un journal est lacunaire ou si T demeure ambigu, isoler la tentative et refuser la qualification.
4. Capturer seulement les pièces autorisées, conserver versions, orphelins et anomalies héritées. Lecture Storage des générations par `storage.objects.get` uniquement sous B2. Pour export géré, vérifier `datastore.databases.export`, suivi d’opération et droits exacts de l’agent sur destination dédiée. Si ces droits dépassent l’accord, arrêter. Une copie typée alternative doit d’abord démontrer un aller-retour sans perte.
5. Sceller le manifeste, relire les pièces chiffrées, contrôler indépendamment signature, déchiffrement autorisé et empreintes. Marquer toute capture incomplète comme telle, sans écrasement ni nettoyage. Retirer les droits et soumettre le résultat avant B3.

### Support, garde et durée à arbitrer

- Cartographier en privé zones source, traitement temporaire, destination, répliques, clés, journaux et cible de restauration. Interdire toute sortie vers une zone non validée. Support privé disjoint, versionné, sans exposition publique ni synchronisation personnelle, chiffrement en transit et au repos, y compris fichiers temporaires et manifeste.
- Préfixe neuf par tentative, création seule (`storage.objects.create` si compatible) avec précondition de non-existence. Interdire remplacement et suppression. Contrôler les politiques héritées et le cycle de vie. Le versionnement seul ne protège pas contre un administrateur ou une purge.
- Séparer opérateur de copie, gardien des clés et vérificateur. Capture avec chiffrement seul si possible, droit de signature distinct, clé de vérification de confiance conservée séparément. Autoriser ponctuellement le déchiffrement pour le contrôle indépendant puis B3. Documenter versions de clés, procédure de secours, rotation et récupération testable, sans matériel secret dans le manifeste. Si la clé de secours est inaccessible, refuser la qualification.
- Fixer par classe (copies, versions, cibles partielles, journaux, relevés, clés) responsable, durée, coût jusqu’à revue, prochaine échéance et décision attendue. **Revue à 30 jours sans purge automatique** proposée uniquement. Anticiper le renouvellement avant échéance, maintenir les clés nécessaires aux copies conservées. Sans décision, isoler et alerter avant expiration ou dépassement. Ni suppression, ni prolongation payante implicite, ni destruction de clé. Toute disposition finale exige décision distincte et preuve.

### Modèle de manifeste privé versionné

Structure proposée pour B2, à compléter hors Git. Une ligne par pièce et par génération. Les sommes publiées par un fournisseur ne remplacent pas le calcul indépendant.

| Bloc | Champs requis |
|---|---|
| En-tête | Version de format, tentative, décision, outils et versions, responsables, dates UTC, T, méthode, journaux de cohérence, portée et régions, exclusions, état partiel/complet |
| Ensemble attendu | Totaux par service, collection, type et classe, nombre de générations, octets, entrées absentes, liens attendus, anomalies héritées et périmètre non observable |
| Document | Compte, chemin intégral, parent, version, liens et dépendances, types natifs et SHA-256 logique, référence de pièce physique |
| Objet | Chemin, génération, métagénération, statut courant/ancien, classe, taille, MIME, métadonnées autorisées, SHA-256 des octets, liens inverses, ordre des parties |
| Fichier et copie | Chemin privé relatif, longueur, SHA-256 avant chiffrement et sur pièce chiffrée, version de destination, méthode de chiffrement, référence de version de clé, résultat de relecture |
| Contrôle indépendant | Encodage et version, empreinte du manifeste canonique, signature détachée et référence de confiance séparée, date et résultat de vérification, exceptions, échéance de revue |

Spécifier et tester avant capture une représentation déterministe typée, clés ordonnées et tableaux dans leur ordre, sans perte entre entier et flottant, absent et null, horodatage à la précision native, octets, points géographiques, références et chaînes FR/AR. Refuser les types inconnus. Garder les références d’origine intactes. Comparer la cible via une table de correspondance séparée et réversible, sans modifier le manifeste signé. Ne pas inclure la signature dans son propre calcul.

## B3 · Restauration sous nouvel accord

- Contrôle croisé des identifiants source, sauvegarde et cible, absence d’alias vers la source, cible vide et réellement disjointe, réseau sortant bloqué, consommateurs, déclencheurs, notifications, files et fournisseurs inactifs. Vérifier la configuration avant le premier import. Utiliser uniquement des identités de recette dédiées. Toute incertitude interdit l’écriture.
- Vérifier signature et toutes les pièces avant import. Accès temporaire aux seules copies nécessaires et au déchiffrement. Sur cible uniquement, création et relecture autorisées, ou `datastore.databases.import` avec suivi et lecture du dump par l’agent cible à qualifier. Aucun droit d’écriture source. Ne pas réactiver les jobs ni reproduire des secrets actifs.
- Chronométrer depuis le début de la reprise autorisée, préparation comprise, jusqu’à disponibilité vérifiée, en distinguant attente B4 et durée technique. Produire journal, totaux, correspondances de chemins, identités et générations, refus et dépenses. Échec partiel ⇒ isoler la cible, préserver les preuves, rapprocher, aucun rejeu aveugle ou nouvelle cible sans décision.

## B4 · Recette et validation distinctes

Le vérificateur compare toutes les pièces, types, tailles, empreintes, filiations et relations après remappage justifié. Tester les parcours ci-dessous avec identités admises et refusées, sans sortie vers V1. Pour toute manipulation de recette, borner les écritures à un espace de test séparé explicitement autorisé, après comparaison initiale. Vérifier absence de fuite par URL, recherche, export et cache. Toute pièce nouvelle manquante, empreinte inexpliquée, accès indu ou propagation d’un support inadmissible bloque la validation. Une anomalie héritée exige décision explicite et reste un défaut.

| Risque ou exigence | Cas de contrôle futur | Preuve et règle de décision |
|---|---|---|
| A-13/14, RC-06/07 | Collisions de cours, recul du compteur, tête et versions divergentes, restauration d’une ancienne version | Comparatif avant/après, conservation des originaux et filiation, aucun écrasement inexpliqué |
| A-16/17, B-A37, EX-24 | Image absente, audio multipartie, objet orphelin, lien historique, fichier altéré | Registre dans les deux sens, refus avant import si pièce perdue ou altérée. ZIP irrecevable |
| A-15/21/22/25, PU2 | Lots de références, choix, versions obsolètes et dépendances | Traçabilité de l’original, des attributions et états, refus de diffusion non admissible. Aucune validation religieuse déduite |
| A-23/24/27 | Résultat tardif, doublon, brouillon et reprise audio après reconnexion isolée | Corrélation des états et acquittements, aucun envoi, écrasement ou double traitement |
| Droits et patrimoine personnel | Mauvais compte, liens ambigus, marques, tentatives, annotations, état local et historique | Refus intercompte, adhérence à la version et distinction local/synchronisé. Auth ou appareil non éprouvé reste hors preuve |
| Cohérence et reprise | Journal incomplet, mauvaise clé, génération remplacée, cible occupée, retrait incertain | Refus explicite et journal d’arrêt. Aucun déblocage par simple égalité de totaux |

Propositions historiques uniquement — perte admissible nulle sur le périmètre déclaré à la clôture de la fenêtre cohérente, objectif de restauration de **4 h à mesurer**. Consigner durée et perte observées, écarts et couverture. Aucune garantie entre captures, fréquence future inconnue. Le propriétaire tranche sur procès-verbal privé, retrait des droits, conservation et prochaine revue. B4 ne permet ni migration, ni bascule, ni déploiement.

## Modèle expurgé de preuves et risques

À utiliser uniquement après autorisation de diffusion et contrôle indépendant de la confidentialité. Garder les originaux en privé. Supprimer identifiants, dates opérationnelles, chiffres réels, chemins, URL, empreintes, extraits, captures, erreurs brutes et métadonnées corrélables.

| Porte et exigence | Preuve examinée et limite | Écart, impact et risque résiduel | Responsable par rôle, action et statut |
|---|---|---|---|
| [porte / exigence] | [nature / couverture qualitative] | [hérité, nouveau ou inconnu / conséquence] | [rôle / arrêt, report ou revue / retrait confirmé ou inconnu] |
| Exemple fictif B2 · cohérence | Journal incomplet, génération non reliée | Écart inconnu, historique incertain | Vérificateur · qualification refusée, retrait à confirmer |

Joindre avis indépendant, décision attendue, état de rapprochement financier et statut de réexamen. Aucun exemple ne vaut preuve d’exécution.
