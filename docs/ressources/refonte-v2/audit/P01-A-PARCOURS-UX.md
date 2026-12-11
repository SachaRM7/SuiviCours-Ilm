# P01-A — Parcours, interface et accessibilité

Base `9ac1e0e`. Chromium headless 156, deux fenêtres émulées (1440×900, 390×844 tactile), horloge UTC fixée pour le calendrier. Compte Auth fictif et données Auth/Firestore/Storage locales. Les polices réseau sont bloquées ; les preuves visuelles utilisent donc les polices de repli disponibles. La bannière en bas des captures est celle de l’émulateur Auth. Elle occupe une partie du bord mobile.

## Matrice de couverture

Les parcours ci-dessous couvrent toutes les entrées de `src/app/App.tsx`. **O** indique qu’un écran avec fixture a été ouvert sur les deux fenêtres avec contrôle DOM. **S** indique une lecture statique. Les interactions de recette sont complétées ensuite. Une ouverture n’atteste pas tous les états ou actions.

| Route / écran | Fonctions et états établis par lecture | Couverture |
|---|---|---|
| `/login` et garde d’accès | Email/mot de passe, rester connecté, chargement, erreur, redirection et déconnexion | O ; retour sur lien privé, refus d’autre compte, compte autorisé, perte de la query string |
| `/` Accueil | Compteurs semaine/corpus, cours à reprendre, prochaines séances, liste de modules, état de chargement et lecture impossible | O ; horaire déjà passé affiché à date figée |
| `/cours` | Professeurs, modules actifs/à venir/terminés et accès aux modules ; chargement, liste vide et erreur | O avec module actif ; autres statuts S |
| `/modules/:moduleId` | Liste des séances, badges d’artefacts/images, progression, rayons, accès à poursuivre et ZIP | O ; téléchargement ZIP desktop |
| `/modules/:moduleId/a-terminer` | Cours incomplets, lien traitement, état vide, erreur/module indisponible | O avec cours ancien sans titre |
| `/modules/:moduleId/:rayon` | `syntheses`, `fiches`, `transcriptions`, `images`, recherche locale, obsolescence ; suppression image confirmée | O sur synthèses et images ; autres rayons et suppression S |
| `/cours/:courseId/ressources` | Redirection de compatibilité vers le cours complet | O |
| `/cours/:courseId`, `/cours/:courseId/complet` | Onglets synthèse/fiche/sources/images, vue « tout », archive (brut/corrigé/prompt), impression, marques et traitement | O sur les deux entrées ; sélection de toutes les vues S |
| `/cours/:courseId/:type` | Markdown des cinq types, état obsolète, confirmation titre, versions, restauration et suppression d’ancien résultat, réparation, copie, MD/PDF | O sur synthèse ; absence, restauration v1 en v3, téléchargement et impression headless desktop |
| `/cours/:courseId/:type/edit` | Création/édition texte, aperçu, brouillon différé, annulation et écoute `beforeunload` | O sur synthèse ; édition et restauration du brouillon après rechargement desktop |
| `/cours/:courseId/images/new` | Sélection fichier, prompt, brouillon, enregistrement et erreur | O ; dépôt PNG fictif desktop |
| `/images/:courseId/:imageId` | Défilement entre images du module, swipe et boutons, flèches clavier, prompt, partage/téléchargement, vérification/défauts et obsolescence | O ; flèche droite desktop ; suivi du partage et vrai swipe S |
| `/nouveau-cours` | Suggestion de séance, édition professeur/module/date/numéro/titre, audio facultatif, dossier cloud, validation et erreurs Firebase | O ; création manuelle sans audio desktop ; fichier local après rechargement et changements de module S |
| `/cours/:courseId/traitement` | Étapes et relances, collage, formulaire audio, job avec modèles, récupération, obsolescence, reprise et indicateurs | O ; collage/sauvegarde, annulation et confirmation de relance desktop, aucun appel IA |
| `/cours/:courseId/sources` | Propositions, texte cours/exact/personnalisé, recommandations, choix ou omission de source, validations, progression | O ; ancien lot résiduel et sortie sans tableau valide reproduits ; choix des variantes S |
| `/recherche` | Index client des cours/documents/images, texte filtré, query string, états chargement, erreur, vide, plafond de 50 | O sur recherche arabe `كتاب` ; requête sans résultat desktop |
| `/revision` | Fiches en extraits, cartes vocabulaire, révéler/masquer, filtres, précédent/suivant, revue et lien de contexte | O ; révélation et marque réouverte puis retirée desktop |
| `/vocabulaire` | Recherche arabe/translittération/glose, occurrences, tags, variantes, suivi individuel | O avec entrée et variante ; arbitrage glose S |
| `/prompts` | Choix du gabarit, édition du texte, état actif, fournisseur/modèle, copie et sauvegarde ; filtre/panne des lectures | O avec un prompt actif ; édition/copie S |
| `*` | Retour accueil par redirection, en plus des états « introuvable » des routes dynamiques | S |

## Observations transversales

- **Navigation et focus.** Menu latéral sur grand écran, barre basse et création en raccourci sur mobile. Vocabulaire accessible depuis la révision. La gestion des prompts n’a pas d’entrée équivalente dans la barre basse. Les témoins FR/! de l’en-tête sont des `span`. Les routes préservent les raccourcis historiques, mais le retour d’authentification perd les paramètres de vue. Les éléments natifs offrent un contour `:focus-visible`. Le shell ne gère pas le focus ni l’annonce d’un changement de page. La touche Tab atteint le champ email lors de la recette.
- **Lecture FR/AR.** Le paragraphe arabe simple de la fixture est calculé RTL avec la classe `ar`, sans attribut `lang`. Le paragraphe français contenant un terme arabe en gras reste LTR et sans balisage linguistique local. Table et citation sont rendues par GFM. La présence d’arabe ne qualifie ni la lecture au lecteur d’écran ni les cas complexes bidi. Prévisualisation, lecteur complet, lecteur unitaire et export doivent être comparés sur les mêmes fixtures.
- **Responsive et gestes.** À 390 px, `scrollWidth` du document égale 390 px et le tableau de test affiche 300 px de largeur. Le listener global annule un `touchmove` synthétique horizontal sur le tableau. La visionneuse et la nav mobile sont exemptées du listener, et la visionneuse gère son swipe ; le navigateur a validé sa flèche droite. Le viewport fixe l’échelle et le CSS global impose des contraintes tactiles. Les mesures d’objets en affichage sur le seul lecteur n’ont trouvé aucun bouton sous 24×24 px à 390 px ; elles ne certifient pas les autres écrans ou la zone cliquable.
- **Lecteur et impression.** Le lien « Retour au cours » déborde du conteneur de 38×38 px et recouvre le titre. Les deux captures ci-dessous le montrent. Le Markdown exporté contient bien « Lecture mixte ». L’impression headless a produit un PDF A4 d’une page sur la fixture. La boîte d’impression native et la lecture du PDF sur appareil n’ont pas été exercées.
- **Accessibilité automatique.** axe sur la synthèse : desktop `color-contrast` (3 nœuds), `label-content-name-mismatch` (1), `meta-viewport` (1), `region` (1) ; mobile `color-contrast` (1), `meta-viewport` (1), `region` (2). Le bandeau Auth est présent et peut influencer le contrôle de régions. Aucune déclaration `prefers-reduced-motion` trouvée dans la feuille. L’audit automatisé ne couvre ni lecteur d’écran ni toutes les interactions.
- **Aides à la production.** Boutons désactivés pour certaines conditions, brouillons cloud, états vides et messages d’erreur existent. Plusieurs handlers métier de sauvegarde font un `try/finally` sans retour utilisateur explicite en cas de rejet. Les actions de confirmation utilisent des dialogues natifs. L’état hors ligne dégrade le rechargement complet (voir [tests et risques](P01-A-TESTS-RISQUES.md)).

Captures fictives vérifiées visuellement :

- [Lecture — 1440 × 900](captures/lecture-desktop.png)
- [Lecture — 390 × 844](captures/lecture-mobile.png)

## Constats UX

| ID et domaine | Gravité · priorité · statut | Preuve et attendu → réel | Impact · recommandation · dépendances |
|---|---|---|---|
| A-03 · gestes | Majeur · haute · reproduit au niveau DOM | `AppShell.tsx:42–85`, `global.css:27–63`, `index.html:5–8` ; défilement natif et zoom des contenus → geste horizontal annulé hors zones exemptées, zoom navigateur restreint. | Défilement horizontal et agrandissement peuvent être empêchés. Tester gestes réels, isoler la zone de capture et rétablir les actions attendues. Dépend des tableaux, du lecteur et d’iOS physique. |
| A-04 · navigation | Mineur · normale · confirmé statiquement, rendu observé | `AppShell.tsx:6–11,98–117,148–172` ; iconographie et rôle explicites → glyphes Unicode affichés avec libellés, témoins qui ressemblent à des actions. | Cohérence interplateforme et noms accessibles variables. Vérifier les noms prononcés et le rôle de chaque contrôle avant les arbitrages visuels. Dépend de A-29 et de la conception ultérieure. |
| A-06 · pédagogie | Modéré · normale · confirmé statiquement, cartes reproduites | `RevisionPage.tsx:165–322,400–449` ; le référentiel cible un suivi des acquis → cartes, filtres et marques, sans calendrier de révision ni preuve de maîtrise. | Une marque sert de rappel binaire. Préserver la boucle de lecture existante et faire valider les métadonnées pédagogiques futures. Dépend de l’inventaire vocabulaire et des usages. |
| A-09 · calendrier | Modéré · normale · reproduit | `HomePage.tsx:39–51,79–84` ; prochaine séance future → à vendredi 21 h UTC, avec fixture vendredi 9 h, la carte affiche encore vendredi 11 décembre. L’ordre reste celui des professeurs. | Priorités temporelles et estimation trompeuses. Tester horaire passé, variable, décalage DST et plusieurs professeurs. Dépend des règles de calendrier privé et du fuseau de séance. |
| A-28 · lecteur | Majeur · haute · reproduit | `DocumentReadPage.tsx:208–215`, `global.css:917–926` ; lien lisible avec son texte → règle de bouton icône de 38×38 px, 34 px de police, chevauchement visible aux deux tailles. | Titre et action de retour se recouvrent. Ajouter une recette de non-chevauchement sur le bandeau, titres longs et polices chargées. Dépend du lecteur complet et de la cascade CSS. |
| A-29 · accessibilité et bidi | Majeur · haute · reproduit partiellement | `DocumentReadPage.tsx:50–54,396–408`, `global.css:3114–3123` et axe ; lecture et commandes compréhensibles → langue arabe du paragraphe seulement implicite, contrastes et noms à revoir. | Synthèse vocale et lecture mixte moins fiables. Tester VoiceOver, zoom, focus et contrastes par composant, y compris tableaux, citations et impression. Dépend du contrat du Markdown et des polices. |
| A-30 · redirection Auth | Modéré · normale · reproduit | `AuthGate.tsx:16–20`, `LoginPage.tsx:5–15,22–33` ; conserver destination complète → `/complet?vue=fiche` revient sans `?vue=fiche`. Le refus du compte remonte au navigateur comme exception malgré le message affiché. | Vue ou requête initiale perdue sur lien partagé ; bruit de télémétrie potentiel. Recetter query, ancre, retour et refus, et préserver l’état interne attendu. Dépend de la garde de session et des URL historiques. |
| A-35 · périmètre recherche | Modéré · normale · confirmé statiquement ; recherche arabe simple reproduite | `SearchPage.tsx:42–89,134–145` et `VocabularyPage.tsx:58–65` ; retrouver tous les contenus annoncés → corpus d’artefacts/cours/images, sources et vocabulaire séparés, plafond 50. | Couverture inégale, noms arabes translittérés non reliés systématiquement. Documenter les sources indexées et tester variantes arabes/titres, pagination et gros corpus. Dépend de A-05 et A-20. |

## Recette à compléter

Appareil physique iPhone/Safari et mode installé, zoom natif et zoom texte, geste du bord et contrôles vocaux. Tester lecteur d’écran, navigation clavier complète, focus après retour, noms des icônes et réductions de mouvement. Vérifier cinq types de documents et leurs états longs, chargement lent, erreurs Firestore/Storage, rendu avec les polices prévues, bidi avec chiffres et parenthèses, sources remaniées et impression/export avec pièces multiples. Exercer les rapports d’erreur des sauvegardes et les conflits de brouillon à deux appareils. Les étapes locales et les limites sont dans [tests et risques](P01-A-TESTS-RISQUES.md).

## Complément P01-A.1

La [galerie élargie](P01-A1-GALERIE.md) réunit 32 captures fictives avec les trois familles de polices fournies localement, dont deux captures du tableau dans WebKit. Le [complément](P01-A1-COMPLEMENT.md#ux-et-dépendances-r-04) documente la lecture longue, le retour clavier, les gestes synthétiques, les états illustrés et le contrôle axe sur les deux moteurs. La recette iPhone physique reste ouverte.
