# P03-F.4 — Référence fonctionnelle consolidée de P03

12 décembre 2026. **Validée explicitement par le propriétaire (D051, 12 décembre 2026).** Base initiale contrôlée : `2abc0f1bdff90e0e6f32da3d1ecf8e80f7b392e5`. D050 actée : P03-E et sa référence E.6 validés, consolidation F.4 autorisée (commit `50cdcff32034a504b88218aad892188ce86d8b81`). P03-A/B/C/D/E validés ; IF2/NT2/CR2 actées D-F01–03. P03-F/P03 et les trois annexes validés par D051 ; P04 engagé. Ce document et ses trois annexes constituent le référentiel de transmission à la conception visuelle, sans validation technique.

- [Annexe A — Catalogue IF2 réconcilié](P03-F4-CATALOGUE-IF2.md) : 29 repères, sous-vues, outils, états, entrées/retours et variantes.
- [Annexe B — Matrice CR2 réconciliée](P03-F4-MATRICE-RECETTE.md) : 37 besoins, 24 scénarios, 66 parcours PC/PD/PE/FT, huit familles FE, neuf groupes RC, onze tâches M1-R, 35 constats P01 et dix principes UX. Annexes A/B au commit `074c116492028952698f768eeea9568ab59b6e4d`.
- [Annexe C — Index des états et contrôles](P03-F4-ETATS-RECETTE.md) : 126 états numérotés avec leurs attendus sources, surfaces, parcours et contrôles individuels ; commit `fde6fe0d61391fd5f1a12c909168f22e21a37a88`.
- [Registre](../06-DECISIONS.md) et références détaillées A–E/F.1–F.3 : décisions et contrats sources prévalent, comparaisons historiques conservées. Les annexes ajoutent les liens de contrôle proposés et n'établissent ni routes ni nombre de maquettes.

## 1. Socle de décision réconcilié

| Domaine / référence | Arbitrages actés | Limites et alternatives |
|---|---|---|
| [A — Besoins/usages](P03-A-BESOINS-USAGES.md) D020 | Q-A01–07 : étude libre et guidée, préparation/recherche/lecture en mobilité, écoute exclusive en séance, capitalisation et sources, révisions adaptatives, publication contrôlée et intervention exceptionnelle, offline/portabilité/sauvegarde. D018/D019. | Aucune fréquence réelle ou ordre de préférence inventés. B-A04 hypothèse hors séance, N3 actée ; pas d'usage pendant cours. |
| [B — M1-R](P03-B-CONSOLIDATION.md) D028 | D022–D027 : cinq destinations, Accueil central, Cours/Révisions à gauche, Carnet/Vocabulaire à droite, recherche indépendante, modules d'abord, Carnet Connaissances/Favoris, actions contextuelles/menu transversal. | D021 partiellement remplacée ; D023 conditionnelle, lexique distinct D025 donc Vocabulaire ; pas de sixième onglet. Ordre exact par paire, desktop et menu à concevoir. |
| [C — Étude](P03-C-CONSOLIDATION.md) D038 | H2/D029, S1/D030, L1/D031, A1/D032, K2 + K3 facultatif/D033, N3/D034, O3/D035, U3/D036, E2/D037. | Accès libre aux supports, guidage facultatif, détails à la demande. K3 volontaire, pas de validation de routine du pipeline. U1/U2 replis qualifiés, pas remplacement U3. Exports distincts sauvegarde. |
| [D — Pédagogie](P03-D-CONSOLIDATION.md) D044 | F2/D039, G2/D040, R3/D041, P2/D042, I2/D043. | Huit familles utiles selon contenu, aucune quantité/score/algorithme imposés. R1 repli, R2 systématique non retenue. Rappel, reconnaissance, compréhension et activité distincts. |
| [E — Automatisation](P03-E-CONSOLIDATION.md) D050 | IM2/D045, AU2/D046, PU2/D047, AR2/D048, NO2/D049. | IM1/AU1 non retenues comme règle, PU1 si non séparable, AR1 si preuves insuffisantes/choix religieux, NO1 si information désactivée. Aucun accès, coût ou notification réel validé. |
| F — Consolidation | [IF2](P03-F1-INVENTAIRE-ECRANS-ETATS.md) D-F01, [NT2](P03-F2-PARCOURS-INTERACTIONS.md) D-F02, [CR2](P03-F3-COUVERTURE-RECETTE.md) D-F03. | IF1/NT1/CR1 historiques non retenues comme règles générales. F.4 relie les réserves D/E ; aucun Q-F04 inventé. |

D001–D012, D015–D019, D020, D022–D050 et D-F01–03 restent selon statut du registre. D013/D014 demeurent des propositions : Firebase au départ, recherche Kutub/Qaf sous qualification. D016 impose les contrôles résiduels P01 aux jalons convenus. Aucune orientation de conception n'autorise une modification des données, droits, dépenses, mise en production ni choix doctrinal.

## 2. Expérience globale

### Navigation et contextes

- Accueil H2 : une suggestion utile et explicable, reprise, préparation, nouveautés et révision, autres accès stables. Aucun classement punitif ni priorité universelle non actée.
- Cours : modules d'abord, professeur/discipline en filtres, séances et sommaire S1. Libre accès à tous les supports admissibles, ancien, original, versions, visuel et export ; reprise directe si pertinente. Lecteur L1, outils à la demande et A1 contextuel puis approfondissement.
- Révisions : P2 prête à commencer et accès ciblés/libres ; activités F2, G2 facultatif dans la séance, correction R3 (locale/déterministe, comparaison/auto-évaluation, Claude à la demande), observations I2 et historique. Aucun seuil de maîtrise, de cadence, score religieux ou obligation d'achever un exercice.
- Carnet : Connaissances K2 et Favoris, notes/surlignages N3 facultatifs, K3 sur demande et conservation volontaire, provenance, origine et retrait distinct du corpus. Vocabulaire : lexique global indépendant, termes FR/AR, sens, variantes et occurrences, liens à l'étude.
- Recherche globale par nature, indépendante du lecteur et du lexique ; menu général avec paramètres, compte, contrôle, téléchargements et sauvegarde. Centre de contrôle secondaire et détail contextuel, pas de nouvel onglet.
- NT2 : dernier contexte significatif valide par destination dans la même session, accès explicite à sa racine ; Accueil toujours H2, recherche/lien direct selon intention. Ne pas rouvrir les panneaux transitoires automatiquement. Distinguer contexte de navigation, reprise durable, retour ponctuel et état métier. Aucun double tap, durée après fermeture, synchronisation des piles ou route décidé.

### Chaîne documentaire et autonomie

Q-A03 : aucune interaction App Ilm pendant le cours, aucune présomption de capture. Granola fournit transcription intégrale ; Dot surveille uniquement sources/fenêtres privées autorisées, arrête la recherche après import réussi, rattache ou crée une séance selon IM2 ; aucun nouveau professeur/module autonome. Backend durable/MCP métier avec refus fermé, identité, version, droits, limites, journal et reprise. Claude API seul fournisseur cible de génération ; AU2 produit socle fidèle et dérivés utiles, visuels contrôlés par code, exercices F2, sans quota, redondance ni dépense illimitée. K3/R3 distincts et volontaires.

D019 : professeur choisi référence pédagogique, absence de bibliographie seule non bloquante ; original/reformulation/attribution/source réellement consultée/apport IA distincts, aucun jugement doctrinal autonome ni citation inventée. PU2 publie support entier admissible ou partie cohérente contrôlée, jamais une règle amputée d'une condition/exception. Requalification ciblée si correction ou restauration, historique et acquisitions préservés. E.4 : résolution autonome sous limites, isolement ou intervention réellement nécessaire, AR2 opérationnelle avec abstention et choix final, revalidation avant exécution. NO2 information facultative regroupée après activation, distincte des sollicitations nécessaires, respect du silence et confidentialité, repli interne ; aucune notification de routine par étape.

### Continuité et patrimoine

O3/U3 : disponibilité locale réelle et droits, sélection automatique limitée après autorisation et choix manuels préservés ; activités compatibles, état local et synchronisation confirmée distincts, aucune correction distante simulée ou dépense implicite à la reconnexion. Révocation distante hors ligne à qualifier, pas de promesse instantanée. E2 : PDF propre par défaut avec personnalisation explicite, graphique individuel et carnet exportable. Sauvegarde privée complète distincte (D016/T01), inventaire/empreintes et restauration isolée avant migration. Conserver anciens cours, audio, originaux, artefacts, Markdown, archives de consultation, références, images, termes, marques, historiques, brouillons, prompts et voies manuelles utiles, identifiants/liens/ancres. Ne pas considérer les défauts historiques comme validés ; ne pas retirer une fonction sans décision. Équivalences M1-R § 4 et sous-vues IF2 SF-06/24/26–29.

## 3. Réconciliation F.1–F.3 et cohérence

- IF2 : les 29 repères SF existants sont conservés ; aucune assimilation à routes/écrans. SF-13 et SF-18 : droits et coûts E intégrés ; SF-26 : sauvegarde distincte D016, SF-27 : Auth/permissions/connexions et réglages, SF-28 : surveillance, import, jobs, dépendances, contrôles, versions, journal et budget, SF-29 : exceptions, arbitrages, reprise et secours. Entrées directes/retours et variantes précisés, sous-vues historiques préservées. Les états des familles non numérotées C sont décrits dans l'annexe A.
- NT2 : FT-01–13 conservés. FT-09 notification NO2/alerte AR2 : ouverture de l'objet autorisé et revalidation après Auth ; FT-12 retour à l'étude après contrôle/arbitrage sans effacer lecture, recherche, brouillon ou tentative ; FT-10 nouvelle version, droits et réseau selon U3. Les 20 PE de E complètent les 18 PC et 15 PD. Les cas de coexistence et les tâches M1-R restent tracés.
- CR2 : toutes les exigences et états numérotés ont des liens individuels vers parcours/surfaces/contrôles ; contrôles E ajoutés sans supprimer les groupes RC. Les variantes et non-applicabilités doivent être justifiées au stade de recette, aucune validation globale sur une capture. Les niveaux de preuve et les 35 constats historiques restent distincts.
- Cohérence documentaire ciblée : D018/D019 et PU2 compatibles, NO2 n'est pas sollicitation routinière, AR2 ne change pas les droits, AU2 ne remplit pas le carnet personnel ni ne déclenche R3 automatiquement, IM2 n'élargit pas la surveillance, NT2 ne remplace ni H2 ni les liens directs, U3 n'implique pas de correction distante. D021 et D023 historiques conservées sans conflit actif identifié dans les arbitrages consultés. Aucun choix majeur supplémentaire nécessaire pour livrer cette conception.

## 4. Contrôles documentaires effectués et limites

Extraction des lignes et rapprochement des IDs des sources F.1–F.3, C.6, D.6, E.6, C.1/C.5, D.2–D.5, E.1–E.5 et P02-E : 29 SF, 9 RC, 37 B-A, 24 EX, 18 PC, 15 PD, 20 PE, 13 FT, 8 FE, 11 tâches B, 10 UX, 35 A. Les 126 états détaillés se décomposent en HC 12 + CP 8 + SU 6 + GD/CF/RV/PR 40 + IM/GP/CPUB/EXC/CT 60. Les 126 lignes uniques ont été contrôlées ; les références explicites SF/RC/PC/PD/PE/FT ont été vérifiées dans le périmètre des scripts. Les groupes non numérotés ne sont pas comptés. Les liens sont des correspondances de conception, non une démonstration de couverture sémantique exhaustive ou une recette. Voir journal pour résultats précis et limites. Aucun test applicatif, maquette, manipulation produit, accès privé, notification, appel API, recherche externe nouvelle, source religieuse réelle consultée, dépense ou déploiement.

## 5. Reports et conditions de transmission

| Jalon | Livrable et critères à démontrer |
|---|---|
| T01/D016 | Inventaire du patrimoine réel, sauvegarde privée autorisée, restauration isolée et empreintes avant migration/écritures de masse. |
| T02 | Granola intégral, identité/version, fenêtres et surveillance Dot réellement qualifiées, fallback backend et idempotence. |
| T03 | Contrats MCP, permissions effectives, authentification/IAM, secrets et révocation ; droits minimaux, test de refus et concurrence. |
| T04 | Claude API exclusive, contrats de sorties et de fidélité, sélection AU2, modèles et coûts mesurés, budget/limites à valider séparément, reprise et état de facturation incertain. |
| T05 | Accès/licences Kutub/Qaf, preuve effectivement consultée, attribution et limites ; aucune preuve inventée. |
| T06 | Rendu graphique par code FR/AR, qualité, alternatives et formats/export. |
| T07 | Contrat d'exercices F2, G2, R3, observations I2, planification P2, métriques/échelles, évaluation et fiabilité ; aucun algorithme retenu. |
| T08 | Qualité, confidentialité, droits locaux, conflits, idempotence, CI isolée, PWA, accessibilité et performance, notification et continuité. |
| T09 | Recette de bout en bout autorisée Granola → publication PU2, exceptions/NO2, reprise, coûts et absence de geste ordinaire ; aucune autonomie opérationnelle présumée. |
| P04 | Explorer 3–5 directions artistiques distinctes, références variées et argumentées, identité originale non figurative ; Flo niveau de finition seulement. Choix explicite avant P05. |
| P05–P08 | Maquettes haute fidélité iPhone/ordinateur couvrant IF2 et variantes, assets originaux, design system, comportements et motion spécifiés, critères mesurables. Pas de validation sur un seul écran. |
| P09 | Prototype interactif effectivement exécuté ; scénarios, états secondaires, retour NT2, gestes, accessibilité et erreurs, preuves. |
| P10/P11/P12 | Intégration par lots isolés selon validation, non-régression et comparaison maquette/rendu, recette physique iPhone/Safari/PWA et ordinateur, FR/AR/VoiceOver, données/performances et autonomie. |
| P13 | Sauvegarde/rollback, migration si autorisée, contrôle des conditions D016 et accord explicite de mise en service. |

Les études techniques peuvent être instruites selon roadmap et dépendances, sans franchir les jalons D016 ni autoriser un budget/accès par la seule validation P03. Restent notamment ouverts : nom final, DA, ordre fin/labels/menu/desktop, exactitude des contrôles et seuils, taxonomie et format des supports visuels, modèles, tarifs et plafonds, droits réels et intégrations, fenêtres privées/notifications, cache et synchronisation, métriques et planification, preuves d'accessibilité et performance. Pas de nouveaux choix techniques ici.

## 6. Validation actée

D051 actée le 12 décembre 2026 : le propriétaire valide P03-F.4, ses trois annexes et l'ensemble de P03 comme **architecture d'expérience documentée**, et autorise explicitement l'engagement de [P04 — recherche et exploration des directions artistiques](P04-PLAN.md). Cette validation ne valide pas les futures maquettes, les contrats techniques, les tests, les coûts ou l'implémentation. Ne pas pousser main, déclencher un déploiement ou effectuer une migration. [Plan P03](P03-PLAN.md), [roadmap](../05-ROADMAP.md), [registre](../06-DECISIONS.md).
