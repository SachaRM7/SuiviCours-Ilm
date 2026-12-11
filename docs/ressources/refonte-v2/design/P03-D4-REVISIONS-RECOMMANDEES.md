# P03-D.4 — Révisions recommandées, consolidation et espacement

11 décembre 2026. **Livré pour consolidation P03-D — P2 retenu (D042, Q-D04).** D038 valide P03-C ; D039/F2, D040/G2, D041/R3 actées. [Plan pédagogique](P03-D-PLAN.md), [D.1](P03-D1-FORMATS-EXERCICES.md), [D.2](P03-D2-ETUDE-GUIDEE.md), [D.3](P03-D3-CORRECTION-FEEDBACK.md). Ce lot définit les intentions de révision, la composition des séances et les règles fonctionnelles de recommandation à comparer. Il ne valide ni algorithme, ni dépendance logicielle, ni calendrier fixe, ni DA, ni notification. Exemples fictifs uniquement.

## 1. Objectif et contraintes

Q-A05 confirme la recommandation automatique selon acquis et difficultés (B-A16) ; l'étudiant ne doit pas constituer manuellement ses files ni calculer ses échéances. Q-A01 maintient liberté, choix des supports et guidage facultatif. Q-A02 confirme préparation de séance, recherche ponctuelle et étude en mobilité, sans ordre de fréquence mesuré ; pas d'obligation de révision quotidienne déduite. D029/H2 : suggestion explicable et accès stables ; D022/M1-R : destination Révisions distincte de Cours, Carnet et Vocabulaire. D039/F2 : formats sélectionnés selon intention, sans production systématique. D040/G2 : consolidation par blocs et éventuellement transversale. D041/R3 : observations de correction déterministe, d'auto-évaluation ou d'analyse IA distinctes ; absence d'évaluation ≠ erreur. D035/O3 et D036/U3 : activités préparées compatibles hors ligne, selon dépendances, droits et persistance vérifiés.

Besoins principaux B-A01/02/14–17/20/27/28/30/31 ; PC-01/07/14/18 ; EX-05/06/08/09/11/14/17–22. D010/D016/D018/D019 maintenus : recommander les exercices admissibles, ne pas rendre incertaine une parole claire pour seule référence externe manquante, préserver les historiques lors d'une correction, isoler seulement les dérivés affectés. Aucun score de maîtrise religieuse, série punitive, classement social ou obligation de finir une file.

Sources relues dans le référentiel : [P03-A § 8.5](P03-A-BESOINS-USAGES.md), [P03-C validé](P03-C-CONSOLIDATION.md), [C.1 § 7](P03-C1-ACCUEIL-REPRISE.md), [C.5 § 9](P03-C5-CONTINUITE-PORTABILITE.md), [P02-C § 2–6/8–9](P02-C-APPRENTISSAGE-MEMORISATION.md), [pipeline](../03-PIPELINE.md), [règles UI/UX](../04-DESIGN-UX.md). Aucune nouvelle observation externe.

## 2. Fondements et mécanismes de référence

| Référence documentée P02-C | Apport et transfert proposé | Limite |
|---|---|---|
| C-S01 Dunlosky et al. (2013), [revue](https://pubmed.ncbi.nlm.nih.gov/26173288/) ; C-S05 Donoghue/Hattie (2021), [méta-analyse](https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2021.581216/full) | Tests de pratique et pratique distribuée : réactiver les connaissances après un intervalle, plutôt que réutiliser seulement la relecture. | Résultats généraux, pas de rythme optimal universel ni efficacité démontrée pour App Ilm. |
| C-S02 Cepeda et al. (2006), [méta-analyse](https://pubmed.ncbi.nlm.nih.gov/16719566/) | L'espacement pertinent dépend notamment de la durée de rétention visée ; distinguer reprise immédiate et consolidation différée. | Ne pas retenir arbitrairement J+1/J+3/J+7 ou un autre calendrier fixe comme optimal. |
| C-S03 Agarwal et al. (2021), [revue](https://eric.ed.gov/?id=EJ1319572) | Rappel actif en contexte scolaire et révision des difficultés. | Transfert à un adulte et aux enseignements concernés à vérifier ; pas d'effet garanti pour chaque type de question. |
| C-R01 Anki, [Studying](https://github.com/ankitects/anki-manual/blob/main/src/studying.md), [Deck Options](https://github.com/ankitects/anki-manual/blob/main/src/deck-options.md) | Échéance par item, évaluations explicites et planification ; étudier FSRS comme candidat T07. | Pas de sélection de FSRS, de paramètres ni de promesse de rétention ; dépend de la qualité des observations. |
| C-R06 Brainscape, [Confidence-Based Repetition](https://brainscape.zendesk.com/hc/en-us/articles/13103043051149-How-Does-Brainscape-s-Spaced-Repetition-Algorithm-Work) | Adapter la pratique à des observations de rappel déclarées et à la difficulté. | Confiance subjective distincte de l'exactitude ; ne pas reproduire l'échelle ni l'algorithme propriétaire. |
| C-R05 Quizlet, [Learn](https://quizlet.com/features/learn) ; C-R07 Duolingo, [Practice Hub](https://blog.duolingo.com/guide-to-duolingo-practice-hub/) | Exercices adaptés, difficultés et activités de pratique ciblées. | Ne pas transposer XP, ligues, pénalités ou allégations d'efficacité ; distinguer reconnaissance et rappel libre. |
| C-R04 Khan Academy, [Course and Unit Mastery](https://support.khanacademy.org/hc/en-us/articles/115002552631-What-are-Course-and-Unit-Mastery) | Suivi par compétences, unités et observations révisables ; possibilité de travailler un sujet ciblé. | Ne pas importer le score global de maîtrise ni confondre compétence religieuse et résultat d'exercice. |

Les sources sont les références scientifiques/produits consignées dans P02-C, non des pages reconsultées, manipulations ou tests nouveaux. Elles étayent les mécanismes séparés, non la supériorité mesurée de P1/P2 ci-dessous. L'algorithme sera instruit en T07 à partir de contrats et d'observations validés.

## 3. Trois intentions de révision, distinctes et complémentaires

| Intention | Contenu candidat | Règle de lecture des observations |
|---|---|---|
| Découvrir / tester de nouvelles connaissances | Notions admissibles jamais évaluées, venant d'un cours ou bloc étudiable. | « Non évalué » signifie historique absent, pas notion oubliée ou difficulté constatée. Ne pas compter une simple lecture comme réussite. |
| Retravailler une difficulté | Erreur, réponse partielle, recours à un indice ou difficulté déclarée ; retour à la source ou à un exercice adapté. | Les conditions de rappel et le mode de correction restent explicites ; ne pas répéter indéfiniment une question contestée ou non admissible. |
| Consolider dans le temps | Connaissances précédemment rappelées ou travaillées, selon historique et temps écoulé ; exercices cumulatifs lorsque liens établis. | Une estimation de rappel n'est pas une certitude actuelle ; le rappel après un intervalle est distinct d'une répétition après révélation. |

L'accès à une révision libre et ciblée (par module, séance, notion, vocabulaire, marque à revoir) demeure possible. Les filtres exacts et leur présentation restent ouverts ; aucune taxonomie doctrinale créée. Une préparation à un prochain cours peut utiliser des notions déjà enseignées, mais ne doit pas inventer le contenu de la prochaine séance. Les connaissances du carnet peuvent servir de points d'accès à leurs sources admissibles ; une note personnelle ou une proposition K3 ne devient pas automatiquement une réponse de référence. Un utilisateur peut différer, arrêter, reprendre ou choisir une autre activité sans pénalité. Prévoir un volume de pratique soutenable, réglable et intelligible ; aucune quantité quotidienne chiffrée imposée.

## 4. Q-D04 — Organisation des révisions recommandées (comparaison historique ; P2 retenu D042)

Comparer deux façons de composer l'expérience de révision, toutes deux adaptatives, conformément à Q-A05. Le choix porte sur la présentation et la composition des séances, non le moteur d'espacement. Les deux conservent les activités manuelles, la suggestion H2, l'explication de la recommandation, et les mêmes règles d'admissibilité. Les états de la révision restent indépendants de la disponibilité des supports et de la synchronisation.

| Option | Organisation proposée | Intérêt / risque |
|---|---|---|
| P1 — Révisions recommandées par intention | Présenter séparément les activités proposées : découvertes, difficultés et consolidation espacée. L'application prépare les sélections pertinentes de chaque catégorie et recommande laquelle ouvrir. L'étudiant choisit ou reprend une catégorie. | Priorités lisibles et contrôle du périmètre ; peut multiplier les choix ou laisser de côté les catégories moins spontanément ouvertes. |
| P2 — Séance de révision mixte et contextuelle (recommandation) | Proposer une séance prête à commencer, composée d'un ensemble équilibré de nouvelles connaissances, difficultés et consolidations selon les observations disponibles. La raison et le périmètre sont lisibles ; les révisions ciblées par intention ou cours restent accessibles. | Réduit le travail de choix et favorise une pratique cumulative ; risque de mélange excessif, de sélection opaque ou de surcharge si les règles ne sont pas bornées. |

Exemple fictif, même situation : A rappelée sans aide lors d'une précédente séance, B rappelée avec indice, C oubliée, D jamais évaluée. P1 sépare les activités « à consolider », « difficultés » et « découvrir », avec recommandation explicable. P2 peut proposer une séance combinant B/C (selon les observations), A si une consolidation est pertinente, et D si la charge le permet. Ce n'est pas un ordre de priorité décidé ni une promesse que A est arrivée à échéance. Un résultat correct après révélation ne doit pas être interprété comme rappel autonome ; les notions D et C ne sont pas confondues.

P2 recommandée comme hypothèse : Q-A05 et UX-01/03/05 visent une réduction de la gestion manuelle, H2 propose une action pertinente et F2/G2 permettent plusieurs intentions. P1 fournit une alternative crédible, plus explicite. P02-C § 4/6, les travaux sur pratique distribuée et les mécanismes C-R01/R05/R06/R07 justifient d'explorer l'adaptation et la pratique ciblée, pas de présumer la supériorité de P2. Dans P2, conserver le contexte et l'attribution de chaque question, ne pas mélanger arbitrairement des avis, homonymes ou catégories incompatibles ; ne pas générer une question nouvelle uniquement pour varier les formats.

**Q-D04 : P2 — Séance de révision mixte et contextuelle, retenu explicitement par le propriétaire (D042, 11 décembre 2026).** Voir § 7. Les règles de charge, priorités et modèle d'espacement restent à qualifier sans rouvrir Q-A05. Aucun FSRS ou calendrier chiffré sélectionné.

## 5. Entrées de recommandation et garde-fous (propositions)

Les événements à considérer proviennent des tentatives et observations R3 réellement disponibles, pas d'un score inventé. Séparer connaissance, item et version ; des formulations différentes peuvent évaluer des intentions différentes. Ne pas transférer automatiquement une réussite de QCM à la capacité de restitution libre ou de compréhension approfondie. Prendre en compte l'existence d'un historique, le résultat, l'aide, le format, la méthode de correction, la date et les répétitions rapprochées, et la marque volontaire à revoir. Une tentative contestée, non évaluable, interrompue, passée ou issue d'une erreur technique doit rester identifiable et ne pas créer artificiellement une difficulté. L'échelle exacte de ressenti et les règles d'agrégation relèvent de D.5/T07.

Comparer ultérieurement en T07 : règles simples d'espacement ajustées selon résultats, et modèle adaptatif existant (FSRS est un candidat P02 pour le rappel par item). Ne pas supposer que le même modèle convient à toutes les familles F2, notamment FE-07/08. Une voie de révision ciblée sans planification reste complémentaire, pas un remplacement de Q-A05. Tester les historiques faibles, les biais d'auto-évaluation, la charge de travail, la répartition des nouvelles notions et des rappels, les reprises, dates et fuseaux, les changements de version, la prévisibilité des recommandations et les observations contradictoires. Les paramètres et l'algorithme ne sont pas décidés.

H2 peut proposer « Réviser » avec une raison pédagogique réelle et une action directe, sans masquer la reprise ou la prochaine séance. Dans Révisions, proposer une activité préparée, son contexte et le choix d'un autre périmètre. Aucun rappel push, série quotidienne ou échéance assimilée à une obligation morale décidé. Les raisons, seuils et arbitrages entre candidats H2 restent à qualifier. Une erreur de synchronisation ou l'absence de réseau ne signifie pas absence de révisions.

## 6. États et contrôles futurs

| ID | Situation | Attendu de conception |
|---|---|---|
| RV-01 | Nouveaux items sans historique | Proposition de découverte/rappel initial, jamais « oublié » par défaut. |
| RV-02 | Difficulté observée | Révision ciblée et retour au cours ; tenir compte des indices et du mode de correction. |
| RV-03 | Consolidation pertinente dans le temps | Expliquer l'utilité de revenir sur une connaissance travaillée ; pas de certitude de rappel ni calendrier arbitraire. |
| RV-04 | Plusieurs intentions et charge importante | Sélection adaptée, volume soutenable, possibilité de choisir, différer ou arrêter ; pas de dette punitive. |
| RV-05 | Aucun candidat disponible | Distinguer repos possible, corpus vide, absence de contenu admissible et panne ; conserver accès libre. |
| RV-06 | Séance interrompue | Reprendre les activités et tentatives réellement enregistrées, ou quitter ; pas de nouvelle génération implicite. |
| RV-07 | Hors ligne / contenu partiel | Proposer les items compatibles localement, identifier le périmètre et la fraîcheur ; préserver tentatives et états SU, aucune analyse distante simulée. |
| RV-08 | Item corrigé, question contestée, version obsolète | Requalification ou suspension ciblée selon D018/D019, historique intact ; ne pas présenter une ancienne réponse comme évaluation de la nouvelle version. |
| RV-09 | Conflit, doublon ou résultat tardif | Préserver observations et rattachements, empêcher double comptage ; distinguer synchronisation confirmée et locale. |
| RV-10 | Recommandation indisponible / échec | Expliquer la limite, offrir un repli vers des activités admissibles ; aucune fausse file vide ou perte d'historique. |

Vérifier EX-14 sur quatre notions (correcte, avec indice, oubliée, jamais évaluée), puis EX-05/06/08/09/11/17–22 : interruption, répétition après révélation, évaluation non déterminable, conflit, charge importante, absence de candidats, perte réseau, reprise U3, version modifiée, requalification et absence de doublons. Vérifier la lisibilité des raisons et de la composition, l'accès libre, la non-culpabilisation, le retour au cours et les états secondaires. T07 mesure et compare les modèles et leur adéquation pédagogique ; T08/P09/P12 qualifient stockage, synchronisation, droits, FR/AR, accessibilité et fluidité. Aucun résultat de test, intervalle optimal, coût, prototype, appel Claude ou fonctionnalité opérationnelle revendiqué.

D.4 livré pour consolidation D.6, Q-D04 qualifiée D042. D.1–D.3 livrés pour consolidation. D.5 engagé, Q-D05 ouverte ; D.6 et P03-E/F non engagés. D016/T01 avant migration ou écriture de masse. Aucun code, accès privé, achat ou déploiement.

## 7. Q-D04 actée — Séance de révision mixte et contextuelle (D042, 11 décembre 2026)

Le propriétaire retient explicitement P2. P1 reste une alternative historique, non retenue comme organisation générale ; les trois intentions séparées demeurent disponibles comme accès ciblés. P2 désigne une séance recommandée prête à commencer, combinant découverte, difficultés et consolidation selon les observations pertinentes. Ne pas imposer la présence de chaque intention, une répartition fixe, une durée, une cadence quotidienne ou un ordre de priorité universel. Q-A05, H2, F2, G2, R3, O3/U3, D010/D016/D018/D019 maintenus. Aucun algorithme, quota, intervalle, barème ou appel IA décidé.

### 7.1. Contrat de composition proposé

| Moment | Règle de conception | Limite |
|---|---|---|
| Éligibilité | Sélectionner des activités admissibles, avec contexte/version, réponse ou critères et ressources disponibles ; tenir compte des droits et, hors connexion, des dépendances effectivement locales. | Ne pas inclure un dérivé substantiellement affecté, une question contestée non requalifiée ou une activité dont la correction requise est indisponible. D019 : une parole clairement enseignée ne requiert pas de référence externe indépendante. |
| Découverte | Préparer une première activité pertinente pour une connaissance sans observation d'évaluation. | Absence d'historique différente de difficulté ou oubli ; ne pas inventer d'acquis pour les données héritées. |
| Renforcement | Revenir sur une erreur, une réponse partielle, un rappel aidé ou une difficulté déclarée ; choisir un retour au cours ou une activité adaptée. | Aide, exactitude, ressenti et méthode R3 distincts ; ne pas pénaliser une interruption, une panne ou un résultat non évaluable. |
| Consolidation | Réactiver les connaissances déjà travaillées lorsqu'un intervalle et les observations rendent une révision pertinente. | Une réussite récente ne garantit pas un rappel futur ; ne pas transférer la reconnaissance à la capacité de restitution libre. |
| Composition | Proposer un volume soutenable et un périmètre lisible, ajustables par l'étudiant ; équilibrer les intentions selon les candidats réels, la charge et la pertinence. | Aucun ratio ni volume fixé, pas de remplissage artificiel, de dette punitive ni de répétitions redondantes. Préserver les contextes et éviter le mélange d'avis ou de sens incompatibles. |
| Démarrage / reprise | Entrée directe depuis Révisions ou H2 si pertinente ; expliquer les raisons, permettre autre sélection, report, arrêt et reprise. | Ne pas masquer les autres accès H2, ne pas recomposer silencieusement l'activité en cours, ne pas déclencher une nouvelle génération sur simple ouverture. |

Exemple fictif EX-14 : A rappelée sans aide, B avec indice, C oubliée, D jamais évaluée. B/C sont des candidats de renforcement selon le contexte et les observations ; A peut être à consolider si l'intervalle est pertinent ; D est candidate à la découverte si le volume le permet. Aucune proportion, échéance ni priorité chiffrée ne découle de cet exemple. Une séance peut ne comporter qu'une intention s'il n'existe pas d'autres candidats utiles. Les accès libres par cours, module, notion, vocabulaire et marque à revoir restent proposés ; leur organisation détaillée reste ouverte. Les exercices choisis proviennent des supports admissibles F2, sans obligation de régénérer des questions pour varier la séance. Une sélection personnelle K2 ou K3 ne constitue pas par elle-même une référence religieuse.

### 7.2. Continuité et qualification du modèle

Conserver le contexte de la séance recommandée et les tentatives effectivement réalisées ; distinguer reprise et nouvelle composition, modification de version et résultat tardif. Un candidat devenu non admissible doit être requalifié de manière ciblée ; permettre de poursuivre les autres activités. U3 : utiliser les contenus préparés compatibles, préciser le périmètre et la fraîcheur des observations locales ; aucune correction distante simulée ni appel payant implicite à la reconnexion. La déduplication et la reprise non destructive C.5/SU doivent être vérifiées. Les dix situations RV-01–10 sont maintenues.

T07 devra comparer des règles simples ajustables et des modèles d'espacement adaptatifs (FSRS est un candidat P02-C pour le rappel par item, pas un choix acté). Les résultats R3, l'historique, l'aide, le format et le type d'évaluation constituent des observations distinctes ; leur traduction en paramètres, les règles de départ avec peu d'historique, le volume, les limites et l'éventuel choix utilisateur sont à instruire. Ne pas supposer qu'un modèle de rappel s'applique tel quel à la reformulation ou à l'application pédagogique. Prévoir des contrôles de charge, dates/fuseaux, annulation et conflits, version modifiée, absence de candidats, retards et reprise offline. Les intervalles ne sont pas fixés ; aucun rappel push ou obligation morale de réviser décidé. Les références et alternatives § 2/4 sont conservées ; elles éclairent l'espacement et la pratique ciblée, sans démontrer l'efficacité de P2. EX-05/06/08/09/11/14/17–22, D016/T01 et contrôles T07/T08/P09/P12 maintenus, non exécutés.

D.4 livré pour consolidation D.6 ; P2 acté et contrat proposé. [D.5 progression et historique](P03-D5-PROGRESSION-HISTORIQUE.md) engagé ; Q-D05 ouverte. D.6 et P03-E/F non engagés. Aucun code, accès privé, appel Claude, achat, test ou déploiement.
