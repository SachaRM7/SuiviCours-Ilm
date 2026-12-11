# P03-F — Plan de consolidation de l'architecture d'expérience

12 décembre 2026. **Pré-cadrage engagé sur demande explicite du propriétaire**, en parallèle du traitement P03-E dans une autre discussion. Base vérifiée après réconciliation concurrente : `b3386ddd7a7111733f6e91c42100c0bdcb250395`. P03-A/B/C validés, D.1–D.5 actés (I2/D043), D.6 livrée pour validation (D044 proposée). P03-D et P03-E non validés à cette base. Ce travail parallèle ne vaut pas clôture ou validation de D/E, ni lancement de P04.

État actualisé au 12 décembre : D044 actée, D validé ; E.1 engagé (Q-E01 ouverte), base réconciliée `a9c491506322c28f6bd2898412b6d252b760f185`.

## Finalité et dépendances

Produire la référence fonctionnelle complète, traçable et testable de l'expérience V2, avant les directions artistiques. Ne pas rouvrir les choix M1-R, H2/S1/L1/A1, K2 + K3 facultatif, N3, O3/U3/E2 ou F2/G2/R3/P2/I2 sans contradiction ou demande explicite. D010/D016/D018/D019 maintenues. Les surfaces et états dépendant de D/E sont réservés et à compléter après leurs consolidations ; ne pas inventer les politiques de publication, notifications, permissions, arbitrages ou coûts en F.

Sources : [P03-A](P03-A-BESOINS-USAGES.md) (37 besoins et 24 scénarios), [M1-R](P03-B-CONSOLIDATION.md) § 2/4/5/6, [P03-C](P03-C-CONSOLIDATION.md) § 2–6, [P03-D](P03-D-PLAN.md), [D.5](P03-D5-PROGRESSION-HISTORIQUE.md), [D.6 livrée pour validation](P03-D-CONSOLIDATION.md), [P02-E](P02-E-SYNTHESE.md) UX-01–10, [règles UI/UX](../04-DESIGN-UX.md), [pipeline](../03-PIPELINE.md), [roadmap](../05-ROADMAP.md). Consultation documentaire ciblée, aucun nouveau benchmark, prototype ni recette.

## Sous-lots proposés

| Sous-lot | Livrable / critère de sortie | État |
|---|---|---|
| F.1 | [Inventaire fonctionnel](P03-F1-INVENTAIRE-ECRANS-ETATS.md) : granularité des surfaces, états et variantes, entrées/retours, réserve D/E ; arbitrage Q-F01 | Livré pour consolidation partielle : IF2/D-F01, SF-01–29, réserves D/E |
| F.2 | [Parcours et interactions transversales](P03-F2-PARCOURS-INTERACTIONS.md) : navigation, contexte, retours, reprise, états croisés, 13 situations FT ; cohérence mobile/ordinateur | Livré pour consolidation partielle : NT2/D-F02, FT-01–13 |
| F.3 | [Couverture et critères de recette](P03-F3-COUVERTURE-RECETTE.md) : matrices de travail 37 besoins/24 scénarios, neuf groupes RC, reports T01–T09, réserves E | Livré pour consolidation partielle : CR2/D-F03, 37 besoins/24 scénarios, neuf RC |
| F.4 | [Préparation et liste de reprise](P03-F4-PREPARATION-CONSOLIDATION.md) : référence finale A–E, arbitrages et preuves, inconnues, conditions de passage P04 ; validation explicite | Préparation livrée, consolidation finale bloquée par E |

État de reprise : IF2, NT2 et CR2 actées (D-F01–03). IM2/D045 actée, E.2 engagée à la base `d458b7ff9dff1d9bf6079236a3f0427b0f8095eb`. Travail indépendant F terminé ; compléter les réserves et soumettre la référence finale seulement après E.6 validé.

## Travail parallèle et contrôle de sortie

F.1–F.3 peuvent instruire les points indépendants de D/E ; marquer les dépendances ouvertes, relire les dernières décisions des lots D/E avant de figer le catalogue et les parcours. Préserver les IDs existants et utiliser des identifiants F propres aux nouvelles surfaces. Ne pas transformer une liste de surfaces en liste de routes, écrans finaux ou maquettes. Les cas secondaires, erreurs, états de coexistence et conditions d'accessibilité doivent rester traçables. Pas de nouvelle fonctionnalité majeure, choix de DA, schéma technique, permission, dépense ou mise en production.

F.4 et le passage P04 ne peuvent être soumis à validation qu'après réconciliation de toutes les décisions D/E, contrôle documentaire de couverture (besoins, scénarios, états, patrimoine et reports) et revue explicite du propriétaire. La recette réelle et les contrôles D016 restent dus. Ne pas prétendre avoir testé l'application à partir d'une matrice. En cas de modifications simultanées du dépôt, partir du dernier commit vérifié et préserver les contributions des autres lots.
