# P03-C.4 — Approfondissement, recherche, vocabulaire et carnet

11 décembre 2026. **En cours — A1 retenu (D032, Q-C04) ; Q-C04bis sur la capitalisation ouverte.** D028 valide M1-R ; D029 retient H2 ; D030 retient S1 ; D031 retient L1. [Plan P03-C](P03-C-PLAN.md), [lecteur C.3](P03-C3-LECTEUR-SUPPORTS-VISUELS.md). Exemples fictifs uniquement. Ce lot définit les accès, liens, opérations de conservation et retours, pas une interface haute fidélité, une taxonomie doctrinale, un moteur de recherche, une production IA supplémentaire ou un accès documentaire réel.

## 1. Objectif et limites

L'étudiant doit pouvoir comprendre un terme, approfondir une référence, retrouver l'enseignement correspondant, conserver un passage ou une connaissance et revenir à sa lecture sans détour administratif. Les destinations et intentions déjà retenues restent distinctes : D023 Vocabulaire global ; D025 Carnet avec Connaissances et Favoris ; D026 recherche globale par nature, D027 actions contextuelles. Ne pas rouvrir ces choix. D019 protège la restitution fidèle du professeur : l'approfondissement documentaire est complémentaire, non une condition de fiabilité de tout enseignement. D018 limite les sollicitations et isole les dérivés réellement affectés. D010/D016 : original, versions et sauvegarde avant migration.

Besoins B-A08/09/10/11/12/18/19/20/21/27/32/33/36, Q-A02/04/06/07, EX-04/06/13/15–21/23. [P03-A](P03-A-BESOINS-USAGES.md) § 8.4, [M1-R validé](P03-B-CONSOLIDATION.md) § 2–5, [P03-B](P03-B-ARCHITECTURE-NAVIGATION.md) § 14–15, [pipeline D019](../03-PIPELINE.md), [audit P01](../audit/P01-A-PARCOURS-UX.md), [méthode UI/UX](../04-DESIGN-UX.md). Notes/surlignages B-A12 non confirmés comme nouveautés ; marques historiques à revoir préservées.

## 2. Sources de conception et alternatives

Relecture ciblée le 11 décembre 2026 des sources déjà documentées en [P02-B](P02-B-LECTURE-BIBLIOTHEQUE.md) § 2–4 et [P02-D](P02-D-MOTION-SUPERVISION.md). Les pages externes n'ont pas été reconsultées, ni les applications manipulées dans cette passe. Les captures historiques et documents déjà examinés éclairent des mécanismes ; ils ne prouvent pas la supériorité d'une disposition dans App Ilm.

| Référence (P02) | Mécanisme documenté | Transfert proposé / limite |
|---|---|---|
| B-R04 Quran.com, [Study Mode, 22/01/2026](https://quran.com/en/product-updates/new-study-mode-on-quran-com), [interaction par mot, 24/03/2026](https://quran.com/tr/product-updates/interact-with-words-in-arabic-reading-mode) | Étude d'un passage, accès à des commentaires et au mot, choix de vue. | Détail contextuel sans perdre le passage. Un cours ne se découpe pas automatiquement comme un mushaf ; ne pas reprendre leurs contenus ni présenter toute glose IA comme source. |
| B-R05 Zotero, [lecteur PDF](https://www.zotero.org/support/pdf_reader), mise à jour 05/05/2026 selon P02 | Annotations et extraits liés au document, retour au contexte et notes multi-documents. | Lier favori et connaissance à un passage/version ; ne pas imposer une interface de bibliographie ou inventer pages et éditions. |
| B-R03 Readwise Reader, [organisation](https://docs.readwise.io/reader/docs/organizing-content), [recherche](https://docs.readwise.io/reader/docs/faqs/searching) | Recherche locale/globale, annotations et tags, regroupements ; capture historique de carnet latéral. | Distinguer recherche, conservation et lecture ; éviter une taxonomie manuelle complexe et ne pas copier la densité de l'interface. |
| B-R06 Obsidian, [Backlinks](https://obsidian.md/help/plugins/backlinks), [Quick switcher](https://obsidian.md/help/plugins/quick-switcher) | Relations entrantes explicites, navigation rapide par nom/alias. | Retrouver les occurrences et passages d'une notion ; pas de graphe global imposé ni relation doctrinale inférée à partir de cooccurrences. |
| B-R07 LiquidText, [fonctionnalités](https://www.liquidtext.net/features) | Extraits liés et espace parallèle à la lecture. | Comparaison ou détail sur grand écran à la demande ; ne pas imposer de tableau blanc ni de juxtaposition illisible sur téléphone. |
| B-R01 Apple Books ; D-M01/D-M03 Apple [Designing Fluid Interfaces](https://developer.apple.com/videos/play/wwdc2018/803/), [HIG Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures) | Outils et réglages contextuels, continuité et interruption du geste, alternatives. | Préserver immersion L1 et retour ; aucun composant, transition ou geste natif répliqué par défaut. |

P01 rapporte A-35 : couverture inégale des contenus de recherche et plafond de résultats ; A-20 : collisions/variantes de vocabulaire à traiter ; A-30 : perte du contexte d'un lien après authentification. P01 a observé la recherche arabe simple, les entrées de vocabulaire/variantes et des marques de révision, mais pas un moteur global V2 ni les nouveaux parcours. Ne pas déclarer ces défauts corrigés.

## 3. Contrat de recherche et d'accès transversal

D026 déjà actée : résultat par nature et non par regroupement principal de séances. Les cinq familles candidates sont notions/passages, cours/supports, vocabulaire, références, carnet/favoris. L'ordre, les libellés, le nombre de résultats et les regroupements exacts restent à concevoir ; aucune catégorie vide obligatoire. Une correspondance d'un passage, titre ou terme renvoie à l'objet réel, pas une nouvelle réponse IA présentée comme connaissance vérifiée.

| Résultat | Information utile proposée | Destination et retour |
|---|---|---|
| Notion / passage | Extrait pertinent, cours/module/professeur et provenance ; occurrences distinctes si utiles. | Passage/version ; retour au résultat et requête/scroll. |
| Cours / support | Titre, nature, contexte, disponibilité réelle. | Séance S1 si générique ; support ciblé direct si identifié. |
| Terme | Graphie, translittération, sens lié au contexte ; variantes non fusionnées arbitrairement. | Entrée de lexique et occurrences ; retour à la recherche. |
| Source | Référence réellement connue, attribution, lien à l'enseignement et état documentaire pertinent. | Détail et passage associé ; pas de référence inventée. |
| Carnet / favori | Nature personnelle, extrait/titre et provenance disponible. | Vue concernée ou passage ; pas de doublon créé par recherche. |

Recherche globale indépendante en haut à droite ; recherche locale du lecteur et du lexique clairement identifiée, périmètres et filtres facultatifs. Conserver l'état de la requête, des filtres, du résultat et du document lors des allers-retours. Les filtres professeur/discipline, module, type, période et disponibilité locale sont des candidats selon le périmètre, pas tous des contrôles obligatoires. Préserver texte original ; normalisation pour index FR/AR et translittération uniquement, variantes établies, homonymes et sens distincts ; déduplication des résultats équivalents sans effacer des occurrences différentes. D018/D019 : contenu admissible d'étude, aucune mise à l'écart de la parole claire pour seule référence absente ; prompts et logs techniques exclus. Aucun moteur lexical/vectoriel/hybride, recherche extérieure en direct, classement, seuil ou pagination décidé. Distinguer corpus local, distant, chargé partiellement, vide, zéro résultat et panne. C.5/T08 contrôle les droits, la fraîcheur et l'accès offline.

## 4. Contrat de consultation contextuelle

### 4.1. Vocabulaire

Entrée depuis le lexique global, un résultat ou un terme explicitement associé à un passage. Afficher la forme arabe, translittération et sens/contextes effectivement disponibles ; variantes, occurrences, lien au passage/version et attribution. Ne pas fabriquer une traduction, fusionner des sens par normalisation ou rendre chaque mot automatiquement interactif. Une définition enseignée peut être conservée telle quelle sans référence extérieure exigée ; un ajout IA reste distinct et contrôlé (D019). Le détail peut proposer de retrouver les autres occurrences, consulter l'entrée complète ou conserver personnellement un terme ; la mémorisation relève de Révisions/D. Les actions ne doivent pas créer un deuxième dictionnaire. Si aucun terme établi n'est associé, permettre la recherche ou expliquer l'absence de détail ; ne pas simuler une réponse. Préserver le suivi et les variantes historiques, modalités détaillées à concevoir.

### 4.2. Sources religieuses et provenance

Pour un passage donné, afficher uniquement les informations réellement disponibles : ce qui a été enseigné/attribué, éventuelle référence précisée, texte effectivement consulté s'il existe, édition/localisation si établies, lien documentaire et limites. Distinguer original brut, restitution fidèle, reformulation et apport IA. Ne pas afficher un statut de fiabilité global pour le professeur ni un badge d'incertitude systématique. Une référence non précisée, citée non contrôlée, recherchée non retrouvée ou effectivement vérifiée sont des états documentaires distincts ; une ambiguïté réelle de transcription est autre chose. Une divergence d'avis n'est pas à elle seule une erreur. Ne pas compléter automatiquement un hadith ou un texte en prétendant restituer le verbatim. Le détail peut offrir le retour à l'original disponible, au passage et aux références réellement associées. Aucune disponibilité Kutub/Qaf, recherche extérieure, consultation ou vérification promise par ce parcours ; accès et contrôle T05/E.

## 5. Q-C04 — Ouverture des détails depuis le lecteur

L1 est acté : commandes à la demande. Le choix restant concerne l'approfondissement lorsque l'étudiant touche un terme ou ouvre une source associée, pas le placement exact d'un bouton ni une nouvelle destination. Les deux approches doivent retrouver exactement le passage et préserver l'accès à la page complète de l'objet.

A1 — Détail contextuel d'abord, approfondissement facultatif (retenu par D032) : sur mobile, ouvrir une surface compacte (panneau/fiche superposée, hauteur et mouvement non arrêtés) avec l'information essentielle, puis lien explicite vers la fiche complète si souhaité. Sur ordinateur, détail à la demande à proximité du texte ou en panneau. Fermer ramène immédiatement au passage. Exemple : terme sélectionné → sens enseigné, variante/contexte disponibles → toutes les occurrences si souhaité. Pour une référence longue ou un contenu qui ne tient pas lisiblement, accès à une surface complète ; aucune compression du texte religieux ni preuve masquée. Inspirations B-R04/B-R05, L1. Atout : consultation courte sans quitter la lecture ; risque : panneau trop petit, profondeur supplémentaire, focus et gestes à maîtriser.

A2 — Page de détail d'abord : chaque terme ou référence ouvre directement une vue dédiée complète, puis retour au passage d'origine. Même fiche réutilisée depuis Vocabulaire, Recherche ou Carnet ; aucune copie. Atout : espace suffisant et une action de moins si l'intention est de consulter tout le détail ; risque : interruptions répétées pour une définition courte, perte de contexte si le retour est mal géré. Les vues de détail et liens de provenance de B-R05/B-R06 éclairent cette alternative, sans attribuer ce flux exact à ces produits.

Comparaison sur papier, départ du lecteur avec lien/action contextuel visible, une activation = une action ; défilement, saisie et fermeture système non comptés.

| Tâche | A1 | A2 |
|---|---|---|
| Comprendre brièvement un terme, puis revenir | Ouvrir détail → fermer (2) | Ouvrir fiche → retour (2) |
| Voir l'ensemble des occurrences | Ouvrir détail → fiche complète (2), sauf accès direct | Ouvrir fiche (1 si occurrences visibles, sinon +1) |
| Consulter une référence volumineuse | Aperçu utile puis page complète, ou ouverture directe selon nature | Page complète directe |
| Maintenir le contexte de lecture | Passage conservé derrière ou à côté du détail, à vérifier | Ancre/version conservées pour le retour, à vérifier |

A1 est l'hypothèse recommandée au regard de Q-A02 (lecture en mobilité) et D031, et des mécanismes contextuels documentés dans Quran.com et Zotero. A2 est une alternative plausible pour l'approfondissement long. Aucun test de rapidité, de lisibilité ou de confort n'a été réalisé. Ne pas imposer un panneau bas, popover ou tiroir définitif. Les deux variantes restent compatibles avec accès directs à la fiche complète depuis Vocabulaire/Recherche, et un affichage complet lorsqu'un détail est trop long. **Q-C04 : A1 retenu explicitement par le propriétaire (D032, 11 décembre 2026).** A2 est conservée comme alternative historique ; la fiche complète reste directement accessible lorsqu'elle est explicitement demandée ou nécessaire.

## 6. Carnet, favoris et conservation — propositions de parcours

D025 fixe les deux vues ; ne pas les fusionner. D023 maintient le lexique global à part. Les modalités de création et de classement des entrées personnelles restent à qualifier.

| Action | Effet attendu | Règles |
|---|---|---|
| Ajouter aux Favoris | Sauvegarder un passage identifiable dans la vue Favoris. | Pas de formulaire de classement obligatoire, pas de modification de la source, état réel et retrait possible. Ne pas assimiler à une révision ou à une connaissance structurée. |
| Conserver une connaissance | Action distincte et volontaire vers la vue Connaissances, avec provenance ; lien à un passage, terme ou support lorsque pertinent. | Proposer un recueil réutilisant les objets existants, sans copie automatique ni fiche IA inventée. Le choix exact entre extrait, entrée personnelle ou enrichissement assisté reste ouvert. |
| Retrouver une entrée personnelle | Depuis Carnet, filtre/recherche locale éventuel, ouverture de l'élément et accès à l'origine. | Conserver contexte et état des vues ; classement par thème/discipline éventuel à concevoir, sans obligation. |
| Retirer un favori ou modifier le recueil | Agir uniquement sur la sélection/entrée personnelle autorisée. | Ne pas supprimer le cours, le terme, les autres liens ou l'historique ; versions et intégrité préservées. |
| Marquer à revoir | Conserver l'acquis historique séparé des favoris, renvoyer vers révisions selon contrat D. | Aucun score d'acquisition déduit du marquage. |
| Exporter le carnet | Action contextuelle D027, export cohérent de la sélection personnelle et de sa provenance. | Formats, filtres, données liées et comportement offline à préciser C.5 ; ne pas confondre avec sauvegarde complète. |

Un passage peut être lié aux deux vues sans duplication du contenu source ; retirer le favori ne supprime pas automatiquement une connaissance conservée distinctement. Un terme enregistré peut pointer vers le lexique. Si la version source change, conserver l'origine et indiquer la limite ; aucune substitution silencieuse. Les notes/surlignages nouveaux B-A12 restent optionnels et non validés ; ne pas les imposer ni interpréter Q-A04 comme refus. Les modalités de capitalisation restent à qualifier après l'accord Q-C04 ; voir § 8.2 (Q-C04bis). Pas de nouvelle IA de questions-réponses, génération automatique du carnet ou classification de jurisprudence décidée.

## 7. États et contrôles futurs

- Lecture → terme/source → fermeture ou approfondissement → même passage/version/focus ; retour depuis plusieurs entrées distinctes, sélection FR/AR, clavier/VoiceOver et largeur réduite. Vérifier qu'une consultation ponctuelle n'écrase pas la reprise H2.
- EX-04 : rechercher en FR/AR/translittération, retrouver un résultat exact/contextualisé, accéder à la source, revenir à la requête ; tester homonymes, variantes, résultats semblables, absence de résultat/panne, droits et corpus local/distant.
- EX-13 : sauvegarde rapide, retrouvabilité dans Favoris, conservation volontaire dans Connaissances, retrait non destructif, accès au passage original, version ancienne/inaccessible ; aucun classement obligatoire.
- EX-18–20 : paroles claires sans référence normalement consultables ; distinguer référence non retrouvée, véritable ambiguïté, ajout extérieur non étayé, divergence documentée ; D018/D019, aucune fausse preuve.
- EX-21/23 : droits et accès réel hors ligne, synchronisation en attente ou échec, export du carnet avec provenance, test d'absence de pertes ou d'attribution trompeuse ; C.5/T01/T08.
- Ne pas empiler indéfiniment des fenêtres contextuelles ; définir retour et focus stables, gestes locaux et alternative explicite ; P05/P07/P08/P09/P12. Comparaison A1/A2 sur mêmes exemples, aucun test exécuté.

Q-C04 qualifiée par D032 ; Q-C04bis ouverte. C.4 en cours. C.1–C.3 livrés pour consolidation, C.5/C.6 et P03-D/E non engagés. Aucun accès privé, consultation de source religieuse réelle, nouveau benchmark, code, achat, prototype exécuté ou déploiement.

## 8. Q-C04 actée — Consultation contextuelle et approfondissement facultatif (D032, 11 décembre 2026)

Le propriétaire retient explicitement A1. Le détail contextuel est la porte d'entrée normale d'une consultation courte depuis le lecteur ; l'approfondissement complet reste possible sur choix explicite. A2, page complète d'abord pour tout détail, n'est pas retenue comme règle générale. Les accès explicites depuis Vocabulaire, Recherche, Carnet ou un lien profond restent directs ; lorsqu'un contenu ne peut pas être présenté lisiblement et fidèlement dans un détail compact, ouvrir ou proposer la vue complète. La décision ne fixe ni panneau inférieur, ni popover, ni animation, hauteur, nombre de couches ou adaptation ordinateur définitive.

### 8.1. Contrat de consultation et retour (propositions)

| État / entrée | Comportement de référence | Garde-fou |
|---|---|---|
| Terme ou source associé à un passage | Détail essentiel, identité de l'objet et contexte effectivement disponibles ; commande explicite pour approfondir. | Ne pas inventer une définition, une référence ou une localisation ; conserver sens, graphie et attribution. |
| Détail court fermé | Retour au même passage, version, position et focus lorsque pertinent. | Ne pas écraser la reprise H2, ne pas modifier la progression ni créer une entrée personnelle par simple consultation. |
| Approfondissement demandé | Fiche complète du même objet ; occurrences, sources et provenance selon disponibilité. | Retour à la lecture par un chemin explicite ; ne pas multiplier les couches ou dupliquer la fiche. |
| Référence longue ou texte dont l'extrait serait trompeur | Vue complète accessible sans compression forcée. | Aucune troncature silencieuse de l'enseignement, ni preuve documentaire masquée. |
| Absence de référence externe | Restituer normalement l'enseignement clair ; détail documentaire uniquement si utile et disponible. | D019 : ne pas assimiler absence de référence à incertitude sur le professeur, ne pas générer d'alerte pour ce seul motif. |
| Passage, lien, version ou réseau indisponible | Limite explicite, retour conservé et alternative réellement accessible. | Aucun accès Kutub/Qaf ou moteur offline annoncé opérationnel ; pas de substitution silencieuse. |

Conserver L1 et les contrôles C.3 : sélection et zoom natifs, accès explicite sans geste exclusif, focus accessible, FR/AR, retour à l'origine et mouvements interrompables. La référence peut être consultée dans une fiche compacte, une page complète ou un panneau sur ordinateur selon les futures maquettes et tests. Comparer les solutions à largeur réduite, au clavier et avec VoiceOver ; ne pas attribuer à A1 une supériorité mesurée. Les sources P02-B B-R04 (Quran.com) et B-R05 (Zotero) éclairent la contextualisation et la provenance, non un composant exact ; limites déjà documentées § 2/5. EX-04/13/18–21 maintenus. Aucun test ni consultation religieuse réelle effectué.

### 8.2. Q-C04bis — Constitution de la vue Connaissances (propositions)

D025 acte deux vues distinctes ; D023 conserve le lexique global séparé. Le besoin restant est de déterminer comment une connaissance rejoint le recueil personnel. Q-A04 et Q-A07 établissent la conservation volontaire et l'export, pas l'alimentation automatique ni l'obligation de rédaction. Ne pas redemander les favoris, la recherche ou la cinquième destination. Dans toutes les options, un favori reste une capture rapide d'un passage, distincte d'une connaissance conservée. Le texte du professeur et ses versions restent intacts ; D018/D019 s'appliquent aux éventuelles reformulations et ajouts.

| Option | Mode de constitution proposé | Intérêt et limites |
|---|---|---|
| K1 — Sélection simple | Choisir une notion, un terme, une fiche ou un extrait existant ; conserver un lien et le contexte d'origine, titre/métadonnées disponibles préremplis. | Très peu de gestion ; le recueil risque de rester une collection de liens si aucune organisation personnelle n'est prévue. |
| K2 — Recueil personnel flexible (recommandation) | Même sélection immédiate que K1, avec possibilité facultative de renommer une entrée personnelle, regrouper par thème ou ajouter une remarque personnelle distincte. Prévoir un ajout sans classement ni rédaction imposés. | Combine collecte rapide et organisation au rythme de l'étudiant. Risque d'interface trop éditoriale ; privilégier l'enregistrement simple, outils supplémentaires sur demande. Ne pas faire du carnet un éditeur général obligatoire. |
| K3 — Fiche personnelle assistée | Sur demande volontaire, proposer une fiche condensée à partir des passages choisis, avec attribution et provenance ; l'utilisateur choisit de la conserver. | Peut aider à rapprocher des enseignements ; introduit une nouvelle génération, contrôle de fidélité, coût, versions et risque de décontextualisation. Ne pas activer sans décision et qualification T04/T05/T09 ; aucun remplissage automatique de tout le carnet. |

Ces modèles distinguent conservation d'un objet existant, personnalisation du recueil et nouvelle production IA. K2 inclut K1 comme chemin nominal et ne nécessite pas de nouvelle génération IA. Les notes/surlignages supplémentaires dans le lecteur (B-A12) ne sont pas automatiquement validés par cette proposition ; les marques à revoir historiques restent préservées. Les annotations personnelles du carnet, si retenues, ne modifient jamais le cours. Aucune classification doctrinale imposée, aucun dossier obligatoire, aucune double saisie ; thème ou titre personnel ne constitue pas un changement d'attribution. K3 peut être une option complémentaire ultérieure si explicitement choisie, non un remplacement de la sélection simple ni une dépense autorisée. Les mécanismes de suppression, conflit, ancienne version, export et reprise restent à concevoir avec C.5/T01/T08.

Justification du transfert : [P03-A](P03-A-BESOINS-USAGES.md) § 8.4, B-A32/33/36, Q-A04/Q-A07 ; [P02-B](P02-B-LECTURE-BIBLIOTHEQUE.md) B-R03 Readwise Reader, [organisation et tags](https://docs.readwise.io/reader/docs/organizing-content), B-R05 Zotero, [lecteur PDF et notes](https://www.zotero.org/support/pdf_reader), B-R06 Obsidian, [Backlinks](https://obsidian.md/help/plugins/backlinks), sources documentaires et éventuelles captures historiques déjà étudiées en P02 (consultation consignée 11 décembre 2026). Elles documentent des regroupements, notes ou liens à la source, pas l'optimalité d'un carnet App Ilm ni l'efficacité d'une nouvelle génération. K2 est une hypothèse parce qu'elle respecte la liberté de conserver immédiatement tout en permettant une organisation facultative sans charge de production. K1 est un contrepoint moins complexe ; K3 ajoute une fonction majeure et des risques à instruire. EX-13/23 : vérifier ajout simple, retour au passage, organisation ultérieure, retrait non destructif, distinction professeur/IA/personnel, version et export ; comparer sur données fictives. Aucun nouveau benchmark externe ni test.

**Q-C04bis : retenir K1 (sélection simple), K2 (recueil flexible), ou souhaiter aussi une assistance de création de fiche à la demande (K3 à instruire) ?** Ne pas déduire une autorisation de génération ou d'écriture sensible d'une préférence de conception. Préciser ensuite les besoins résiduels d'annotation, puis C.5. C.4 reste en cours ; P03-C.5/C.6 et P03-D/E non engagés. Aucun accès privé, code, achat, test ou déploiement.
