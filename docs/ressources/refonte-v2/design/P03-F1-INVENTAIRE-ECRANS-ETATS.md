# P03-F.1 — Inventaire fonctionnel des écrans, surfaces et états

12 décembre 2026. **Livré pour consolidation partielle — IF2 acté (D-F01).** [Plan F](P03-F-PLAN.md). Pré-cadrage parallèle autorisé, sans clôture de D/E. Inventaire de travail non exhaustif, sans écran final, maquette, route, choix de DA ni implémentation.

## 1. Objet

Consolider ce qui doit être conçu à partir des besoins et arbitrages déjà actés, plutôt que multiplier les pages ou oublier les états secondaires. D028/M1-R, D029–D038, D039–D043, D018/D019 et UX-01/04/07/08/09/10. Conserver les entrées, retours et liens vers le même objet/version. La politique détaillée P03-E reste hors de cet arbitrage.

Sources internes : [M1-R § 2](P03-B-CONSOLIDATION.md), [C.6 § 2–3](P03-C-CONSOLIDATION.md), [D.1–D.5](P03-D-PLAN.md), [D.6 livrée pour validation](P03-D-CONSOLIDATION.md), [P02-E § 3–4](P02-E-SYNTHESE.md) (révélation progressive, continuité et richesse/simplicité), [04-DESIGN-UX](../04-DESIGN-UX.md). Transfert des références déjà documentées P02, pas de nouveau test d'ergonomie.

## 2. Q-F01 — Granularité du référentiel de conception

Deux organisations possibles du catalogue destiné à P04–P09. Les deux couvrent tous les besoins et états ; aucune ne change les destinations M1-R, les choix contextuels L1/A1 ou les droits.

| Option | Principe | Avantage / limite |
|---|---|---|
| IF1 — Catalogue par écran et vue | Chaque vue significative possède sa propre entrée de catalogue, y compris les détails et variantes contextuelles ; les états sont rattachés à chacune. | Très explicite pour commander et contrôler les maquettes, mais risque de duplication et de confondre vue logique, panneau contextuel et page autonome. |
| IF2 — Catalogue par surface fonctionnelle, avec états et variantes (recommandation) | Une entrée stable par surface/intention distincte, sous-vues, outils contextuels, états et variantes mobile/ordinateur référencés séparément. Écrans autonomes lorsque nécessaires, outils contextuels lorsque cohérents avec les décisions actées. | Préserve la continuité et la réutilisation, réduit les doublons documentaires ; risque d'omettre des variantes si leur inventaire et leur recette ne sont pas explicitement obligatoires. |

IF2 est une hypothèse recommandée : cohérente avec l'immersion L1, le retour contextuel A1, les destinations M1-R et la révélation progressive UX. Ne pas imposer un type de composant (modale, panneau, plein écran) avant exploration. Le catalogue doit néanmoins nommer et tracer chaque sous-vue et état significatif, avec sa propre preuve future. La quantité finale de maquettes ne découle pas du nombre de surfaces. Un détail accessible depuis plusieurs endroits reste une même fonction et conserve ses différents points d'entrée et retours.

**Q-F01 : IF1 — Catalogue par écran et vue, ou IF2 — Catalogue par surface fonctionnelle, états et variantes ?**

## 3. Pré-inventaire pour l'arbitrage

Familles indicatives (pas un nombre d'écrans arrêté) ; les listes C/D et les scénarios A restent la référence à réconcilier. Les surfaces de supervision et les états de publication sont réservés à la consolidation E.

| Famille | Surfaces / intentions à documenter | Variantes et états significatifs (exemples non exhaustifs) |
|---|---|---|
| Accueil | Décider quoi étudier, préparer/reprendre | HC-01–12 ; nouveauté, reprise, prochaine séance, révision, vide, erreur, hors ligne, exception réelle |
| Cours | Modules, filtres, module, sommaire de séance | Actif/futur/terminé, filtre vide, séance partielle, liens profonds et retours |
| Lecture | Lecteur texte, sommaire, réglages, recherche locale, original et versions | L1 outils fermés/ouverts, ancre, sélection, titres longs, FR/AR, ancienne version et indisponibilité |
| Supports visuels | Consultation, zoom, détail, export individuel | Tableau, schéma, frise, alternative textuelle, absent/partiel/échec |
| Approfondissement | Source, terme et passage, détail contextuel et approfondissement | A1 ; source non précisée/non retrouvée distincte d'une ambiguïté réelle ; retour exact |
| Recherche globale | Requête, résultats par nature, détail et retour | FR/AR/translittération, vide, homonymes, index local/serveur, erreur |
| Vocabulaire | Lexique distinct, détail, variantes et occurrences | Graphie, sens, contexte, retour au cours ; aucune fusion arbitraire |
| Carnet | Connaissances, Favoris, détail, création/édition/retrait | K2, K3 facultatif, brouillon, proposition IA, abandon, provenance, origine modifiée |
| Lecture active | Surligner, annoter, gérer la sélection | N3 ; édition/retrait, ancre invalide, conflit, hors ligne |
| Étude guidée | Aperçu, blocs, exercices et sortie/reprise | G2, GD-01–10, libre accès, report, retour au cours |
| Révisions | Recommandation, sélection libre/ciblée, activité et bilan | P2, RV-01–10 ; huit familles FE-01–08, CF-01–10, correction R3 à la demande, reprise |
| Progression et historique | Observations, tentatives et recommandations | I2/D043, PR-01–10, indicateurs factuels interprétables, pas de score global ; D.6 à valider |
| Continuité | Téléchargements contextuels/globaux et reprise | O3/U3, CP-01–08/SU-01–06, local/ancien, droit retiré, conflit, espace insuffisant |
| Portabilité | Exports des supports et du carnet, sauvegarde distincte | E2, sélection, aperçu, échec, récupération ; D016/T01 |
| Menu et paramètres | Accès général, réglages et compte | Accès/déconnexion, droits et sécurité à qualifier E/T03/T08 |
| Centre de contrôle et secours | Import, suivi, résultats partiels, détail, exceptions, relances et secours manuel | **Réserve E** : visibilité, politiques, notifications, permissions, preuves et conséquences à consolider |

Un état n'est pas nécessairement un écran. Exemple fictif : un support téléchargé, d'une ancienne version, avec une annotation en attente de synchronisation ; disponibilité locale, version et synchronisation sont trois dimensions indépendantes. La présentation de ces dimensions doit rester intelligible sans inventer toutes les combinaisons comme pages séparées. La même connaissance reste liée à sa source lors du passage lecteur → fiche/source → retour.

## 4. Contrat de catalogue proposé et contrôles

Pour chaque entrée : ID stable, intention et besoins/scénarios, décisions et sources, objets/version, entrée/retour, sous-vues et actions, états nominaux et non nominaux, accessibilité et FR/AR, variantes mobile/ordinateur, dépendances, contrôles futurs et statut de preuve. Documenter les états vides, chargement, erreur, indisponibilité, hors ligne, conflit, interruption, droit retiré, version/entrée périmée lorsque pertinents. Distinguer les états de production, publication, provenance, disponibilité, synchronisation et acquisition. Conserver les IDs HC/CP/SU/GD/CF/RV/PR et EX existants. Pas de cartésien artificiel des états ; recetter les coexistences à risque et les transitions significatives.

Critères de sortie F.1 : arbitrage explicite Q-F01 ; catalogue complet après consolidation D/E, liens vers besoins et parcours, états et variantes identifiables (aucun état important caché dans une famille générique), compatibilité M1-R et accès contextuels, preuve attendue pour chaque variante significative. F.2–F.4, P04–P09/P11/P12 et T01–T09 complètent la qualification. Aucun test, accès privé, DA, choix de composant, génération, coût, code ou déploiement.

## 5. Q-F01 actée — IF2 (D-F01, 12 décembre 2026)

Le propriétaire retient IF2. IF1 conservée comme alternative historique, non retenue. L'unité est la surface fonctionnelle (intention, objet, contrat), pas une route ou une maquette. Les sous-vues, outils, états et variantes significatifs restent identifiables et exigent une preuve de conception et de recette ; aucun quota de maquettes déduit du nombre de surfaces. Les variantes contextuelles peuvent être réutilisées depuis plusieurs entrées, sans perdre leurs retours propres. D028–D043 et D018/D019 maintenues. Pas de composant, disposition, DA ou technologie choisi.

### Catalogue de travail IF2 (stable, à compléter après D/E)

Les IDs SF ci-dessous sont de nouveaux repères de conception, non des routes. Ils déclinent les 16 familles de § 3 ; les états et parcours existants gardent leurs propres IDs. Les groupements restent ajustables sans effacer les anciens liens. Les références PC/PD sont celles des consolidations C/D ; D.6 reste à valider à la base de ce lot.

| ID | Surface / sous-vues significatives | Parcours et états de référence |
|---|---|---|
| SF-01 | Accueil : suggestion H2, reprise, préparation, nouveauté, révision | PC-01/02/18, PD-09, HC-01–12 |
| SF-02 | Liste des modules et filtres | PC-03 ; actifs, futurs, terminés, filtre vide, retour |
| SF-03 | Module et séances | PC-02/03 ; passé, futur, indisponible, accès direct |
| SF-04 | Sommaire de séance S1 | PC-04/07/18 ; supports partiels, original/version, guidage |
| SF-05 | Lecteur L1 et outils (sommaire interne, réglages, recherche locale) | PC-05/06 ; ancre, texte FR/AR, outils fermés/ouverts, zoom |
| SF-06 | Original et historique des versions | PC-04/05, PD-13 ; version ancienne, choix explicite |
| SF-07 | Consultation de supports visuels et détail | PC-04/15 ; type de support, zoom, alternative textuelle, absent |
| SF-08 | Détail contextuel A1 / approfondissement | PC-09 ; source/terme, preuve disponible ou absente, ambiguïté réelle, retour |
| SF-09 | Recherche globale et résultats par nature | PC-08 ; vide, requête, erreur, FR/AR, local/distant, retour |
| SF-10 | Lexique global et détail du terme, occurrences | PC-08/09, PD-03/10 ; variantes, homonymes, provenance |
| SF-11 | Carnet — Connaissances, détail et organisation K2 | PC-11 ; vide, enregistrement simple, origine, retrait |
| SF-12 | Carnet — Favoris et passage sauvegardé | PC-10/11 ; vide, retour origine/version, retrait |
| SF-13 | Assistance K3 à la création de fiche | PC-12 ; proposition, contrôle, abandon, erreur, dépendances E |
| SF-14 | Sélection, surlignage et annotations N3 | PC-10/14 ; saisie/édition/retrait, ancre, conflit |
| SF-15 | Aperçu et parcours guidé G2, bloc, sortie et reprise | PC-07, PD-01/02/07/08 ; GD-01–10 |
| SF-16 | Entrée Révisions, recommandation P2 et sélection libre/ciblée | PD-09/10 ; RV-01–10 |
| SF-17 | Activité pédagogique : huit familles FE-01–08 | PD-03–05, PD-10 ; modalités distinctes, aide/révélation, GD/CF/RV |
| SF-18 | Correction R3, comparaison, demande facultative et feedback | PD-03–07 ; CF-01–10 ; réserve droits/coût E |
| SF-19 | Bilan et choix de suite, en guidage ou révision | PD-08/11 ; PR-02/10, RV-05/10 |
| SF-20 | Progression I2 et détail par connaissance | PD-12 ; PR-01–10 ; unité/période/périmètre/dénominateur |
| SF-21 | Historique des observations et tentatives | PD-12/13 ; correction tardive, ancienne version, pas de double comptage |
| SF-22 | Téléchargement contextuel et gestion locale | PC-13/17 ; CP-01–08, O3 |
| SF-23 | Continuité U3 : reprise, synchronisation, conflits | PC-14, PD-14/15 ; SU-01–06 (dimension transversale, pas écran obligatoire) |
| SF-24 | Export support propre/personnalisé et graphique | PC-15 ; E2, sélection, aperçu, échec |
| SF-25 | Export carnet global ou ciblé | PC-16 ; périmètre, données personnelles choisies, fichier |
| SF-26 | Sauvegarde/restauration distincte | PC-17 ; contrôles D016/T01 et autorisations, réserve E |
| SF-27 | Menu général, paramètres, compte et accès | PC-17 ; authentification, droits, déconnexion, réserve E |
| SF-28 | Centre de contrôle, imports et traitements | PC-18 ; **réserve E** pour surfaces, états et détails |
| SF-29 | Exceptions et interventions, secours manuel | PC-17/18 ; **réserve E** pour critères et parcours, D018/D019 |

Ce catalogue de 29 repères est une base de travail, non un inventaire exhaustif définitif ; aucune surface de E inventée. Les états CP/SU/HC/GD/CF/RV/PR et les variantes FR/AR, mobile/ordinateur, accessibilité et interruptions s'appliquent aux surfaces pertinentes, même lorsque celles-ci partagent un composant. F.2 complète les retours ; F.3 relie besoins et cas de recette ; après E, compléter les réserves et vérifier l'exhaustivité avant F.4. IF2 acté, F.1 livré pour consolidation partielle ; catalogue final non validé.

Actualisation 12 décembre 2026 : D044 actée, référence D.6 validée ; NT2/D-F02 actée, voir [F.2 § 6](P03-F2-PARCOURS-INTERACTIONS.md#6-q-f02-actée--nt2-d-f02-12-décembre-2026). E.1 engagé, Q-E01 ouverte, réserves E maintenues. Catalogue de travail non définitif.

## 6. Réconciliation finale après D050

P03-E et sa référence validés. IF2/D-F01 maintenue ; [catalogue F.4](P03-F4-CATALOGUE-IF2.md) complète les 29 repères SF sans renumérotation, avec sous-vues historiques, entrées/retours et variantes. SF-13/18/26–29 : droits/coûts, sauvegarde, paramètres, contrôle, NO2, exceptions AR2 et secours. Les réserves E précédentes sont historiques ; les qualifications techniques demeurent. F.1 consolidé, F.4/P03 à valider (D051 proposée).
