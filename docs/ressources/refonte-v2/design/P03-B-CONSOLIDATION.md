# P03-B — Référence fonctionnelle consolidée M1-R

11 décembre 2026. **Validé par le propriétaire (D028).** Cette synthèse reprend les arbitrages du propriétaire D022–D027 et la cartographie P03-A validée D020. Elle prévaut pour la lecture de l'organisation cible sur les propositions historiques de [P03-B](P03-B-ARCHITECTURE-NAVIGATION.md). La disposition fonctionnelle de base et le document consolidé sont validés, avec leurs limites et reports. Aucune interface finale, route V2 technique, taxonomie doctrinale, politique de synchronisation, implémentation ou déploiement validé.

Sources : [P03-A](P03-A-BESOINS-USAGES.md) (37 entrées, 24 scénarios, § 11), [P03-B](P03-B-ARCHITECTURE-NAVIGATION.md) (§ 2, 4–7, 11–16), [plan P03](P03-PLAN.md), [registre](../06-DECISIONS.md), [vision](../01-VISION.md), [règles UI/UX](../04-DESIGN-UX.md), [P02-D](P02-D-MOTION-SUPERVISION.md) § 5, [audit des parcours P01](../audit/P01-A-PARCOURS-UX.md), [clôture P01](../audit/P01-BC-CLOTURE.md) et [pipeline](../03-PIPELINE.md) D018/D019. Les mécanismes de référence de P02-A/B et les vérifications documentaires du § 12 de P03-B sont conservés avec leurs limites. Aucun nouveau benchmark externe, test d'usage, mesure physique ou accès privé effectué dans cette consolidation.

## 1. Arbitrages de référence

| Question | Choix confirmé | Limite |
|---|---|---|
| Q-B01 / D022 | Destinations explicites, Accueil central, Cours/Révisions à gauche, Carnet et cinquième espace à droite ; recherche indépendante en haut à droite. | D021 partiellement remplacée ; ordre exact dans les paires, présentation desktop et rendu ouverts. |
| Q-B01bis / D023 | Vocabulaire si le lexique global est distinct du Carnet, sinon Connaissances. | D025 confirme le carnet personnel à deux vues, sans absorption du lexique ; Vocabulaire est la cinquième destination dans le périmètre actuel. L'alternative conditionnelle n'est pas un sixième onglet. |
| Q-B02 / D024 | Modules en priorité dans Cours, filtres professeur et discipline. | Aucun classement doctrinal imposé, tri et filtres détaillés à concevoir. |
| Q-B03 / D025 | Carnet : Connaissances et Favoris, deux vues distinctes. | Forme des entrées, classement, interactions, export à concevoir ; pas de conversion automatique des favoris. |
| Q-B04 / D026 | Recherche globale avec résultats regroupés par nature de contenu. | Familles et ordre précis, pertinence, filtres, index et périmètre local à concevoir. |
| Q-B05 / D027 | Actions contextuelles et menu général pour la gestion transversale. | Pas de nouvel onglet technique, menu et politiques de gestion à concevoir. |

## 2. Carte des destinations et accès

Schéma de principe mobile (ordre au sein des paires illustratif, menu à gauche proposé non acté, aucun style de bouton flottant imposé).

```text
[Menu général]                         [Recherche globale]
                  Espace de contenu

[ Cours ] [ Révisions ] [ ACCUEIL ] [ Carnet ] [ Vocabulaire ]
```

Sur ordinateur, conserver les mêmes intentions, destinations, objets et retours ; recherche indépendante et accès général visibles. L'adaptation spatiale (barre horizontale, latérale, panneaux) reste à explorer. L'interface française reste LTR et le contenu arabe correctement orienté. Le lecteur immersif peut adapter la présence des barres ; aucune action critique ne doit être accessible seulement par geste ou survol.

| Surface | Rôle principal | Vues, relations et accès à concevoir (pas une liste d'écrans finaux) |
|---|---|---|
| Accueil | Décider quoi étudier, préparer/reprendre | Prochaine séance pertinente, reprise, nouveautés et révision recommandée ; accès libre, états vides utiles. Aucun écran de suivi pendant le cours. |
| Cours | Retrouver les enseignements | Modules d'abord, professeur/discipline en filtres ; actifs au premier plan, accès anciens/à venir ; Module → Séance → Support. Vue des cours disponibles localement et téléchargements. |
| Séance / lecteur | Étudier le même cours librement ou avec guidage facultatif | Texte, fiche, synthèse, schéma, original, sources, termes, versions ; action PDF ou graphique auprès du support ; favori, retour exact au passage ; pas de checklist de production. Formats précis en C/D. |
| Révisions | Apprentissage actif | Recommandations selon acquis/difficultés, activités et historique/progression ; retour au passage/version ; choix libre, reprise, aucune métrique spirituelle/globale inventée. |
| Carnet | Patrimoine personnel sélectionné | Connaissances et Favoris ; provenance, retrait non destructif et export. Liens vers objets existants, pas de lexique dupliqué. |
| Vocabulaire | Lexique de l'ensemble des cours | Arabe, translittération, sens, variantes, occurrences ; accès direct ou contextuel depuis passage/recherche, liaison facultative vers le carnet, mémorisation via Révisions. |
| Recherche globale | Retrouver un objet sans connaître son chemin | Regroupement par nature ; notions/passages, cours/supports, termes, références, éléments personnels (familles proposées) ; résultat contextualisé ; retour à requête et filtres. Recherche locale distincte. |
| Menu général | Opérations transversales | Paramètres, permissions, sauvegarde/restauration, gestion globale des téléchargements et Centre de contrôle. Déconnexion/persistance ; pas d'action sensible sur simple ouverture. |
| Centre de contrôle | Superviser le pipeline, intervenir exceptionnellement | Imports, disponibilité, versions, jobs, coûts, modèles, historique, reprises, secours manuel, accès et exceptions. Détail aussi accessible depuis l'objet affecté ou une sollicitation réellement nécessaire. |

### Invariants fonctionnels

- Module, séance, support, version et passage conservent leur identité depuis toutes les entrées. Professeurs, disciplines, thèmes et types sont des dimensions, pas des copies ni classements imposés. Taxonomie des 18 familles : P03-B § 2.
- Préparation avant séance et étude après ; écoute exclusive Q-A03, aucune utilisation App Ilm en direct.
- Conserver contexte et position lors de la consultation d'une source, d'un terme, d'un résultat, d'un favori, d'une révision ou d'un export ; versions, conflits, anciennes données et retours explicites. Un lien périmé ne doit pas renvoyer silencieusement ailleurs.
- D018/D019 : restituer les paroles claires du professeur et publier les supports admissibles sans exiger une référence externe à chaque enseignement. Distinguer capture ambiguë, provenance, preuve documentaire et ajout IA. Isoler les seuls éléments réellement non admissibles et leurs dépendances ; intervenir uniquement si nécessaire.
- Distinguer disponibilité locale, synchronisation, version, production, vérification documentaire et acquis pédagogiques. Pas de faux résultat, pourcentage de traitement inventé ni perte de progression silencieuse.
- PDF, support exporté, export du carnet et ZIP de consultation ne remplacent pas une sauvegarde restaurable. D016/T01 demeurent préalables à toute migration ou écriture de masse.

## 3. Parcours de référence révisés

Onze tâches de P03-B § 4, mêmes hypothèses : départ de l'accueil authentifié, raccourcis disponibles lorsqu'ils sont pertinents, module/résultat connu dans la liste ; une action = activation d'un lien/contrôle ou validation de requête ; pas de saisie, scroll, attente, choix fin de contenu ou confirmations système comptés. Vues de détail et menus internes hypothétiques. Nombres théoriques, non mesures de temps ni score UX. Les variations d'ordinateur doivent préserver les objectifs et le contexte ; aucun placement desktop ou raccourci clavier n'est considéré réalisé.

| Tâche commune | Chemin M1-R | Actions théoriques | Contrôle/repli |
|---|---|---:|---|
| T1 Retrouver une notion et ouvrir sa source | Recherche globale → valider requête → passage → source | 4 | +1 si ouverture préalable d'une catégorie ; FR/AR, contexte, retour requête/filtres. |
| T2 Préparer la prochaine séance | Préparer depuis Accueil → support précédent | 2 | Raccourci proposé ; sinon Cours → module → séance précédente → support (4). |
| T3 Retrouver une ancienne fiche | Cours → module → séance → fiche | 4 | Filtres supplémentaires éventuels à compter ; retour liste filtrée. |
| T4 Reprendre une lecture | Reprendre depuis Accueil | 1 | Sinon T3 ; version/position et état local ou synchronisé à vérifier. |
| T5 Nouveau cours, guidage facultatif | Nouveau cours depuis Accueil → Étudier avec guidage | 2 | Sinon Cours → module → séance → guidage (4) ; accès libre aux supports. |
| T6 Retrouver un passage favori | Carnet → Favoris → passage | 3 | Version exacte et retrait non destructif. |
| T7 Démarrer une révision recommandée | Réviser maintenant depuis Accueil | 1 | Sinon Révisions → commencer (2) ; distinguer file vide et panne. |
| T8 Ouvrir un support local déjà disponible | Cours → Hors ligne → séance → support | 4 | Vue locale proposée, module intermédiaire éventuel +1 ; ne pas simuler un document absent. |
| T9 Accéder à l'export du carnet | Carnet → Exporter | 2 | Périmètre/format à concevoir, choix/confirmations hors décompte. |
| T10 Accéder à une exception actionnable signalée | Alerte explicite → détail | 2 | Lien direct éventuel =1 ; sans alerte, Menu → Contrôle → Exceptions → détail (4). D018/D019. |
| T11 Accéder à la gestion des sauvegardes | Menu général → Sauvegardes | 2 | Entrée de menu proposée, aucune restauration exécutée ; contrôles/confirmations indispensables. |

Compléments sur papier (sans nouveaux IDs de scénarios) : Vocabulaire → terme (2 si visible), depuis passage par commande contextuelle (1 si disponible), retour sans perte de contexte ; PDF ou graphique déjà ouvert → Exporter/Télécharger (1 pour atteindre l'action, pas pour garantir un fichier généré). Menu → Paramètres/Contrôle (2 sous réserve de structure finale). Tester absence de raccourcis, droits, erreurs et reprise sur les deux appareils. Les totaux historiques M1/M2/M3 sont conservés dans le dossier comparatif ; aucune amélioration mesurée de M1-R revendiquée.

## 4. Compatibilité fonctionnelle avec l'existant

D016/T01 avant migration ; identifiants, paramètres, ancres, historique et données réelles préservés. Tableau de destinations logiques, pas de routes nouvelles décidées. À recetter : liens profonds et query string après authentification, anciens favoris, retour navigateur, état introuvable, liens support/version.

| Accès historique (P01) | Équivalence M1-R |
|---|---|
| /login, garde Auth, déconnexion | Accès privé, destination demandée restaurée ; paramètres menu général |
| / | Accueil |
| /cours | Cours, modules d'abord, filtres |
| /modules/:moduleId | Module : séances, supports, accès à poursuivre, archive ZIP |
| /modules/:moduleId/a-terminer | État du module et lien contrôle contextuel si nécessaire |
| /modules/:moduleId/:rayon | Vues filtrées des types de supports du module, recherche locale |
| /cours/:courseId/ressources ; /cours/:courseId ; /cours/:courseId/complet | Même séance et supports, guidage facultatif, original/archives et sources |
| /cours/:courseId/:type | Lecteur : version, marques et export |
| /cours/:courseId/:type/edit | Édition/reprise de brouillon autorisée, historique/conflits, distincte de lecture |
| /cours/:courseId/images/new | Ajout manuel de support, secours/contrôle autorisé |
| /images/:courseId/:imageId | Support graphique : consultation, provenance, téléchargement, navigation contextuelle |
| /nouveau-cours | Import/création de secours via centre de contrôle |
| /cours/:courseId/traitement | Contrôle séance : détail, reprises, coûts et droits |
| /cours/:courseId/sources | Sources associées en lecture, arbitrages autorisés en contrôle |
| /recherche | Recherche indépendante, résultats par nature ; requête/périmètre conservés |
| /revision | Révisions : activités, recommandations, marques, tentatives et progression |
| /vocabulaire | Destination Vocabulaire + liens depuis cours, recherche et révision |
| /prompts | Centre de contrôle/réglages traitement ; exclu de recherche d'étude |
| * ; états introuvables | État explicite et retour adapté |

Préserver les acquis d'édition, secours, restauration et exports sans valider leurs comportements actuels à risque. Pas de suppression du seul fait du déplacement.

## 5. Traçabilité des besoins et scénarios

Vérification de couverture fonctionnelle, non de réalisation. Détail de chaque besoin et scénario dans P03-A ; taxonomie et comparaisons dans P03-B § 2–7. Ne pas transformer l'hypothèse B-A04 en fonctionnalité obligatoire.

| Besoins couverts | Surface / règle et suite |
|---|---|
| B-A01, B-A02 | Accueil, préparation et reprise C |
| B-A03, B-A04 | Écoute exclusive, pas de suivi direct ; notes ultérieures hypothétiques C/E |
| B-A05, B-A06 | Séance, disponibilité, contrôle D018/D019 C/E/T02–05/T09 |
| B-A07, B-A08 | Lecteur, original/version C |
| B-A09, B-A10 | Vocabulaire, sources contextuelles, recherche C/D/T05 |
| B-A11, B-A12, B-A13 | Reprise, marques existantes, supports libres C/T08 |
| B-A14, B-A15, B-A16, B-A17 | Révisions, corrections, recommandations et progression D/T07 |
| B-A18, B-A19, B-A20 | Cours par modules, recherche globale, connaissances liées C/D/T06 |
| B-A21, B-A22, B-A23, B-A24 | Patrimoine, publication et exceptions ciblées C/E/T01/T09 |
| B-A25, B-A26, B-A27 | Contrôle, secours, versions et corrections C/E/T01/T08 |
| B-A28, B-A29, B-A30 | Cours hors ligne, menu/permissions, continuité C/D/E/T03/T08 |
| B-A31 | Guidage facultatif dans séance, reprise C/D |
| B-A32, B-A33 | Deux vues du carnet, provenance C |
| B-A34, B-A35, B-A36, B-A37 | Exports contextuels, sauvegarde distincte C/E/T01/T06/T08 |

| Scénarios de référence | Prise en charge / contrôles futurs |
|---|---|
| EX-01, EX-02 | Accueil/préparation, nouveautés sans interrompre lecteur C/E |
| EX-03, EX-04 | FR/AR, contexte, retour au passage, recherche par nature C |
| EX-05, EX-06 | Révision, erreurs et requalification de version C/D/E |
| EX-07, EX-08, EX-09 | Contrôle contextualisé, états réels, continuité/accessibilité C/E/T08 |
| EX-10, EX-11, EX-12 | Historique/export, liberté/guidage, écoute exclusive C/D/E |
| EX-13, EX-14 | Deux vues carnet, sources, recommandations C/D |
| EX-15, EX-16, EX-17 | Publication contrôlée, arbitrage et requalification E/T09 |
| EX-18, EX-19, EX-20 | Fidélité au cours et contrôle incertitudes réelles C/D/E |
| EX-21, EX-22, EX-23, EX-24 | Offline, progression multiappareil, exports et restauration C/D/E/T01/T06/T08 |

## 6. Contrôles de sortie et reports

| Critère P03-B | État et preuve documentaire |
|---|---|
| Comparer au moins deux modèles crédibles | Trois modèles M1/M2/M3 comparés dans P03-B § 3–4 ; M1-R révisé avec arbitrages et justification ciblée § 11–16. |
| Organisation et navigation explicites | Six qualifications Q-B01/Q-B01bis/Q-B02–05 renseignées, condition D023 satisfaite dans le périmètre actuel ; carte et frontières § 1–2. |
| Parcours mobile/ordinateur | Onze tâches communes mises à jour § 3 ; équivalences, continuité et risques ; aucun test sur appareils. |
| Compatibilité avec les acquis | Matrice § 4 reliée à l'audit P01 ; aucune migration ou correction exécutée. |
| Couvrir besoins et scénarios | § 5, 37 entrées et 24 scénarios reliés aux lots ; pas de preuve de réalisation. |
| Décisions et incertitudes | D022–D027 actées, D028 proposée ; reports ci-dessous. |

Risques ouverts : densité des cinq destinations sur petit écran/zoom, confort de la recherche en haut à droite à une main, découvrabilité du menu, chevauchement Carnet/Vocabulaire, résultats répétitifs, retours de lecteur/restauration du contexte, cohérence desktop. Vérifier lors des maquettes et du prototypage, y compris états secondaires et gestes accessibles. Les preuves P02 et la comparaison sur papier ne valent pas tests d'ergonomie ou de performance. Respecter les exigences de justification des recommandations UI/UX (04-DESIGN-UX).

Reports explicites :
- P03-C : détail accueil et préparation/reprise, bibliothèque, parcours de séance, lecteur FR/AR, choix libre/guidage, sources/original/versions, interactions carnet/favoris/vocabulaire, résultats et filtres de recherche, exports de consultation, accès hors ligne. États et contrôles sans préjuger DA ou stockage.
- P03-D/T07 : formats, feedback, planification adaptative, progression honnête, conflits de tentative ; ni algorithme, ni score global, ni cadence obligatoire décidés.
- P03-E/T02–T05/T09 : expérience supervision, publication et exceptions D018/D019, notifications, secours, permissions, coûts, accès Granola/Dot/MCP et preuves des sources. Ne pas traiter la seule absence de référence externe comme incertitude sur un enseignement clair.
- P03-F : consolider inventaire d'écrans/états, critères de recette, décisions et validation P03 avant P04.
- P04–P09/P11/P12 : direction artistique, maquettes mobile/desktop, assets originaux, design system, motion, choix détaillés de disposition, proto et recettes physiques. Vérifier 390 CSS px et largeur réduite/reflow 320 CSS px, zoom, clavier/VoiceOver, gestes natifs, retour/focus, FR/AR, performance. Pas de conformité acquise.
- T01/T03/T06/T08/P10/P13 : inventaire, sauvegarde/restauration privée vérifiée avant migration, exports, synchro et cache sécurisé, contrats et contrôles d'intégrité, compatibilité et mise en service autorisée. D016 maintenue. Aucun changement de production autorisé.

## 7. Proposition de clôture

D028 proposée : accepter P03-B et cette référence fonctionnelle M1-R avec les limites et reports ci-dessus, puis autoriser P03-C — Parcours d'étude, lecture, bibliothèque et approfondissement. Les décisions D022–D027 sont actées indépendamment de la validation de ce livrable. Jusqu'à accord explicite : **P03-B à valider ; P03-C à faire**. Aucun code, prototype exécuté, test sur corpus réel, contrôle de restauration, accès privé, achat ou déploiement.

## 8. Validation actée

11 décembre 2026 : le propriétaire valide explicitement P03-B et la référence fonctionnelle consolidée M1-R et demande d'engager P03-C. D028 est actée ; la proposition § 7 est conservée comme trace historique avant accord. Les contrôles et reports § 6 restent ouverts. Voir [plan P03-C](P03-C-PLAN.md) et [C.1](P03-C1-ACCUEIL-REPRISE.md). P03-C en cours ; P03-D à F non engagés. Aucune implémentation, DA, recette physique, sauvegarde effective, dépense ou autorisation de production déduite de cet accord.
