# ATLAS · L’étude en mouvement

**P06 à P09 · proposition de conception du 12 décembre 2026.** [Voir les six planches PDF](Atlas-revue.pdf) · [Regarder les sept séquences](ATLAS.mp4) · [Télécharger l’Atelier](https://github.com/SachaRM7/SuiviCours-Ilm/raw/3c9f171611b21706e54353bd81cdbc0fbe2d22f6/atlas-lab/Atelier.html) · [Télécharger Ilm](https://github.com/SachaRM7/SuiviCours-Ilm/raw/3c9f171611b21706e54353bd81cdbc0fbe2d22f6/atlas-lab/Ilm.html)

Ouvrir chaque HTML téléchargé dans un navigateur. Aucun compte ni installation. Si la visionneuse du téléphone affiche le code ou refuse JavaScript, les planches et le film restent consultables. Toutes les données sont fictives. Les opérations sensibles sont simulées, la saisie reste en mémoire dans la page. Ne pas utiliser de données privées.

![Atelier de revue sur ordinateur](captures/P09-atelier.jpg)

## Trois essais avant la revue

1. **Ilm → Reprendre → La définition.** Glisser la commande de retour un peu puis relâcher. Refaire le geste plus loin ou utiliser Retour. Vérifier la position, passer au Carnet puis revenir dans Cours. Sur ordinateur le détail garde le lecteur visible.
2. **Atelier → Mouvement.** Choisir M04 et Rejouer. Comparer à M03, essayer M13 puis M15. Activer la réduction du mouvement dans le système et reprendre. Le bouton réinitialise uniquement le cadre de démonstration.
3. **Atelier → Parcours.** T02 simule l’arrivée d’une version pendant la lecture. T03 permet de comparer deux ancres et de proposer une copie. T06 fait changer un repère de collection. T07 relie trois séances. Quitter une reformulation pour le Carnet puis revenir dans Révisions, révéler et choisir « Réponse ambiguë ». T09 à T15 exposent les limites, les conflits et les reprises. Les quinze [trajets guidés](../../../../../atlas-lab/journeys.json) complètent l’exploration naturelle.

| Ancre préservée | Classement bilingue | Bilan de trois séances |
|---|---|---|
| ![Comparer les ancres](captures/P09-ancre.jpg) | ![Collection](captures/P09-collection.jpg) | ![Bilan](captures/P09-traversee.jpg) |

## Lots à examiner

Branche isolée `codex/atlas-p06-p09`. Départ [ED2 D054](../P05-REFERENCE-VALIDEE.md) au commit 330d9de, avec reprise des documents de pilotage de [refonte/v2 à e7a9bda](https://github.com/SachaRM7/SuiviCours-Ilm/commit/e7a9bdadc93d093967d3d2bb5e85dbdc2c3b3bd0). Les versions intermédiaires sont historiques. Utiliser le [laboratoire consolidé 3c9f171](https://github.com/SachaRM7/SuiviCours-Ilm/tree/3c9f171611b21706e54353bd81cdbc0fbe2d22f6/atlas-lab) pour la revue, les retouches de P09 y sont incluses. [Commandes de reproduction](../../../../../atlas-lab/README.md).

| Phase | Objectif et travail livré | Contrôle associé | Statut |
|---|---|---|---|
| [P06](P06.md) · [db53a4b](https://github.com/SachaRM7/SuiviCours-Ilm/commit/db53a4b288b445f2e195a9fcda2c2609950e07d1) | Dessins réutilisables, panorama, gravures, vignettes FE, états, signes et figure pédagogique | 66 SVG, notices, dimensions, rendu et export dans la galerie | À valider |
| [P07](P07.md) · [de35898](https://github.com/SachaRM7/SuiviCours-Ilm/commit/de35898eae44df9991d779c895dc4dabb53e4e5d) | Rôles sémantiques et 37 exemples vivants issus du prototype | Couleurs, variantes, grilles et accès clavier | À valider |
| [P08](P08.md) · [7139683](https://github.com/SachaRM7/SuiviCours-Ilm/commit/7139683986b89fc60c7a0b2e3b72088978cb9a55) | 20 interactions rejouables, détail, gestes, zoom, arbitrage et reprise | Interruption, mouvement réduit, historique, alternative clavier et film | À valider |
| P09 · [3c9f171](https://github.com/SachaRM7/SuiviCours-Ilm/commit/3c9f171611b21706e54353bd81cdbc0fbe2d22f6) | Prototype convergé, quinze trajets et recette CR2 | [66 chemins et 24 EX](tests/RECETTE.md), retours, limites et coexistences | À valider |

## Recette et traçabilité

[74 références relevées](tests/references.json) · [empreintes SHA-256 ED1, ED2 et P09](tests/empreintes.json) · [index actif SF, état, fichier, URL locale et largeurs](tests/index-actif.json) · [matrice IF2](tests/MATRICE.md) · [parcours et EX](tests/PARCOURS.md) · [assertions, besoins et réserves P01](tests/RECETTE.md).

Les sources sont relatives à atlas-lab. La route de l’index est reproductible sur la boucle locale du laboratoire. Le champ witness ne désigne que les captures conservées à l’identique de ce point de départ. Le sélecteur Système donne accès aux 29 SF et 177 variantes, dont les 126 états numérotés et les huit FE. Les compositions de nuit, de police et de frontispice sont des comparaisons exploratoires. Les écrans sans geste vérifié ont le statut **représenté**. Les trajectoires avec assertion réussie ont le statut **test simulé réussi** dans le périmètre exact des reçus. Les 24 EX ont une couverture partielle documentée, notamment les contrôles d’état seuls. Une autre combinaison d’actions reste non exécutée tant qu’elle ne figure pas dans ces contrôles.

| Vérification finale sur Linux, Playwright 1.66 | Chromium 156.0.8078.79 | WebKit 27.2 |
|---|---|---|
| Géométrie, cibles, débordement, réduction de mouvement et 36 séquences | [734 configurations](tests/chromium.json) | [618 configurations](tests/webkit.json) |
| Régression ED2 | [41 contrôles](tests/chromium-ed2.json) | [41 contrôles](tests/webkit-ed2.json) |
| Texte du panorama sur pixels de fond, minimum relevé | [5,401](tests/chromium-fond.json) | [5,456](tests/webkit-fond.json) |
| Patrimoine, système et mouvements | [SVG](tests/chromium-art.json) · [rôles](tests/chromium-system.json) · [gestes](tests/chromium-motion.json) | [SVG](tests/webkit-art.json) · [rôles](tests/webkit-system.json) · [gestes](tests/webkit-motion.json) |
| 18 PC, 15 PD, 20 PE et 13 FT, chemins ciblés | [66 sur 66](tests/chromium-paths.json) | [66 sur 66](tests/webkit-paths.json) |
| Coexistences, refus, affichage de l’Atelier et chargement des quinze trajets | [31 contrôles](tests/chromium-depth.json) | [31 contrôles](tests/webkit-depth.json) |

Les séries se recouvrent. Les deux moteurs visitent toutes les entrées à 320, 390 et 1440 px. Chromium ajoute les 29 entrées nominales à 430, 844 × 390, 1024 et 1280. Les contrôles géométriques cherchent notamment les commandes sous 44 px et les débordements horizontaux. Les tailles de texte 30 px et les vues portrait étroites complètent cette passe. [Ancienne galerie](tests/gallery.json) et Atelier contrôlés en HTTP local sous Chromium, dont la politique bloque file://, et ouverture locale sous WebKit. Bibliothèques temporaires de WebKit hors projet.

## Écarts et corrections

- [Comparaison des onze JPEG ED2](tests/comparaison.json) à dimensions et fixtures identiques. Cinq images décodées identiques, dont le panorama aux trois largeurs. Pour les six autres, le rectangle des écarts est limité à x 175–225 et y 15–49 dans l’en-tête Index. Ces mesures n’extrapolent pas aux surfaces non capturées. [Accueil](tests/captures/SF-01-390.jpg) · [320 px](tests/captures/SF-01-panolong-320.jpg) · [lecteur agrandi](tests/captures/SF-05-30px-320.jpg) · [bibliothèque](tests/captures/SF-02-1440.jpg).
- [Avant Chromium](tests/chromium-avant.json) et [avant WebKit](tests/webkit-avant.json). PE-02 échouait car « Autres modules » réactivait un onglet déjà actif. Accès direct à la bibliothèque corrigé. CPUB-10 laissait réapparaître export et activités après passage par l’historique. La consultation est maintenant bornée et les propositions suspendues retirées. Les contrôles négatifs figurent dans depth, le repli dans paths.
- WebKit étendait les cases des icônes à cause du ratio de gravure combiné à une hauteur minimale. Le groupe de pictogrammes a une largeur bornée et son propre gabarit. Nouveau passage sur les quatre onglets à 320, 390, 844 et 1280 px. Retouches de la confirmation et du zoom documentées en P08, contraste nocturne en P07.
- Après inspection des vues, espacement des actions de comparaison, suppression de la provenance répétée dans le bilan, retour contextuel du Carnet et conservation de fiches distinctes. Les changements de version simulés gardent le nœud de texte, sa sélection et son ancre. Aucun transfert silencieux de commentaire. [Extrait PU2](tests/captures/SF-04-CPUB-09-390.jpg) · [contributions](tests/captures/SF-23-EXC-11-390.jpg) · [plafond](tests/captures/SF-28-CT-10-390.jpg).

## Limites et prochaine décision

Corpus fermé de sept modules, neuf extraits supplémentaires, une séance détaillée et trois séances dans la traversée. Collections prédéfinies, rapprochement d’ancre sur un exemple, recherche locale simple, contenu FE scénarisé et évaluations déclaratives. Une activité FE-07 peut rester sans évaluation. Les avis, coûts, droits, liens IM2, traitements AU2, choix AR2, signaux NO2, publications PU2 et contrôles D018/D019 ne démontrent que la présentation et les actions prévues sur ces fixtures. Aucune garantie de fidélité de génération, de sécurité, de persistance ou de non-propagation sur un corpus réel. Pas d’appel K3/R3 à l’ouverture. Aucun service technique réactivé. Les preuves bloquées par ces frontières restent aux lots T et aux jalons mentionnés dans CR2. Aucune conformité WCAG globale revendiquée.

**Protocole P09 puis P12, non exécuté sur appareils physiques.** Sur petit iPhone, iPhone récent et appareil modeste, relever modèle, OS, taille CSS, réglages, orientation et version de l’artefact. Dans Safari sur un environnement ultérieurement autorisé, tester T01, T02, T03, T06, T07, T09 et T12 en portrait et paysage. Rejouer avec texte système maximal, zoom 200 %, clavier FR puis AR, VoiceOver et mouvement réduit. Vérifier barres et zones sûres, absence de coupe des voyelles, focus annoncé au retour et commandes visibles au-dessus du clavier. Tenter un glissement annulé, le geste natif du bord, le pincement, la sélection puis l’annotation. Comparer à l’alternative par bouton. Relever les temps selon [P08](P08.md), conserver les captures expurgées et recontrôler chaque correction. À P12, ajouter démarrage à froid PWA, perte de réseau, deux appareils et retrait d’accès uniquement sur cible autorisée.

**Prochaine action** — Revue indépendante par ChatGPT puis décision du propriétaire sur les quatre lots, le confort d’Index, les gestes et les seuils proposés. D054 demeure la dernière validation de conception. Pas de marque, technologie ou intégration définitive. D016 et les chantiers techniques restent ouverts et en pause. Aucune fusion, modification du produit, migration, mise en service ou autorisation P10.
