# ATLAS — Référence de conception convergée validée

12 décembre 2026. **D055 actée** : le propriétaire valide explicitement P06, P07, P08 et P09 sur la livraison ATLAS, avec les réserves documentées, et demande la préparation du passage P10 et de la reprise technique. D051–D054 préservées. Cette validation porte sur la conception et le prototype simulé, pas une recette exhaustive ni une mise en production.

## Références immuables

| Référence | Rôle |
|---|---|
| [Dossier de livraison](https://github.com/SachaRM7/SuiviCours-Ilm/blob/cd8ac75be99cca3931570536e42e66e904ad286e/docs/ressources/refonte-v2/design/atlas/README.md), `cd8ac75be99cca3931570536e42e66e904ad286e` | Référence principale des quatre lots, preuves, index et rapports. |
| [Laboratoire convergé](https://github.com/SachaRM7/SuiviCours-Ilm/tree/3c9f171611b21706e54353bd81cdbc0fbe2d22f6/atlas-lab), `3c9f171611b21706e54353bd81cdbc0fbe2d22f6` | Source de rendu, assets, tokens, composants, comportements, prototype et tests à transférer sous forme de référence, non code produit prêt à fusionner. |
| [P06](https://github.com/SachaRM7/SuiviCours-Ilm/blob/cd8ac75be99cca3931570536e42e66e904ad286e/docs/ressources/refonte-v2/design/atlas/P06.md), [P07](https://github.com/SachaRM7/SuiviCours-Ilm/blob/cd8ac75be99cca3931570536e42e66e904ad286e/docs/ressources/refonte-v2/design/atlas/P07.md), [P08](https://github.com/SachaRM7/SuiviCours-Ilm/blob/cd8ac75be99cca3931570536e42e66e904ad286e/docs/ressources/refonte-v2/design/atlas/P08.md), [P09](https://github.com/SachaRM7/SuiviCours-Ilm/blob/cd8ac75be99cca3931570536e42e66e904ad286e/docs/ressources/refonte-v2/design/atlas/tests/RECETTE.md) | 66 SVG, 37 exemples/contextes, 20 fiches de mouvement et 15 trajets de démonstration ; 66 chemins témoins par moteur, EX partiels. |
| [Index actif](https://github.com/SachaRM7/SuiviCours-Ilm/blob/cd8ac75be99cca3931570536e42e66e904ad286e/docs/ressources/refonte-v2/design/atlas/tests/index-actif.json), [matrice](https://github.com/SachaRM7/SuiviCours-Ilm/blob/cd8ac75be99cca3931570536e42e66e904ad286e/docs/ressources/refonte-v2/design/atlas/tests/MATRICE.md), [parcours](https://github.com/SachaRM7/SuiviCours-Ilm/blob/cd8ac75be99cca3931570536e42e66e904ad286e/docs/ressources/refonte-v2/design/atlas/tests/PARCOURS.md) | 206 configurations nominales/variantes indexées, 29 surfaces, 126 états, 66 parcours, 24 EX, 37 besoins, huit FE et neuf RC. |
| [P05 validé](P05-REFERENCE-VALIDEE.md), ED2 330d9de | Référence historique des maquettes et comparaison ; ED1 préservée. |
| [Revue indépendante](P06-P09-REVUE-INDEPENDANTE-ATLAS.md) | Portée des preuves et réserves maintenues. |

Ne pas recommencer la direction artistique ni la conception générale. Comparer les rendus P10/P11 au laboratoire figé à données et tailles identiques ; pour chaque évolution, maintenir une source, un témoin actif, un commit et la justification. Les captures historiques ne prouvent pas le rendu d'un composant modifié. Les assets originaux, rôles, contrats et mouvements sont validés comme référence de conception. Les essais de nuit, le nom/logo définitifs, les licences et choix de production des polices, les seuils finaux de performance et les éventuels changements structurants ne sont pas automatiquement arrêtés.

## Réserves transférées

- Les 66 chemins ciblés et les 31 contrôles complémentaires par moteur sont des tests rapportés sur simulation ; les 24 EX ne sont pas intégralement recettés, notamment EX-08. Aucune réexécution indépendante lors de la revue. Les 734/618 configurations et 206 repères ne valent pas conformité ni exhaustivité sémantique.
- P10/P11 : transformer le système visuel en composants de produit, respecter M1-R/NT2, accès H2/S1/L1/A1, K2/K3/N3, O3/U3/E2, F2/G2/R3/P2/I2, IM2/AU2/PU2/AR2/NO2. Préserver source, attribution, versions, liens, contexte, ancre et droits ; ne pas inventer d'acquis ou de preuve. Affiner Index, geste et états complexes avec preuves, pas une nouvelle DA.
- P09/P12 : protocole physique fourni, non exécuté. Tester sur appareils autorisés Safari iPhone, PWA, VoiceOver, clavier FR/AR, zoom, zones sûres, gestes et alternatives, reduced-motion et performance. Les essais WebKit Linux ne remplacent pas Safari physique. Seuils P07/P08 proposés à confirmer avant intégration concernée ; corriger les écarts et conserver preuves. Pas de conformité WCAG globale présumée.
- T01–T09 et D016 : stockage réel, sauvegarde privée restaurable, droits, cohérence, reprise, modèles, coûts, accès externes, fidélité religieuse, publication et non-propagation PU2, détection Dot, autonomie et sécurité restent à démontrer. Pas de transfert d'une preuve sur fixture vers production. D-T-PAUSE reste active jusqu'à accord explicite de reprise.
- P10, P11, P12 et P13 restent distincts : réalisation, comparaison, recette, mise en service. Aucune autorisation de fusion, écriture réelle, migration, accès, achat ou déploiement.

[Plan proposé de passage P10 et reprise technique](../P10-PLAN-INTEGRATION-REPRISE.md). Les réalisations de ce plan ne sont pas lancées par D055.

## Transmission P10-A (D056)

Le 12 décembre 2026, le propriétaire valide le plan et autorise [P10-A, T08 local et reprise locale B](../missions/P10-A-SOCLE-INTEGRATION-CODEX.md) sur fixtures. La référence ATLAS convergée et les réserves ne changent pas. Les autres intégrations, services, tests privés et physiques, choix structurants, dépenses et déploiement restent soumis aux accords et contrôles prévus.
