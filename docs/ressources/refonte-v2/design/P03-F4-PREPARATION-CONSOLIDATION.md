# P03-F.4 — Préparation de la consolidation finale (réserve E)

12 décembre 2026. **Préparation documentaire livrée ; consolidation finale bloquée par P03-E.** Base réconciliée : `d458b7ff9dff1d9bf6079236a3f0427b0f8095eb`. P03-A/B/C/D validés (D020/D028/D038/D044), E.1/IM2 actée D045, E.2 en cours (Q-E02 ouverte), F.1–F.3 : IF2/D-F01, NT2/D-F02, CR2/D-F03 actées. Ce document est un point de reprise et une liste de contrôles, non la référence finale, ni une proposition de validation P03 ou d'engagement P04. Ne pas inventer Q-F04 : tout nouvel arbitrage doit découler d'une contradiction ou question réelle après E.

## 1. Socle de reprise

| Domaine | Référence | État |
|---|---|---|
| Usages | [P03-A](P03-A-BESOINS-USAGES.md) : 37 besoins, 24 scénarios, Q-A01–07 | Validé D020 |
| Navigation | [M1-R](P03-B-CONSOLIDATION.md) : cinq destinations, recherche indépendante, menu transversal | Validé D028 |
| Étude | [C.6](P03-C-CONSOLIDATION.md) : D029–D037, 18 parcours PC | Validé D038 |
| Pédagogie | [D.6](P03-D-CONSOLIDATION.md) : D039–D043, huit familles FE, 15 parcours PD, 40 états GD/CF/RV/PR | Validé D044 |
| Automatisation | [Plan E](P03-E-PLAN.md), [E.1](P03-E1-IMPORT-RATTACHEMENT.md) : IM-01–12, IM2/D045 ; [E.2](P03-E2-PRODUCTION-SUPPORTS.md), Q-E02 ouverte à cette base | En cours ; intégrer E.1–E.6 et validation explicite |
| Catalogue | [F.1](P03-F1-INVENTAIRE-ECRANS-ETATS.md) : IF2, 29 repères SF | Choix acté, catalogue provisoire |
| Continuité | [F.2](P03-F2-PARCOURS-INTERACTIONS.md) : NT2, 13 FT | Choix acté, parcours à réconcilier avec E |
| Recette | [F.3](P03-F3-COUVERTURE-RECETTE.md) : CR2, 37 besoins/24 scénarios, neuf RC | Choix acté, matrice provisoire |

Conserver D010/D016/D018/D019 et UX-01–10. Les décisions actées dans E prévalent sur une hypothèse F antérieure. Préserver les IDs existants ; les références nouvelles restent distinctes et justifiées. D013/D014 demeurent des propositions tant qu'aucune validation ultérieure n'est constatée. IM2 : rattachement aux séances existantes univoques ou création unique dans un module existant seulement sous conditions D045 ; aucun professeur/module créé automatiquement. Q-E02 AU1/AU2 non tranchée à cette base.

## 2. Contrôle documentaire préalable

Comparaison des IDs de lignes B-A et EX entre P03-A/C.6 et F.3 : 37/37 et 24/24, aucun ID manquant. Comptage des IDs uniques SF : 29, FT : 13, RC : 9. P02-E § 6 : 35 constats A-01–35 mentionnés, sans ID manquant. Ces décomptes ont été effectués sur le référentiel au commit initial 301119830315f6a3a7851a6defb6d0d589e0f0c8 ; ils ne prouvent ni concordance sémantique exhaustive, ni couverture définitive, ni réussite d'un test. Les états HC/CP/SU/GD/CF/RV/PR/FE/IM et les cas E ultérieurs devront être reliés individuellement aux contrôles pertinents. Les lignes de F.3 restent non exhaustives.

## 3. Rattachement de travail des constats P01 aux contrôles CR2

Source : [P02-E § 6](P02-E-SYNTHESE.md), [02-AUDIT](../02-AUDIT.md) et [clôture P01/D016](../audit/P01-BC-CLOTURE.md). Les onze groupes reprennent les 35 IDs historiques, sans reclasser leur gravité ni prétendre à un correctif. Les liens RC sont proposés et à vérifier lors de la consolidation ; les cas techniques restent à détailler par constat. Les jalons D016 restent impératifs.

| Constats | Contrôles de travail | Jalons principaux |
|---|---|---|
| A-01/02/04 — CSS, traitement, navigation | RC-01/02/08/09 | P04–P08/P10/P11/P12 |
| A-03/28/29 — gestes, lecteur, accessibilité/bidi | RC-02/03/09 | P05/P07–P09/P11/P12/T08 |
| A-05/11/12/35 — lectures, identifiants, chargement, recherche | RC-01/02/06/09 | T01/T08/P10/P12 |
| A-06/20 — révisions, vocabulaire et héritage | RC-03/05/06 | T07/T08/P09/P10/P12 |
| A-09/30 — calendrier, retour Auth | RC-01/02/06 | P08/P09/P10/P12/T08 |
| A-13/14/16/17 — numérotation, versions, Storage, sauvegarde | RC-02/06/07/08 | T01 avant migration, T08/P10/P12/P13 |
| A-15/21/22/25 — sources résiduelles, publication, provenance, obsolescence | RC-03/05/08 | E/T04–T07/T09/P10/P12/P13 |
| A-23/24/26/27 — jobs, brouillons, coûts, audio | RC-04/06/08 | E/T02/T03/T04/T09/P10/P12 |
| A-18/19/31 — autorisations, données, contenu externe | RC-03/06/07/08 | E/T03/T08/P10/P12/P13 |
| A-32 — PWA hors ligne | RC-06/09 | T08/P09/P10/P12 |
| A-07/08/10/33/34 — tests, documentation, déploiement, dépendances, règles/CI | Tous RC pertinents ; contrôles transversaux techniques | T03/T08/P05/P07–P12/P13 |

Aucun des 35 constats déclaré corrigé. Les contrôles P01 sur échantillons/stubs/émulateur ne sont pas des preuves de restauration du corpus réel, de runtime Cloud Tasks, de Safari physique ou d'autonomie effective.

## 4. Liste de reprise après validation E.6

- [ ] Relire la tête actuelle de `refonte/v2`, les sept documents de pilotage et les références E complètes ; vérifier décision de validation explicite E, décisions actées/abandonnées et éventuelles contradictions.
- [ ] Compléter SF-28/29 et les surfaces liées, sans anticiper les politiques E (import, états, contrôle, coûts, notifications, permissions, secours). Relier toutes les sous-vues/variantes et états significatifs IF2.
- [ ] Réconcilier FT-01–13 et les parcours E avec C/D ; vérifier arrivée tardive, exception, retour exact, repli et reprise NT2, sans écrasement ou perte de droits.
- [ ] Compléter la matrice CR2 : 37 besoins, 24 scénarios, PC/PD/FT et parcours E, toutes familles FE et états détaillés ; chaque contrôle possède un résultat attendu et un jalon de preuve. Vérifier les cas non applicables justifiés et les coexistences à risque.
- [ ] Vérifier la traçabilité des 35 constats P01, les dix principes UX et la compatibilité avec les données, fonctions et liens historiques. Confirmer reports T01–T09, obligations D016, séparation patrimoine/export/sauvegarde.
- [ ] Examiner les inconnues, choix techniques non actés, permissions et limites de coûts. Ne pas valider une implémentation ou un accès non testés.
- [ ] Produire la véritable référence consolidée F.4 avec inventaire réconcilié, décisions A–F, couverture, critères et risques ; documenter les contrôles réellement effectués et non effectués.
- [ ] Soumettre P03-F et P03 à validation explicite du propriétaire, puis solliciter l'accord de passage P04. Aucune DA explorée ou retenue par ce pré-cadrage.

## 5. Conditions de transmission aux phases suivantes

P04 explore 3–5 directions distinctes, aucune ne doit copier Flo ni introduire de représentation incompatible ; P05 couvre les surfaces et états IF2 en haute fidélité iPhone/ordinateur, P06 assets, P07 design system, P08 comportements/motion, P09 prototype et recette. P10 intègre selon spécifications validées ; P11 contrôle de fidélité, P12 recette finale, P13 seulement sur accord explicite. Les études techniques T01–T09 restent soumises aux dépendances et validations ; ne pas convertir ce point de reprise en mission de développement.

**État :** choix IF2/NT2/CR2 actés ; travail indépendant de F effectué. F.4 finale et P03 non validés, E en cours. Aucun accès privé, test produit, génération, code, migration, dépense ou déploiement. Reprendre cette liste après E.6 ; ne pas considérer son existence comme la clôture du lot.

## 6. Suite après validation E — historique conservé

D050 actée le 12 décembre 2026. Ce point de reprise demeure la trace du pré-cadrage et n'est plus le statut courant. [F.4 référence finale](P03-F4-CONSOLIDATION.md) et ses trois annexes livrées pour validation (D051 proposée). Les étapes documentaires ont été traitées ; les contrôles techniques, visuels et la validation explicite restent dus. Ne pas interpréter les anciennes cases non cochées comme une réserve documentaire encore bloquante ; aucune preuve produit ou accès réel n'a été validé.
