# P03-F.3 — Matrice de couverture et critères de recette

12 décembre 2026. **Livré pour consolidation partielle — CR2 acté (D-F03).** D-F01/IF2 et D-F02/NT2 actées. Base réconciliée : `a9c491506322c28f6bd2898412b6d252b760f185`. P03-D validé (D044), E.1 en cours (Q-E01 ouverte). Pré-cadrage parallèle, E non consolidé. Aucun test produit exécuté. Les associations et groupes RC sont un outil de travail proposé, pas une preuve de couverture effective ou une priorité de livraison validée.

## 1. Objet et sources

[37 besoins et 24 scénarios P03-A](P03-A-BESOINS-USAGES.md), [M1-R](P03-B-CONSOLIDATION.md), [C.6 PC-01–18](P03-C-CONSOLIDATION.md), [D.6 PD-01–15](P03-D-CONSOLIDATION.md), [F.1 SF-01–29](P03-F1-INVENTAIRE-ECRANS-ETATS.md), [F.2 FT-01–13](P03-F2-PARCOURS-INTERACTIONS.md), [plan E](P03-E-PLAN.md), [E.1 IM-01–12](P03-E1-IMPORT-RATTACHEMENT.md), [clôture P01/D016](../audit/P01-BC-CLOTURE.md), [04-DESIGN-UX](../04-DESIGN-UX.md), [roadmap/T01–T09](../05-ROADMAP.md). Consultation documentaire ciblée, pas de nouveau benchmark. Préserver tous les IDs, états détaillés, exigences UX-01–10, contrats D018/D019. Réserver les choix et cas E à leurs arbitrages.

## 2. Q-F03 — Organisation des preuves de recette

Deux modèles couvrant intégralement les mêmes besoins, surfaces, états et scénarios. Aucun ne dispense des contrôles D016, de la recette physique, ni de la validation de chaque état significatif IF2.

| Option | Organisation | Bénéfice / limite |
|---|---|---|
| CR1 — Dossiers de recette par surface | Chaque surface possède un dossier autonome avec contrôles visuels, fonctionnels et techniques applicables ; parcours transversaux dans un dossier séparé. | Revue locale simple, répétitions et risque de fragmentation. |
| CR2 — Recette à plusieurs niveaux, reliée aux risques (recommandation) | Matrice unique besoin/scénario → surface/état → contrôle → preuve. Dossiers spécialisés : revue visuelle par surface/variante, parcours transversaux de bout en bout, contrôles techniques/intégrité et non-régression. Un contrôle commun couvre plusieurs entrées seulement s'il est explicitement probant pour chacune. | Moins de duplication, meilleure lisibilité des dépendances et blocages ; risque de preuve trop globale si contexte, données, variante et critères non explicités. |

CR2 recommandée au regard des preuves P01 : captures de l'émulateur et tests de stubs ne démontrent ni comportement physique iPhone ni runtime réel Cloud Tasks ; export restauré d'échantillon ne démontre pas sauvegarde production. 04-DESIGN-UX distingue conception, prototype, fidélité par écran et recette. CR2 applique cette distinction ; aucune supériorité mesurée. Prioriser selon risques et dépendances ne réduit pas le périmètre à recetter. Pas de seuil, budget, sévérité définitive, fréquence ou droit nouveau choisi.

**Q-F03 : CR1 — Dossiers par surface, ou CR2 — Recette à plusieurs niveaux, reliée aux risques ?**

## 3. Groupes de contrôles proposés

Les repères RC ne sont pas des cas unitaires exhaustifs. Décliner par état/variante, conserver E en réserve.

| ID | Groupe | Surfaces | Résultat attendu / preuve à produire | Jalons |
|---|---|---|---|---|
| RC-01 | Accueil, préparation, liberté, écoute exclusive | SF-01–04 | Dates réelles, raison de suggestion, accès libre, aucune action pendant cours, nouveau contenu non intrusif | P05/P09/P12 |
| RC-02 | Bibliothèque, recherche, retours NT2 | SF-02–06/09/10/27 | Filtres, ancre/version, état indépendant, liens directs/auth, racine accessible, repli | P05/P08/P09/P12/T08 |
| RC-03 | Lecture, FR/AR, sources, visuels | SF-05–08/10 | Texte prioritaire, zoom/reflow, original, distinction professeur/IA et preuve consultée, alternatives textuelles | P05/P07/P09/P11/P12/T05/T06/T08 |
| RC-04 | Carnet, favoris, lecture active | SF-11–14 | Saisie/retrait non destructifs, provenance et ancre, brouillon, K3 facultative, aucun appel implicite | P05/P09/P12/T04/T05/T08/T09 |
| RC-05 | Apprentissage, correction et recommandation | SF-15–21 | FE-01–08 : cas admissibles/refus ; aide/révélation, R3 à la demande, P2, I2 sans faux acquis ni double comptage | P05/P09/P12/T04/T07/T08/T09 |
| RC-06 | Hors ligne, continuité et sécurité | SF-22/23/27 + surfaces concernées | Ouverture froide, local/ancien/absent/erreur, reprise/conflits sans perte, retrait d'accès, absence de fuite | T03/T08/P09/P12 |
| RC-07 | Exports et sauvegarde | SF-24–26 | PDF propre/personnalisé, graphique et carnet, comparaison source/version, restauration isolée et empreintes ; T01 avant migration | T01/T06/T08/P09/P12 |
| RC-08 | Autonomie et exceptions | SF-01/04/08/18/27–29 | Import unique, original intégral, admissibilité par dépendance, publication partielle, reprise, droits/coûts, intervention seulement nécessaire ; IM-01–12 et réserves E | E/T02–T05/T09 |
| RC-09 | Fidélité et accessibilité transversales | SF-01–29 + réserves E | Comparaison maquette/rendu, état nominal et secondaire, clavier/VoiceOver, 390/320 CSS px et zoom, gestes et reduced motion, performance sur appareils | P04–P09/P11/P12/T08 |

## 4. Matrice de travail des 37 besoins

Associations non exhaustives, compléments E obligatoires. Les RC détaillés et contrats sources prévalent sur une simple correspondance. Tous les contrôles sont à réaliser ou qualifier, pas réussis.

| Besoin | Intention | Surfaces | Groupes de contrôle | Scénarios associés |
|---|---|---|---|---|
| B-A01 | Comprendre ce qui est pertinent maintenant et choisir une activité | SF-01 | RC-01 | EX-01 |
| B-A02 | Préparer une séance en retrouvant son contexte et le cours précédent | SF-01, SF-03 | RC-01 | EX-01 |
| B-A03 | Se consacrer exclusivement à l'écoute pendant le cours, sans utiliser App Ilm | SF-01, SF-04, SF-28 | RC-01, RC-08 | EX-12 |
| B-A04 | Noter une question ou une remarque lors d'une étude ultérieure (hypothèse initiale pendant le cours écartée par Q-A03) | SF-14 | RC-04 | EX-03, EX-13 |
| B-A05 | Recevoir le cours associé au bon module automatiquement | SF-03, SF-28, SF-29 | RC-08 | EX-16 |
| B-A06 | Accéder aux supports admissibles, même lorsque d'autres éléments du cours restent incertains | SF-04, SF-05, SF-08, SF-17, SF-28 | RC-03, RC-05, RC-08 | EX-15, EX-18–20 |
| B-A07 | Lire une synthèse ou le cours complet confortablement | SF-05 | RC-03, RC-09 | EX-03 |
| B-A08 | Revenir aux paroles exactes du professeur, à l'original et aux versions | SF-05, SF-06 | RC-03, RC-08 | EX-06, EX-17, EX-18 |
| B-A09 | Comprendre un terme arabe ou translittéré | SF-08, SF-10 | RC-03 | EX-03, EX-04 |
| B-A10 | Consulter les sources religieuses associées à un cours ou passage, examiner une référence, citation, origine ou incertitude | SF-06, SF-08 | RC-03, RC-08 | EX-18–20 |
| B-A11 | Retrouver sa place après interruption ou consultation contextuelle et reprendre entre iPhone et ordinateur | SF-05, SF-23 | RC-02, RC-06 | EX-03, EX-09, EX-22 |
| B-A12 | Annoter, surligner et marquer une notion à revoir | SF-14, SF-16 | RC-04, RC-05 | EX-03, EX-13 |
| B-A13 | Choisir le support adapté à l'intention d'étude, notamment les fiches et schémas visuels | SF-04, SF-07, SF-15 | RC-03, RC-05 | EX-11 |
| B-A14 | Réviser sans fabriquer soi-même les exercices | SF-16, SF-17, SF-28 | RC-05, RC-08 | EX-05, EX-14 |
| B-A15 | Tester un rappel ou une compréhension et obtenir une correction utile | SF-17, SF-18 | RC-05 | EX-05 |
| B-A16 | Recevoir automatiquement des recommandations de révision selon les acquis et difficultés, sans surcharge | SF-01, SF-16, SF-20 | RC-01, RC-05 | EX-14 |
| B-A17 | Connaître sa progression d'apprentissage sans fausse certitude | SF-20, SF-21 | RC-05 | EX-14, EX-22 |
| B-A18 | Retrouver un cours ancien par professeur, module, date, titre ou notion | SF-02, SF-03, SF-09 | RC-02 | EX-04, EX-10 |
| B-A19 | Retrouver des passages ou occurrences sur plusieurs cours | SF-09, SF-10 | RC-02, RC-03 | EX-04 |
| B-A20 | Comprendre des relations, distinctions et structures de connaissances | SF-07, SF-08, SF-17 | RC-03, RC-05 | EX-11, EX-18 |
| B-A21 | Conserver et réutiliser ses connaissances dans le temps | SF-06, SF-11, SF-12, SF-25, SF-26 | RC-04, RC-07 | EX-06, EX-13, EX-23, EX-24 |
| B-A22 | Être informé de la disponibilité des supports et sollicité uniquement lorsqu'une intervention est nécessaire | SF-01, SF-28, SF-29 | RC-01, RC-08 | EX-02, EX-07, EX-15 |
| B-A23 | Poursuivre l'étude même si une partie d'une séance ou une autre séance est bloquée | SF-04, SF-28, SF-29 | RC-03, RC-08 | EX-15, EX-20 |
| B-A24 | Intervenir uniquement sur un rattachement, une source ou un résultat nécessitant réellement une décision humaine | SF-29 | RC-08 | EX-07, EX-16 |
| B-A25 | Contrôler traitements, coûts, versions, reprises et paramètres si besoin | SF-27, SF-28, SF-29 | RC-08 | EX-07 |
| B-A26 | Ajouter ou traiter une séance manuellement si automatisation indisponible | SF-28, SF-29 | RC-08 | EX-10, EX-16 |
| B-A27 | Corriger une erreur, une annotation ou une classification sans perdre l'historique | SF-06, SF-14, SF-21, SF-29 | RC-04, RC-05, RC-08 | EX-06, EX-17, EX-22 |
| B-A28 | Consulter les cours hors ligne et étudier dans les conditions d'accès réelles | SF-05, SF-22, SF-23 | RC-06, RC-09 | EX-08, EX-09, EX-21 |
| B-A29 | Garder un contrôle privé sur son corpus et les accès des agents | SF-22–29 | RC-06, RC-07, RC-08 | EX-07, EX-21, EX-23, EX-24 |
| B-A30 | Retrouver une activité interrompue et sa progression entre iPhone et ordinateur sans recommencer inutilement | SF-05, SF-15, SF-17, SF-23 | RC-02, RC-05, RC-06 | EX-05, EX-22 |
| B-A31 | Suivre un parcours d'étude guidé lorsque souhaité, tout en conservant la liberté de consulter les supports | SF-04, SF-15, SF-17 | RC-01, RC-05 | EX-11 |
| B-A32 | Enregistrer un passage dans les favoris et le retrouver facilement | SF-12, SF-14 | RC-04 | EX-13 |
| B-A33 | Constituer et consulter un carnet personnel de connaissances | SF-11, SF-13 | RC-04 | EX-13 |
| B-A34 | Télécharger les cours et fiches en PDF | SF-24 | RC-07 | EX-23 |
| B-A35 | Télécharger individuellement les supports graphiques | SF-07, SF-24 | RC-07 | EX-23 |
| B-A36 | Exporter son carnet personnel de connaissances | SF-25 | RC-07 | EX-23 |
| B-A37 | Disposer d'une sauvegarde complète et réellement restaurable | SF-26 | RC-07 | EX-24 |

## 5. Matrice de travail des 24 scénarios

| Scénario | Attendu issu de C.6 | Groupes de contrôle | Parcours FT utiles (liens partiels) |
|---|---|---|---|
| EX-01 | PC-01/02/03 : jour de cours, absence de support, préparation sans faux délai. | RC-01 | FT-01, FT-02 |
| EX-02 | PC-05/18 : arrivée de nouveau contenu sans interrompre la lecture ou changer de version sous le doigt. | RC-01, RC-08 | FT-01, FT-12 |
| EX-03 | PC-05/06/09/10 : lecture mixte FR/AR, zoom, retour au passage, annotation facultative. | RC-02, RC-03, RC-04, RC-09 | FT-04, FT-13 |
| EX-04 | PC-08/09 : rechercher une notion, retrouver origine et source, revenir à la requête ; variantes FR/AR. | RC-02, RC-03 | FT-05 |
| EX-05 | PC-07/14 : révision, erreur et reprise ; feedback, annulation et recommandation à préciser D. | RC-05 | FT-07 |
| EX-06 | PC-05/09/10/14 : référence ou version obsolète, requalification, ancre et historique préservés. | RC-02, RC-03, RC-04 | FT-04, FT-06, FT-10 |
| EX-07 | PC-17/18 : exception, accès ou budget, détail et intervention autorisée ; E. | RC-08 | FT-12 |
| EX-08 | PC-01/05/13/14 : lenteur, vide, hors ligne ou erreur distingués, repli réaliste. | RC-06, RC-09 | FT-10, FT-13 |
| EX-09 | PC-05/06/10/14 : multiappareil, clavier, zoom, VoiceOver et position. | RC-02, RC-06, RC-09 | FT-03, FT-10, FT-13 |
| EX-10 | PC-03/15/17 : ancien cours et export, version et accès de secours. | RC-02, RC-07, RC-08 | FT-02, FT-11, FT-12 |
| EX-11 | PC-04/07/14 : choix d'un visuel, guidage facultatif, sortie et reprise. | RC-01, RC-03, RC-05 | FT-02, FT-07 |
| EX-12 | Q-A03 : écoute exclusive ; aucune étape dans App Ilm pendant le cours. | RC-01, RC-08 | FT-01 |
| EX-13 | PC-08/09/10/11/12/16 : favori, carnet, source et retour ; N3, K2/K3 distincts, retrait non destructif. | RC-04, RC-05 | FT-06, FT-07 |
| EX-14 | PC-01/07/14 : recommandations selon observations disponibles, choix libre, D/T07. | RC-05 | FT-08 |
| EX-15 | PC-04/18 : publication des supports admissibles ; isoler les ajouts substantiellement non admissibles, E. | RC-08 | FT-12 |
| EX-16 | PC-17/18 : rattachement ambigu malgré contrôles autorisés, intervention utile uniquement, E. | RC-08 | FT-12 |
| EX-17 | PC-05/12/14/18 : correction et dérivés concernés requalifiés sans écrasement, E/T08. | RC-05, RC-08 | FT-07, FT-10, FT-12 |
| EX-18 | PC-04/09/12/18 : enseignement clair sans référence externe, restitution et dérivés fidèles accessibles. | RC-03, RC-05, RC-08 | FT-04, FT-12 |
| EX-19 | PC-09/18 : référence attribuée non retrouvée, ne pas déclarer vérifiée ni bloquer l'enseignement indépendant. | RC-03, RC-05, RC-08 | FT-04, FT-12 |
| EX-20 | PC-09/12/18 : véritable ambiguïté de capture ou ajout non étayé, original préservé et dérivés affectés isolés. | RC-03, RC-05, RC-08 | FT-04, FT-12 |
| EX-21 | PC-13/14/17 : ouverture froide hors connexion, O3/U3, contenu partiel, droits et retrait local, A-32. | RC-06 | FT-10 |
| EX-22 | PC-05/07/10/14 : lecture et activités multiappareil, opérations locales, synchronisation confirmée, conflits et doublons. | RC-04, RC-05, RC-06 | FT-03, FT-07, FT-10 |
| EX-23 | PC-15/16 : PDF propre/annoté, graphique et carnet E2 ; FR/AR, provenance, fichiers manquants et confidentialité. | RC-07, RC-09 | FT-11, FT-13 |
| EX-24 | PC-17 : sauvegarde/restauration privée autorisée, inventaire et empreintes sur cible isolée ; T01/D016. | RC-07 | T01 (contrôle technique) |

EX-24 reste un contrôle technique de restauration, non un test d'écran. EX-12 est une exigence de non-interaction et non un écran à créer. Pour EX-07/15–20, les décisions E ajouteront les états et cas dédiés. Les IM-01–12 sont reliés provisoirement à RC-08 ; rattachement, droits et secours restent soumis aux arbitrages E, notamment IM1/IM2. Ne pas prétendre avoir testé les parcours FT/PC/PD, les scénarios EX ou les variantes.

## 6. Niveaux de preuve et conditions de passage (D016 maintenue)

| Jalon | Contrôles et livrables attendus | Limite |
|---|---|---|
| P03-F.4 | Couverture documentaire complète, états et dépendances reliés, arbitrages D/E/F validés, risques et reports explicites | Ne prouve ni design ni fonctionnement |
| P04–P08 | Sélection DA, maquettes de chaque état significatif IF2, assets, tokens, interactions et motion ; critères mesurables convenus avant intégration | Pas de validation sur un seul écran |
| P09 | Prototype exécuté, scénarios représentatifs, erreurs, retours NT2, gestes et accessibilité | Ne prouve ni production ni données réelles |
| T01/D016 | Sauvegarde privée autorisée, restauration isolée, inventaire/empreintes/liens ; avant migration/écritures de masse | ZIP/export de consultation et échantillon P01 insuffisants |
| T02–T06/T09 | Accès réel autorisé, contrats, runtime des tâches, fidélité/provenance, exceptions, coûts/reprise et contrôle d'autonomie | Pas de génération réelle autorisée par F |
| T03/T08/P10 | Droits/IAM et confidentialité effectifs avant exposition, tests d'intégrité et non-régression, CI isolée, migration après validation | Ne pas confondre code poussé, testé, déployé |
| P11 | Comparatifs maquette/rendu, mêmes données/dimensions, variantes et écarts corrigés | Captures isolées insuffisantes |
| P12 | Recette physique iPhone/Safari/PWA et ordinateur, FR/AR, VoiceOver/clavier, gestes, hors ligne, performance et scénarios d'intégrité | Pas de conformité acquise avant preuves |
| P13 | Accord explicite, sauvegarde/rollback et contrôles de mise en service | Aucun lancement automatique par validation de P03 |

### Reprise des défauts de P01

D016 maintenue : A-13/14 (collision/version), A-16/17 (Storage/sauvegarde), A-15/21/22/25 (sources), A-24/27 (résultat tardif/reprise), A-03/28/29 (lecture/gestes/bidi/accessibilité), A-32 (PWA), A-30 (auth/retour), A-06 (révisions historiques), A-35 (recherche) et autres constats P01 à recenser intégralement en F.4 à partir de P01/P02 et E ; aucun défaut déclaré corrigé. T01/T03/T08 avant les opérations soumises aux jalons D016, T02–T06/T09 pour autonomie. Aucun accès de production.

### Contrat de preuve proposé

ID et exigence/scénario/état liés ; commit/version et environnement ; données fictives ou autorisées ; appareil/dimensions/conditions réseau ; préconditions ; action et attendu ; résultat observé et preuve (capture/vidéo, log expurgé, test reproductible, inventaire/empreinte selon le cas) ; statut **non exécuté / réussi / échoué / bloqué / non applicable justifié** ; anomalie, correction, recontrôle et validation distincte. Un résultat n'est réutilisable que si périmètre, variante et critère concordent. Les tests de données sensibles restent privés. Les régressions et états critiques exigent preuves positives et négatives ; aucun report d'un contrôle obligatoire au-delà de son jalon sans nouvel arbitrage explicite compatible avec D016.

Critères de sortie F.3 : Q-F03 arbitrée, 37 IDs de besoins et 24 IDs de scénarios reliés au catalogue de travail ; contrôle de complétude E, des états HC/CP/SU/GD/CF/RV/PR/FE/IM et FT, et des constats P01 avant F.4 ; aucun test produit revendiqué. Aucun code, accès privé, achat, appel IA, migration ou déploiement.

## 7. Q-F03 actée — CR2 (D-F03, 12 décembre 2026)

Le propriétaire retient CR2 — Recette à plusieurs niveaux, reliée aux risques. CR1 conservée comme alternative historique, non retenue comme organisation générale. La matrice centrale relie besoins, scénarios, surfaces, états et variantes à des contrôles identifiés, résultats attendus, preuves et anomalies. Les dossiers spécialisés distinguent revue visuelle par surface, parcours fonctionnels de bout en bout, intégrité, sécurité, fiabilité religieuse et contrôles techniques. Mutualiser une preuve uniquement lorsqu'elle démontre chaque exigence liée dans ses conditions propres ; pas de validation globale par échantillon ou capture unique. Prioriser l'ordre par risque et dépendances sans réduire la couverture. D-F01/D-F02, D016, D018/D019 et D028–D045 maintenues.

| Niveau de contrôle | Preuve attendue au jalon pertinent |
|---|---|
| Conception | Contrat, alternatives, référence validée et critères mesurables convenus ; P03/P04–P08. |
| Visuel et interaction | Comparatifs par surface/état/variante, mêmes données et dimensions, transitions exécutées, accessibilité et écarts corrigés ; P05/P07–P09/P11/P12. |
| Fonctionnel | Préconditions, scénario, action, résultat attendu/observé, erreurs et reprise ; P09/P10/P12, FT/PC/PD/EX et cas E. |
| Technique, intégrité et autonomie | Tests reproductibles, cas négatifs, contrats réels autorisés, coûts, provenance, sécurité, non-régression, restauration isolée et traces expurgées ; T01–T09/P10/P12. |
| Mise en service | Recette, conditions D016, autorisation explicite, sauvegarde/rollback et contrôles réels ; P13. |

Un contrôle non exécuté ou bloqué reste explicitement tel ; un report ne supprime pas l'exigence et ne franchit pas son jalon obligatoire sans arbitrage. Le statut d'un test n'est pas le statut de validation d'une fonctionnalité ni l'autorisation de déployer. Aucun seuil de performance, coût, architecture, outil de test ou priorité de livraison validé par CR2. T07 demeure un chantier dédié (contrats et fiabilité pédagogiques, échelles et agrégation, planification, reprises) avant qualification des comportements F2/G2/R3/P2/I2 ; aucun algorithme décidé.

Contrôle documentaire effectué sur la base initiale 301119830315f6a3a7851a6defb6d0d589e0f0c8 : comparaison des IDs de besoins P03-A et scénarios C.6 avec F.3 (37/37, 24/24, aucun ID manquant), comptage SF-01–29, FT-01–13 et RC-01–09. P02-E § 6 cite A-01–35 sans lacune d'identifiants ; [préparation F.4](P03-F4-PREPARATION-CONSOLIDATION.md) relie ces groupes aux RC et jalons. Ces contrôles ne prouvent ni complétude sémantique ni exécution. Réconciliation sur d458b7ff9dff1d9bf6079236a3f0427b0f8095eb : IM2/D045 actée, E.2 engagée, Q-E02 ouverte. RC-08/IM-01–12 devront inclure création unique sous conditions D045, absence de doublon et refus si conditions non réunies. Les états et arbitrages E ultérieurs restent réservés. F.3 livré pour consolidation partielle ; F.4 préparé, validation bloquée jusqu'à E.

## 8. Réconciliation finale après D050

CR2/D-F03 maintenue ; [matrice F.4](P03-F4-MATRICE-RECETTE.md) reprend 37 besoins/24 scénarios, 9 RC, 66 parcours PC/PD/PE/FT, huit FE, 11 tâches B, 35 constats et 10 principes ; [index dédié](P03-F4-ETATS-RECETTE.md) relie les 126 états. RC-08 étendu à toutes les frontières E et RC-09 aux variantes applicables. Les réserves documentaires E sont réconciliées ; preuves produit toutes non exécutées dans ce lot, D016 et qualifications T01–T09 dues. F.3 consolidé ; validation D051 attendue.
