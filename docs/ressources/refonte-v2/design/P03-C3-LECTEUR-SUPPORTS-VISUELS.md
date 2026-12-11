# P03-C.3 — Lecteur éditorial, français/arabe et supports visuels

11 décembre 2026. **Livré pour consolidation P03-C — L1 retenu (D031, Q-C03).** D028 valide M1-R ; D029 retient H2 ; D030 retient S1. [Plan P03-C](P03-C-PLAN.md), [C.1](P03-C1-ACCUEIL-REPRISE.md), [C.2](P03-C2-MODULES-SEANCES.md). Ce document propose des contrats de parcours et d'interaction, non un design system, une direction artistique, une spécification de renderer ou un composant implémenté. Exemples fictifs sans contenu privé.

## 1. Objectif et dépendances

Rendre le contenu significatif immédiatement lisible lorsqu'un support est ouvert, qu'il s'agisse de lecture longue, de reprise rapide, d'un passage trouvé par recherche, d'une fiche ou d'un support visuel. Le sommaire éditorial S1 sélectionne le support ; le lecteur n'est pas un deuxième sommaire obligatoire. Préserver la provenance et le retour exact au passage/version, la lisibilité français/arabe, les gestes natifs, l'accès aux sources et le téléchargement. Aucun besoin d'étude en direct du cours ni parcours guidé imposé. Pas de nouvel onglet global ni réouverture des décisions M1-R.

Besoins principaux B-A07/08/09/10/11/12/13/20/27/28/30/32/34/35 ; lien C.4 pour carnet et approfondissement, C.5 pour reprise multiappareil et exports, D pour apprentissage actif, E pour exceptions et contrôle. EX-03/04/06/08/09/10/11/13/18–23. Sources : [P03-A](P03-A-BESOINS-USAGES.md), [M1-R validé](P03-B-CONSOLIDATION.md) § 2, [audit P01](../audit/P01-A-PARCOURS-UX.md), [clôture P01](../audit/P01-BC-CLOTURE.md), [règles UI/UX](../04-DESIGN-UX.md). D010/D016/D018/D019/D024–D030 maintenues.

## 2. Références et limites

Relecture ciblée du corpus [P02-B](P02-B-LECTURE-BIBLIOTHEQUE.md) § 2–5, [P02-D](P02-D-MOTION-SUPERVISION.md), [P02-C](P02-C-APPRENTISSAGE-MEMORISATION.md) § 7–8, le 11 décembre 2026. Les pages externes, captures et transcriptions ont été étudiées dans P02 selon les niveaux de preuve consignés ; aucune nouvelle consultation externe, manipulation, capture, exécution de démonstration ni mesure dans cette passe. Ne pas présenter ces transferts comme une copie des versions actuelles ni une preuve d'optimalité.

| Référence (ID P02) | Mécanisme documenté | Transfert proposé et limite |
|---|---|---|
| Apple Books B-R01/D-R04, [guide iPhone](https://support.apple.com/guide/iphone/read-books-iphc1af7c57/ios) | Réglages typographiques et de défilement, sommaire et recherche dans le livre, menus contextuels, reprise ; capture publique des réglages dans P02. | Texte en priorité et commandes à la demande ; ne pas imposer pagination ou effet page cornée à un long document, ni reproduire APIs natives. |
| Kobo B-R02, [Reading Menu](https://help.kobo.com/hc/en-us/articles/360020494854-About-the-Kobo-eReader-Reading-Menu) | Le toucher dans le centre révèle les contrôles de lecture ; retour à une page précédente. | Mode immersif et restauration de contexte ; ne pas réserver la découverte des commandes à un geste, ni copier les réglages matériels e-ink. |
| Readwise Reader B-R03, [documentation](https://docs.readwise.io/reader), [recherche](https://docs.readwise.io/reader/docs/faqs/searching) | Recherche dans un document, extraits et annotations, contexte de lecture, capture historique de la bibliothèque et du carnet. | Outils de lecture proches du passage et recherche locale distincte. Ne pas importer service, taxonomie ou interface dense. |
| Quran.com B-R04, [Study Mode 22/01/2026](https://quran.com/en/product-updates/new-study-mode-on-quran-com), [Pin & Compare 16/01/2026](https://quran.com/fr/product-updates/new-pin-and-compare-verses) | Approfondissement contextuel, choix de vue et comparaison de passages ; capture officielle. | Accéder aux références et termes sans perdre le passage ; cours ≠ mushaf, aucun transfert de contenu ni validation religieuse externe présumée. |
| Zotero B-R05, [lecteur PDF](https://www.zotero.org/support/pdf_reader), documentation mise à jour 05/05/2026 selon P02 | Extraits et annotations liés au contexte d'origine, retour à la source. | Favori/ancre/version et provenance ; pas d'interface bibliographique imposée, aucune localisation inventée. |
| LiquidText B-R07, [fonctions](https://www.liquidtext.net/features), capture tierce examinée en P02 | Lecture, extraits liés et espaces de travail parallèles. | Sur ordinateur, détail ou comparaison en panneau si pertinent ; sur mobile, alternative compacte sans créer de tableau blanc obligatoire. |
| Apple [HIG Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures), [Motion](https://developer.apple.com/design/human-interface-guidelines/motion?changes=l_9_3) ; D-M01 [Designing Fluid Interfaces, WWDC 2018](https://developer.apple.com/videos/play/wwdc2018/803/), transcription 9:43–14:39 | Gestes locaux, manipulation continue, interruption, alternatives aux gestes. | Conserver scroll et zoom natifs, interactions interrompables, alternatives clavier/boutons. Pas de copie de moteur UIKit ni promesse de fluidité déjà atteinte. |
| P02-B § 5, [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Arabic & Persian Layout Requirements, projet éditorial](https://w3c.github.io/alreq/index.html), [direction HTML](https://www.w3.org/International/questions/qa-html-dir.en) | Reflow, agrandissement du texte, focus, contraste, direction et lisibilité de l'arabe. | Exigences de recette proposées, non conformité mesurée ; vérifier statut et version des références lors de recette technique. |

Constats P01 : A-03 (annulation globale de gestes horizontaux et zoom restreint), A-28 (titre/retour se recouvrent, lecture rejetée hors du premier écran), A-29 (bidi, langue et accessibilité partiellement reproduits), A-30 (paramètres perdus après Auth), A-32 (hors ligne). Les futures solutions doivent remédier à ces défauts, pas les déclarer résolus à partir de schémas. P01 a aussi établi les accès à la lecture Markdown, images, impression, exports, versions, restauration et marques à revoir ; préserver leurs usages, corriger les défauts d'intégrité aux jalons D016.

## 3. Contrat commun du lecteur

### 3.1. Hiérarchie de l'information

- Ouverture d'un support : titre/contexte succinct et contenu immédiatement visible. Une longue introduction, une liste de types de documents, des métriques ou des opérations de production ne doivent pas précéder systématiquement le texte. Le retour explicite au point d'entrée doit rester disponible, sans forcer le retour au sommaire S1 si le lecteur a été ouvert depuis la recherche, un favori ou la reprise.
- Distinguer identité du support et sommaire du document (sections et ancres), ainsi que sommaire de séance S1 (autres supports). Prévoir accès simple aux deux, sans dupliquer la bibliothèque.
- Les citations attribuées, l'original disponible, la transcription corrigée, les reformulations fidèles et enrichissements IA restent distinguables dans le texte et les détails de provenance. Ne pas fabriquer une citation verbatim, un numéro de page, une preuve ou une source. D019 : une parole clairement enseignée sans référence externe est lisible normalement ; aucun badge d'incertitude systématique. Le détail documentaire s'affiche lorsqu'il apporte une information utile, pas un jugement global sur le professeur.
- Les versions restent accessibles et identifiables. Ouvrir une ancienne version ne modifie pas les données actuelles ; toute restauration/édition sensible est séparée de la lecture, protégée et versionnée. La requalification des dérivés affectés relève d'E/T04/T05/T09.

### 3.2. Familles de commandes (propositions de hiérarchie)

| Fonction | Accès fonctionnel proposé | Garde-fou |
|---|---|---|
| Retour / contexte de séance | Contrôle stable, lien vers séance si pertinent | Revenir au point d'entrée et à son état ; pas de perte de query/ancre après Auth. |
| Sommaire interne | Commande explicite à proximité du titre ou dans les outils | Liste des sections réelles, ancre courante, retour possible ; pas de sommaire inventé. |
| Autres supports | Accès à S1 ou sélecteur contextuel à préciser | Ne pas imposer S1 à chaque passage entre formats, ne pas dupliquer les objets. |
| Réglages de lecture | Outil identifiable | Taille du texte, espacement/interligne, largeur de lecture sur grand écran et contrastes/thèmes à explorer ; pas de police ou palette arrêtée. Zoom navigateur conservé. |
| Recherche dans le document | Outil local, périmètre explicitement nommé | FR/AR/translittération selon contenu et variantes connues ; retour au résultat/position, distinct de la recherche globale D026. |
| Sources et vocabulaire | Commande attachée à un terme ou passage quand la liaison est établie | Détail et retour exact ; montrer contexte et provenance. Ne pas transformer chaque mot arabe en lien automatique. C.4 précise les interactions. |
| Favori / conserver une connaissance | Action contextuelle sur passage ou sélection, liée à version | Q-A04/D025 ; retrait non destructif, pas de conversion automatique en fiche ou note. Surlignages et annotations facultatifs hors séance retenus ultérieurement (D034, B-A12) ; marques à revoir existantes préservées. |
| Export PDF / téléchargement visuel | Action auprès du support | D027/Q-A07 ; version, contexte, rendu et droits, sans déclencher de génération payante implicite ; C.5/T06. |
| Original, historique, provenance | Détail identifiable du support | Pas de texte reconstruit présenté comme original ; état et ancienne version distincts, pas de tableau de bord technique. |

L'ordre et le regroupement exact des outils ne sont pas arrêtés. Aucun menu radial, palette, tiroir, barre flottante, largeur ou icône imposé. Les fonctions transversales restent dans M1-R ; l'immersion du lecteur ne constitue pas un changement de la navigation principale.

## 4. Q-C03 — Présence des commandes de lecture

Deux alternatives sur les mêmes contenus et accès. Le texte, les liens de provenance, les fonctions et la sécurité sont identiques. L'arbitrage concerne uniquement la présence des commandes pendant la lecture, pas leur rendu graphique ni les gestes définitifs.

L1 — Lecteur immersif à outils révélables (retenu par D031) : conserver un retour et un accès explicite aux commandes essentielles dans un bandeau compact. Les outils secondaires (sommaire, recherche locale, réglages, autres supports, export et historique selon hiérarchie à préciser) sont révélés à la demande. Possibilité d'un mode d'immersion qui réduit le bandeau si l'accès aux commandes reste explicite et accessible ; toucher une zone neutre peut être un raccourci facultatif, jamais le seul. Actions sur passage (sources, terme, favori) contextuelles ; texte sélectionnable. Inspiration Apple Books/Kobo ; bénéfice attendu : place et continuité de lecture, faible encombrement. Risque : découvrabilité et actions supplémentaires ; vérifier accès en une action aux outils fréquents, retour stable, clavier/VoiceOver, petite largeur et absence de conflit avec sélection ou liens.

L2 — Lecteur d'étude à commandes visibles : conserver pendant la lecture un bandeau compact regroupant retour, sommaire, recherche locale et réglages, avec accès visible aux autres outils ; sur grand écran, un panneau de contexte peut rester ouvert si demandé. Les actions de passage restent contextuelles. Inspiration Readwise/LiquidText (outils et contexte à proximité), sans prétendre reproduire leur comportement exact. Bénéfice attendu : accès identifiable sans révélation préalable, utile pour alterner lecture et approfondissement ; risque : encombrement sur iPhone, lecture de moins de texte et surcharge. Réduire les commandes si zoom/reflow, sans en rendre certaines inaccessibles.

Schémas fonctionnels illustratifs, pas une maquette ni une décision de layout :

```text
L1                              L2
[Retour] Titre [Outils]          [Retour] [Sommaire] [Recherche] [Aa] [...]
Titre / contexte               Titre / contexte
Texte et passages              Texte et passages
...                             ...
Outils à la demande            Outils courants visibles
Détail contextuel              Détail contextuel
```

| Intention | L1 | L2 |
|---|---|---|
| Reprendre une lecture | Ouverture directe au passage, outils secondaires réduits | Ouverture directe au passage, outils courants visibles |
| Ouvrir un outil fréquent | Outils → commande si regroupée (hypothèse 2 actions), accès direct si essentiel | Commande visible (hypothèse 1 action), si affichable à cette largeur |
| Consulter une référence liée | Action du passage → détail → retour | Idem, détail/panneau éventuellement persistant sur grand écran |
| Lire à largeur réduite / zoom | Plus de place attendue, découvrabilité à contrôler | Regroupement adaptatif nécessaire, risque de collision |

L1 proposée comme base de travail, car Q-A02 confirme lecture en mobilité/temps libres et B-A07/UX-04 donnent priorité au texte. L2 est une alternative plausible si l'étude alternant constamment entre outils et texte prime. Les deux doivent rendre les actions accessibles à une main, au clavier et à la synthèse vocale. Ne pas compter les actions théoriques comme une mesure de temps, et ne pas imposer le modèle avant Q-C03. Sur ordinateur, une variante à panneau contextuel reste à examiner quel que soit le choix mobile, sans décider un écran différent.

**Q-C03 : L1 retenu explicitement par le propriétaire (D031, 11 décembre 2026).** L2 reste une alternative historique pour la hiérarchie des commandes ; une adaptation desktop à contexte ouvert sur demande n'est pas exclue.

## 5. Lecture française/arabe et interactions (critères proposés communs)

- Lecture continue verticale native comme base à explorer pour documents longs ; aucune pagination, animation de page, sens horizontal uniforme ou geste de changement de support imposé. Le geste horizontal ne doit jamais bloquer globalement zoom, texte sélectionnable, liens, navigation du navigateur ou tableaux. P08 précisera annulation, continuité et mouvement réduit ; boutons/clavier restent des alternatives.
- Interface française LTR, passages et fragments arabes avec langue/direction appropriées ; préserver forme des lettres, ligatures, diacritiques, ordre des chiffres, références et ponctuation dans les textes mixtes. Ne jamais normaliser le texte original pour faciliter une recherche. Tester rendu et sélection FR/AR, copie, lecture vocale, export.
- Réglage de texte/reflow : éviter ligne trop longue ou trop courte, chevauchement titre/retour, texte tronqué et défilement bidirectionnel hors exceptions nécessaires (tableaux, schémas). Objectifs de P02-B/WCAG 2.2 à vérifier : texte à 200 %, reflow à 320 CSS px, contraste texte ordinaire 4,5:1 et grand texte 3:1 selon définition, composants essentiels 3:1, cibles 24×24 CSS px au minimum ou exception documentée, viser plus grand pour le tactile. Tester à 390×844, ordinateur, thèmes, focus visible, clavier et VoiceOver. Aucun seuil de performance ni conformité certifiée.
- Position de lecture : ancre réelle liée au support/version plutôt qu'un pourcentage ou une position pixel seule ; restaurer après taille de texte, largeur, rotation, retour depuis un détail, interruption et rechargement. Position de lecture ≠ preuve de compréhension. Si ancre perdue ou version modifiée, expliquer et proposer un choix plutôt qu'un saut silencieux. C.5/T08 définissent mécanisme de reprise multiappareil.
- Panneaux ou vues contextuels : maintenir l'origine pendant consultation ; retour visible, focus restauré, mouvement interruptible et réduit si demandé ; ne pas déclencher un favori ou masquer du texte lors d'une simple sélection. Les notes/surlignages restent facultatifs ; N3 est retenu en C.4 (D034).

## 6. Supports visuels comme contenus d'étude

D009 : supports graphiques conçus par code, non illustrations génératives remplaçant le contenu. Q-A01 et D030 : fiches et schémas directement accessibles depuis la séance. Q-A07/D027 : téléchargement individuel dans leur contexte. [P02-C § 7](P02-C-APPRENTISSAGE-MEMORISATION.md) fournit les familles à explorer ; ne pas forcer une représentation pour chaque séance.

| Famille candidate | Expérience de consultation proposée | Contrôle |
|---|---|---|
| Fiche éditoriale, tableau | Lecture ordinaire ou agrandissement d'un tableau nécessaire, légende et repères | Texte FR/AR lisible ; alternative linéaire et export sans troncature. |
| Arbre de catégories / carte de notions | Vue structurée, relation étiquetée ; agrandissement local si nécessaire | Structure justifiée par cours/complément admissible ; ne pas confondre cooccurrence et relation doctrinale. |
| Frise ou diagramme de flux | Lecture selon chronologie/étapes documentées ; détail sur demande si pertinent | Dates, étapes et conditions étayées ; ne pas inventer de causalité ou d'avis autonome. |
| Comparaison de concepts | Tableau ou représentation adaptée aux contenus | Attribution et contexte de chaque avis/concept, alternatives textuelles, pas d'écrasement des divergences. |

Proposition commune : distinguer support autonome, visuel intégré et lien vers une occurrence. Un support autonome s'ouvre dans un lecteur adapté à son type ; conserver titre, contexte/version, accès au texte équivalent, export et retour. Navigation entre visuels du même ensemble si utile (acquis P01), avec boutons et clavier, gestes à concevoir P08 et sans capturer globalement le scroll. Agrandissement/translation locale et retour à une vue entière sont des pistes à tester, pas de moteur ou gestuelle définitivement retenus. Les illustrations originales respectent l'exigence non figurative (pas d'êtres animés) et les graphiques restent des représentations de connaissances, non des sources. T06 précisera formats, rendu FR/AR, alternative sémantique, SVG/PNG/PDF selon besoins et vérification de fidélité ; aucune technologie arrêtée. Aucun support n'est considéré publiable sur seule réussite du rendu : D018/D019 et provenance s'appliquent.

## 7. États et contrôles futurs

| Situation | Attendu de conception (non testé) |
|---|---|
| Lecture nominale et reprise | Texte significatif au premier écran, contexte et retour ; position/version conservées. |
| Sommaire, recherche locale, source ou terme ouvert | Accès explicite et retour à la position/focus ; aucun résultat confondu avec la recherche globale. |
| Zoom, changement de taille/police, rotation, sélection FR/AR | Aucun blocage global, texte lisible et position restaurée ; contrôle des diacritiques, bidi, focus, tableaux. |
| Ancienne version ou nouvelle publication pendant lecture | Indiquer la version, préserver le contenu en cours, proposer actualisation si utile ; aucun saut silencieux. |
| Support partiellement disponible | Consulter ce qui est admissible, original si disponible ; D018/D019, pas d'alerte pour une simple référence non précisée. |
| Fiche/schéma trop grand ou rendu non disponible | Agrandissement ou alternative textuelle fidèle si disponible ; erreur explicite, pas de graphique inventé. |
| Chargement, erreur, absence de résultat, réseau coupé ou accès refusé | États distincts, retour conservé, contenu local réellement accessible seulement ; politique privée C.5/T08. |
| Export et retour depuis outil contextuel | Vérifier version, rendu et provenance ; aucun déclenchement payant implicite, retour au passage. |
| Sélection/favori/annotation si retenue | Actions distinctes du texte source, retrait non destructif, pas de modification silencieuse ni perte d'ancre. |

Recette P09/P12 et T06/T08 : vérifier EX-03/04/06/08/09/10/11/13/18–23 et défauts A-03/A-28/A-29/A-30/A-32. Comparer L1/L2 sur mêmes supports fictifs (titre long, FR/AR mixte, texte long, source liée, tableau, visuel, ancienne version), largeur réduite et ordinateur. Vérifier confort de lecture, accès fréquent aux outils, trouvabilité sans apprentissage de geste caché, maintien du contexte, nombre d'actions et temps réellement observés seulement lorsque le prototype est exécuté ; aucun chiffre UX mesuré aujourd'hui. Préserver D016 avant migration, données, versions et sauvegarde. Aucun accès privé, DA, schéma technique, renderer, prototype exécuté, code, achat ou déploiement.

Q-C03 qualifiée par D031. C.3 livré pour consolidation C.6, compléments § 8 ; C.4 engagé. Les arbitrages détaillés, maquettes, motion et tests restent aux jalons prévus. C.1/C.2 livrés pour consolidation ; P03-D/E non engagés.

## 8. Q-C03 actée — Lecture immersive à outils révélables (D031, 11 décembre 2026)

Le propriétaire retient explicitement L1. L2 n'est pas retenu comme modèle de présence permanente des commandes pendant la lecture. Cette décision porte sur le principe d'immersion, pas sur un menu à trois points définitif, une barre flottante, un menu radial, une gestuelle, une animation, une pagination ou une technologie. Le retour et un accès explicite aux outils restent disponibles ; les gestes peuvent compléter les commandes mais jamais constituer l'unique accès. M1-R, H2 et S1 restent les références ; ouvrir un support ciblé ne doit pas imposer de retour au sommaire S1.

### 8.1. Contrat d'interaction proposé

| État du lecteur | Action et comportement attendu | Retour / garde-fou |
|---|---|---|
| Lecture nominale | Contenu significatif visible, commandes essentielles discrètes, accès aux outils secondaires sur demande. | Pas de rangée permanente encombrante ; accès explicite même lorsque les outils sont réduits. |
| Outils ouverts | Sommaire interne, recherche locale, réglages, autres supports, export, original et versions selon hiérarchie à concevoir. | Fermer ou annuler sans modifier la position, la version, la sélection ou la reprise. Focus rendu au déclencheur si pertinent. |
| Terme ou passage sélectionné | Actions contextuelles adaptées aux liens réels, dont consultation d'une source/terme, favori et conservation choisie ; marques à revoir historiques préservées. | Ne pas détourner la sélection native, ne pas déclencher une action involontaire ; C.4 précise les parcours. Notes et surlignage facultatifs retenus en C.4 (D034, B-A12) ; voir son contrat § 10. |
| Détail ou réglage ouvert | Consulter ou modifier uniquement le réglage choisi ; garder l'origine et pouvoir revenir. | Retour au passage/à la position ; changement de taille de texte réancré, pas de simple conservation d'un pixel. |
| Support visuel | Affichage adapté, agrandissement local si nécessaire, accès à l'équivalent textuel et téléchargement. | Pas de blocage global des gestes/zoom ; alternatives accessibles et retour à la vue d'origine. |
| État secondaire | Erreur, accès refusé, ancienne version, indisponibilité locale, publication partielle distingués. | D018/D019 : ne pas masquer une parole clairement enseignée uniquement faute de référence ; ne pas exposer un dérivé non admissible comme fait. |

Le regroupement précis des outils fréquents, la conservation éventuelle d'un outil épinglé, la visibilité du bandeau en immersion, la disposition mobile/desktop et le comportement de fermeture restent à concevoir. Hypothèse desktop : profiter de l'espace pour afficher un détail sur demande sans imposer un panneau permanent à tous les lecteurs. Les maquettes devront représenter outils fermés, ouverts, détails imbriqués, sélection, zoom, titres longs, clavier et VoiceOver ; le motion P08 devra préciser transitions, interruption et retour, sans modifier le contenu sous le doigt. Aucun choix de DA, police ou moteur T06.

Les critères FR/AR, provenance, zoom, accessibilité, supports visuels, exports et reprise des § 5–7 restent applicables. L'audit A-03/A-28/A-29/A-30/A-32 reste ouvert ; aucun test n'a été exécuté. C.3 est livré pour consolidation, non une recette de lecteur. [C.4 approfondissement et capitalisation](P03-C4-APPROFONDISSEMENT-CARNET.md) livré pour consolidation, dont D034 pour les annotations ; C.5 engagé. D016/D018/D019 maintenues.
