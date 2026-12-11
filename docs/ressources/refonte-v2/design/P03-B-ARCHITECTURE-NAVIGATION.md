# P03-B — Architecture de l'information et navigation

Date : 11 décembre 2026. Base de conception : `9f79d4846531ae72f281721fb1ce186615af218b`. P03-A validé par le propriétaire (D020) ; architecture par destinations explicites conservée, mais composition M1 initiale partiellement remplacée par M1-R (Q-B01/D022) : accueil central, cours et révisions à gauche, carnet et une destination à définir à droite, recherche indépendante en haut à droite. P03-B reste en cours : cinquième destination et Q-B02 à Q-B05 à arbitrer, puis consolidation. Aucun libellé final, rendu visuel, direction artistique, schéma de données, technologie ou fonctionnalité supplémentaire n'est validé. Ce document est une architecture fonctionnelle et des parcours sur papier, pas un prototype exécuté.

## 1. Objectif, périmètre et sources

Construire une organisation qui permet de retrouver une connaissance, préparer une séance, reprendre une lecture, accéder aux supports et au guidage, retrouver le carnet, recevoir des révisions recommandées, lire hors ligne et contrôler les exceptions/conservation. Comparer trois modèles sur les mêmes tâches, mobile et ordinateur, sans supposer la fréquence des usages. Les contrôles P01 et D016 restent ouverts. La validation porte sur une architecture d'expérience, pas sur l'infrastructure Firebase, le MCP, les règles de publication détaillées ou une implémentation.

Sources effectivement consultées : [P03-A](P03-A-BESOINS-USAGES.md) (inventaire B-A01…37, Q-A01…07, § 11), [vision](../01-VISION.md), [plan P03](P03-PLAN.md), [P02-A, navigation et continuité](P02-A-ACCUEIL-IMMERSION.md), [P02-B, recherche et FR/AR](P02-B-LECTURE-BIBLIOTHEQUE.md), [P02-E, principes UX-01…10](P02-E-SYNTHESE.md), [audit et acquis](../02-AUDIT.md), [inventaire des routes P01](../audit/P01-A-PARCOURS-UX.md), [pipeline D018/D019](../03-PIPELINE.md), décisions et instructions. Les références externes proviennent de P02 ; aucun nouveau benchmark, recherche externe, observation d'utilisation réelle ou test de prototype dans cette passe.

## 2. Socle commun aux trois architectures

Deux axes complémentaires, pas deux corpus :
- Axe pédagogique : disciplines, professeurs, modules, séances, supports, passages ; il restitue le chemin des enseignements.
- Axe d'activité : préparer, rechercher, lire librement, suivre un parcours guidé, réviser, conserver et retrouver ; il décrit ce que l'étudiant veut accomplir.

Un objet d'étude conserve son identité et sa provenance quelle que soit la porte d'entrée. Une séance peut être atteinte par son module, une nouveauté, la recherche ou un favori ; un passage peut être ouvert depuis un exercice, le vocabulaire, une notion ou une source. Ne pas dupliquer les cours pour créer ces chemins. Distinguer une vue filtrée ou un regroupement d'une copie du contenu. L'original et les versions sont conservés (D010), l'enseignement clair n'est pas dégradé pour absence de référence externe (D019), la publication partielle et les sollicitations restent contrôlées (D018).

### 2.1 Taxonomie fonctionnelle proposée

Il s'agit des objets et relations utiles à l'utilisateur ; la cardinalité en base, le modèle d'identifiants, les formats, les index et la migration seront traités ultérieurement. Discipline/thème/notion sont des dimensions proposées, pas une classification religieuse imposée par l'IA. Préserver les catégories historiques et permettre des contenus sans discipline explicite.

| Objet | Rôle visible | Relations / garde-fous |
|---|---|---|
| Discipline | Domaine d'étude, navigation et filtre éventuels | Peut regrouper plusieurs modules ; un module peut avoir plusieurs thèmes/disciplines pertinents ; pas de rattachement forcé ni duplication. Taxonomie à valider. |
| Professeur | Provenance pédagogique, regroupement des cours | Lié aux modules/séances enseignés ; distinguer rôle de l'intervenant et éditeur/IA ; pas de compte enseignant présupposé. |
| Module | Ensemble pédagogique cohérent | Relié au professeur et disciplines si connues ; possède une suite de séances ; états actif/à venir/terminé conservés. Ne pas confondre module et matière universelle. |
| Séance | Un événement de cours, prévu ou suivi, et ses contenus | Date, contexte, rattachement, identifiant stable ; peut exister sans support prêt ; distinguer séance attendue, disponible partiellement et historique. Pas d'écran d'écoute en direct. |
| Support | Forme d'étude d'une séance | Original/transcription corrigée, synthèse, fiche, schéma, vocabulaire, références ; un support peut avoir plusieurs versions. Les types exacts restent ouverts. Ne pas confondre original et reconstitution. |
| Passage | Ancre dans une version de support | Extrait contextualisé, retour au document et version ; ancre réelle si disponible, jamais timestamp inventé. Pas de réancrage silencieux. |
| Thème / notion | Regroupement ou entrée de connaissance transversale | Relié à des occurrences et aux passages qui justifient le lien ; contexte, avis et attribution conservés ; pas de fusion doctrinale ou d'inférence de consensus. Une notion peut traverser modules et disciplines. |
| Terme | Entrée de vocabulaire, graphies et sens | FR/AR/translittération, variantes, occurrences, glosses contextualisées ; distinguer homonymes et sens, préserver choix historiques A-20. |
| Référence documentaire | Ouvrage, texte ou autre source associée, citation/attribution | Lier au passage ou à l'enrichissement concerné et à la preuve consultée si disponible ; distinguer référence non précisée, non retrouvée, citation attribuée et consultation externe. D019 interdit le blocage du cours fidèle pour seule absence de référence. |
| Favori | Sélection personnelle d'un passage | Pointeur contextualisé vers la version ; ajout/retrait sans supprimer la source ; ni marque à revoir ni preuve de maîtrise. |
| Entrée de carnet | Connaissance conservée personnellement | Peut être un extrait ou une entrée personnelle liée à des passages selon le futur contrat ; pas de création automatique ou obligation de classement décidée. Distinguer enseignant/IA/personnel, exporter. |
| Marque/annotation | Trace d'une intention de l'étudiant | Marques à revoir existantes préservées ; notes et surlignage supplémentaires à arbitrer ; pas d'usage pendant le cours. |
| Parcours guidé | Activités proposées autour d'une séance | Références aux supports et activités, état indépendant ; sortie/reprise facultative ; ne crée pas une seconde bibliothèque. |
| Activité de révision / tentative | Évaluation ciblée et retour pédagogique | Question liée à la provenance/version, tentative distincte de recommandation et de consultation ; progression non assimilée à compétence religieuse globale ; modalités P03-D/T07. |
| Disponibilité locale | Propriété de la version et de l'appareil | Un cours téléchargé reste le même cours ; date/état réel, non disponible, ancien, erreur et synchronisation distingués ; aucune promesse offline actuelle. |
| Export | Représentation portable d'un objet ou ensemble | PDF, support graphique individuel, carnet et acquis historiques ; ne remplace ni l'original ni la sauvegarde restaurable. |
| Événement de production / exception | Trace d'un import, traitement ou anomalie | Relié à la séance, aux supports et versions concernés ; urgence/action humaine distinguées de la routine ; accès contrôle. |
| Sauvegarde | Ensemble privé destiné à restaurer le patrimoine | Périmètre et relations inventoriés, empreintes et restauration en environnement isolé T01 ; jamais assimilée au PDF/ZIP de consultation. |

Représentation conceptuelle (non hiérarchie obligatoire en base) :

```text
Discipline / thème ───┐
Professeur ──────────┼── Module ── Séance ── Support ── Version ── Passage
                     │                                        ↑      ↑
                     └── Notion / terme ── occurrences ────────┘      │
                                      Références / preuves ───────────┤
                                      Favoris / carnet ───────────────┤
                                      Activités / tentatives ─────────┘

Séance / version : disponibilité locale, export, état de production.
Corpus privé : sauvegarde et restauration (distinctes des exports).
```

Distinguer ce graphe conceptuel de la navigation : aucun graphe global interactif imposé. L'accès normal peut être plus simple que les relations sous-jacentes. Le classement par professeur et module est un acquis ; la discipline, le thème et la notion permettent des vues transversales sans obliger à parcourir tous les niveaux. Aucun catalogue religieux externe général ni système de gestion d'étudiants inclus.

### 2.2 Surfaces communes et règles de continuité

- Accueil contextualisé : reprise disponible, prochaine séance pertinente, nouveaux supports, recommandation ; ordre et densité restent à définir en P03-C/D. Les quatre actions peuvent coexister, sans afficher de faux compteurs ni état horaire erroné.
- Vue de séance : accès libre aux supports et accès explicite au guidage facultatif ; signaler ce qui est disponible, pas une checklist de production. Original, versions et provenance accessibles.
- Lecteur : priorité au texte et au support, barre d'outils contextuelle, retour au passage. La navigation globale peut s'effacer en immersion mais reste récupérable via un retour explicite, sans geste exclusif.
- Recherche globale, recherche locale dans un support ou un ensemble ; préserver requête, filtres, résultat sélectionné et scroll lors de l'aller-retour.
- Carnet et favoris : sauvegarder sans double saisie ; accès à l'origine. Recommandation commune : rapprocher les deux dans un espace personnel, sans décider qu'un favori devient automatiquement une entrée de carnet.
- Révisions : démarrage recommandé et accès aux activités existantes, état et reprise distincts du lecteur ; pas d'obligation de révision quotidienne.
- Hors ligne : vue/filtre des contenus disponibles localement et états honnêtes, pas une seconde bibliothèque indépendante.
- Centre de contrôle : accès stable depuis profil/paramètres, lien contextuel depuis une exception véritablement actionnable, jamais de passage obligé pour lire. Opérations rares et secours manuel conservés ; sauvegarde et restaurabilité restent des opérations distinctes.
- Retour depuis un lien profond ou une notification, y compris après authentification : préserver la destination, requête/ancre/version si disponibles. Un contenu indisponible ne renvoie pas silencieusement à l'accueil. Les mécanismes de route et de restauration détaillés sont à concevoir et tester.

## 3. Trois architectures concurrentes

Tous les intitulés, placements et nombres de destinations sont des propositions. Le critère principal est la facilité de réaliser les activités confirmées ; aucun nouveau contenu, usage ou classement n'est exigé. Les vues de détail sont partagées entre les entrées, pas dupliquées.

### M1 — Destinations explicites (composition historique D021, partiellement remplacée par D022)

Mobile : cinq destinations stables sur la barre principale de l'espace d'étude ; accès profil/contrôle en haut ou depuis une action clairement identifiée. Desktop : même cinq destinations en barre latérale, recherche également accessible par commande explicite/clavier à étudier, espace central adapté au contenu.

```text
[Profil / contrôle]        App Ilm
             Contenu de la destination
[Accueil] [Cours] [Recherche] [Révisions] [Carnet]

Accueil   : reprise | prochaine séance | nouveautés | révisions
Cours     : modules (professeur/discipline en filtres ou vues)
            -> séance -> supports / guidage / sources / historique
            + vue Hors ligne
Recherche : ouvrir un cours | trouver une connaissance / passage
Révisions : recommandées | activités | historique/progression
Carnet    : connaissances personnelles | favoris | export
Profil    : contrôle / exceptions / paramètres / sauvegarde
```

Atout : les cinq intentions sont repérables sans connaître la structure des cours. La recherche, un usage principal confirmé, possède une destination et un état propres. Le carnet n'est pas enfoui dans la bibliothèque. Risques : densité de cinq libellés sur petit écran, navigation trop visible dans le lecteur, chevauchement Accueil/Révisions si les contenus sont copiés ; traiter par liens vers les mêmes surfaces, ergonomie et état conservé. Ne pas ajouter un sixième onglet de supervision. En phase P05/P07 tester cibles et libellés accessibles, zoom et reflow, sans préjuger du rendu final.

### M2 — Bibliothèque unifiée, recherche transversale (alternative non retenue)

Mobile : quatre destinations stables ; une entrée de recherche globale visible dans l'en-tête des destinations, distincte de la recherche locale. Desktop : quatre destinations en barre latérale et champ/commande globale, mêmes résultats et liens. Recherche reste une surface à part entière, même sans onglet.

```text
[Rechercher partout]                  [Profil]
             Contenu de la destination
[Accueil] [Bibliothèque] [Révisions] [Carnet]

Bibliothèque : modules / disciplines / professeurs (vues)
              -> séance -> supports / guidage / sources / historique
              + Hors ligne
Recherche globale : ouverture depuis l'en-tête, retour au contexte
Accueil / Révisions / Carnet / Profil : comme M1
```

Atout : barre moins chargée, recherche disponible depuis plusieurs espaces, cohérence d'une bibliothèque éditoriale ; même profondeur théorique que M1 si le champ global est toujours découvert. Risques : recherche et recherche locale confondues, action dans un en-tête moins persistante qu'une destination, perte de l'état de recherche ou double UI dans les petits écrans. Ne pas la réduire à une loupe cachée ou à un raccourci clavier ; préserver recherche accessible et résultat indépendant.

### M3 — Navigation par intentions (alternative non retenue)

Mobile : trois destinations, Aujourd'hui, Explorer, Étudier. Explorer rassemble recherche, bibliothèque et carnet ; Étudier rassemble révision recommandée, reprise et parcours guidés. Desktop : les mêmes trois sections avec sous-destinations explicites. Le détail de séance permet toujours le libre/guidé, quel que soit le point d'entrée.

```text
[Profil / contrôle]        App Ilm
             Contenu de la destination
[Aujourd'hui]     [Explorer]     [Étudier]

Aujourd'hui : contexte du moment, préparation, reprise
Explorer    : recherche immédiatement visible
              + Cours -> module -> séance -> supports
              + Carnet -> favoris / connaissances / export
Étudier     : reprise guidée | révisions recommandées | historique
Profil      : contrôle / exceptions / paramètres / sauvegarde
```

Atout : peu de destinations, approche orientée actions et espace d'immersion. Risques : Explorer et Étudier sont des catégories larges nécessitant une seconde navigation ; le carnet peut devenir trop secondaire et la différence entre lecture et étude guidée ambiguë ; la recherche est moins directement atteignable depuis l'étude. Les sous-destinations de bureau ne doivent pas créer une expérience mobile incohérente. Il faut tester la découvrabilité et les retours, surtout avec une grande bibliothèque. M3 n'est pas écarté définitivement.

## 4. Comparaison sur tâches communes

Méthode : parcours fictifs déterministes, départ depuis l'accueil nominal authentifié ; aucun scroll ou filtre déjà appliqué, raccourcis d'accueil explicitement prévus (reprise, préparation, recommandation, nouveauté), actions disponibles telles que décrites. Une action = activation d'un contrôle/lien ou validation de requête ; saisie de texte, attente, défilement, confirmations de sécurité, menus système d'export et choix fins de contenu non comptés. Un résultat ouvre directement le passage ; l'accès à la source contextuelle compte une action supplémentaire. Les nombres sont des longueurs de chemins proposés, pas des mesures de temps, tests utilisateurs ou garanties de performance. Les chemins d'exception et sauvegarde ne supposent aucune capacité technique actuelle. Si un raccourci contextuel n'est pas présent, mesurer les chemins de repli séparément.

| Tâche (Q-A / EX) | M1 — Destinations | M2 — Bibliothèque | M3 — Intentions |
|---|---|---|---|
| T1 Retrouver une notion et ouvrir sa source (Q-A02/04, EX-04) | Recherche > valider requête > passage > source = 4 | Recherche globale > valider > passage > source = 4 | Explorer > valider requête > passage > source = 4 |
| T2 Préparer la prochaine séance si pertinente (Q-A02, EX-01) | Préparer (Accueil) > support précédent = 2 | Idem = 2 | Idem depuis Aujourd'hui = 2 |
| T3 Retrouver une ancienne fiche par module (Q-A01/02, EX-10) | Cours > module > séance > fiche = 4 | Bibliothèque > module > séance > fiche = 4 | Explorer > Cours > module > séance > fiche = 5 |
| T4 Reprendre une lecture en cours (Q-A02/07, EX-03/09) | Reprendre (Accueil) = 1 | Idem = 1 | Idem = 1 |
| T5 Nouveau cours, commencer l'étude guidée (Q-A01, EX-02/11) | Nouveau cours > Étudier avec guidage = 2 | Idem = 2 | Idem = 2 |
| T6 Retrouver un passage dans les favoris (Q-A04, EX-13) | Carnet > Favoris > passage = 3 | Idem = 3 | Explorer > Carnet > Favoris > passage = 4 |
| T7 Démarrer une révision recommandée depuis accueil (Q-A05, EX-05/14) | Réviser maintenant = 1 | Idem = 1 | Idem = 1 |
| T8 Ouvrir un support d'un cours déjà disponible localement (Q-A07, EX-21) | Cours > Hors ligne > séance > support = 4 | Bibliothèque > Hors ligne > séance > support = 4 | Explorer > Cours > Hors ligne > séance > support = 5 |
| T9 Accéder à l'export du carnet (Q-A07, EX-23) | Carnet > Exporter = 2 | Idem = 2 | Explorer > Carnet > Exporter = 3 |
| T10 Accéder à l'exception actionnable signalée (Q-A06, EX-07/16) | Alerte explicite > détail = 2 | Idem = 2 | Idem = 2 |
| T11 Accéder à la gestion des sauvegardes (Q-A07, EX-24) | Profil > Contrôle > Sauvegardes = 3 | Idem = 3 | Idem = 3 |

Le total non pondéré des chemins illustratifs est M1 28, M2 28, M3 32 actions ; ne pas assimiler ce total à un score d'usage. La fréquence des tâches est inconnue. T7 hors accueil : M1/M2 Révisions > Commencer = 2, M3 Étudier > Révisions > Commencer = 3 selon la structure proposée. Si aucune reprise ou séance attendue n'existe, offrir une destination libre, pas un bouton vide ; T2 repli depuis le module connu. T10 sans alerte actionnable : Profil > Contrôle > Exceptions > détail = 4, aucune notification pour forcer le chemin. Les scénarios ne comptent pas les choix supplémentaires de professeur, discipline ou filtre lorsque le module est noyé dans le corpus ; ces cas sont à tester, ainsi que l'usage de liens directs.

Sur ordinateur, la comparaison de référence conserve les mêmes destinations et chemins ; les panneaux maître/détail, liens persistants, raccourcis clavier ou sous-destinations latérales peuvent raccourcir certaines tâches, mais ne sont pas inclus dans le décompte. Tester largeur réduite, retour au focus, historique navigateur, navigation clavier et accès au même objet. Ne pas présumer que l'ordinateur est exclusivement un poste de gestion.

| Critère qualitatif (hypothèse de conception) | M1 | M2 | M3 |
|---|---|---|---|
| Recherche comme destination repérable et reprise | Explicite | Forte si entrée globale permanente et claire | Visible dans Explorer, moins directe depuis Étudier |
| Accès au corpus historique | Direct | Direct, vues unifiées | Niveau Explorer puis Cours |
| Place du carnet | Destination dédiée | Destination dédiée | Sous-destination ; risque d'oubli |
| Révision autonome | Destination dédiée | Destination dédiée | Sous-destination d'Étudier |
| Densité mobile | 5 destinations, à vérifier | 4 destinations + recherche en en-tête | 3 destinations, plus de sous-navigation |
| Immersion / retour en lecture | Compatible, masquer la barre si pertinent et retour explicite | Compatible, clarifier recherche globale vs locale | Compatible, risque de confusion entre lecture et Étudier |
| Cohérence desktop/mobile | Forte si mêmes destinations | Forte si mêmes destinations et entrée recherche | Possible, attention aux sous-destinations desktop seulement |
| Supervision et conservation | Profil stable + contexte | Identique | Identique |
| Risque principal | Barre chargée | Recherche moins repérable si mal placée | Découvrabilité et profondeur |

Recommandation proposée M1 : la recherche ponctuelle, le carnet et les révisions recommandées sont des usages distincts explicitement souhaités. M1 les rend visibles sans détour. M2 est une alternative sérieuse : les mêmes chemins théoriques, quatre onglets, à condition de garantir une recherche globale évidente et persistante. M3 réduit la barre, mais ajoute des niveaux à la bibliothèque, au carnet et au hors ligne dans les scénarios. Ne pas décider par le seul nombre de taps. Le choix reste au propriétaire, et les libellés, positions, état du lecteur et densité seront itérés. Tester M1/M2 notamment à 390 CSS px et largeur réduite/zoom avant validation visuelle ; les comparaisons actuelles sont sur papier.

## 5. Architecture de recherche proposée (commune, implantation à arbitrer)

Deux intentions de recherche, une seule expérience cohérente :
- Ouvrir un cours connu : titre, professeur, module, date/numéro, accès direct au cours.
- Retrouver une connaissance : passages, notions, termes et occurrences, références associées, éléments personnels si périmètre choisi. Montrer les extraits contextualisés et grouper les passages d'une même séance quand cela évite la duplication. Les catégories exactes, tri et filtres restent à arbitrer en B/C ; aucun moteur ni algorithme retenu.

Résultats : en tête, correspondances littérales pertinentes et distinctions de type ; pas de classement religieux par « confiance » déduit de l'absence de bibliographie. Les contenus fidèles au professeur sont indexables indépendamment d'une citation externe (D019) ; enrichissements, références et annotations identifiés ; ne pas indexer comme résultat d'étude admissible un dérivé suspendu (D018). Les outils techniques, prompts et journaux appartiennent à une recherche de contrôle séparée. Préserver la recherche locale de module/rayon et ajouter la recherche dans un support comme piste à concevoir ; ne pas confondre ses résultats avec tout le corpus.

Filtres candidats : périmètre (tout le corpus / module / séance / carnet), type (cours, passage, terme, référence, support, élément personnel), professeur, discipline si renseignée, période, disponible hors ligne. Filtrage simple et réversible, sans rendre la taxonomie obligatoire. Index FR/AR/translittération, normalisation de recherche seulement, formes exactes et variantes connues, préservation du texte original et des significations, pas de fusion à partir de graphies similaires. Les résultats d'un mode local/hors ligne ne doivent pas être présentés comme exhaustifs du corpus distant. Cas vide, erreur, chargement, ancienneté, ambiguïté et résultat inaccessible distingués.

Chemin de retour : requête et filtres > résultat > passage/version > source ou terme > retour au passage > retour au résultat dans son état antérieur. Un résultat de recherche ne duplique pas la connaissance ni le cours ; s'il pointe vers une version ancienne, ouvrir cette version ou expliciter la différence. Les liens depuis carnet, révision et export gardent le contexte lorsque techniquement possible. Aucun choix de moteur lexical/vectoriel/hybride, licence, API, pagination ou stratégie offline arrêté.

## 6. Acquis et compatibilité des accès

Matrice de destination logique commune ; les URL ci-dessous sont celles recensées dans le rapport P01, pas les routes V2 arrêtées. Ne pas écraser les identifiants, ancres, paramètres ou historiques ; les futures migrations/redirections exigent des tests et T01/D016. Aucune suppression d'outil par déplacement de navigation.

| Accès recensé P01 | Destination fonctionnelle V2 à préserver/rapprocher |
|---|---|
| /login, garde Auth, déconnexion | Accès privé, destination demandée restaurée y compris paramètres ; profil pour déconnexion et persistance |
| / | Accueil/Aujourd'hui |
| /cours | Cours/Bibliothèque/Explorer-Cours ; professeurs et modules |
| /modules/:moduleId | Module : séances, supports, progression et archive ZIP |
| /modules/:moduleId/a-terminer | État des supports et accès contrôle contextuel, sans imposer la production à l'étudiant |
| /modules/:moduleId/:rayon | Vues filtrées des types de supports du module ; recherche locale et liens conservés |
| /cours/:courseId/ressources ; /cours/:courseId ; /cours/:courseId/complet | Même séance canonique et accès aux supports, sources, images, archives/original et guidage facultatif ; préserver les liens de compatibilité |
| /cours/:courseId/:type | Lecteur du support, version, marques et export ; distinguer ancien/obsolète |
| /cours/:courseId/:type/edit | Édition/reprise de brouillon autorisée, historique, contrôle de conflits, distincte du mode lecture |
| /cours/:courseId/images/new | Ajout manuel d'un support visuel et sauvegarde/erreur, contrôle |
| /images/:courseId/:imageId | Vue du support graphique et navigation contextuelle, téléchargement et provenance |
| /nouveau-cours | Import/création manuelle de secours via contrôle, association et original préservés |
| /cours/:courseId/traitement | Contrôle détaillé de la séance, étapes/relances et permissions, lien contextuel |
| /cours/:courseId/sources | Sources associées en lecture ; arbitrages/choix en contrôle autorisé, distinguer provenance et état documentaire |
| /recherche | Recherche transversale, requête et périmètre conservés |
| /revision | Révisions recommandées et activités existantes, marques/tentatives/retour au contexte |
| /vocabulaire | Entrées accessibles via recherche/cours et révisions, vue de vocabulaire conservée à décider dans B/C/D |
| /prompts | Centre de contrôle/paramétrage des traitements ; aucun résultat de prompt mélangé à la recherche d'étude |
| * ; états introuvables | État explicite et retour adapté, liens non cassés silencieusement |

Les actions de suppression/édition existantes, partage, export, restauration, choix de sources, collage/prompts, historique et traitement manuel ne sont ni validées en l'état ni supprimées. Les opérations potentiellement destructives nécessitent les contrôles et autorisations prévus. La PWA et l'Auth réelles restent à recetter. A-03/28/29/30/32/35, intégrité, provenance et sauvegarde P01 demeurent ouverts.

## 7. Couverture des 37 entrées et 24 scénarios

Le tableau relie chaque besoin de A à une surface ou règle commune et son lot de traitement. Ce n'est pas un inventaire définitif d'écrans ni une preuve de réalisation.

| Entrées de P03-A | Prise en charge dans l'architecture / suite |
|---|---|
| B-A01, B-A02 | Accueil, accès au module et préparation ; C |
| B-A03, B-A04 | Pas de suivi en direct, hypothèse de note après séance non confirmée ; C/E |
| B-A05, B-A06 | Séance, disponibilité et contrôle ; C/E/T02–05/T09 |
| B-A07, B-A08 | Lecteur/support, original, versions ; C |
| B-A09, B-A10 | Vocabulaire et références contextuels, recherche ; C/D/T05 |
| B-A11, B-A12, B-A13 | Reprise, marques existantes et supports libres ; C/T08 |
| B-A14, B-A15, B-A16, B-A17 | Révisions, provenance et progression ; D/T07 |
| B-A18, B-A19, B-A20 | Bibliothèque, recherche et notions/occurrences ; B/C/D/T06 |
| B-A21, B-A22, B-A23, B-A24 | Patrimoine, disponibilité et exceptions ciblées D018/D019 ; C/E/T01/T09 |
| B-A25, B-A26, B-A27 | Contrôle, secours, versions et corrections ; C/E/T01/T08 |
| B-A28, B-A29, B-A30 | Hors ligne, profil et continuité multiappareil ; C/D/E/T03/T08 |
| B-A31 | Guidage facultatif depuis la même séance et reprise ; C/D |
| B-A32, B-A33 | Favoris et carnet, liens vers passages ; B/C |
| B-A34, B-A35, B-A36, B-A37 | Exports des supports/carnet et sauvegarde distincte ; C/E/T01/T06/T08 |

| Scénarios de A | Prise en charge et suite (non exécutés) |
|---|---|
| EX-01, EX-02 | Accueil, prochaine séance, nouveautés sans interruption ; C/E |
| EX-03, EX-04 | Lecteur et recherche/source avec retour ; C |
| EX-05, EX-06 | Révision et requalification de version ; C/D/E |
| EX-07, EX-08, EX-09 | Contrôle, états de disponibilité et continuité responsive ; C/E/T08 |
| EX-10, EX-11, EX-12 | Ancien cours/exports, guidage libre et aucune interaction en séance ; C/D/E |
| EX-13, EX-14 | Carnet/favoris/sources et recommandations adaptatives ; C/D |
| EX-15, EX-16, EX-17 | Publication contrôlée et exceptions, version ; E/T09 |
| EX-18, EX-19, EX-20 | Fidélité au cours et contrôle des ajouts/ambiguïtés D019 ; C/D/E |
| EX-21, EX-22, EX-23, EX-24 | Offline, progression multiappareil, exports et restauration ; C/D/E/T01/T06/T08 |

## 8. Arbitrages proposés et suite

- Q-B01 : **Précisée le 11 décembre 2026 (D022)**. Le propriétaire conserve le principe des destinations explicites mais modifie la composition : accueil central, cours et révisions à gauche, carnet et une autre destination à droite ; barre de recherche indépendante en haut à droite, hors navigation principale. M1 initial (D021) est partiellement remplacé, M2/M3 restent les alternatives historiques non retenues en tant que modèles complets. La cinquième destination (Q-B01bis), l'ordre exact dans chaque paire, les libellés, la DA et la présentation desktop restent à arbitrer. Voir § 11.
- Q-B02 : préciser la vue d'entrée de Cours/Bibliothèque : modules actifs en premier avec filtres professeur/discipline ; ou regroupement principal par discipline/professeur. Les modules existants et liens historiques restent accessibles. Aucune classification automatique de disciplines non validée.
- Q-B03 : arbitrer carnet/favoris : espace personnel commun avec deux vues (recommandation), ou accès distincts ; aucune transformation automatique des favoris en notes ou fiches.
- Q-B04 : confirmer la hiérarchie des surfaces de recherche et de vocabulaire : accès transversal et contextuel, vue de vocabulaire dédiée ou intégrée selon besoins. Préserver accès existants ; les détails de résultats, filtres et règles FR/AR en B/C.
- Q-B05 : préciser visibilité des accès secondaires (hors ligne, contrôle, sauvegarde, progression et exports), sans les ajouter systématiquement comme destinations principales. Les politiques offline, synchro, restauration, notifications, permissions et coûts ne sont pas décidées ici.

Priorité immédiate : qualifier Q-B01bis (cinquième destination de M1-R), puis reprendre Q-B02 et Q-B03–05 avec le propriétaire ; éviter de rouvrir les points déjà confirmés. P03-C/D/E non engagés. Après arbitrage, consolider le dossier B, routes fonctionnelles, tests de parcours à effectuer et critères avant de marquer B validé. D016–D020 maintenues.

## 9. État de livraison

Trois modèles, taxonomie de 18 familles d'objets, parcours mobiles/desktop et 11 tâches illustratives, comparaison qualitative, stratégie de recherche, compatibilité de toutes les routes recensées, traçabilité B-A01…37 et EX-01…24. D021 acte le choix initial M1 ; D022 remplace partiellement sa composition et conserve les destinations explicites. Statut P03-B **En cours — composition centrale actée, cinquième destination et organisation interne à arbitrer**. P03-A validé ; P03-C à F à faire. Aucun code, fichier applicatif, mockup haute fidélité, prototype, test physique, test d'accessibilité, accès aux cours privés, traitement de cours, achat ou déploiement.

## 10. Choix initial de modèle et options pour Q-B02 (historique du 11 décembre 2026)

La composition initiale décrite ci-dessous est partiellement remplacée par D022 ; voir § 11. Les options relatives à Q-B02 demeurent ouvertes.

Q-B01 : le propriétaire retient explicitement M1 — Destinations explicites. D021 passe de proposition à actée. L'analyse comparative des § 3–4 demeure la trace des alternatives étudiées avant la décision. M2 et M3 ne constituent plus des modèles concurrents à instruire par défaut ; ils peuvent rester des références ponctuelles d'ergonomie sans changer l'architecture choisie. M1 fournit les cinq destinations d'étude stables, une recherche indépendante et un accès secondaire à la supervision ; mobile et ordinateur partagent ces destinations. La présentation de navigation, son adaptation responsive et ses états en lecture seront à concevoir et recetter, notamment aux phases P05/P07/P08/P09/P12. Préserver les règles de continuité et la couverture des 37 entrées et 24 scénarios.

### Q-B02 — Vue d'entrée de Cours (propositions à arbitrer)

Tous les modèles ci-dessous préservent les mêmes professeurs, disciplines si renseignées, modules et séances. Ils ne créent pas de copie des cours ni de classement doctrinal automatique. L'arbitrage concerne seulement la vue d'entrée et les chemins principaux de consultation.

| Option | Organisation à l'ouverture de Cours | Atout / limite |
|---|---|---|
| B02-A — Modules d'abord | Modules en cours en premier ; accès à tous les modules, statuts actif/à venir/terminé et filtres professeur/discipline ; module > séance > support. | Favorise la préparation et la reprise ; pour un corpus ancien important, les filtres et regroupements devront être suffisamment clairs. |
| B02-B — Professeurs d'abord | Liste des professeurs ; professeur > modules > séances ; autres filtres et accès transversal. | Préserve naturellement la provenance de l'enseignement et l'organisation historique ; ajoute un niveau pour ouvrir un module connu, surtout avec peu de professeurs. |
| B02-C — Disciplines d'abord | Liste des disciplines renseignées ; discipline > modules, avec identification du professeur > séances ; accès aux modules non classés. | Favorise l'exploration thématique ; dépend d'une taxonomie à valider et peut rallonger le parcours de préparation. Ne pas imposer de discipline à chaque cours. |

Recommandation proposée : B02-A, avec vues/filtres alternatifs par professeur et discipline, car Q-A02 confirme notamment la préparation du prochain cours et la recherche transversale dispose déjà de sa destination indépendante. Ne pas imposer cette vue par défaut avant accord. Les options ne suppriment aucun accès de l'existant ; les intitulés, statut de module, choix des regroupements, contenu hors ligne et modes exacts de filtrage restent à préciser. Aucun test de parcours ou mesure réelle réalisé.

Prochaine qualification : Q-B02. P03-B reste en cours, Q-B03–05 et consolidation à suivre. P03-C non engagé.

## 11. Révision du modèle M1 — M1-R (D022, 11 décembre 2026)

Le propriétaire corrige explicitement la composition de navigation après son premier accord sur M1. D021 reste applicable au principe de destinations explicites et à la séparation du contrôle, mais sa liste initiale (dont Recherche en onglet) et sa disposition ne sont plus la référence active. D022 prévaut pour la composition mobile. Le modèle révisé est nommé M1-R pour la traçabilité, non comme nom de produit.

### 11.1. Exigences de navigation confirmées

- Cinq emplacements principaux : Accueil au centre, Cours et Révisions à gauche, Carnet et une cinquième destination non définie à droite.
- Barre de recherche en haut à droite, indépendante de la barre de navigation. Recherche reste une surface fonctionnelle transversale avec requête, résultats, provenance et état propres ; elle n'est plus un onglet principal.
- Centre de contrôle en arrière-plan, selon D005/D021 ; aucun nouvel onglet de supervision validé.
- L'ordre exact dans les paires de gauche et de droite, les icônes, libellés finaux, emplacement du profil, rendu de l'accueil central et adaptation desktop ne sont pas explicitement décidés. Les exemples ci-dessous sont schématiques ; aucun bouton flottant, relief, taille, couleur, animation ou style imposé.

```text
App Ilm                             [ Rechercher ]
                   Contenu

[ Cours ] [ Révisions ] [ ACCUEIL ] [ Carnet ] [ ? ]
```

Le placement Cours puis Révisions et Carnet puis ? est une proposition de lecture de gauche à droite, non un arbitrage fin. À tester sur mobile étroit, reflow, clavier et VoiceOver : recherche visible et compréhensible, champ compact/extension éventuelle sans occulter le contenu, retour au contexte, distinction recherche locale et globale. Sur ordinateur, conserver les mêmes intentions fonctionnelles et la recherche indépendante ; comparer une navigation centrale horizontale et une adaptation desktop cohérente, sans décider une barre latérale ou une disposition différente par défaut. En lecture immersive, traiter la visibilité et la récupération des accès explicitement ; aucun geste exclusif.

### 11.2. Q-B01bis — Cinquième destination à choisir

| Candidat | Utilité au regard des besoins validés | Risque / alternative |
|---|---|---|
| Vocabulaire | Accès transversal FR/AR/translittération, sens et occurrences ; préserve une fonction existante (B-A09/B-A14/B-A19, route historique /vocabulaire). Complète le Carnet (sélection personnelle) et les Révisions (activité d'apprentissage). | Ne pas réduire tout le savoir à des mots ; les termes restent accessibles par recherche et depuis les cours. |
| Connaissances / Explorer | Consultation des notions, disciplines, thèmes et liens entre cours (B-A18–20), indépendante de la sélection personnelle du carnet. | Chevauchement possible avec Recherche et Cours ; requiert une taxonomie claire, aucune classification doctrinale imposée. |
| Progression | Bilan des activités, difficultés, acquis évalués et continuité (B-A16/17/30). | Redondance possible avec Révisions ; éviter de transformer l'application en tableau de scores. |
| Calendrier / Programme | Préparation et repérage des séances (B-A02, Q-A02). | L'accueil et Cours couvrent déjà ces intentions ; ne pas créer un agenda général ni écran de suivi pendant le cours. |

Recommandation proposée : Vocabulaire, car il s'agit d'une capacité existante, distincte du carnet et utile à la consultation FR/AR ; aucune cinquième destination n'est validée par la recommandation. Il est également possible de retenir un autre espace après examen de son utilité, ou de revoir le nombre de destinations si le propriétaire le demande. Les notions et sources restent accessibles indépendamment de ce choix.

### 11.3. Conséquences sur la comparaison et la suite

Les décomptes de § 4 concernent les trois modèles historiques ; ils ne sont pas des mesures de M1-R. Sur le papier, T1 conserve quatre actions si la recherche en haut à droite ouvre directement le champ global, comme M2 ; confirmer l'accès hors accueil, la conservation de la requête et le retour depuis un lecteur. Les autres chemins de M1 restent des hypothèses tant que la cinquième destination et l'organisation interne ne sont pas fixées. Aucun nouveau total de parcours ni amélioration mesurée revendiqués. Refaire la matrice en consolidation B avec la disposition retenue, les cas sans raccourci et les routes de l'existant. Q-B04 ne doit pas redemander la position de la recherche déjà actée ; il affinera seulement ses surfaces, vocabulaire et recherche locale. Q-B02 reste ouverte et sera reprise après Q-B01bis. D016/D018/D019/D020 maintenues ; aucun code, accès privé, test réel ou déploiement.
