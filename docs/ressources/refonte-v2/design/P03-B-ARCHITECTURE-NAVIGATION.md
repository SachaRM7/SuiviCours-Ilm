# P03-B — Architecture de l'information et navigation

Date : 11 décembre 2026. Base de conception : `9f79d4846531ae72f281721fb1ce186615af218b`. P03-A validé par le propriétaire (D020) ; architecture par destinations explicites conservée, mais composition M1 initiale partiellement remplacée par M1-R (Q-B01/D022) : accueil central, cours et révisions à gauche, carnet et une destination complémentaire à droite, recherche indépendante en haut à droite. Q-B01bis : préférence conditionnelle Vocabulaire si distinct du carnet, sinon Connaissances (D023) ; Vocabulaire est la cinquième destination de référence dans le périmètre actuel (D023/D025/D026) ; la condition de remplacement par Connaissances ne s'applique qu'en cas de changement explicite de ce périmètre. Les détails des parcours restent à concevoir. P03-B reste en cours : Q-B02 actée (D024 : modules en priorité, filtres professeur et discipline) ; Q-B03 actée (D025 : deux vues Connaissances et Favoris dans Carnet) ; Q-B04 actée (D026 : recherche globale, résultats regroupés par nature de contenu) ; Q-B05 actée (D027 : accès contextuels et menu général pour la gestion transversale). P03-B validé (D028) : [référence fonctionnelle consolidée M1-R](P03-B-CONSOLIDATION.md) ; P03-C engagé. Aucun libellé final, rendu visuel, direction artistique, schéma de données, technologie ou fonctionnalité supplémentaire n'est validé. Ce document est une architecture fonctionnelle et des parcours sur papier, pas un prototype exécuté.

**Lecture de reprise :** la [consolidation M1-R](P03-B-CONSOLIDATION.md) est la référence fonctionnelle validée (D028) ; les comparaisons et propositions antérieures sont conservées comme historique. D022–D027 prévalent sur les descriptions de M1 initial et les anciens états d'arbitrage.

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
- Q-B02 : **Actée (D024, 11 décembre 2026)**. Modules en priorité à l'ouverture de Cours, filtres par professeur et discipline, sans passage obligatoire par ces regroupements. L'option B02-A est retenue ; les autres organisations principales sont conservées comme alternatives historiques. Voir § 13. Les modules et accès historiques sont préservés ; aucune classification automatique non validée.
- Q-B03 : **Actée (D025, 11 décembre 2026)**. Un espace Carnet, deux vues distinctes Connaissances et Favoris (B03-A). Collection unifiée non retenue comme organisation principale. Aucune transformation automatique des favoris en notes ou fiches ; préserver provenance et version. Voir § 14.
- Q-B04 : **Actée (D026, 11 décembre 2026)**. Recherche globale, résultats regroupés par nature de contenu (B04-A). Regroupement principalement par module/séance (B04-B) non retenu comme organisation principale, mais contexte et provenance maintenus. Accès direct et contextuel au vocabulaire conservés ; catégories précises, classement, filtres, comportement FR/AR et hors ligne à concevoir. Voir § 15.
- Q-B05 : **Actée (D027, 11 décembre 2026)**. Accès contextuels et menu général pour la gestion transversale (B05-A). Téléchargements dans Cours, PDF/graphiques auprès du support, progression dans Révisions, export dans Carnet ; menu général pour paramètres, sauvegarde et centre de contrôle, avec accès contextuel aux exceptions réellement actionnables. Gestion principalement centralisée B05-B non retenue. Voir § 16. Les politiques offline, synchro, restauration, notifications, permissions et coûts restent ouvertes.

Q-B01, Q-B01bis et Q-B02–05 sont renseignées (D022–D027). La [consolidation M1-R](P03-B-CONSOLIDATION.md) fournit la référence de synthèse, la révision des parcours et les critères de contrôle. P03-B est validé (D028), P03-C engagé ; P03-D/E non engagés. D016–D020 maintenues. Ne pas rouvrir les décisions déjà renseignées sauf changement demandé.

## 9. État de livraison

Trois modèles, taxonomie de 18 familles d'objets, parcours mobiles/desktop et 11 tâches illustratives, comparaison qualitative, stratégie de recherche, compatibilité de toutes les routes recensées, traçabilité B-A01…37 et EX-01…24. D021 acte le choix initial M1 ; D022 remplace partiellement sa composition et conserve les destinations explicites. Statut P03-B **Validé (D028)**, voir le [document de référence](P03-B-CONSOLIDATION.md). P03-A validé ; P03-C à F à faire. Aucun code, fichier applicatif, mockup haute fidélité, prototype, test physique, test d'accessibilité, accès aux cours privés, traitement de cours, achat ou déploiement.

## 10. Choix initial de modèle et options pour Q-B02 (historique du 11 décembre 2026)

La composition initiale décrite ci-dessous est partiellement remplacée par D022 ; voir § 11. Les options relatives à Q-B02 sont conservées comme historique ; B02-A a été retenue par D024 (§ 13).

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

### 11.2. Q-B01bis — Alternatives examinées avant la préférence conditionnelle D023

| Candidat | Utilité au regard des besoins validés | Risque / alternative |
|---|---|---|
| Vocabulaire | Accès transversal FR/AR/translittération, sens et occurrences ; préserve une fonction existante (B-A09/B-A14/B-A19, route historique /vocabulaire). Complète le Carnet (sélection personnelle) et les Révisions (activité d'apprentissage). | Ne pas réduire tout le savoir à des mots ; les termes restent accessibles par recherche et depuis les cours. |
| Connaissances / Explorer | Consultation des notions, disciplines, thèmes et liens entre cours (B-A18–20), indépendante de la sélection personnelle du carnet. | Chevauchement possible avec Recherche et Cours ; requiert une taxonomie claire, aucune classification doctrinale imposée. |
| Progression | Bilan des activités, difficultés, acquis évalués et continuité (B-A16/17/30). | Redondance possible avec Révisions ; éviter de transformer l'application en tableau de scores. |
| Calendrier / Programme | Préparation et repérage des séances (B-A02, Q-A02). | L'accueil et Cours couvrent déjà ces intentions ; ne pas créer un agenda général ni écran de suivi pendant le cours. |

Recommandation proposée : Vocabulaire, car il s'agit d'une capacité existante, distincte du carnet et utile à la consultation FR/AR ; aucune cinquième destination n'est validée par la recommandation. Il est également possible de retenir un autre espace après examen de son utilité, ou de revoir le nombre de destinations si le propriétaire le demande. Les notions et sources restent accessibles indépendamment de ce choix.

### 11.3. Conséquences sur la comparaison et la suite

Les décomptes de § 4 concernent les trois modèles historiques ; ils ne sont pas des mesures de M1-R. Sur le papier, T1 conserve quatre actions si la recherche en haut à droite ouvre directement le champ global, comme M2 ; confirmer l'accès hors accueil, la conservation de la requête et le retour depuis un lecteur. Les autres chemins de M1 restent des hypothèses tant que la cinquième destination et l'organisation interne ne sont pas fixées. Aucun nouveau total de parcours ni amélioration mesurée revendiqués. Refaire la matrice en consolidation B avec la disposition retenue, les cas sans raccourci et les routes de l'existant. Q-B04 ne doit pas redemander la position de la recherche déjà actée ; il affinera seulement ses surfaces, vocabulaire et recherche locale. Q-B02 reste ouverte et sera reprise après Q-B01bis. D016/D018/D019/D020 maintenues ; aucun code, accès privé, test réel ou déploiement.

## 12. Vérification ciblée de la recherche et préférence conditionnelle Q-B01bis (11 décembre 2026)

### 12.1. Justification des patterns : contrôle documentaire complémentaire

À la demande du propriétaire, vérification ciblée du fondement de la recommandation M1 initiale. Il convient de distinguer **l'onglet qui ouvre une destination de recherche**, **le bouton de recherche** et **le champ de saisie** : le modèle M1 initial proposait le premier, pas un champ de texte à l'intérieur de la barre d'onglets. Les modèles M2 et M1-R prévoient un accès indépendant en haut ; D022 reste actée. La source P02-B renvoyait déjà aux guides Apple Searching/Search fields, P02-A aux mécanismes de navigation et Quick Find. Le transfert proposé dans P03-B ne reliait toutefois pas suffisamment son choix de placement à des exemples effectivement documentés ; la comparaison de longueurs de parcours était à elle seule insuffisante pour recommander M1 plutôt que M2.

Sources consultées le 11 décembre 2026 ; dates de reconnaissance et de comportement à distinguer :

| ID | Source / preuve | Ce qu'elle établit et limite |
|---|---|---|
| B-S01 | Apple [HIG Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields?changes=_1), mise à jour 8 juin 2026 ; [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars?changes=_5), [Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars?changes=la) | iOS prévoit l'onglet de recherche standard (destination de découverte), l'accès de recherche sous forme de bouton déclenchant la saisie, une recherche en barre d'outils supérieure ou inférieure et une recherche inline. La barre d'onglets sert en principe à la navigation ; choix de placement selon le contenu et l'usage, pas règle universelle imposant un onglet. Apple souligne l'accessibilité du bas d'écran et documente les cas où le haut est pertinent ; un placement en haut ne dispense pas de tester l'ergonomie tactile. |
| B-S02 | Apple [Design intuitive search experiences, WWDC26](https://developer.apple.com/videos/play/wwdc2026/292/), transcription, placement vers 2:52, apps à onglets vers 5:17 | Apple TV illustre une destination d'exploration, Phone un déclenchement rapide, Music une recherche globale et locale distincte. Le choix dépend de l'intention et du périmètre. Transcription consultée, vidéo non visionnée. |
| B-S03 | Kitchen Stories, [App Store (reconnaissance Apple Design Award)](https://apps.apple.com/us/app/kitchen-stories-easy-recipes/id771068291), [liste de prix éditeur (2017)](https://www.kitchenstories.com/en/stories/press-area), [FAQ éditeur 2024](https://www.kitchenstories.com/en/stories/faq-all-your-kitchen-stories-plus-questions-answered) | Le guide explique l'accès à une page Recherche via un onglet dans la barre de navigation. Exemple documenté d'un produit récompensé ; le prix de 2017 ne prouve pas que le placement documenté en 2024 a motivé la récompense ni qu'il est inchangé en 2026. La FAQ est une preuve textuelle, pas une manipulation. |
| B-S04 | Robinhood, [annonce du prix 8 juin 2015](https://robinhood.com/newsroom/apple-celebrates-robinhoods-design/), [annonce navigation 2018](https://robinhood.com/newsroom/a-new-way-to-navigate-robinhood/) | L'éditeur décrit une barre inférieure donnant accès à la page de recherche après élargissement de son offre. Reconnaissance antérieure à cette évolution ; aucun constat de supériorité du pattern ni observation de sa version actuelle. |
| B-S05 | Apple [guide Books iPhone iOS 27](https://support.apple.com/guide/iphone/read-books-iphc1af7c57/27/ios/27), déjà cité dans P02-B | La description officielle de la capture d'accueil énumère cinq onglets dont Search. Référence éditoriale pertinente, pas un lauréat tiers d'un Design Award. Elle comprend des usages de découverte/acquisition de livres différents du corpus personnel App Ilm. |
| B-S06 | Things 3, [fonctions et Quick Find](https://culturedcode.com/things/features/), [App Store, reconnaissance](https://apps.apple.com/us/app/things-3-for-ipad/id904244226), [guide Quick Find](https://culturedcode.com/things/support/articles/2803584/) déjà référencé en P02 | Contrepoint : outil transversal de recherche/navigation et saisie rapide au clavier ou via l'interface, pas besoin de dédier un onglet à la recherche. Référence de la catégorie patrimoine personnel et tâches. Aucun test direct. |

Une présentation de Stanford [Usability Testing, 8 novembre 2023, p. 3](https://hci.stanford.edu/courses/cs147/2023/au/lectures/14-usability-testing.pdf#page=3) a également été repérée ; le service de capture PDF n'a pas permis de consulter visuellement la page. Ne pas compter cette capture comme inspectée ni fonder la conclusion sur elle : la FAQ Kitchen Stories suffit à établir le comportement documenté. Aucun essai d'application ni test physique dans cette passe.

### 12.2. Transfert raisonné vers App Ilm

Le placement indépendant de D022 est maintenu. La recherche d'App Ilm sert surtout à retrouver ponctuellement une notion, un passage ou un cours dans le patrimoine personnel (Q-A02), avec éventuellement suggestions ou historique, sans nécessité d'une surface commerciale de découverte. Le modèle M1-R préserve une destination supplémentaire d'étude et une navigation symétrique avec accueil central. Une recherche indépendante peut donner un accès théorique aussi direct qu'un onglet ; la différence reste la découvrabilité, l'ergonomie à une main, la persistance de la requête, le retour au passage et la place disponible pour les autres destinations. Ne pas conclure que les recherches en onglets sont intrinsèquement mauvaises, ni que les applications récompensées prouvent la supériorité d'une disposition. Le placement supérieur droit est un choix produit acté, non une ergonomie déjà démontrée. Prévoir essais à tailles mobiles et sur ordinateur, zoom, clavier, lecteur d'écran, saisie FR/AR, retour au contexte et absence de confusion recherche globale/locale. Les décomptes de § 4 restent historiques et théoriques ; à réviser à la consolidation.

Règle de méthode : pour les arbitrages UI/UX structurants, relier la proposition à des sources précises et à leur comportement documenté, comparer au moins une alternative réellement plausible, expliquer le transfert et ses limites au regard des besoins d'App Ilm ; distinguer explicitement guideline, documentation, capture, interaction observée et test. Si les preuves sont insuffisantes, annoncer l'hypothèse et le contrôle futur au lieu de recommander sur une seule intuition ou un décompte théorique. Les distinctions de preuve de P02 restent applicables. Voir [04-DESIGN-UX.md](../04-DESIGN-UX.md).

### 12.3. Q-B01bis — Choix conditionnel D023 et distinction des espaces

Réponse du propriétaire : Vocabulaire si ce dernier n'est pas déjà inclus dans le Carnet, sinon Connaissances. Respecter ce choix conditionnel sans le transformer en validation d'une taxonomie ou d'une fusion des espaces.

La cartographie actuelle distingue B-A09 (termes, sens, occurrences), B-A32 (favoris) et B-A33 (carnet personnel). Le carnet ne constitue pas à ce stade le dictionnaire exhaustif des termes de tous les cours ; le vocabulaire est une capacité historique distincte. Par conséquent, **Vocabulaire est la cinquième destination de travail dans M1-R**, conformément à la condition exprimée, avec vérification de la non-redondance en Q-B03/Q-B04. Si le propriétaire décide ultérieurement d'intégrer l'intégralité du lexique au carnet, la préférence de remplacement est Connaissances ; son périmètre devra alors être précisé, sans dupliquer Cours et Recherche.

| Espace | Rôle proposé | Frontière |
|---|---|---|
| Vocabulaire | Lexique de l'ensemble des cours : arabe, translittération, sens, variantes et occurrences liées aux passages ; maintenir la vue historique et les accès contextuels. | Pas uniquement les termes sauvegardés par l'étudiant. Distinguer les sens et préserver la provenance ; modes de mémorisation en Révisions. |
| Carnet | Connaissances et passages que l'étudiant souhaite conserver personnellement, dont favoris selon futur arbitrage Q-B03 ; export. | Peut contenir un lien vers un terme sélectionné sans dupliquer le lexique global. Le mécanisme de sélection et les vues restent proposés ; aucun classement forcé ou alimentation automatique décidés. |
| Recherche | Accès transversal ponctuel à tous les objets d'étude admissibles, dont le lexique et le carnet. | Ne crée aucun nouvel exemplaire de ces objets. |
| Connaissances | Alternative conditionnelle : exploration des notions, thèmes et liens entre cours, distincte du carnet personnel. | Pas de deuxième dictionnaire ni de graphe arbitraire ; taxonomie à valider si cette alternative devient active. |

Disposition fonctionnelle de travail, non maquette : [Cours] [Révisions] [Accueil] [Carnet] [Vocabulaire]. L'ordre précis dans les paires reste ouvert ; recherche en haut à droite et contrôle secondaire actés D022. Aucun nouvel écran, technique ni DA choisi. Prochaine qualification Q-B02 ; Q-B03 et Q-B04 doivent confirmer la frontière entre les deux espaces avant clôture de P03-B. D016/D018/D019/D020/D022 maintenues.

## 13. Q-B02 — Modules en priorité (D024, 11 décembre 2026)

Le propriétaire choisit explicitement d'afficher les modules en priorité, avec filtres par professeur et discipline. Cette décision porte sur le mode d'entrée de l'espace Cours, pas sur la mise en page, les libellés, un nouvel écran de gestion ou une taxonomie technique.

- Chemin principal : Cours → module → séance → support ou étude guidée facultative. Pas de sélection obligatoire d'un professeur ou d'une discipline avant d'accéder au module.
- Présenter les modules en cours au premier plan, conformément à l'option B02-A ; préserver l'accès aux modules terminés et à venir. Leur regroupement, tri et éventuelle distinction visuelle restent à préciser en P03-C.
- Les filtres professeur et discipline s'appliquent au même corpus, sans dupliquer les modules ni modifier leur identité. Conserver les modules sans discipline renseignée et prévoir remise à zéro, aucun résultat, chargement/erreur, retour avec filtres conservés. Le cumul exact des filtres, leur présentation et leur persistance sont des hypothèses à concevoir et tester ; ne pas imposer de nouveaux classements.
- Montrer le contexte pédagogique et la provenance du module ; les professeurs et disciplines restent consultables comme métadonnées et dimensions de filtre. Les chemins secondaires et liens existants restent accessibles. Aucun mode interchangeable par onglet supplémentaire n'est acté (option D proposée dans l'échange, non retenue).

Justification du transfert : P03-A Q-A02 confirme la préparation des prochains cours ; B-A02/B-A18 exigent un accès simple aux modules. Les références déjà documentées P02-A A-R05 (Things, [Today/Upcoming/Anytime/Someday](https://culturedcode.com/things/support/articles/4001304/), consultation du 11 décembre 2026) illustrent la séparation entre contenu pertinent maintenant et futur ; P02-B B-R03 (Readwise Reader, [organisation](https://docs.readwise.io/reader/docs/organizing-content) et [vues filtrées](https://docs.readwise.io/reader/guides/filtering/default-views), même date de consultation consignée dans P02) illustre la consultation de vues filtrées d'une bibliothèque. Ces références éclairent les mécanismes de priorisation et de filtrage, pas une preuve d'optimalité d'une bibliothèque de sciences religieuses. Les alternatives B02-B/C ajoutent un niveau préalable pour le module connu ; elles peuvent faciliter un corpus spécialisé mais ne sont pas la vue par défaut choisie. Aucun nouveau benchmark ni test de parcours exécuté.

### Q-B03 — Articulation du carnet et des favoris (comparaison historique ; choix B03-A acté D025, voir § 14)

La frontière de travail D023 reste celle d'un lexique global (Vocabulaire) distinct du recueil personnel (Carnet), avec possibilité de relier un terme sélectionné sans dupliquer le lexique. Le propriétaire a accueilli favorablement cette distinction dans l'échange précédent ; les modalités d'organisation restent à arbitrer. Q-A04 confirme les favoris de passages et le carnet personnel, sans décider que chaque favori devient une entrée du carnet.

| Option | Organisation | Atout / limite |
|---|---|---|
| B03-A — Un espace Carnet, deux vues | Accès « Connaissances » et « Favoris » au sein de Carnet. Un passage enregistré rejoint les favoris ; un ajout au recueil personnel est distinct et facultatif. Un même passage peut être lié dans les deux sans copie. | Sépare la capture rapide de la capitalisation choisie ; deux vues à rendre simples et visibles, sans double saisie. |
| B03-B — Un recueil unifié | Favoris et connaissances personnelles dans une liste commune, avec type et filtres ; un favori peut être retrouvé directement. | Moins de navigation interne ; risque de mélanger marque de lecture, connaissance et éventuelle note. |

Recommandation proposée B03-A : Q-A04/B-A32/B-A33 distinguent la sauvegarde rapide d'un passage et la constitution d'un recueil. P02-B B-R03 (Readwise Reader, [organisation](https://docs.readwise.io/reader/docs/organizing-content)) documente des extraits et notes contextualisés, B-R05 (Zotero, [lecteur PDF et notes](https://www.zotero.org/support/pdf_reader), documentation mise à jour le 05/05/2026 selon P02) documente des annotations liées au contexte source. Ces références étayent la séparation des types et le retour à l'origine ; elles ne démontrent pas que deux vues sont le meilleur choix pour App Ilm. Le choix reste au propriétaire ; comparer capture immédiate, retrouvabilité, nombre de gestes, suppression non destructive, retour au passage/version et export. Aucune note libre, synthèse automatique ou création d'une fiche à partir d'un favori n'est imposée. D023 reste conditionnelle au périmètre du carnet ; Q-B04 précisera les accès au vocabulaire.

D016/D018/D019/D020/D022 maintenues. Q-B03 est qualifiée par D025 ; Q-B04–05 et consolidation à suivre. P03-C non engagé. Aucun code, accès privé, test ni déploiement.

## 14. Q-B03 — Carnet à deux vues (D025, 11 décembre 2026)

Le propriétaire retient explicitement un espace Carnet avec deux vues distinctes : Connaissances et Favoris. B03-A est retenue ; B03-B (recueil unifié) est conservée comme alternative historique non retenue pour l'organisation principale. Ce choix porte sur l'architecture fonctionnelle, non sur la mise en page, la hiérarchie des onglets internes, un schéma de données ou une taxonomie définitive.

| Vue | Intention | Règles à préserver |
|---|---|---|
| Connaissances | Constituer et retrouver le recueil personnel | Les connaissances conservées restent distinctes du lexique automatique global et de la parole source ; conserver liens et provenance, version, possibilité d'export. Le classement, l'ajout manuel/assisté et la forme des entrées restent à concevoir. |
| Favoris | Sauvegarder rapidement et retrouver un passage | Enregistrement et retrait non destructifs, ancre et document/version d'origine ; ne pas assimiler un favori à une acquisition pédagogique ni créer automatiquement une fiche de connaissances. |

La liaison facultative d'un passage à une connaissance sans duplication de son texte est la base de conception proposée. Préciser en P03-C les actions d'ajout, de retrait, de classement, de recherche locale, les cas où le passage source est modifié, obsolète ou inaccessible, et le périmètre de l'export. Ne pas imposer un classement préalable à l'enregistrement d'un favori. Le lexique de tous les cours reste dans Vocabulaire (D023) ; il n'est pas absorbé dans Carnet par D025. Une sélection personnelle d'un terme peut renvoyer à l'entrée de lexique, sans créer un autre dictionnaire. Le choix conditionnel Connaissances à la place de Vocabulaire ne s'applique que si le périmètre du carnet change ultérieurement pour intégrer le lexique global. Ne pas rouvrir ce choix par défaut.

Justification du transfert : P03-A Q-A04/B-A32/B-A33 distinguent sauvegarde ponctuelle et constitution du recueil ; Q-A07 confirme son export. Les mécanismes de collections et annotations liés à la source déjà documentés dans P02-B (Readwise B-R03, Quran.com B-R04, Zotero B-R05) éclairent la séparation des intentions et la provenance, sans établir la supériorité mesurée de deux vues. Comparer à l'alternative B03-B, qui réduit les changements de vue mais peut mélanger les intentions. Le choix du propriétaire prévaut. EX-13 et EX-23 : vérifier ajout/retrait, retrouvabilité, retour exact au passage/version, distinction des contenus personnels et des enseignements, export cohérent. Aucun test utilisateur ni observation nouvelle.

### Préparation de Q-B04 — Recherche transversale et accès au vocabulaire (comparaison historique ; B04-A actée D026, voir § 15)

D022 fixe déjà la recherche indépendante en haut à droite ; D023/D025 maintiennent Vocabulaire comme destination distincte du recueil personnel. Ne pas demander une nouvelle validation de ces placements. Q-B04 précise comment retrouver un objet d'étude sans connaître son module, notamment le classement des résultats, les périmètres et les liens vers l'origine ; aucune décision d'algorithme ou d'index.

Deux organisations plausibles de résultats à comparer :
- B04-A — Recherche globale, résultats regroupés par nature (notions/passages, cours et supports, vocabulaire, références, éléments personnels). Chaque résultat indique son contexte et renvoie à la source. Regroupement des occurrences d'un même cours pour éviter les répétitions. Filtres de périmètre facultatifs ; pas de saisie de filtre préalable.
- B04-B — Recherche globale, résultats organisés d'abord par module/séance, avec extraits et objets associés, et accès séparé aux termes et au carnet. La provenance est immédiatement structurée, mais retrouver une notion transversale peut demander d'ouvrir plusieurs groupes.

B04-A est proposée pour Q-A02 (recherche ponctuelle de connaissances), B-A18/19 et D025 ; le retour au cours doit être aussi direct que dans B04-B. Le regroupement, l'ordre exact des catégories et les filtres restent à concevoir. Le vocabulaire conserve une consultation directe de ses entrées FR/AR/translittération, ainsi que l'accès contextuel depuis les passages et les résultats de recherche. Pas de second lexique, pas de fusion des termes par simple normalisation. Références documentaires P02-B § 4 : Readwise Reader (recherche globale et locale, [guide](https://docs.readwise.io/reader/docs/faqs/searching)), Things (Quick Find), Obsidian (Quick switcher), Apple HIG Searching/Search fields ; comparaison et limites déjà consignées. Les exemples éclairent le périmètre et l'accès, pas une preuve d'optimalité d'un regroupement précis. D018/D019 : seuls les objets admissibles sont proposés comme contenus d'étude ; ne pas déclasser les enseignements clairs sans référence externe, ne pas mélanger le prompt technique aux connaissances. Vérifier EX-04/13/18/19/21, retour de requête et filtres, variantes FR/AR, contexte, résultats vides/erreur/hors ligne et usages à une main. Aucun nouveau benchmark externe ou test exécuté.

Q-B04 est qualifiée par D026 ; Q-B05 et consolidation à suivre. P03-C non engagé. D016/D018/D019/D020/D022–D025 maintenues. Aucun code, accès privé, test ni déploiement.

## 15. Q-B04 — Recherche globale par nature de contenu (D026, 11 décembre 2026)

Le propriétaire retient explicitement la recherche globale avec des résultats regroupés par nature de contenu. B04-A devient la référence fonctionnelle. B04-B (regroupement principalement par module/séance) reste une alternative historique, non retenue comme présentation principale. Les choix D022 (recherche indépendante en haut à droite) et D023/D025 (Vocabulaire distinct de Carnet) sont maintenus ; aucune réouverture de la composition de navigation.

Familles de résultats proposées dans B04-A, sans arrêter leur nombre, leurs libellés, leur ordre ni leurs composants :
- Notions et passages : extraits intelligibles et attribution, lien vers le passage et sa version ; occurrences regroupables par cours au sein de la famille.
- Cours et supports : accès au module, à la séance, à la fiche, au document ou au support visuel correspondant.
- Vocabulaire : termes arabes, translittérations, sens, variantes et occurrences contextualisées ; lien vers l'entrée du lexique existant ou sa future vue V2.
- Sources religieuses : références et passages associés, statut et provenance distincts de l'enseignement.
- Carnet et favoris : éléments personnels accessibles selon leurs droits, nature indiquée, retour à l'origine.

La recherche n'exige pas de connaître à l'avance le professeur, la discipline, le module ni la nature du résultat. Filtres de périmètre facultatifs et recherche locale distincte restent la base proposée. Éviter la répétition de résultats identiques issus de plusieurs artefacts de la même séance sans masquer des occurrences réellement distinctes. Ne pas imposer de catégorie vide, de classement statique, de type de moteur ni d'enrichissement IA à ce stade. Le contexte pédagogique demeure visible ; une notion ne devient pas un article doctrinal détaché des enseignements. D018/D019 : ne pas exposer les enrichissements non admissibles comme faits ; ne pas écarter un enseignement fidèlement restitué pour seule absence de référence externe. Préserver les données de l'index et l'accès aux sources originales, sans indexer prompts/journaux techniques dans la recherche d'étude. Aucune recherche documentaire extérieure en temps réel n'est impliquée par ce choix.

Exigences déjà documentées P02-B/P03-A : recherche FR/AR/translittération, normalisation réservée à l'index, formes exactes et variantes connues, distinction d'homonymes et sens, résultats localement disponibles clairement distingués d'une recherche exhaustive du corpus. Règles de classement, extraits, déduplication, filtres, périmètre local, volumes et indexation à instruire et tester ; ne pas annoncer un moteur fonctionnel.

Fondement du transfert : Q-A02 confirme l'intention de retrouver une connaissance indépendamment de son cours, B-A18/19 et Q-A04/B-A10/32/33 exigent contexte, sources et recueil personnel. La recherche P02-B § 4 documente Readwise Reader, [recherche globale/locale](https://docs.readwise.io/reader/docs/faqs/searching), Things [Quick Find](https://culturedcode.com/things/support/articles/2803584/), Obsidian Quick switcher et Apple HIG Searching/Search fields ; ces références éclairent les périmètres et les accès. Elles ne prouvent pas la supériorité mesurée du regroupement par nature. Comparaison B04-B : davantage de contexte au premier niveau, mais besoin de parcourir les groupes de séances ; B04-A : accès direct aux catégories d'objets, avec risque de résultats décontextualisés ou répétés si le lien vers le cours est insuffisant. Tests à prévoir EX-04/13/18/19/21 et recherche FR/AR, retour au passage et restauration requête/filtres, absence de résultat vs panne, contenu local vs corpus distant. Aucun nouveau benchmark externe ni test exécuté.

### Préparation de Q-B05 — Accès secondaires (comparaison historique ; B05-A actée D027, voir § 16)

Les cinq destinations et la recherche indépendante sont déjà fixées dans la base M1-R. Q-B05 n'a pas pour objet de créer un onglet de gestion supplémentaire ni de redemander les besoins Q-A07. Il reste à décider où les actions secondaires sont accessibles sans surcharger l'étude. Deux modèles plausibles :
- B05-A — Accès contextuels et point de gestion stable : téléchargements/hors ligne depuis Cours (et gestion globale accessible via le menu général), PDF depuis le cours/la fiche, graphique depuis son support, export depuis Carnet ; progression et historique d'étude depuis Révisions, avec reprise/synthèse utile en Accueil ; paramètres, sauvegarde/restauration et centre de contrôle depuis un menu général clairement accessible hors navigation basse. Une exception réellement actionnable dispose aussi d'un lien contextualisé vers son détail, conformément à D018/D019.
- B05-B — Gestion principalement centralisée : menu général regroupant téléchargements, exports, progression détaillée, sauvegarde, paramètres et contrôle ; conserver les liens indispensables vers les objets d'étude et exceptions. Réduit la dispersion mais risque d'imposer un détour administratif pour exporter, retrouver un téléchargement ou consulter sa progression.

Recommandation proposée B05-A : placer les actions auprès de leur objet et offrir un point stable de gestion pour les opérations transversales. Les fonctions de sauvegarde/restauration restent distinctes des exports de consultation et soumises aux contrôles T01/D016 ; aucune opération sensible ne doit être réalisée par simple ouverture du menu. Les trois niveaux d'information de P02-D § 5 (étude, détail contextuel, centre de contrôle) répondent à D005/D018/D019. P02-D D-R07 [Dropbox, état de synchronisation](https://help.dropbox.com/sync/check-sync-status) documente la distinction de disponibilité locale, état et détail ; D-R05 Linear [Automations](https://linear.app/docs/automations) et D-R08 [n8n, historique des exécutions](https://docs.n8n.io/workflows/executions/all-executions/) documentent la supervision distincte, non des interfaces à copier. P02-A A-R05 [Things, Today/Upcoming/Anytime/Someday](https://culturedcode.com/things/support/articles/4001304/) éclaire la séparation entre reprise quotidienne et autres vues. Sources antérieurement consultées en P02, aucune nouvelle observation ou mesure. Le placement précis du menu général, les icônes, les raccourcis, la politique de notification, le comportement hors ligne et la synchronisation restent à concevoir. Vérifier EX-07/08/21–24, l'accès aux actions depuis un lecteur sans perdre sa place, la distinction téléchargement/ export/sauvegarde, les états privés et erreurs, et l'accès clavier/VoiceOver. Choix B05-A ultérieurement acté par D027.

Q-B05 qualifiée par D027 ; consolidation P03-B livrée pour validation (D028). P03-C à F non engagés. Aucun code, accès privé, test ni déploiement.

## 16. Q-B05 — Accès contextuels et gestion transversale (D027, 11 décembre 2026)

Le propriétaire retient explicitement B05-A. B05-B est conservée comme alternative historique, non retenue comme organisation principale. Réaliser les actions au niveau des objets concernés ; offrir un accès général stable pour les opérations transversales. Aucun onglet de gestion supplémentaire ni placement exact du menu validé. Les raccourcis ne créent ni copies de données ni chemins concurrents aux effets différents.

| Action | Surface principale | Accès complémentaire et limite |
|---|---|---|
| Consulter/télécharger hors ligne | Cours, module ou séance ; vue des contenus locaux | Gestion transversale des téléchargements par menu général ; politique de stockage/éviction, volumes, confidentialité et révocation à préciser. |
| Export PDF | Cours ou fiche concernée | Export de consultation ; format, version et rendu FR/AR à contrôler. |
| Télécharger un graphique | Support graphique concerné | Fichier/version réel ; formats à instruire, aucune génération payante déclenchée par défaut. |
| Suivre sa progression | Révisions et historique d'étude | Reprise/synthèse utile en Accueil ; indicateurs en D/T07. |
| Exporter le carnet | Carnet | Respect des vues et du périmètre choisi ; format et droits à préciser. |
| Sauvegarder/restaurer | Menu général | Fonction distincte de l'export ; T01/D016, intégrité, autorisations et restauration isolée avant migration. |
| Paramètres et permissions | Menu général | Aucun droit nouveau attribué ; déconnexion et persistance privées à préserver. |
| Superviser Dot/imports/générations/reprises | Centre de contrôle par menu général | Détail contextualisé si pertinent ; coûts, droits, versions et reprises à concevoir. |
| Traiter une exception actionnable | Lien contextuel depuis l'objet ou l'alerte légitime | Même détail depuis contrôle ; D018/D019, aucune sollicitation pour simple absence de référence externe. |

D027 confirme les accès, pas les politiques techniques, notifications, permissions ni automatisations. La comparaison et les références du § 15 (P02-D, Dropbox, Linear, n8n ; P02-A Things) éclairent la séparation des niveaux d'information ; P02-B Apple Books documente les outils contextuels du lecteur. Aucune nouvelle observation ou mesure. Contrôler l'accès à l'action sans détour administratif, la reprise de lecture, la retrouvabilité des opérations rares, la distinction cache/export/sauvegarde, les exceptions et la confidentialité. EX-07/08/21–24 à recetter aux jalons prévus. Voir [consolidation P03-B](P03-B-CONSOLIDATION.md). D028 est proposée, non actée. Aucun code ni déploiement.

## 17. Clôture de P03-B

11 décembre 2026 : accord explicite du propriétaire sur P03-B et la consolidation M1-R (D028), engagement P03-C. Les formulations antérieures de proposition, de livraison et d'attente de validation sont historiques. La [référence consolidée validée](P03-B-CONSOLIDATION.md) prévaut et le [plan P03-C](P03-C-PLAN.md) organise la suite. Aucun changement de code ni test supplémentaire.
