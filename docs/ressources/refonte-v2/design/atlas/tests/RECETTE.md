# Recette P09 · gestes réellement joués

[Chromium](chromium-paths.json) · [WebKit](webkit-paths.json) · [Objectifs CR2 et surfaces](PARCOURS.md) · [Source de test](../../../../../../atlas-lab/paths.cjs).

Statut des lignes ci-dessous, test simulé réussi sur les deux moteurs, limité au chemin et à l’assertion indiqués. Les nombres dans les colonnes de départ et de fin sont les SF. Les étapes sont les commandes data-act du laboratoire. @ désigne un champ, avec espaces codés par des tirets bas. Les conditions exactes sont enregistrées dans les deux reçus. Après le point • figure la frontière non exécutée, à revoir au jalon indiqué. Toute autre branche reste à éprouver à P09 puis P12.

| ID | Départ | Séquence | Fin | Objet et limite |
|---|---|---|---|---|
| PC-01 | 1 | `summary` | 5 | Choix libre depuis les intentions de H2 |
| PC-02 | 1 | `3 summary` | 5 | Prochaine date et synthèse antérieure sur données fixes |
| PC-03 | 2 | `filters @prof=Groupe_B @discipline=Langue filterGo module3 leaf3` | 4 | Deux critères puis séance du bon module |
| PC-04 | 4 | `7 alt` | 7 | Alternative du schéma |
| PC-05 | 1 | `resume part3 tab1 resume` | 5 | Ancre de partie et version |
| PC-06 | 5 | `toc part2 type size24 local @local=notion lookup match0` | 5 | Sommaire, taille et recherche dans la partie |
| PC-07 | 4 | `15 block1 resume back` | 15 | Sortie libre et bloc retrouvé |
| PC-08 | 9 | `@query=التَّعْرِيفُ search term1 back` | 9 | Graphie vocalisée |
| PC-09 | 5 | `8 readLeaf3 back back` | 5 | Origine secondaire et retour |
| PC-10 | 5 | `write @draft=Ma_note mark saveNote` | 5 | Marquage du passage proposé |
| PC-11 | 2 | `module3 leaf3 openLeaf collectLeaf memo3 @folderName=Langue recordMemo category1 memo3 readLeaf3` | 5 | Collection et origine distincte |
| PC-12 | 8 | `13 propose request decline` | 13 | Renoncement sans ajout • T04 assistance |
| PC-13 | 22 | `copy copyOk inspectLocal` | 5 | Ouverture locale simulée • T08 stockage et expiration |
| PC-14 | 22 | `copy copyOk inspectLocal write @draft=Locale saveNote reconnect sync` | 23 | Note puis accusé • T08 second appareil et persistance |
| PC-15 | 5 | `24 @include=Avec_mes_annotations show mockExport dismiss back` | 5 | Aperçu annoté et retour • P12 fichier |
| PC-16 | collection | `25 @include=Avec_favoris_et_notes show mockExport` | 25 | Choix global • P12 fichier et sélection fine |
| PC-17 | 1 | `27 26 missing` | 26 | Inventaire incomplet • T01 sauvegarde privée |
| PC-18 | mixed | `summary back 29 defer` | 28 | Disponibilité et report distincts • T03 signaux |
| PD-01 | 4 | `15 block2` | 15 | Accès direct au deuxième bloc |
| PD-02 | 15 | `block1 resume back nextBlock` | 15 | Retour et progression |
| PD-03 | 16 | `fe2 direction reveal some` | 19 | Rappel arabe inversé |
| PD-04 | 16 | `fe6 linear @relationA=illustre @relationB=définit reveal` | 18 | Relations en lecture linéaire |
| PD-05 | 16 | `fe8 pick1 @reason=Un_cas checkCase right` | 19 | Choix contrôlé et justification libre |
| PD-06 | 16 | `fe4 pick0 challenge` | 19 | Contestation conservée • T07 suivi |
| PD-07 | 15 | `block1 deferBlock block1` | 15 | Report sans note |
| PD-08 | 15 | `block1 fe1 reveal some nextBlock` | 15 | Bilan puis bloc suivant |
| PD-09 | 1 | `fe1 help reveal pass` | 19 | Indice et absence de note |
| PD-10 | 16 | `fe5 @match0=Préciser_le_sens @match1=Illustrer_un_cas reveal right` | 19 | Appariement libre |
| PD-11 | 16 | `fe1 reveal miss 20` | 20 | Bilan qualitatif |
| PD-12 | 20 | `21 old` | 5 | Observation et contexte historique |
| PD-13 | 21 | `6 compare old` | 5 | Version ancienne volontaire |
| PD-14 | SU-06 | `compareNotes @combined=Copie_distincte separate` | 23 | Deux contributions et brouillon • T08 synchro |
| PD-15 | CP-05 | `denyLocal 27` | 27 | Session réduite • T08 révocation |
| PE-01 | IM-01 | `checkpoint 27 rights` | 27 | Inspection avant le cours • T02/T03 écoute externe non applicable dans Ilm |
| PE-02 | IM-04 | `checkpoint 2 module0` | 3 | Repli après fenêtre close • T02 collecte |
| PE-03 | IM-05 | `completeSource askFull` | 28 | Résumé insuffisant • T02 récupération |
| PE-04 | IM-07 | `checkpoint events` | 28 | IM2 univoque, lecture du journal • T02 file et création |
| PE-05 | 29 | `choiceA dismiss abstain` | 28 | Abstention après examen • T03 reprise réelle |
| PE-06 | IM-11 | `checkpoint retryOne` | 28 | Rapprochement sans second import • T02 idempotence |
| PE-07 | 28 | `rescue mockFile` | 28 | Aucun fichier transmis • T02 rejet et intégrité |
| PE-08 | GP-05 | `checkpoint 4 sheet` | 5 | Frise non pertinente, fiche conservée • T04 génération |
| PE-09 | CPUB-03 | `resume back` | 8 | Référence non retrouvée • T04 preuve externe |
| PE-10 | CPUB-10 | `6 compare` | 6 | Source consultable malgré dérivés suspendus • T04 dépendances |
| PE-11 | GP-07 | `checkpoint retryOne` | 28 | Reprise limitée au schéma • T04/T06 rendu |
| PE-12 | CPUB-09 | `resume toc` | 5 | Sommaire autonome • T04 publication |
| PE-13 | drift | `simulateArrival` | 5 | Pas de bascule • T03 NO2 et groupement système |
| PE-14 | 29 | `choiceA obsoleteChoice reload choiceB confirm` | 28 | Choix v1 écarté et nouvel accord • T03 vérification serveur |
| PE-15 | CT-10 | `jobs 4` | 4 | Autre séance consultable • T04 rapprochement réel |
| PE-16 | GP-08 | `events 4 6 restore copyOld` | 6 | Résultat tardif et brouillon • T04/T08 concurrence |
| PE-17 | 13 | `propose request keepAI card` | 11 | Accord et conservation séparés • T04 appel |
| PE-18 | 28 | `budget dismiss events dismiss pause togglePause` | 28 | Inspection puis pause • T03 contrôle |
| PE-19 | 27 | `alerts toggleAlerts rights revoke` | 27 | Retrait ciblé et préférences distinctes • T03 droits réels |
| PE-20 | CPUB-09 | `resume 24 show` | 24 | Extrait exportable seul • T08 disponibilité hors ligne |
| FT-01 | 1 | `resume tab1` | 1 | Espace initial |
| FT-02 | 2 | `filters @prof=Groupe_A @discipline=Méthode filterGo module0 4 summary back back back` | 2 | Filtres conservés |
| FT-03 | 2 | `module0 4 resume tab11 tab2` | 5 | Pile propre à chaque onglet |
| FT-04 | 5 | `8 7 back back` | 5 | Deux niveaux de détail |
| FT-05 | 9 | `@query=sens search meaning readLeaf6 back meaningText readLeaf3 back` | 9 | Deux significations et deux sources |
| FT-06 | 5 | `fav tab11 12 favorite back` | 12 | Retour au favori |
| FT-07 | 16 | `trip reveal some nextRound direction reveal some nextRound @attempt=Mon_texte tab11 tab16` | 17 | Trois séances, interruption de saisie |
| FT-08 | 20 | `21 back fe1 back` | 20 | Historique puis rappel ciblé |
| FT-09 | obsolete | `6 compare old` | 5 | Ancre introuvable et ancien texte volontaire • P12 lien système |
| FT-10 | CP-05 | `updateCopy copyNew denyLocal` | 22 | Copie actualisée puis isolée • T08 droits |
| FT-11 | 5 | `24 show back` | 5 | Aperçu puis annulation |
| FT-12 | 5 | `27 28 29 back back back` | 5 | Contrôle sans décision |
| FT-13 | 5 | `8 back type dismiss` | 5 | Focus et retour, voir aussi motion.cjs • P09/P12 VoiceOver |

## Les 24 exercices de référence

Voir [la correspondance avec audit.cjs](PARCOURS.md) et les contrôles complémentaires de [depth.cjs](chromium-depth.json). Les observations ci-dessous sont partielles.

| EX | Contrôle du laboratoire | Reste à vérifier |
|---|---|---|
| EX-01 | Prochaine date, absence et relecture | T02 calendrier réel |
| EX-02 | Arrivée, sélection et nœud conservés | T03 livraison et notification |
| EX-03 | Lecture mixte, détail et annotation | P09/P12 confort physique |
| EX-04 | Graphies, terme et requête restaurée | P12 recherche à grande échelle |
| EX-05 | Choix erroné et contestation | T07 recommandation et annulation |
| EX-06 | Retour v1 et rapprochement explicite de copie | T08 ancres réelles |
| EX-07 | Coûts, montant inconnu et pause | T04 crédits et autorisation |
| EX-08 | États représentés, texte non vide uniquement | P12 lenteur et réseau |
| EX-09 | Taille, focus, gestes à la souris | P09/P12 VoiceOver et plusieurs appareils |
| EX-10 | Archive distincte de la restauration et aperçus PC-15/16 | T01 et P12 fichiers |
| EX-11 | Alternative, guidage et sortie | T06 diagramme réel |
| EX-12 | Absence de commande obligatoire avant la séance | Écoute hors Ilm non applicable ici, T02 pour la suite |
| EX-13 | K2, origine, retraits et K3 séparé | T04 assistance réelle |
| EX-14 | Premier contact représenté, accès libre PD-09/10 | T07 adaptation |
| EX-15 | Extrait sans partie différée | T04 publication effective |
| EX-16 | Abstention et revalidation PE-14 | T03 décision concurrente |
| EX-17 | Ancienne version conservée et retour tardif PE-16 | T04/T08 requalification effective |
| EX-18 | Cours clair accessible sans référence | T04 qualité de restitution |
| EX-19 | Recherche infructueuse visible, enseignement accessible | T04 preuve externe |
| EX-20 | Dérivés absents, original consultable | T04 isolation de toutes les dépendances |
| EX-21 | Copies, révocation simulée et consultation | T08/P12 ouverture froide |
| EX-22 | Accusé, contributions et troisième copie | T08 conflits réels et déduplication |
| EX-23 | Aperçu propre, options, échec et export fictif | P12 PDF, SVG, confidentialité réelle |
| EX-24 | Empreinte manquante et restauration verrouillée | T01/D016 sauvegarde privée interdite ici |

## Contrats maintenus

[CR2 de référence](../../P03-F4-MATRICE-RECETTE.md). Les réserves D016 restent entières.

| Besoin | Groupe | Scénarios | Parcours |
|---|---|---|---|
| B-A01 | RC-01 | EX-01 | PC-01; PD-09; PE-13 |
| B-A02 | RC-01 | EX-01 | PC-02; PE-01, PE-02 |
| B-A03 | RC-01, RC-08 | EX-12 | PE-01, PE-02, PE-04 |
| B-A04 | RC-04 | EX-03, EX-13 | PC-10 |
| B-A05 | RC-08 | EX-16 | PC-03; PE-04, PE-05, PE-06 |
| B-A06 | RC-03, RC-05, RC-08 | EX-15, EX-18–20 | PC-04, PC-18; PE-09, PE-10, PE-12 |
| B-A07 | RC-03, RC-09 | EX-03 | PC-04, PC-05, PC-06 |
| B-A08 | RC-03, RC-08 | EX-06, EX-17, EX-18 | PC-04, PC-05, PC-09; PE-09, PE-16 |
| B-A09 | RC-03 | EX-03, EX-04 | PC-08, PC-09; PD-03 |
| B-A10 | RC-03, RC-08 | EX-18–20 | PC-09; PE-09, PE-10 |
| B-A11 | RC-02, RC-06 | EX-03, EX-09, EX-22 | PC-05, PC-14; FT-01, FT-03, FT-04, FT-10 |
| B-A12 | RC-04, RC-05 | EX-03, EX-13 | PC-10, PC-14; PD-10 |
| B-A13 | RC-03, RC-05 | EX-11 | PC-04, PC-07; PD-01, PD-02; PE-08 |
| B-A14 | RC-05, RC-08 | EX-05, EX-14 | PD-02, PD-03, PD-04, PD-05, PD-10; PE-08, PE-12 |
| B-A15 | RC-05 | EX-05 | PD-03, PD-04, PD-05, PD-06 |
| B-A16 | RC-01, RC-05 | EX-14 | PD-09, PD-10, PD-11; PC-01 |
| B-A17 | RC-05 | EX-14, EX-22 | PD-12, PD-13 |
| B-A18 | RC-02 | EX-04, EX-10 | PC-03, PC-08; FT-02, FT-05 |
| B-A19 | RC-02, RC-03 | EX-04 | PC-08, PC-09; FT-05 |
| B-A20 | RC-03, RC-05 | EX-11, EX-18 | PC-04, PC-09; PD-04; PE-08 |
| B-A21 | RC-04, RC-07 | EX-06, EX-13, EX-23, EX-24 | PC-11, PC-16, PC-17; PE-16, PE-20 |
| B-A22 | RC-01, RC-08 | EX-02, EX-07, EX-15 | PC-18; PE-13, PE-14 |
| B-A23 | RC-03, RC-08 | EX-15, EX-20 | PC-04, PC-18; PE-10, PE-12, PE-15 |
| B-A24 | RC-08 | EX-07, EX-16 | PE-05, PE-14 |
| B-A25 | RC-08 | EX-07 | PC-17; PE-15, PE-18, PE-19 |
| B-A26 | RC-08 | EX-10, EX-16 | PC-17; PE-07, PE-18 |
| B-A27 | RC-04, RC-05, RC-08 | EX-06, EX-17, EX-22 | PC-10, PC-14; PD-13; PE-16 |
| B-A28 | RC-06, RC-09 | EX-08, EX-09, EX-21 | PC-13, PC-14; PD-14, PD-15; PE-20 |
| B-A29 | RC-06, RC-07, RC-08 | EX-07, EX-21, EX-23, EX-24 | PC-17; PE-15, PE-19, PE-20 |
| B-A30 | RC-02, RC-05, RC-06 | EX-05, EX-22 | PC-05, PC-07, PC-14; PD-07, PD-14; PE-16, PE-20 |
| B-A31 | RC-01, RC-05 | EX-11 | PC-07; PD-01, PD-02, PD-07, PD-08 |
| B-A32 | RC-04 | EX-13 | PC-10, PC-11; FT-06 |
| B-A33 | RC-04 | EX-13 | PC-11, PC-12; PE-17 |
| B-A34 | RC-07 | EX-23 | PC-15; PE-20 |
| B-A35 | RC-07 | EX-23 | PC-15; PE-20 |
| B-A36 | RC-07 | EX-23 | PC-16; PE-20 |
| B-A37 | RC-07 | EX-24 | PC-17; PE-18, PE-19 |

### Groupes

| ID | Intention | Surfaces | Attendu | Jalon |
|---|---|---|---|---|
| RC-01 | Accueil, préparation, liberté, écoute exclusive | SF-01–04 | Dates réelles, raison de suggestion, accès libre, aucune action pendant cours, nouveau contenu non intrusif | P05/P09/P12 |
| RC-02 | Bibliothèque, recherche, retours NT2 | SF-02–06/09/10/27 | Filtres, ancre/version, état indépendant, liens directs/auth, racine accessible, repli | P05/P08/P09/P12/T08 |
| RC-03 | Lecture, FR/AR, sources, visuels | SF-05–08/10 | Texte prioritaire, zoom/reflow, original, distinction professeur/IA et preuve consultée, alternatives textuelles | P05/P07/P09/P11/P12/T05/T06/T08 |
| RC-04 | Carnet, favoris, lecture active | SF-11–14 | Saisie/retrait non destructifs, provenance et ancre, brouillon, K3 facultative, aucun appel implicite | P05/P09/P12/T04/T05/T08/T09 |
| RC-05 | Apprentissage, correction et recommandation | SF-15–21 | FE-01–08 : cas admissibles/refus ; aide/révélation, R3 à la demande, P2, I2 sans faux acquis ni double comptage | P05/P09/P12/T04/T07/T08/T09 |
| RC-06 | Hors ligne, continuité et sécurité | SF-22/23/27 + surfaces concernées | Ouverture froide, local/ancien/absent/erreur, reprise/conflits sans perte, retrait d'accès, absence de fuite | T03/T08/P09/P12 |
| RC-07 | Exports et sauvegarde | SF-24–26 | PDF propre/personnalisé, graphique et carnet, comparaison source/version, restauration isolée et empreintes ; T01 avant migration | T01/T06/T08/P09/P12 |
| RC-08 | Autonomie et exceptions | SF-01/04/08/18/27–29 | Import unique, original intégral, admissibilité par dépendance, publication partielle, reprise, droits/coûts, intervention seulement nécessaire ; IM-01–12 et réserves E | E/T02–T05/T09 |
| RC-09 | Fidélité et accessibilité transversales | SF-01–29 + réserves E | Comparaison maquette/rendu, état nominal et secondaire, clavier/VoiceOver, 390/320 CSS px et zoom, gestes et reduced motion, performance sur appareils | P04–P09/P11/P12/T08 |

### Familles jouées dans audit.cjs

| Famille | Intention/retour | Exclusion/alternative | Surfaces/contrôles |
|---|---|---|---|
| FE-01 Rappel / flashcard | Rappel avant révélation, comparaison ou auto-évaluation déclarée. | Réponse prématurément visible, ambiguë ou arbitraire ; pas de saisie obligatoire pour rappel mental. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |
| FE-02 Vocabulaire FR/AR | Terme/sens/graphie selon direction, contexte et variantes. | Homonymes, diacritiques, translittération recevable ; comparaison si ambiguïté. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |
| FE-03 Texte à compléter | Restitution ciblée ; règle locale ou comparaison de sens. | Citation littérale uniquement si exactitude établie ; reformulation distinguée. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |
| FE-04 Choix | Reconnaissance, explication des options ; correction déterministe si réponse définie. | Distracteur faussement attribué ou trompeur ; pas de rappel libre inféré. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |
| FE-05 Association, comparaison, classement | Liens/ordre/groupements justifiés ; variantes recevables. | Pas de classement doctrinal inventé ; sélection/clavier sans geste obligatoire. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |
| FE-06 Reconstruction de schéma | Relations et étiquettes étayées ; retour sur les relations. | Structure non justifiée ou inaccessible : alternative textuelle, T06. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |
| FE-07 Reformulation | Sens, nuances et critères préparés ; comparaison ou assistance facultative. | Abstention et réponse partielle/non évaluable ; pas de verdict doctrinal. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |
| FE-08 Application bornée | Mobilisation d'une distinction dans un exemple suffisamment établi. | Pas de nouveau jugement religieux ni extrapolation hors conditions ; refus ciblé si contexte insuffisant. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |

### Constats P01 à maintenir

| Constats | RC | Jalons |
|---|---|---|
| A-01/02/04 — CSS, traitement, navigation | RC-01/02/08/09 | P04–P08/P10/P11/P12 |
| A-03/28/29 — gestes, lecteur, accessibilité/bidi | RC-02/03/09 | P05/P07–P09/P11/P12/T08 |
| A-05/11/12/35 — lectures, identifiants, chargement, recherche | RC-01/02/06/09 | T01/T08/P10/P12 |
| A-06/20 — révisions, vocabulaire et héritage | RC-03/05/06 | T07/T08/P09/P10/P12 |
| A-09/30 — calendrier, retour Auth | RC-01/02/06 | P08/P09/P10/P12/T08 |
| A-13/14/16/17 — numérotation, versions, Storage, sauvegarde | RC-02/06/07/08 | T01 avant migration, T08/P10/P12/P13 |
| A-15/21/22/25 — sources résiduelles, publication, provenance, obsolescence | RC-03/05/08 | E/T04–T07/T09/P10/P12/P13 |
| A-23/24/26/27 — jobs, brouillons, coûts, audio | RC-04/06/08 | E/T02/T03/T04/T09/P10/P12 |
| A-18/19/31 — autorisations, données, contenu externe | RC-03/06/07/08 | E/T03/T08/P10/P12/P13 |
| A-32 — PWA hors ligne | RC-06/09 | T08/P09/P10/P12 |
| A-07/08/10/33/34 — tests, documentation, déploiement, dépendances, règles/CI | Tous RC pertinents ; contrôles transversaux techniques | T03/T08/P05/P07–P12/P13 |
