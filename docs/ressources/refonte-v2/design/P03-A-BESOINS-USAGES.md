# P03-A — Besoins, intentions et usages

Date : 11 décembre 2026. Base consultée : `a4387169a57b0027a40b5a6ea22676ef292a0879`. Statut : P03-A validé le 11 décembre 2026 (D020), Q-A01 à Q-A07 renseignées, cartographie et synthèse acceptées. D018 et D019 maintenues ; P03-B engagé. Les dix principes UX-01…UX-10 ont été validés par le propriétaire (D017) ; aucun comportement précis, choix de navigation, règle pédagogique, politique de publication, DA ou technologie nouvelle n'en découle automatiquement.

## 1. Objet et preuve

Objectif : décrire ce que l'étudiant veut accomplir et dans quelles situations, indépendamment de l'écran qui l'accueillera. Le besoin central confirmé est d'assister aux cours, écouter, comprendre, étudier et réviser, sans prendre en charge la fabrication ordinaire des supports. La production autonome doit servir l'apprentissage, et l'étudiant doit garder une maîtrise suffisante de son patrimoine et des exceptions. Ce besoin découle des échanges de cadrage et de D001/D002/D005–D010, pas d'une enquête d'usage instrumentée.

Sources : [vision](../01-VISION.md), [audit et acquis](../02-AUDIT.md), [parcours existants](../audit/P01-A-PARCOURS-UX.md), [complément P01-A.1](../audit/P01-A1-COMPLEMENT.md), [pipeline cible](../03-PIPELINE.md), [synthèse et principes P02-E](P02-E-SYNTHESE.md), [registre](../06-DECISIONS.md). Les dossiers P02-A/B/C/D restent la justification des pistes. Les échanges de cadrage ont été réexaminés pour distinguer l'objectif déclaré des propositions. Aucune transcription réelle, identité personnelle, donnée d'utilisation, fréquence mesurée, détail de planning ou note privée n'est publiée ici.

### Qualifications utilisées

- C (confirmé) : intention ou exigence expressément actée dans le cadrage ou D017. Le moyen précis peut rester à concevoir.
- E (existant à préserver) : capacité ou donnée recensée en P01, pas preuve que le propriétaire l'utilise fréquemment ni qu'elle est techniquement fiable.
- H (hypothèse) : besoin d'usage, préférence ou moyen proposé à confronter à l'utilisateur ou à un prototype. H ne signifie pas que la fonctionnalité est validée.
- P0 : besoin structurant ou garde-fou indispensable à la conception ; P1 : capacité importante à concevoir/maintenir ; P2 : expérimentation ou usage occasionnel proposé. Priorités de conception proposées, indépendantes d'un ordre de livraison. Les fonctions existantes ne peuvent être supprimées sur la seule base de ce classement.

Aucune mesure d'usage (nombre d'ouvertures, durée, mode de lecture préféré, rythme réel de révision) n'est disponible ici. Les fréquences mentionnées désignent des occasions typiques, jamais des observations. L'application vise un usage personnel ; aucun besoin d'espace professeur collaboratif, de réseau social ou de gestion d'autres étudiants n'est confirmé.

## 2. Activités fondamentales et responsabilités

Trois intentions de haut niveau :

- Étudier : écouter, comprendre, lire, clarifier et approfondir.
- Assimiler : rappeler, reformuler, réactiver et consolider sans fausse mesure de maîtrise.
- Capitaliser : conserver, organiser et retrouver un patrimoine personnel fidèle à l'origine au fil des séances.

La préparation et la reprise traversent ces intentions. L'automatisation n'est pas une quatrième activité quotidienne obligatoire ; c'est un service au profit des trois. La supervision est une responsabilité occasionnelle du propriétaire, sans confusion avec l'étude.

| Acteur / posture | Finalité | Limites |
|---|---|---|
| Étudiant | Consulter, comprendre, mémoriser et retrouver ; choisir librement une activité | Aucun geste ordinaire de génération, classement ou validation globale obligatoire |
| Propriétaire (même utilisateur dans le périmètre actuel) | Paramétrer, contrôler, corriger, arbitrer et préserver les données lorsque nécessaire | Permissions, coûts, modifications majeures, migration et suppression restent soumis aux règles validées ; pas de création automatique d'un rôle multi-utilisateur |
| Professeur / intervenants | Fournissent la matière enseignée lors de la séance | Aucun compte, outil de saisie ou participation du professeur présupposé ; l'IA ne parle pas en son nom |
| Système et agents | Granola fournit la transcription, Dot orchestre via MCP, backend durable et Claude produisent les supports sous contrôles | Capacités à tester, pas de promesse d'enregistrement autonome ni de publication de contenu incertain ; le Dot ne possède pas une autorité générale |

## 3. Cartographie du cycle de vie d'une séance

| Moment / situation | Ce que l'étudiant cherche | Ce que le système doit permettre | Ce qu'il ne doit pas imposer |
|---|---|---|---|
| Avant | Retrouver la dernière séance et les connaissances utiles ; connaître la prochaine séance si pertinente | Contexte du module, reprise, date et état exacts | Créer chaque cours manuellement, préparer une liste de tâches de production |
| Pendant | Se consacrer exclusivement à l'écoute, sans utiliser App Ilm (C Q-A03) | Fonctionner sans interaction avec App Ilm ; préserver l'enregistrement/transcription source lorsqu'ils existent | Ouvrir l'application, noter, surligner, rechercher, saisir, valider ou suivre le traitement pendant la séance |
| Après, en arrière-plan | Ne pas s'occuper de la fabrication des supports | Détection, import, association, traitement, contrôle et publication selon règles approuvées ; état durable et reprise | Ouvrir l'app pour lancer chaque étape ; vérifier à la main chaque sortie ordinaire ; notification par micro-étape |
| Découverte | Comprendre l'essentiel et retrouver le texte du professeur | Synthèse, transcription corrigée, original, vocabulaire, références et autres supports disponibles clairement distingués ; accès immédiat à une lecture | Lire tous les formats dans un ordre imposé ; présenter « prêt » comme preuve de vérification |
| Approfondissement | Relire un passage, comprendre un terme, comparer ou vérifier une attribution | Accès contextuel au cours, définition, passage et provenance ; revenir au même endroit | Perdre la position, confondre enrichissement et enseignement, inventer une référence |
| Révision | Essayer de retrouver une connaissance, comprendre l'erreur, reprendre plus tard | Exercices adaptés et feedback, suivi des tentatives, accès au passage ; formats et échéances à valider | Score de compétence religieuse global, culpabilisation, blocage de la bibliothèque, génération systématique de toutes les cartes |
| À distance de la séance | Retrouver rapidement une connaissance ancienne, sa source et les cours associés | Bibliothèque, recherche FR/AR/translittération, versions, liens, archives, export | Se souvenir du numéro de séance ou du type d'artefact, administrer un graphe manuel |
| Exception | Comprendre ce qui empêche un résultat fiable, arbitrer seulement si nécessaire | État explicite, détails, action proportionnée, contrôle et historique ; continuer à étudier les autres contenus | Arbitrage redondant, relance opaque et coûteuse, faux succès, destruction de l'original |

Le cycle n'est ni un parcours obligatoire ni une liste d'étapes affichée. Un utilisateur peut lire un ancien cours pendant le traitement d'un nouveau, réviser directement, interrompre ou ne pas utiliser l'application pendant une période.

## 4. Inventaire des besoins

Chaque ID B-Axx est stable. Les critères décrivent le résultat attendu, pas l'interface finale. La colonne preuve sépare besoin acté, acquis historique et hypothèse à vérifier. Les lots B–F reprennent ces IDs sans créer un écran par ligne.

| ID | Besoin / intention | Occasion probable (non mesurée) | Preuve / priorité proposée | Réussite observable et suite |
|---|---|---|---|---|
| B-A01 | Comprendre ce qui est pertinent maintenant et choisir une activité | Ouverture de l'application | C (UX-01/03), P0 | Reprise, nouveauté ou révision intelligible ; accès libre aux autres activités. B/C |
| B-A02 | Préparer une séance en retrouvant son contexte et le cours précédent | Avant une séance | C (vision, UX-03), H pour détail, P1 | Module et séances passées/futures distingués, absence ou déplacement non trompeurs. B/C |
| B-A03 | Se consacrer exclusivement à l'écoute pendant le cours, sans utiliser App Ilm | Chaque séance | C D005–D008 et Q-A03, P0 | Le parcours nominal ne requiert ni ouverture d'App Ilm, ni saisie, ni consultation, ni traitement pendant la séance. Capture effective et limites clairement distinguées ; aucune présomption de démarrage automatique de Granola. E/T02/T09 |
| B-A04 | Noter une question ou une remarque lors d'une étude ultérieure (hypothèse initiale pendant le cours écartée par Q-A03) | Après une séance uniquement dans les usages retenus | H, UX-04, P2 | Saisie facultative, indépendante du texte source, si le besoin est confirmé par Q-A04/P03-C. Aucun outil de prise de notes en direct à concevoir pour le parcours nominal. |
| B-A05 | Recevoir le cours associé au bon module automatiquement | Après disponibilité de la transcription | C D006/07, E A-13, P0 | Import unique, original conservé, mauvais rattachement bloqué ou explicité, accès manuel si exception. E/T01/T02/T03 |
| B-A06 | Accéder aux supports admissibles, même lorsque d'autres éléments du cours restent incertains | Nouveau cours | C D005/08/09, UX-09, Q-A06/D018, P0 | Publier les supports fidèles à l'enseignement et les enrichissements admissibles ; exclure les dérivés dépendant d'éléments substantiellement non admissibles. Une référence bibliographique manquante ou non retrouvée ne bloque pas à elle seule un support fidèle (D019). Accès direct et limites visibles. Critères détaillés à définir. C/E/T04/T05/T09 |
| B-A07 | Lire une synthèse ou le cours complet confortablement | Étude libre ou prolongée | C UX-04/10, E lecteur, P0 | Texte significatif immédiatement accessible, typographie FR/AR et zoom ; navigation non bloquante. C/P05/P09 |
| B-A08 | Revenir aux paroles exactes du professeur, à l'original et aux versions | Doute, correction, approfondissement | C D010/UX-07, E historique, P0 | Original disponible s'il existe, aucune reconstitution présentée comme originale ; passage/version et limites intelligibles. C/T01/T04 |
| B-A09 | Comprendre un terme arabe ou translittéré | Lecture/recherche/révision | C vision/UX-04/10, E vocabulaire, P1 | Graphie, sens, contexte et occurrences accessibles ; ambiguïté explicite, pas de fusion abusive. B/C/D |
| B-A10 | Consulter les sources religieuses associées à un cours ou passage, examiner une référence, citation, origine ou incertitude | Approfondissement/exception | C D010 et Q-A04, E sources, P0 | Accès contextuel aux références et aux preuves réellement consultées si disponibles ; attribution au professeur et vérification documentaire distinguées. Absence de référence explicitée ou retrouvée distincte d'une ambiguïté de transcription, sans dégrader l'enseignement pour ce seul motif (D019). C/E/T05 |
| B-A11 | Retrouver sa place après interruption ou consultation contextuelle et reprendre entre iPhone et ordinateur | Retour, changement d'écran ou appareil | C UX-08/10 et Q-A07, H mécanisme de synchronisation, P0 | Position restaurée pour la version lue ou changement expliqué ; synchronisation de la reprise à vérifier, pas de saut silencieux ni conflit masqué. C/T08/P09/P12 |
| B-A12 | Annoter, surligner et marquer une notion à revoir | Lecture active hors séance | E marques à revoir, C N3/D034 (surlignages et notes facultatifs), P1 proposé | Préserver marques existantes ; outils à la demande, ancre/version, sauvegarde et retour, distinction du texte source, favoris et connaissances ; aucune interaction requise pendant le cours. C/D/T08 |
| B-A13 | Choisir le support adapté à l'intention d'étude, notamment les fiches et schémas visuels | Première lecture ou approfondissement | C vision/D009 et Q-A01 ; E synthèse, fiche, image, transcription, P1 | Accès aux formats pertinents, supports visuels directement consultables sans parcours imposé ; formats exacts ouverts. B/C/D/T06 |
| B-A14 | Réviser sans fabriquer soi-même les exercices | Occasion de révision | C vision/UX-05, E cartes/extraits, P0 | Choisir ou démarrer une activité fidèle au cours avec passage d'origine lié ; la provenance dans le cours suffit pour les questions portant sur l'enseignement, sans inventer de référence externe (D019). D/T07 |
| B-A15 | Tester un rappel ou une compréhension et obtenir une correction utile | Tentative d'exercice | C UX-05, H format détaillé, P0 | Réponse non révélée avant effort quand pertinent, correction justifiée, indice et erreur distingués, retour au cours. D |
| B-A16 | Recevoir automatiquement des recommandations de révision selon les acquis et difficultés, sans surcharge | Révisions recommandées hors séance | C UX-05 et Q-A05, H calendrier/algorithme, P1 | Recommandations justifiées par les éléments disponibles (tentatives, erreurs, indices, rappel et compréhension évaluée selon le type d'exercice) ; distinguer absence d'historique et difficulté constatée, permettre de différer, file vide distincte d'une panne, reprise possible. D/T07 |
| B-A17 | Connaître sa progression d'apprentissage sans fausse certitude | Bilan ou choix d'activité | C UX-05, H indicateurs, P1 | Consultation, tentatives, rappel et compréhension évaluée séparés ; pas d'inférence de compétence religieuse globale. D |
| B-A18 | Retrouver un cours ancien par professeur, module, date, titre ou notion | Navigation et recherche | C vision/UX-06, E bibliothèque/recherche, P0 | Cours identifiable sans connaître son chemin technique ; anciens liens et identifiants préservés ou redirigés. B/C/T01 |
| B-A19 | Retrouver des passages ou occurrences sur plusieurs cours | Recherche d'une connaissance | C UX-06/10, E recherche partielle, P0 | Requête FR/AR/translittération, résultats contextualisés, provenance et retour ; variantes sans altérer l'original. B/C |
| B-A20 | Comprendre des relations, distinctions et structures de connaissances | Compréhension et révision | C UX-06/D009, H formes interactives, P1 | Vue adaptée au contenu, liens justifiés, accès textuel équivalent et version ; pas de graphe arbitraire. C/D/T06 |
| B-A21 | Conserver et réutiliser ses connaissances dans le temps | Consultation ancienne, export, changement de version | C D010 et Q-A07, E archives/export MD/ZIP/PDF et images, P0 | Données et choix historiques préservés ; distinguer exports de consultation B-A34–36 et sauvegarde restaurable B-A37, contrôler la continuité avec l'existant. C/E/T01 |
| B-A22 | Être informé de la disponibilité des supports et sollicité uniquement lorsqu'une intervention est nécessaire | Nouveauté ou anomalie | C D005/UX-09, Q-A06/D018, H canal/cadence, P0 | Disponibilité visible dans l'espace d'étude ; aucune alerte individuelle pour une incertitude gérable sans intervention. Une exception actionnable expose le motif et l'action attendue. Modalités des notifications de disponibilité à préciser, pas de faux état ni contenu privé exposé par défaut. E |
| B-A23 | Poursuivre l'étude même si une partie d'une séance ou une autre séance est bloquée | Traitement/erreur/ambiguïté | C UX-01/07/09 et Q-A06/D018, P0 | Supports admissibles accessibles, ambiguïtés réelles et enrichissements non étayés isolés avec les dérivés affectés ; une source bibliographique manquante ne suffit pas à isoler une parole claire du professeur (D019). Préserver l'original, le contexte et les autres cours ; aucune référence externe déclarée vérifiée sans preuve. C/E |
| B-A24 | Intervenir uniquement sur un rattachement, une source ou un résultat nécessitant réellement une décision humaine | Exception actionnable | C D010 et Q-A06/D018, E décisions manuelles, P0 | Objet, motif, preuves, choix et conséquences compréhensibles ; pas de validation forcée d'une référence introuvable, abstention possible, état versionné. Éligibilité de la sollicitation à définir en E/T05/T09. |
| B-A25 | Contrôler traitements, coûts, versions, reprises et paramètres si besoin | Supervision occasionnelle | C vision/UX-09, E traitements/prompts, P1 | Détail et journal accessibles, permissions, état de fraîcheur et relances ciblées ; aucun coût non autorisé. E/T03/T04 |
| B-A26 | Ajouter ou traiter une séance manuellement si automatisation indisponible | Secours ou ancienne séance | E création/audio/collage/prompts, C préservation, P1 | Possibilité de rattacher un original/texte ou déposer un support sans double import ; conserver l'accès aux parcours manuels utiles, pas d'abandon par défaut. E/T02 |
| B-A27 | Corriger une erreur, une annotation ou une classification sans perdre l'historique | Correction ou nouvelle source | C D010, E édition/restauration, P0 | Modification versionnée, dérivés obsolètes identifiés, réponse concurrente ou tardive non destructrice, annulation selon contrat. C/E/T01/T08 |
| B-A28 | Consulter les cours hors ligne et étudier dans les conditions d'accès réelles | Mobile, ordinateur, déplacements, réseau variable, zoom/clavier | C UX-08/10 et Q-A07, E PWA, H politique de stockage et périmètre offline, P0 | Consultation sans réseau de contenus préalablement disponibles selon la politique approuvée ; distinguer disponible localement, non téléchargé, obsolète, vide et erreur ; FR/AR correct, aucun faux état synchronisé, accès privé maîtrisé. B/C/E/T08/P09/P12 |
| B-A29 | Garder un contrôle privé sur son corpus et les accès des agents | Paramètres, appareil partagé ou retrait d'accès | C D010/12, E Auth, P0 | Autorité claire, déconnexion/retrait d'accès, notifications/cache/exports et transmission maîtrisés ; ne pas présumer les droits des connecteurs. E/T03/T08 |
| B-A30 | Retrouver une activité interrompue et sa progression entre iPhone et ordinateur sans recommencer inutilement | Coupure, retour ultérieur, changement d'appareil | C UX-08/09 et Q-A07, H politique de synchronisation et conflits, P0 | Lecture, révision, brouillon et traitement ont des états indépendants ; progression et tentatives préservées, reprise multiappareil vérifiée, changements non synchronisés explicités et conflits non destructifs ; aucune répétition coûteuse non décidée. C/D/E/T07/T08 |
| B-A31 | Suivre un parcours d'étude guidé lorsque souhaité, tout en conservant la liberté de consulter les supports | Découverte d'une séance ou étude volontairement structurée | C Q-A01 (intention confirmée), H déroulement précis, P0 proposé | Les deux modes d'accès sont possibles ; le guidage ne conditionne pas l'accès aux fiches, schémas, textes ou autres supports. Étudier l'interruption, la reprise et le passage d'un mode à l'autre sans perte de contexte. B/C/D |
| B-A32 | Enregistrer un passage dans les favoris et le retrouver facilement | Lecture libre/guidée ou recherche, hors séance | C Q-A04, P1 proposé | Enregistrer une sélection identifiable, retrouver le passage avec son cours/document/version, retirer le favori sans supprimer la source ; signaler un passage modifié ou indisponible sans substitution silencieuse. B/C/T01 |
| B-A33 | Constituer et consulter un carnet personnel de connaissances | Capitalisation et étude hors séance | C Q-A04, H organisation et contenu précis, P1 proposé | Retrouver les connaissances conservées personnellement sans devoir reparcourir tout le corpus ; distinguer contenus personnels, extraits du professeur et enrichissements IA, conserver liens/provenance si contenus issus d'un cours. Articulation favoris/carnet et mécanismes de création à arbitrer en B/C. |
| B-A34 | Télécharger les cours et fiches en PDF | Lecture externe, impression, archivage de consultation | C Q-A07, E impression/PDF existants, P1 proposé | PDF lisible et fidèle au support sélectionné, FR/AR et pagination contrôlés, provenance/version et état pertinents conservés ; aucun export silencieusement tronqué. C/T06/P12 |
| B-A35 | Télécharger individuellement les supports graphiques | Consultation externe et conservation | C Q-A07, E images et téléchargement existants, P1 proposé | Chaque support graphique publié peut être exporté seul, avec texte arabe lisible, contenu non tronqué et provenance identifiable ; formats et fidélité à arbitrer en T06. C/T06/P12 |
| B-A36 | Exporter son carnet personnel de connaissances | Capitalisation et portabilité | C Q-A07, H formats et périmètre, P1 proposé | Exporter les éléments personnels avec structure, contexte, provenance et liens disponibles ; distinguer sélections, notes et contenus de cours ; formats et politique de confidentialité à définir, aucun partage externe automatique. B/C/T01/T08 |
| B-A37 | Disposer d'une sauvegarde complète et réellement restaurable | Protection du patrimoine, incident et migration | C Q-A07/D010/D016, P0 | Inventorier et sauvegarder le périmètre autorisé (données, médias, versions, références, carnet, favoris, vocabulaire, historique et progression, paramètres nécessaires) ; vérifier intégrité, cohérence et restauration isolée. Aucun export de consultation assimilé à une sauvegarde ; Auth, configuration et secrets traités selon procédure privée distincte. T01/T03/T08/P13 |

Les besoins P0 ne sont pas un périmètre de première version. B-A04/B-A12 (notes/surlignage), B-A16 (ordonnancement), B-A20 (visualisations interactives) et autres modalités H demandent confirmation ou essai. Les capacités existantes B-A21/26/27 restent à préserver même si rarement utilisées.

## 5. Contextes et moments à comparer

Les contextes suivants sont des scénarios de conception ; les durées et fréquences restent des hypothèses, pas un profil d'utilisation observé. Les trois intentions prioritaires exprimées en Q-A02 sont précisées au § 8.2.

| Contexte | Ce qu'il faut optimiser | Risque de conception | Besoins |
|---|---|---|---|
| Quelques instants, retrouver un terme ou un passage | Recherche directe et retour | Obliger à parcourir plusieurs niveaux de bibliothèque | 09, 10, 18, 19 |
| Courte occasion de révision | Démarrage/reprise sans configuration longue | File imposée ou trop de choix | 01, 14–17, 30 |
| Étude approfondie d'une séance | Lecture longue et outils contextuels | Interface haute, décor, notifications, perte de place | 07–13, 20 |
| Préparation d'un cours | Retrouver le contexte et la dernière séance | Agenda complet ou horaire faux | 01–03, 18 |
| Nouveau cours reçu pendant une autre activité | Continuité, notification proportionnée | Remplacer le contenu courant ou demander de valider la génération | 05, 06, 11, 22, 23 |
| Plusieurs modules et des connaissances anciennes | Recherche et structure durables | Répétitions, collisions de termes, liens morts | 09, 18–21, 27 |
| Situation exceptionnelle | Connaître le motif, agir uniquement si requis | Fausses assurances, demande d'intervention à chaque étape | 22–27, 29 |
| Changement d'appareil, mauvais réseau, lecture agrandie | Continuité, confort et état honnête | Confondre erreur/vide, cacher les limites, cache privé non maîtrisé | 11, 28–30 |

Le mobile doit être conçu pour des interactions brèves **et** une lecture longue ; l'ordinateur ne doit pas être limité à l'administration. Aucun ratio réel entre ces usages n'a été établi.

## 6. Contraintes non négociables et critères transversaux

- Fidélité religieuse et provenance : pas de citation inventée, ne jamais confondre classification/validation technique avec consultation de source, conserver distinction professeur/IA et incertitude ; cas P01 A-15/21/22/25.
- Intégrité : original, versions et acquis conservés, collisions et écritures partielles/tardives traitées ; sauvegarde privée restaurable avant migration (D016/T01), pas d'assurance fondée sur le ZIP actuel.
- Autonomie : aucun geste ordinaire de fabrication des supports ; accès manuel de secours et contrôle à la demande ; intégrations non présumées, permissions limitées et coûts autorisés.
- Identité originale non figurative, contenu prioritaire, interactions fluides non bloquantes, accessibilité et FR/AR ; exigences UX-02/04/08/10. Ne pas réduire l'application à des composants génériques.
- Confidentialité : aucun contenu réel dans le référentiel public ou les maquettes, pas d'envoi à un fournisseur/agent non autorisé, pas de partage ou contenu sur écran verrouillé par défaut sans politique.
- Périmètre : ne pas confondre étude individuelle et autorité religieuse ; pas de score global de pratique ou de compétence. Choix pédagogiques spécifiques, politique de publication et éventuels cas d'application restent à arbitrer.

## 7. Continuité de l'existant

L'audit P01 a recensé création manuelle (y compris audio facultatif/multiparties et collage), gestion des prompts et traitements, décisions de source, synthèses, fiches, transcriptions, images, historique et restauration, marques à revoir, vocabulaire et variantes/occurrences, recherche et export. Leur maintien fonctionnel ou un remplacement explicite et validé doit être traçable. Déplacer les fonctions rares au centre de contrôle n'autorise ni suppression ni migration destructive. Conserver URL et liens historiques ou équivalence contrôlée ; conserver la lecture et les exports, séparer l'archive consultable de la stratégie de restauration complète.

## 8. Arbitrages d'usage à confirmer

Les faits déjà actés ne seront pas redemandés. Les questions ci-dessous évitent de projeter les habitudes des produits étudiés sur le propriétaire. Elles peuvent être résolues dans les lots concernés ; seules celles nécessaires à l'organisation des activités devront être éclaircies avant B.

| ID | Inconnue réelle | Pourquoi elle compte | Moment |
|---|---|---|---|
| Q-A01 | **Qualifiée le 11 décembre 2026** : choix libre selon le cours et le moment ; consultation des fiches et schémas visuels ; parcours d'étude guidé. Aucun ordre préférentiel ou mode par défaut précisé. | Concevoir la coexistence des accès libres et guidés ; rendre les supports visuels accessibles indépendamment. Voir § 8.1. | A : réponse recueillie ; B/C/D : conception |
| Q-A02 | **Contextes qualifiés le 11 décembre 2026** : recherche ponctuelle d'une connaissance, préparation du prochain cours et lecture en mobilité ou pendant les temps libres. Aucun classement entre ces usages ni répartition par appareil précisés. | Comparer les architectures sur ces trois intentions prioritaires ; voir § 8.2. | A : contextes recueillis ; B/C : conception ; appareils et offline à préciser selon Q-A07 |
| Q-A03 | **Qualifiée le 11 décembre 2026** : écouter uniquement, sans utiliser App Ilm pendant le cours. La préparation avant la séance reste un usage confirmé par Q-A02. | Écarter les interactions en direct du parcours nominal ; différer l'étude et l'administration hors séance. Voir § 8.3. | A : réponse recueillie ; B/C/E : conception |
| Q-A04 | **Qualifiée le 11 décembre 2026** : enregistrer des passages en favoris, consulter les sources religieuses associées, créer un carnet personnel de connaissances. Autres outils non sélectionnés, sans rejet explicite ; accès à l'original maintenu par D010. | Concevoir la capitalisation personnelle et la consultation des preuves ; voir § 8.4. | A : réponse recueillie ; B/C : conception ; T05 : sources |
| Q-A05 | **Qualifiée le 11 décembre 2026** : révisions recommandées automatiquement selon les acquis et difficultés. Les formats, critères, charge, cadence et algorithme restent ouverts. | Concevoir une recommandation adaptative, compréhensible et fondée sur des observations ; voir § 8.5. | A : intention recueillie ; D/T07 : conception et vérification |
| Q-A06 | **Qualifiée le 11 décembre 2026 (D018)** : publication des supports admissibles, isolement des éléments incertains, avertissement seulement si l'intervention du propriétaire est nécessaire. D019 précise que l'absence de référence externe ne constitue pas à elle seule une incertitude de l'enseignement ni un motif de blocage. Critères détaillés, gravité et modalités d'alerte à préciser. | Ne pas bloquer toute la séance pour un élément isolable, ni laisser l'incertitude se propager dans les dérivés. Voir § 8.6. | A : principe acté ; E/T04/T05/T09 : conception et vérification |
| Q-A07 | **Qualifiée le 11 décembre 2026** : consultation des cours hors ligne, progression entre iPhone et ordinateur, PDF des fiches et cours, sauvegarde complète et restaurable, téléchargement individuel des supports graphiques, export du carnet personnel. Aucun format additionnel, automatisme de téléchargement, fréquence de sauvegarde ou mécanisme de synchronisation choisi. | Concevoir la continuité, la portabilité et la protection du patrimoine ; voir § 8.7. | A : besoins recueillis ; B/C/D/E/T01/T06/T07/T08 : conception et vérification |

Recommandation méthodologique : recueillir d'abord un exemple concret de séance et de révision, sans recopier de contenu ou d'horaire privé dans GitHub. Puis valider la hiérarchie des intentions ; ne pas faire remplir un questionnaire exhaustive de préférences d'interface. Les questions de solution B–E restent ouvertes jusqu'au lot pertinent.

### 8.1. Préférence d'usage confirmée Q-A01

Réponse du propriétaire recueillie le 11 décembre 2026 : il souhaite pouvoir choisir librement selon le cours et le moment, consulter les fiches et schémas visuels et suivre un parcours d'étude guidé. La réponse est une confirmation d'intentions d'usage, pas la validation d'un écran, d'un ordre d'étude ou d'une méthode pédagogique détaillée.

Conséquences pour la conception (propositions à instruire) :
- Deux voies complémentaires, étude libre et accompagnement guidé facultatif, dans la même expérience d'étude ; ne pas créer deux bibliothèques ni deux corpus de connaissances.
- Les fiches et schémas doivent constituer des supports d'étude à part entière, accessibles directement et non de simples annexes décoratives.
- Un parcours guidé pourrait associer découverte des notions, compréhension et rappel actif selon le contenu. Ses étapes, formats, longueur, règles de progression, personnalisation et éventuel choix par défaut restent à concevoir et valider en P03-C/D. Ne pas imposer de séquence ni assimiler fin de parcours à maîtrise.
- Comparer en P03-B des organisations permettant le choix du mode et la continuité d'une activité déjà commencée. En C/D, vérifier l'accès indépendant à tous les supports, le retour au passage d'origine, la sortie du guidage et sa reprise.
- Aucun classement des trois préférences n'a été exprimé. La synthèse, la transcription et les exercices restent disponibles ; l'absence de sélection explicite ne signifie pas un refus de ces formats.

### 8.2. Contextes d'usage prioritaires confirmés Q-A02

Trois intentions d'usage ont été retenues pour les activités en dehors des séances : recherche ponctuelle d'une connaissance, préparation du prochain cours, lecture en mobilité ou durant les temps libres. Ce sont des besoins fonctionnels déclarés, sans mesure de fréquence, sans ordre de priorité entre les trois et sans préférence d'appareil établie. Les révisions quotidiennes et les séances longues n'ont pas été sélectionnées comme contextes principaux ; cela ne signifie pas qu'elles sont exclues du périmètre ni que l'étude guidée est abandonnée.

| Intention prioritaire | Conséquence de conception proposée | Besoins et contrôle futur |
|---|---|---|
| Retrouver ponctuellement une connaissance | Recherche aisément accessible, sans connaître le cours ou le type d'artefact ; résultats regroupés et contextualisés, accès au passage, terme ou référence et retour stable. | B-A09/10/18/19/20 ; EX-04. Comparer les modèles P03-B sur le nombre d'actions, la pertinence des résultats et l'accès à la provenance ; français, arabe et translittération. |
| Préparer le prochain cours | Retrouver la prochaine séance, le module et les enseignements précédents ; proposer, si pertinent, une synthèse ou des fiches déjà disponibles et un accès libre ou guidé. | B-A01/02/13/16/18/31 ; EX-01. Vérifier dates, séance déplacée/passée, module sans historique et accès aux supports sans génération manuelle ; aucun agenda général imposé. |
| Lire en mobilité et pendant les temps libres | Privilégier la lecture confortable et immédiatement accessible, les reprises au passage, les supports visuels lisibles sur petits écrans et les interruptions sans perte de contexte. | B-A07/11/13/28/30 ; EX-03/08/09. Comparer lecture à une main, navigation et reprise, réseau variable ; lecture hors ligne à instruire et valider avec Q-A07/T08, jamais présumée opérationnelle. |

Implication transversale pour P03-B : une architecture centrée uniquement sur la révision programmée ou uniquement sur la dernière séance serait insuffisante. Comparer les modèles sur recherche, préparation, reprise et choix libre/guidé (Q-A01). Les positions de navigation, les libellés, les suggestions, les formats de préparation et les modes de lecture restent des propositions. Ne pas introduire d'obligation de révision quotidienne ni déduire qu'une activité non sélectionnée est indésirable.

### 8.3. Écoute exclusive pendant le cours — Q-A03 confirmée

Le propriétaire souhaite uniquement écouter le professeur, sans utiliser App Ilm durant la séance. Les usages de consultation en direct, prise de notes, saisie de questions et marquage de passages ne font donc pas partie du parcours nominal à concevoir. L'hypothèse initiale B-A04 de prise de notes pendant la séance est écartée ; le besoin éventuel d'annotations après le cours reste ouvert (Q-A04).

Conséquences proposées : concentrer l'expérience sur la préparation avant et l'étude après ; ne pas créer un écran de suivi en direct ni demander une confirmation de traitement pendant l'écoute ; examiner en P03-E comment différer les notifications ordinaires afin de préserver l'attention. Les exceptions urgentes et leur canal restent à arbitrer en Q-A06. L'écoute exclusive ne prouve pas une capture automatique ni une surveillance fonctionnelle : les modalités de déclenchement de Granola et les accès du Dot demeurent à vérifier dans T02/T03/T09. Si une transcription n'est pas disponible, prévoir un état explicite et un secours hors séance.

Critère futur EX-12 : un cours est suivi sans ouverture d'App Ilm ; lorsqu'une transcription est effectivement disponible, l'import, le traitement et la mise à disposition suivent le processus approuvé, sans intervention ordinaire et sans présumer la réussite des intégrations. Vérifier également l'absence de transcription et les exceptions. Références B-A03/05/06/22/23/26/30.

### 8.4. Capitalisation personnelle et sources — Q-A04 confirmée

Le propriétaire retient trois outils : favoris de passages, consultation des sources religieuses associées, carnet personnel de connaissances. Cette réponse complète la recherche ponctuelle (Q-A02) et le choix libre/guidé (Q-A01). Elle n'implique pas que le carnet soit un éditeur libre, qu'il soit alimenté automatiquement ou qu'il constitue un nouvel écran principal. Les surlignages, annotations personnelles et marques à revoir n'ont pas été sélectionnés comme outils prioritaires ; leur absence de sélection ne vaut pas suppression des acquis ni refus définitif. L'accès à la parole originale et aux versions reste une exigence de D010 et B-A08, indépendamment de la sélection.

| Besoin confirmé | Rôle proposé | Critères et limites |
|---|---|---|
| Favoris (B-A32) | Retrouver rapidement les passages personnellement sélectionnés | Enregistrement et retrait non destructifs ; contexte et lien vers la version source ; ne pas assimiler un favori à une notion à revoir ou mémorisée ; si le passage a changé, ne pas réancrer silencieusement. |
| Sources religieuses (B-A10) | Approfondir la référence associée au passage, au cours ou à la connaissance | Référence, citation, origine et statut de consultation intelligibles ; distinguer parole attribuée, enrichissement et preuve réellement consultée. Aucun accès à Kutub/Qaf ni résultat vérifié présumé. |
| Carnet (B-A33) | Constituer progressivement un ensemble personnel de connaissances utiles à retrouver | Conserver la provenance des éléments tirés des cours, distinguer la sélection personnelle des contenus générés. Examiner en P03-B/C la relation entre favoris et carnet (collection commune ou espaces liés), classement éventuel, ajout manuel ou assisté, notes et export ; aucune organisation ni automatisation du carnet décidée ici. |

Recommandation : éviter une double saisie ou un classement obligatoire pour sauvegarder un passage ; rendre possible la capitalisation hors séance et l'accès au document source. Ne pas multiplier arbitrairement les espaces de connaissances. L'articulation concrète du carnet, de la bibliothèque, des favoris et des outils de révision sera comparée en P03-B/C/D.

Scénario complémentaire proposé EX-13 : retrouver une notion par recherche, enregistrer un passage, le retrouver parmi les éléments personnels puis consulter la source religieuse associée et revenir au passage. Inclure le cas d'une version modifiée, d'une référence incertaine et du retrait d'un favori sans perte de la source. Vérifier la distinction favoris/carnet/révision et le statut des éléments personnels. B-A08/10/11/19/21/27/32/33. Le scénario ne présume pas l'organisation finale du carnet.

### 8.5. Recommandations adaptatives de révision — Q-A05 confirmée

Le propriétaire souhaite des révisions recommandées automatiquement selon ses acquis et ses difficultés. Cette préférence confirme le besoin B-A16 de recommandation personnalisée, et non une simple bibliothèque de cartes à sélectionner soi-même. Elle est compatible avec le choix libre des supports et le guidage facultatif confirmés en Q-A01. Elle ne constitue pas un refus explicite des accès manuels existants, ni une demande de cadence quotidienne obligatoire.

Conséquences proposées pour P03-D/T07 :
- Présenter des activités recommandées sans exiger que l'étudiant prépare lui-même ses exercices ou sélectionne chaque notion.
- Fonder l'adaptation sur des observations distinctes : rappel réussi ou échoué, recours à un indice, type d'évaluation et résultats, historique et temps écoulé si pertinent. Ne pas assimiler consultation, favori ou production d'un support à une acquisition ; aucun score global de maîtrise religieuse.
- Distinguer une connaissance jamais évaluée d'une difficulté démontrée ; proposer une stratégie de départ pour les nouvelles notions, à arbitrer. Une recommandation doit pouvoir être expliquée simplement.
- Étudier la révision ciblée des difficultés et la consolidation espacée des connaissances déjà travaillées ; charge, cadence, formats, éventuels rappels et choix d'algorithme restent à définir. Aucun planning ni délai fixe imposé. L'accès libre aux cours et au carnet reste indépendant.
- Ne recommander comme réponses certaines que les éléments admissibles selon la politique de publication et de qualité validée ; la restitution fidèle de l'enseignement sans référence bibliographique est admissible sur ce point (D019), sans prétendre à une vérification externe ; en cas de changement de version ou de source, requalifier les exercices concernés sans effacer l'historique des tentatives. Préserver les données de révision existantes ; ne pas inventer d'historique manquant.

Les alternatives et limites pédagogiques recensées dans [P02-C, § 6–9](P02-C-APPRENTISSAGE-MEMORISATION.md) restent applicables. La préférence ne sélectionne ni FSRS ni autre algorithme, aucun type de score, ni système de notification ou d'évaluation par IA.

Scénario complémentaire proposé EX-14 : une notion est rappelée correctement, une autre avec indice, une troisième est oubliée et une quatrième n'a jamais été évaluée ; proposer des activités en distinguant leurs états et expliquer leur recommandation. Vérifier une interruption, une modification de source/version et une file indisponible. B-A14–17/27/30/31. Aucune recette réalisée.

### 8.6. Publication partielle contrôlée et intervention exceptionnelle — Q-A06 confirmée

Le propriétaire a explicitement choisi de publier les supports admissibles, d'isoler les éléments incertains et d'être averti uniquement lorsque son intervention est nécessaire. Ce principe produit est acté dans D018. Les alternatives de blocage global systématique ou d'alerte sur chaque incertitude ne sont pas retenues comme comportement par défaut. Il ne valide pas les critères techniques détaillés, les seuils de confiance, les permissions ou les mécanismes de vérification/reprise.

Conséquences et garde-fous à instruire en P03-E/T04/T05/T06/T07/T09 :
- Déterminer l'admissibilité au niveau approprié (support ou partie isolable), à partir de la provenance, des contrôles et des dépendances réelles. Un élément simplement généré ou syntaxiquement valide n'est pas nécessairement admissible. En cas d'incertitude sur une dépendance indispensable, suspendre le dérivé concerné plutôt que publier une assertion non établie.
- Conserver immuablement l'original et la trace de l'élément incertain ; isolement ne signifie ni suppression ni réécriture silencieuse des paroles attribuées au professeur. Les modalités de consultation de l'original et des éléments signalés restent à définir sans les présenter comme des connaissances validées.
- Rendre les supports admissibles consultables sans attendre les autres ; afficher honnêtement les limites et la disponibilité partielle lorsque pertinentes. Distinguer « disponible pour l'étude », état du traitement et statut de vérification documentaire. Si l'incertitude est globale ou impossible à isoler, aucun support affecté ne peut être considéré admissible par défaut.
- Empêcher la propagation d'un élément incertain dans les synthèses, fiches, schémas, exercices et autres dérivés présentés comme fiables. Après résolution, vérifier et republier les seuls éléments concernés dans de nouvelles versions, avec invalidation explicite des dépendances obsolètes et conservation des historiques.
- Distinguer une incertitude à documenter, une anomalie récupérable automatiquement dans les limites déjà autorisées et une exception exigeant une décision humaine. Journaliser les trois ; ne solliciter le propriétaire que pour la dernière. L'absence de preuve religieuse ne devient pas un simple choix que l'étudiant devrait confirmer de force.
- La disponibilité des cours est visible dans l'espace d'étude. Le choix de notification éventuelle de disponibilité, les canaux, le regroupement, la gravité et le moment des alertes actionnables restent à arbitrer en P03-E, en respectant l'écoute exclusive Q-A03. Aucune surveillance ou notification réelle n'est activée par cette décision.

Scénarios fictifs proposés, à valider en E/T09 :
- EX-15 : une référence externe précise non retrouvée est indispensable à un enrichissement ajouté par l'IA dans une fiche et deux exercices, mais pas à la restitution fidèle de l'enseignement. Publier les supports indépendants admissibles, isoler l'ajout et ses dérivés affectés, conserver le contexte et les traces, ne pas déclencher d'alerte si aucune décision humaine n'est utile. La seule absence de référence d'une parole clairement enseignée ne constitue pas ce scénario (précision D019).
- EX-16 : l'association d'une transcription à une séance reste ambiguë après les vérifications autorisées. Conserver l'import original, suspendre les supports dépendants, demander un arbitrage ciblé et continuer à rendre les autres cours accessibles. Une fois le rattachement confirmé, reprendre sans doublon ni perte d'historique.
- EX-17 : une nouvelle preuve ou correction rend un élément auparavant publié obsolète. Empêcher sa promotion silencieuse dans les révisions, conserver l'ancienne version, requalifier les dérivés et proposer une publication contrôlée sans écraser une lecture en cours.

Besoins concernés B-A05/06/08/10/14–16/22–27/29/30/32/33. Aucun scénario exécuté ; aucun accès Kutub/Qaf, Claude, Granola, Dot ou MCP vérifié dans ce lot. Le principe acté complète D010 sans le remplacer.

### 8.6.1. Précision de Q-A06 : confiance pédagogique et contrôle des apports IA (D019)

Le propriétaire indique accorder sa confiance au professeur auprès duquel il étudie. Il demande explicitement de ne pas classer ses paroles comme incertaines uniquement parce qu'une source n'a pas été précisée. Cette précision actée s'applique à D018 et D010 : l'enseignement est le matériau de référence du cours ; la vérification documentaire est complémentaire, et non un examen doctrinal systématique des paroles du professeur.

- Une explication claire, une définition ou un avis enseigné reste utilisable dans les synthèses, fiches, schémas et exercices fidèles, même sans référence externe retrouvée. Aucune obligation de produire une citation pour chaque notion.
- Une citation évoquée par le professeur reste attribuée comme telle. Si sa référence n'est pas précisée ou n'a pas été retrouvée, ne pas inventer de preuve ni présenter la citation comme contrôlée indépendamment. Cela ne remet pas en cause automatiquement l'enseignement ou les supports qui le restituent.
- Distinguer la fidélité de la transcription, l'origine de l'information, l'état de vérification bibliographique et les ajouts IA. Les incertitudes véritables portent notamment sur une transcription/attribution ambiguë ou un ajout externe insuffisamment étayé, pas simplement sur une référence absente.
- Une divergence d'avis ne vaut pas erreur. L'IA ne doit ni modifier silencieusement l'avis enseigné ni se substituer au professeur ; les compléments et difficultés documentaires réelles restent distincts et attribués. Ne pas solliciter l'utilisateur au seul motif qu'un enseignement clair n'a pas de référence bibliographique.
- La règle de publication partielle D018 demeure applicable aux éléments effectivement non admissibles et à leurs dépendances substantielles ; la précision D019 prévaut sur toute lecture trop stricte des formulations de P02 ou des scénarios précédents.

Cas de conception supplémentaires (fictifs, non exécutés) :
- EX-18 : un professeur explique clairement une notion sans citer d'ouvrage. Publier les supports fidèles et proposer des exercices basés sur le cours ; conserver le passage de provenance, ne pas produire de statut d'incertitude ni demander de validation bibliographique.
- EX-19 : le professeur évoque une citation, mais la recherche complémentaire n'aboutit pas. Conserver l'enseignement et l'attribution, documenter séparément que la référence n'a pas été retrouvée ; ne pas inventer de texte ou de preuve externe. Les exercices sur l'enseignement restent possibles ; ceux exigeant l'attribution bibliographique précise ne sont pas publiés sans preuve.
- EX-20 : une formulation mal transcrite change potentiellement le sens, ou un enrichissement extérieur n'est pas étayé. Isoler uniquement les dérivés substantiellement affectés ; préserver la parole originale disponible ; demander une intervention seulement si nécessaire.

Voir [règles du pipeline](../03-PIPELINE.md#règle-de-confiance-pédagogique-et-vérification-documentaire-d019). Les libellés, mécanismes de vérification et règles détaillées restent à définir et tester. Aucun nom de professeur, contenu de cours ou autre donnée personnelle n'est ajouté au dépôt public.

### 8.7. Continuité et conservation du patrimoine — Q-A07 confirmée

Les six usages proposés ont été explicitement retenus. Ils constituent des besoins produit, pas une validation des choix techniques ou une preuve de fonctionnement de l'application actuelle.

| Besoin confirmé | Exigence de conception et de preuve | Modalité restant ouverte |
|---|---|---|
| Cours hors ligne (B-A28) | Lire un contenu effectivement disponible localement sans réseau, y compris les supports associés retenus ; indiquer la disponibilité réelle, la fraîcheur et les limites ; préserver confidentialité et intégrité. | Sélection des cours ou mise en cache automatique, volumétrie, médias, durée de conservation, déconnexion/retrait d'accès, droits offline ; choix à arbitrer en C/E/T08. |
| Progression iPhone/ordinateur (B-A11/17/30) | Continuité de lecture et d'apprentissage ; retrouver sa progression et les tentatives enregistrées sur l'autre appareil, différencier état local et synchronisé. | Granularité des ancres, fréquence, fonctionnement hors ligne de la révision, résolution de conflits et comportement après changement de version ; C/D/T07/T08. |
| PDF des fiches et cours (B-A34) | Export de consultation fidèle au document choisi, texte lisible/sélectionnable autant que possible, arabe bien façonné, tableaux et pages non tronqués ; version et provenance. | Gabarits, format, options d'impression et procédé de rendu à concevoir en P05/T06. Préserver les exports existants, dont Markdown, archives de module et images. |
| Sauvegarde complète/restaurable (B-A21/37) | Protection des données et relations, originaux, médias, versions, historique, références et données d'étude, favoris/carnet ; procédure de récupération isolée vérifiée par inventaires et empreintes. | Périmètre exact selon inventaire T01, configuration et identité, stockage privé, chiffrement et droits, fréquence, rétention, RPO/RTO, restauration et rollback. Aucun export ZIP de consultation assimilé à une sauvegarde. D016 reste bloquante avant migration ou écriture de masse. |
| Supports graphiques individuels (B-A35) | Télécharger un support publié sans exporter tout le cours ; fidélité, texte et provenance, absence de troncature. | Formats vectoriel/raster/PDF selon pertinence, dimensions, accessibilité et métadonnées à tester en T06. |
| Carnet exportable (B-A33/36) | Portabilité de la sélection personnelle et des connaissances conservées ; structure, contexte, provenance et confidentialité. | Formats, filtres, organisation du carnet, export global ou ciblé, liens et données associées ; B/C/T01/T08. Aucune synchronisation externe ou publication autorisée. |

Scénarios fictifs proposés, non exécutés :
- EX-21 : ouvrir un cours préparé pour la consultation hors ligne après coupure réseau et redémarrage de l'application ; distinguer un cours non disponible localement, une version ancienne, une erreur et un contenu disponible. Tester la confidentialité lors de la déconnexion.
- EX-22 : commencer une lecture/révision sur iPhone, poursuivre sur ordinateur, reprendre après interruption ; éprouver des modifications concurrentes, hors connexion et un changement de version sans perte ni double comptage. Le périmètre précis des actions hors ligne reste à arbitrer.
- EX-23 : exporter un cours et une fiche PDF FR/AR, un support graphique et le carnet ; comparer au contenu et à la version source, vérifier la lisibilité et la présence des informations de provenance pertinentes, traiter explicitement les échecs.
- EX-24 : produire une sauvegarde privée sur un périmètre autorisé, restaurer dans un environnement isolé et comparer inventaire, empreintes et liens (y compris les données d'étude et personnelles) ; démontrer la différence avec les exports de consultation. Ce scénario est bloquant avant migration selon D016/T01 et requiert un protocole et accès distinctement autorisés.

Q-A01–07 sont renseignées. Les modalités du carnet, de la recommandation adaptative, de la publication, de la disponibilité et de la protection des données restent à concevoir. Aucun horaire, lieu de déplacement ou contenu personnel n'est enregistré.

## 9. Scénarios de référence et couverture

| EX de P02-E | Besoins associés |
|---|---|
| EX-01 jour de cours / pas de support | B-A01–03, B-A06, B-A22, B-A28 |
| EX-02 arrivée pendant lecture | B-A05–07, B-A11, B-A22/23/30 |
| EX-03 lecture FR/AR et retour | B-A07–13, B-A28 |
| EX-04 retrouver une notion | B-A09/10, B-A18–20 |
| EX-05 révision, erreur et reprise | B-A14–17, B-A30/31 |
| EX-06 référence obsolète | B-A08/10/12/21/24/27 |
| EX-07 exception, accès ou budget | B-A05, B-A22–27, B-A29/30 |
| EX-08 lenteur, vide, offline ou erreur | B-A06/11/23/28–30 |
| EX-09 multiappareil, clavier, zoom | B-A07/11/12/14/19/28/30 |
| EX-10 ancien cours et export | B-A08/18–21/26/27/29 |

Cas complémentaire proposé EX-11 : choisir un support visuel, entrer dans un parcours guidé puis le quitter et le reprendre ; vérifier l'accès libre, la continuité et la provenance (B-A01/11/13/30/31). EX-12 (écoute exclusive, § 8.3) complète les scénarios. EX-13 (favoris, carnet, sources, § 8.4), EX-14 (recommandations adaptatives, § 8.5) et EX-15 à EX-17 (publication contrôlée, arbitrage et requalification, § 8.6), EX-18 à EX-20 (confiance pédagogique, § 8.6.1) et EX-21 à EX-24 (continuité et conservation, § 8.7) complètent les scénarios. B-A04 est écarté pendant le cours ; l'annotation après séance n'a pas été sélectionnée en Q-A04 et reste une piste éventuelle de P03-C. Ne pas demander une action de note ou de correction obligatoire. Les EX seront traités comme scénarios de conception en B–F puis recettés, non comme tests déjà exécutés.

## 10. État de livraison

La cartographie couvre intentions, moments, 37 entrées de besoin (dont une hypothèse de note hors séance non confirmée), contextes, contraintes, acquis, sept réponses et 24 scénarios de référence et compléments proposés. Le besoin central et les principes sont actés ; Q-A01 a confirmé l'intérêt du choix libre, des supports visuels et du guidage facultatif. Q-A02 qualifie trois contextes principaux déclarés : recherche ponctuelle, préparation et lecture en mobilité/temps libres. Q-A03 confirme l'écoute exclusive, sans utilisation d'App Ilm pendant le cours. Q-A04 confirme les favoris de passages, l'accès aux sources religieuses et le carnet personnel. Q-A05 confirme les révisions recommandées automatiquement selon les acquis et difficultés. Q-A06 acte la publication partielle contrôlée et la sollicitation uniquement si une intervention est nécessaire (D018), avec la précision D019 : absence de référence bibliographique ≠ incertitude de l'enseignement. Q-A07 confirme la consultation hors ligne, la reprise de progression entre iPhone et ordinateur, les PDF des fiches et cours, le téléchargement individuel des supports graphiques, l'export du carnet et une sauvegarde complète restaurable. Les modalités détaillées restent à concevoir. La priorité relative, les usages par appareil, la fréquence et les habitudes réelles restent non mesurées. P03-A est livré pour validation, avec synthèse ci-dessous. Aucun modèle de navigation, nombre d'onglets, écran, choix pédagogique détaillé, DA ou architecture arrêté. P03-B n'est pas engagé. Aucun accès aux données réelles, test de produit, modification applicative ni déploiement.

## 11. Consolidation de P03-A — proposition de clôture

Les sept réponses explicites et D018/D019 constituent le socle des besoins. Ne pas rouvrir les questions déjà renseignées sauf changement demandé. Les priorités P0/P1/P2 de la cartographie restent des propositions d'ordre de conception, non un découpage de livraisons.

| Réponse | Besoin retenu | Implication directe pour les lots suivants |
|---|---|---|
| Q-A01 | Liberté de choix, fiches/schémas, parcours guidé facultatif | B/C/D : un même corpus, accès indépendants, choix et reprise du parcours ; pas de parcours imposé. |
| Q-A02 | Recherche ponctuelle, préparation du prochain cours, lecture en mobilité/temps libres | B/C : juger les architectures par ces trois intentions et la facilité de reprise ; pas de fréquence inventée. |
| Q-A03 | Écoute exclusive pendant le cours, sans App Ilm | B/C/E : aucun écran de suivi en direct ni interaction ordinaire obligatoire en séance ; préparation et étude hors séance. |
| Q-A04 | Favoris de passages, sources religieuses, carnet personnel | B/C : accès rapide, provenance, distinction du carnet et des contenus sources ; organisation à arbitrer. |
| Q-A05 | Recommandations de révision automatiques selon acquis/difficultés | B/D/T07 : accès à la révision recommandée, adaptation explicable et honnête, choix de charge et formats à étudier. |
| Q-A06 | Publication des supports admissibles, isolement des incertitudes réelles, sollicitation uniquement si nécessaire | E/T04/T05/T06/T07/T09 : D018/D019, confiance pédagogique, contrôle des ajouts IA, traçabilité, reprise et exceptions ; aucune obligation de référence externe pour chaque enseignement fidèle. |
| Q-A07 | Offline, progression multiappareil, PDF, graphiques individuels, carnet exportable, sauvegarde restaurable | B/C/D/E/T01/T06/T07/T08 : conception de l'accès, de la continuité, des exports et de la restauration ; autorisations privées et preuves aux jalons D016. |

### Critères à transmettre à P03-B

Comparer au moins deux architectures sur les mêmes scénarios et les mêmes besoins, sans fixer de direction artistique : trouver rapidement une connaissance et revenir à sa source ; préparer la prochaine séance ; consulter une fiche/un schéma ou reprendre la lecture ; choisir librement ou entrer dans le guidage ; retrouver ses favoris et son carnet ; démarrer une révision recommandée ; accéder à un cours disponible localement ; accéder aux exceptions et opérations de conservation sans mettre l'administration au premier plan. Chaque modèle doit conserver les routes/accès historiques ou prévoir leur équivalence, et les parcours mobiles et ordinateur. Compter les actions et examiner la découvrabilité, l'état conservé, les erreurs et la charge visuelle dans les scénarios fictifs ; ne pas présenter cette comparaison comme un test d'usage réalisé.

### Report explicite des arbitrages

- P03-B : organisation des objets de connaissance, articulation bibliothèque/recherche/carnet, destinations et accès rapides, modèle de navigation et hiérarchie. Aucun nombre d'onglets ni écran validé.
- P03-C : lecture et reprise, favoris, sources, carnet, éventuelles annotations, accès aux versions et exports de consultation, périmètre du hors ligne.
- P03-D/T07 : déroulement guidé, formats et feedback, règles des recommandations, charge, progression et conflits de révision. Aucun algorithme ni score choisi.
- P03-E/T02–T05/T09 : granularité des publications/isolements, preuves, notifications, accès, reprise, coûts. D018/D019 ne constituent pas une recette technique ; ne pas solliciter ou suspendre un enseignement fidèle pour sa seule absence de référence externe.
- T01/T03/T06/T08 et P09/P12/P13 : inventaire et restauration vérifiée, rendu/export FR/AR, cache privé, synchronisation, sécurité, performance, recette physique et autorisation de mise en service. D016 reste applicable.
- Fréquence réelle d'étude et répartition des usages entre appareils non observées ; aucune télémétrie réelle ni test pédagogique. Les besoins non sélectionnés ne sont pas automatiquement supprimés. Les hypothèses d'usage écartées en séance restent tracées (B-A04).

### Contrôle de sortie du lot

Les intentions sont qualifiées, les besoins confirmés, acquis existants et hypothèses distingués, les critères et scénarios sont documentés et les choix détaillés explicitement reportés. La validation demandée porte sur cette cartographie et ses limites, pas sur une architecture, un prototype, une implémentation ou une politique technique complète. Proposition D020 : accepter P03-A et autoriser P03-B, en conservant D016 à D019 et les contrôles correspondants. Jusqu'à accord explicite : **P03-A à valider**, **P03-B à faire**. Aucun accès de production, test physique, code ni déploiement.

## 12. Validation actée

11 décembre 2026 : le propriétaire valide explicitement P03-A et la cartographie consolidée et demande d'engager P03-B. D020 est actée. La proposition de clôture précédente reste la trace antérieure à cet accord. Les besoins et contraintes confirmés sont le socle de la [comparaison des architectures P03-B](P03-B-ARCHITECTURE-NAVIGATION.md). Les solutions détaillées, les tests et D016 restent ouverts ; P03-B en cours, P03-C à F non engagés. Aucun accès privé, test de produit, code ni déploiement.

## Précision ultérieure de B-A12 — D034

11 décembre 2026 : Q-C04ter confirme N3, surlignage et annotations facultatifs lors de l'étude personnelle hors séance. La réponse initiale Q-A04 reste historique ; Q-A03 n'est pas modifiée. Voir [C.4 § 10](P03-C4-APPROFONDISSEMENT-CARNET.md#10-q-c04ter-actée--surlignage-et-annotations-facultatifs-d034-11-décembre-2026). Aucun nouvel ID, ordre de priorité ou choix technique ; la cartographie conserve ses 37 entrées et 24 scénarios.

## Précisions ultérieures de Q-A07 — D035 à D037

11 décembre 2026 : O3 (D035) précise la mise à disposition locale mixte ; U3 (D036) confirme les écritures personnelles et activités pédagogiques préparées compatibles hors ligne, sous réserve de droits, dépendances et persistance vérifiés ; E2 (D037) confirme PDF propre par défaut et personnalisable, export du carnet global ou ciblé à périmètre explicite. Voir [C.5 § 8–10](P03-C5-CONTINUITE-PORTABILITE.md) et [C.6](P03-C-CONSOLIDATION.md). Ces décisions précisent les besoins B-A11/12/21/28/30/32–37 et EX-21–24, sans changer les 37 entrées et 24 scénarios validés, ni supprimer les reports D016/T01. Les modalités encore ouvertes à l'époque de Q-A07 sont historiques pour ces choix ; contrats techniques, formats, accès et tests restent à qualifier. Aucune sauvegarde réelle, implémentation ou migration autorisée.
