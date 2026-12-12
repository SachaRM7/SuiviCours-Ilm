# P04-C — ATLAS : référence artistique de travail

12 décembre 2026. **ATLAS (DA-03) explicitement retenue par le propriétaire, D052.** Formalisation livrée pour servir de base de travail à P05 ; les paramètres précis restent candidats jusqu'à validation des maquettes et du design system. Base `4870fee9f61d5098336143b25a1e896763daa974`. Encre (DA-01) et Lumière (DA-02) écartées comme directions principales et conservées dans l'historique. Le nom commercial, le logo et les typographies finales ne sont pas arrêtés. Aucun accès privé, achat, test produit, développement applicatif ou déploiement.

## 1. Références, preuve et limites de P04-B

- [P04-A : douze références et brief](P04-A-RECHERCHE-ARTISTIQUE.md), [plan P04](P04-PLAN.md), [P03-F.4](P03-F4-CONSOLIDATION.md) et annexes, D051.
- [Source HTML originale des trois planches comparatives](p04-b/P04-B-planches.html). Fichier récupéré après interruption et archivé sans modification : blob Git `3e8987777865192afae2ce13f06df9fa9abfd4d7`, SHA-256 du fichier local `67a8d48c3ef70502932a1bc156ee5f8648f44baa2ff604a7e762549eb848f1c1`. Autonome, pas de ressources externes référencées. Le fichier est une planche fixe, pas une application ni un prototype interactif. Les polices réellement disponibles à l'exécution dépendent de l'environnement.
- Trois planches statiques 2400 × 2060 px récupérées et inspectées : quatre écrans mobile (H2, S1 avec complément différé PU2, L1/A1, rappel F2) et deux vues ordinateur (lecture, centre de contrôle secondaire avec un arbitrage AR2 indépendant) par direction, même jeu fictif « Méthodologie d'étude ». Les cinq destinations figurent dans les accueils. Les premières générations d'images trop similaires ou hors brief (libellés, données religieuses non demandées, formats) ne constituent pas la référence retenue.
- Les rendus antérieurs dans Chromium ont été rapportés comme vérifiés dans la conversation ; cette reprise vérifie visuellement les PNG récupérés et l'identité de la source archivée. Aucun nouveau test navigateur, appareil physique, interaction, accessibilité ou performance. Les PNG originaux restent des preuves de conversation (non publiés dans le dépôt) ; la source permet de les régénérer selon environnement. Les nombres et exemples sont fictifs, aucune citation religieuse.
- Comparaison : ENCRE valorise typographie éditoriale et hiérarchie en liste, mais peut paraître statique ; LUMIÈRE crée une ambiance minérale sombre, avec risque de décor/contraste ; ATLAS exprime la structure des notions par repères et relations, avec risque de grille générique et de surcharge analytique. Les concepts restent exploratoires et partagent plusieurs structures comparables. Pas de score de sélection inventé : le propriétaire choisit ATLAS, puis demande de poursuivre sa formalisation. Le choix ne valide pas tous les écrans de la planche.

## 2. Manifeste

**Un atlas personnel de connaissances reliées, au service de l'étude.** L'application doit ressembler à un ouvrage contemporain vivant, pas à un tableau de bord, un agenda, un graphe permanent ou un jeu de progression. Clarté éditoriale, repères graphiques signifiants, calme et fluidité. Flo reste le niveau de finition recherché, non une esthétique à reproduire. Le langage est adulte, précis et accueillant. Aucun être animé représenté, aucun personnage, visage ou mascotte ; privilégier géométrie, objets, formes et matière abstraite. Pas d'ornement religieux automatique, ni de faux versets ou citations.

Invariants visuels proposés : composition par plans et axes, surfaces calmes, titres expressifs mais lisibles, actions principales nettes, séparation légère plutôt qu'empilement de cartes, densité ajustée à l'intention. Identité graphique perceptible d'un écran à l'autre mais intensité modulée : accueil et ouverture d'un module expressifs ; consultation et lecture sobres ; révision focalisée ; contrôle secondaire fonctionnel. Pas de changement des contrats M1-R, H2/S1/L1/A1, K2/K3, F2/G2/R3/P2/I2, O3/U3/E2, IM2/AU2/PU2/AR2/NO2, IF2/NT2/CR2.

## 3. Palette et tokens candidats v0.1 (non verrouillés)

Les cinq couleurs de DA-03 initiale restent l'origine du langage. Le teal d'action et les neutres sont repris de la planche récupérée, non inventés comme choix validés. Séparer couleurs expressives et couleurs d'interface sémantiques ; ne jamais dépendre de la couleur seule.

| Token de travail | Valeur | Usage et restriction |
|---|---|---|
| color.canvas | #F2F1EC | Fond principal ivoire minéral, pas de texture sous texte long. |
| color.surface | #FCFCF8 | Lecteur et surfaces calmes. |
| color.ink | #263B57 | Texte principal bleu encre. |
| color.muted | #52647A | Texte secondaire ; contraste vérifié sur fonds candidats seulement. |
| color.action | #176674 | Action principale, lien, sélection et focus candidat ; blanc #FFFFFF sur action. |
| color.graph.blue | #4B8292 | Bleu ardoise, éléments géométriques/relations non textuelles ; pas de petit texte blanc. |
| color.graph.clay | #BF754D | Terre cuite, accents graphiques ; pas de petit texte par défaut. |
| color.graph.olive | #B5C49B | Olive douce, fonds de formes et repères ; texte encre, pas de signification seule. |
| color.line | #C6D1D2 | Filets décoratifs/séparateurs ; insuffisant seul pour identifier un contrôle. |
| color.status.ok | #315B43 | État factuel disponible/confirmé, texte + icône/label, pas de note religieuse. |
| color.status.warning | #855022 | Attention ou décision nécessaire ; pas de couleur seule. |
| color.status.error | #9B3C38 | Erreur réelle ; distinguer panne/absence/différé. |

Contrastes arithmétiques sur aplats sRGB opaques : encre/canvas 10,06:1, encre/surface 11,06:1, blanc/action 6,58:1, muted/canvas 5,36:1, muted/surface 5,90:1, action/canvas 5,82:1, action/surface 6,40:1 ; statut ok/surface 7,54:1, warning/surface 6,45:1, error/surface 6,59:1. Limites : blanc/bleu graphique 4,28:1 ; encre/terre cuite 3,18:1 ; olive/canvas 1,64:1 ; line/surface 1,52:1. Ne pas utiliser les combinaisons insuffisantes pour du texte courant ou une distinction essentielle. Tester l'ensemble des états, fonds, focus, contours, désactivés et superpositions ultérieurement ; aucune conformité globale revendiquée. Le mode sombre est une adaptation possible à explorer, non une nouvelle direction ni une exigence de livraison ici.

### Typographie et échelle

Pistes à comparer, sans licence ni fichier de police validés : sans-serif humaniste lisible pour UI et français (Noto Sans comme témoin, famille de la planche) ; sans arabe harmonisé pour libellés, naskh lisible pour passages longs si les essais le justifient (Noto Sans Arabic / Noto Naskh Arabic comme candidats). Ne pas forcer une paire, ne pas styliser les glyphes ni égaliser mécaniquement les tailles. Vérifier fichiers exacts, licences, couverture et shaping, ligatures, diacritiques, vocalisation, bidi local, parenthèses, nombres, citations longues, zoom et reflow avant P07. Aucun texte religieux inventé. Utiliser échantillons neutres français/arabe et termes déjà retenus.

| Paramètre candidat | Valeur de départ | Contrôle |
|---|---|---|
| Titre de page mobile | 28 px, interligne 1,22 | 2–3 lignes, pas de troncature arbitraire. |
| Titre de section | 20–22 px, 1,3 | Hiérarchie nette, pas de majuscules imposées. |
| UI / boutons | 15–16 px, 1,4 | Libellés longs, cible tactile et focus. |
| Métadonnées | 13–14 px, 1,45 | Pas de texte essentiel minuscule. |
| Lecture FR | 17–18 px, 1,65 | Réglable, confort prolongé, largeur de ligne à qualifier. |
| Lecture AR | 21–24 px, 1,8–2 | Réglable, diacritiques non coupés, direction locale RTL. |
| Rythme | 4 / 8 / 12 / 16 / 24 / 32 / 48 px | Échelle candidate, pas une grille rigide. |
| Marges mobile | 20 px, 16 px en largeur réduite si nécessaire | 390 CSS px et reflow 320 CSS px, zones sûres. |
| Cibles / focus | cible de travail 44 × 44 CSS px ; focus contrasté visible | Alternative à gestes, clavier et VoiceOver, à vérifier. |
| Rayons | 6 / 12 / 20 px | Outils et surfaces selon rôle ; pas de pilule universelle. |
| Lecture desktop | colonne de texte 640–760 px candidate | Détail contextuel facultatif ; pas de lecture plein écran étirée. |

Ces valeurs sont des hypothèses de départ pour les maquettes, pas des tokens de production ni un design system P07. Pas de taille obligatoire en cas de réglage utilisateur.

## 4. Grammaire visuelle ATLAS

### Repères, lignes et modules

Trois usages séparés : (1) motif d'identité abstrait, non sémantique et clairement décoratif, localisé aux couvertures/accueils ; (2) repères de navigation et catégorie reconnaissables, texte toujours associé ; (3) schémas pédagogiques réellement reliés à une connaissance établie, étiquettes, sens des liens et source, alternative textuelle. Un même cercle ou une même couleur ne doit pas faire croire à un niveau d'acquisition ou à une relation religieuse. Aucun graphe forcé, faux maillage, chemin de maîtrise, barre de score spirituel ou représentation d'un être animé. Pas de trame permanente derrière le lecteur.

### Composition et éléments UI

| Surface / élément | Intention de design à éprouver |
|---|---|
| Navigation M1-R | Cinq destinations, Accueil central, Cours/Révisions à gauche, Carnet/Vocabulaire à droite, recherche globale indépendante ; ordre dans les paires et présentation desktop à éprouver. Sélection identifiable par texte, icône et forme, sans dépendance couleur. Menu de gestion secondaire. |
| H2 — accueil | Une reprise/action utile avec motif original localisé, puis autres intentions en accès stable, liste ou compositions adaptées au contexte. Éviter la grille de petites cartes répétitives et le compteur technique. |
| Cours et S1 | Modules reconnaissables par composition/couverture, hiérarchie claire ; différencier cours complet, synthèse, fiche, visuel, original et guidage facultatif. En P05 comparer liste/sections et grille ciblée, ne pas choisir la grille partout à cause de la planche. Complément différé discret, pas de blocage. |
| L1/A1 | Mise en page éditoriale : texte au premier écran, paragraphe aéré, arabe local RTL, outils révélables, détail ancré avec provenance et retour exact. Diagramme seulement à la demande ou dans un passage où il apporte un sens. Aucun panneau imposé. |
| Révisions F2/R3/P2 | Une intention par exercice, rappel avant révélation, alternatives aux gestes exclusifs, aide explicite, résultat/raison puis suite volontaire. Dans la planche Atlas, le mini-schéma est un risque d'indice involontaire : le retirer du rappel indépendant ou le réserver à un indice demandé, tracer l'aide. Pas de score global ni de progression punitive. |
| Carnet, Vocabulaire et recherche | Registre lisible, repères de types, occurrences et liens de provenance ; distinction objet personnel/source ; FR/AR, contexte, variantes et accès libres. Pas de graphe obligatoire. |
| SF-28/29 contrôle | Registre discret, état réel et fraîcheur, coûts/droits/historique à la demande, différé sans action distingué de décision AR2 ; proposition, preuve, alternatives, confirmation explicite, retour à l'étude. Jamais un onglet principal. |

Composants candidats : couverture/module, action contextuelle, ligne de support, élément de lexique, bloc éditorial, citation/provenance, repère de statut avec libellé, carte d'exercice, relation/diagramme avec alternative textuelle, détail contextuel, ligne de journal. Chaque composant doit couvrir nominal/erreur/vide/local/ancien/droit/focus selon applicabilité. Ne pas créer un composant générique sur la seule base d'une image ; P07 fixe variantes et tokens après les maquettes.

### Mouvement, matière et iconographie

Mouvement au service de la continuité : révélation locale d'un détail, apparition de relation lors d'une demande de schéma, changement de support sans perdre ancre, retour à l'objet, geste annulable et alternative reduced-motion. Candidats à mesurer P08 : transitions de commande 120–180 ms, détail 180–260 ms ; aucun délai artificiel ni animation automatique pendant lecture. Les durées et courbes ne sont pas validées. Préférer ombres légères, filets et plans opaques ; motifs vectoriels simples et originaux ; pas de flou indispensable, animation lourde permanente ou texture sur texte. Icônes cohérentes et lisibles, rôle complémentaire du libellé, dessin original à préparer P06. Aucun logo, bibliothèque d'icônes, moteur graphique ou asset de production adopté.

## 5. Transmission à P05

[Plan P05](P05-PLAN.md) préparé. P05-A engagé au cadrage et aux premiers écrans prioritaires ; aucun écran haute fidélité produit par cette formalisation. Les 29 repères IF2, 126 états, 66 parcours et CR2 ne sont ni réduits ni renumérotés. Démontrer d'abord la qualité sur accueil, séance, lecteur FR/AR avec détail, révision avec feedback, contrôle secondaire et variante ordinateur ; ensuite couvrir toutes les surfaces et états pertinents, variantes et coexistences. Comparer les maquettes aux intentions P03, pas seulement à la planche. Identité originale, lisibilité, cohérence, absence de décor inutile, priorité étude, preuve de rendu et risques explicites ; aucun codage de production avant la suite du processus D004/D016.

**D052 :** DA-03 ATLAS actée comme direction de référence. Encre/Lumière alternatives historiques. La formalisation est une référence de travail livrée, palette/typographies/tokens précis, layouts et mouvement restent candidats ; les maquettes, assets, design system, interactions et recette restent à concevoir et valider. P04 choix artistique clos, P05-A engagé au cadrage sur le mandat de poursuivre la formalisation et préparer les premiers écrans ; pas d'acceptation implicite de P05. Aucun accès privé, coût, modification de code applicatif, test produit ou déploiement.
