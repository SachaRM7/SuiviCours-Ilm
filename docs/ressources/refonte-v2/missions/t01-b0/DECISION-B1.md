# Fiche privée à préparer avant B1

[Retour au dossier](README.md) · Modèle vierge. **Aucune autorisation.** Toutes les valeurs réelles sont inconnues ici. En B0, travailler sur déclarations déjà disponibles et hypothèses, sans connexion ni collecte. Si une information manque, limiter la proposition ou reporter. Un blanc ne vaut jamais accord.

## Checklist du propriétaire à renseigner hors dépôt

- [ ] Consigner revue ChatGPT, réserves, décision B0 datée, révision du dossier. Distinguer validation B0 et signature B1.
- [ ] Nommer en privé le propriétaire décideur, le responsable opérateur, un vérificateur indépendant et le responsable habilité du retrait des droits. Fixer suppléance, contact d’arrêt et disponibilité jusqu’à confirmation du retrait. L’opérateur ne s’attribue aucun droit.
- [ ] Identifier exactement environnement, projets, bases, buckets, comptes logiques, appareils concernés, régions source et zones permises de traitement, transit, preuves, clés et copies. Exclure par défaut tout projet voisin, tenant tiers et destination non désignée.
- [ ] Sélectionner une ligne et un niveau par ressource dans la grille ci-dessous. Consigner motif, champs autorisés, données potentiellement accessibles, exclusions, effet sur la reprise et accord pour chaque exception. Fixer le degré de couverture recherché.
- [ ] Décrire poste privé géré, MFA, outil et version, filtrage des sorties, répertoire privé chiffré existant, destinataires des traces, durée, échéance de revue et garde séparée des clés. Aucun besoin de créer un support dans B1.
- [ ] Valider droits effectifs attendus, héritages, horodatage UTC début/fin, durée maximale incluant contrôles et retrait, mécanisme d’expiration, preuve de révocation et conduite si échec. Aucun accès permanent déduit de B1.
- [ ] Joindre [grille de coût](COUTS.md) datée avec bornes par opération et par octet, marge, seuil d’arrêt, plafond TTC et temps réservé à la sortie. Fixer le nombre de tentatives. Une inconnue non bornée bloque la ligne.
- [ ] Identifier les auteurs d’écritures possibles, l’option future de cohérence, les limites Auth/local, régions et modalités envisagées de stockage, réexamen et reprise. Les valider à nouveau avant B2. Aucun gel en B1.
- [ ] Arrêter format du compte rendu, traitement d’incident et destinataire privé. Faire relire l’ensemble par le vérificateur puis obtenir la décision B1 distincte.

## Grille de portée à annexer à la décision

Proposition de niveaux pour chaque ligne — **exclu** par défaut, **déclaratif** sur éléments déjà disponibles, **M** pour métadonnées effectivement bornées, **D** pour lecture détaillée expressément acceptée, limitée aux champs nécessaires. Un droit plus large que le résultat demandé doit être signalé et accepté ou écarté. Aucun niveau n’autorise extraction intégrale, téléchargement d’objet, export ni collecte de secrets.

| Ligne à délimiter en privé | Mesure candidate B1 si autorisée | Limite et conséquence |
|---|---|---|
| Bases Firestore, structures inconnues et anciennes | M pour emplacement et index. D pour parcours paginé des collections et sous-collections, y compris sous parents absents, chemins complets par compte, types natifs et références | Distinguer parent manquant et document existant. Ne pas déduire le périmètre des seules routes ou des 17 chemins T01-A. Si exploration incomplète, noter les branches non couvertes |
| Professeurs, modules, cours, slugs, artefacts, versions, sources et prompts | D pour relations, collisions, ordre, numéros, compteurs, têtes, versions indépendantes, filiations de restauration, attribution, provenance, dépendances et états PU2 | Pas de texte dans les traces. Une tête seule ne prouve aucun historique. Aucune régénération, requalification ou réparation |
| Storage, images, audio multipartie et anciens liens | M si liste filtrée possible, par bucket et génération courante ou non courante explicitement incluse. Relever taille, classe, type, métagénération et sommes disponibles, rapprocher chemins, ordre et alias dans les deux sens | Métadonnées potentiellement sensibles. Distinguer éléments en suppression réversible, absents et non observables. Pas de récupération, ouverture d’URL ou lecture des octets. Conserver orphelins et références cassées séparément |
| Vocabulaire, marques, annotations, favoris, progression, tentatives et brouillons synchronisés | D pour liens compte/version, états applicatifs, ancres et collisions de clés | Un curseur ne prouve aucune tentative. Distinguer non observé, absent et indisponible |
| Jobs, files, tâches différées et consommateurs | États, corrélations, révisions et acquittements autorisés dans la base. Files externes déclaratives par défaut | Aucun dépilage, payload, acquittement, rejeu, suspension ou appel fournisseur. Résultat incertain à isoler |
| Appareils et local non synchronisé | Déclaratif par appareil, profil et état de synchronisation connu | Aucun accès appareil, vidage, reconnexion ou synchronisation forcée. Prévoir procédure séparée avant de revendiquer la couverture |
| Auth, règles, IAM, index, configuration, fonctions et secrets | Déclaratif par responsable habilité, sauf métadonnées d’index approuvées. Documenter dépendances aux identités et versions de configuration | Auth, exports d’utilisateurs, paramètres de hachage, secrets, clés et politiques effectives hors lecture B1 proposée. Procédure distincte pour correspondances UID et récupération. Aucun droit de connexion ou de restauration déduit |

## Permissions temporaires candidates

À vérifier sur les [références publiques](COUTS.md) et sur la portée réellement disponible avant usage. Le propriétaire fait confirmer en privé la cible et les droits par l’habilité au début de la fenêtre autorisée. Aucune recherche large pour découvrir les projets. L’identité de lecture dédiée ne reçoit ni rôle Owner/Editor, ni administration IAM, ni écriture, export, import ou déchiffrement de sauvegarde. Séparer le contrôle des habilitations de l’exécution. Tout changement IAM nécessaire relève d’une habilitation explicite distincte avant accès.

| Besoin | Candidat minimal à instruire | Décision en cas d’écart |
|---|---|---|
| M base et index | `datastore.databases.getMetadata`, puis seulement si utile `datastore.schemas.list` (alias historique indexes) | Ne pas substituer `datastore.databases.get` qui concerne les transactions |
| D découverte | `datastore.entities.list` pour listCollectionIds. Pour documents.list ou agrégation, `datastore.entities.get` et `datastore.entities.list` | Ces droits serveur peuvent exposer les contenus même avec un masque de réponse. Les règles client ne bornent pas ces accès. Si seule une fraction est autorisée et l’isolation non démontrée, rester déclaratif |
| M bucket et liste | `storage.buckets.get` si nécessaire, `storage.objects.list` pour les métadonnées, sans `storage.objects.get` | Un préfixe de requête ne garantit pas une restriction IAM. Si noms, contextes ou métadonnées hors portée peuvent remonter, renoncer à cette lecture |
| Vérification | Lecture du relevé privé minimisé par une personne distincte, sans accès source par défaut | Seconde lecture source uniquement si chiffrée et autorisée explicitement |

## Demande B1 prête à compléter en privé

> Je sollicite une décision pour **B1 uniquement**, sur la révision [référence] après revue B0 [avis, réserves]. Finalité [question à résoudre et couverture minimale]. Responsable [identité temporaire et poste], vérificateur [identité distincte], habilité au retrait [identité], contact d’arrêt [canal privé]. Annexe de portée [version, ressources exactes, régions, niveaux, champs, permissions, exclusions, risques acceptés]. Fenêtre [début et fin UTC], durée maximale [à fixer], retrait au plus tard [UTC], marge de sortie [à fixer]. Annexe financière [date, tarifs, quotas d’opérations, pages, octets, tentatives, seuil d’arrêt, plafond total TTC à fixer]. Résultats limités au relevé privé [support chiffré, destinataires, revue, conservation]. Arrêt immédiat selon les critères ci-dessous. Aucune écriture source, copie intégrale, modification de règle, création de ressource ou suite automatique. Sortie attendue [couverture, écarts, coût, durée, preuve de retrait, avis sur B2].
>
> Décision du propriétaire [refuser / reporter / autoriser B1 dans ces seules limites], restrictions [à renseigner], date et validation explicite [à renseigner]. Toute modification de portée, coût ou durée impose un nouvel accord.

## Si B1 reçoit ultérieurement un accord

1. Vérifier version signée, horloge, identité, cible, régions, droits hérités, expiration, traces et bornes avant le premier lot. En cas de doute, ne pas commencer.
2. Avancer par pages bornées, relever début/fin UTC, compteurs, couverture et erreurs par ligne. Contrôler coût et temps **avant** chaque page. Marquer toute variation concurrente. Le relevé n’est pas une photographie cohérente.
3. Arrêter dès la première anomalie de sécurité, cible, contenu inattendu, journalisation, pagination non fiable, erreur partielle, perte de contrôle des coûts ou de la fenêtre, demande de privilège supplémentaire ou retrait du consentement. Aucune nouvelle tentative implicite. Ne pas corriger les écarts hérités.
4. Sur succès comme sur arrêt, cesser les appels, isoler les traces, faire retirer les accès temporaires et invalider les sessions par l’habilité. Faire confirmer indépendamment l’absence de droit résiduel, y compris héritage et délai de propagation. Consigner heures, preuve et responsable. Si retrait incertain, alerter immédiatement le propriétaire, conserver l’incident ouvert et interdire toute suite.
5. Remettre le [relevé privé](PREUVES.md) avec statut complet sur portée, partiel ou interrompu, consommations et coût encore inconnu si différé. Réconcilier la facture via l’habilité. **Fin B1 même en cas de succès.**
