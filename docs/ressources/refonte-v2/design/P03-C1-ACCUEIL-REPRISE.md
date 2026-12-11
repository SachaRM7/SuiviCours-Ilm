# P03-C.1 — Accueil, préparation et reprise d'étude

11 décembre 2026. **En cours — comparaison livrée, Q-C01 ouverte.** P03-B et M1-R validés (D028) ; [plan P03-C](P03-C-PLAN.md). Ce dossier compare la hiérarchie fonctionnelle de l'accueil, pas trois directions artistiques. Tous les exemples sont fictifs et ne décrivent ni le calendrier privé ni le corpus réel.

## 1. But et contraintes

À l'ouverture, l'étudiant comprend ce qui est pertinent maintenant et peut choisir ou reprendre une activité sans gérer le pipeline. Conserver quatre intentions : reprise de lecture/guidage ou activité interrompue, préparation de prochaine séance, découverte de supports nouvellement disponibles, révision recommandée. Recherche globale indépendante en haut à droite et cinq destinations M1-R stables (D022–D027). Accueil ne remplace ni Cours ni Révisions, ni le centre de contrôle. Aucun suivi en direct : Q-A03 confirme l'écoute exclusive.

Besoins B-A01/02/03/06/07/11/13/16/17/18/22/23/24/28/30/31, Q-A01/02/03/05/06/07. Aucun ordre préférentiel entre préparation, recherche et lecture établi par Q-A02. Aucun créneau, volume, rythme quotidien obligatoire, durée d'étude ou seuil de recommandation décidé.

## 2. Références et transfert

Relecture ciblée le 11 décembre 2026 des sources documentaires consignées en [P02-A](P02-A-ACCUEIL-IMMERSION.md) § 2/6, [P02-B](P02-B-LECTURE-BIBLIOTHEQUE.md), [P02-D](P02-D-MOTION-SUPERVISION.md) § 5 et [principes P02-E](P02-E-SYNTHESE.md) § 3. Les sources externes ci-dessous ont été consultées au cours de P02, pas rouvertes ou testées dans ce lot. Les dates de publication connues sont distinguées de la date de consultation consignée. Ne pas déduire le comportement de la version actuelle d'une capture historique.

| Référence et preuve P02 | Mécanisme documenté | Transfert proposé et limite |
|---|---|---|
| Flo A-R01 — [guide officiel](https://help.flo.health/hc/en-us/articles/360014347632-How-do-I-use-the-app), documentation éditeur | Contenu et conseils contextualisés selon le jour et les informations enregistrées. | Une action pertinente selon la situation réelle ; ne pas reprendre les catégories de santé, la marque, le ton ou prédire des acquis. |
| Gentler Streak A-R02 — [entretien équipe, Sketch, 11/09/2024](https://www.sketch.com/blog/gentler-streak/), [Apple Design Awards 2024](https://developer.apple.com/design/awards/2024/), documentation/capture historique | État personnalisé et recommandations, suggestion distincte du suivi de l'activité. | Suggestion lisible plutôt qu'un chiffre global ; ne pas transposer les mesures physiques, la série ou la mascotte. Un prix ne valide pas notre hiérarchie. |
| Things A-R05 — [Today/Upcoming/Anytime/Someday](https://culturedcode.com/things/support/articles/4001304/), documentation | Séparer éléments pertinents aujourd'hui, futur et activités libres. | Faire apparaître la prochaine séance et la reprise sans exposer tout le calendrier ; ne pas transformer une étude non réalisée en dette. |
| Apple Books B-R01 — [guide iPhone](https://support.apple.com/guide/iphone/read-books-iphc1af7c57/27/ios/27), documentation/capture | Reprise de lecture et contrôles contextuels. | Retour au contenu et à la position précise ; la V2 exige en plus provenance, versions et continuité multiappareil, non établies par cette référence. |
| Structured A-R04/A § 6 — [Getting Started, 02/09/2026](https://help.structured.app/en/articles/380546), documentation | Timeline quotidienne, dates sélectionnables et navigation temporelle. | Alternative pour un accueil dominé par la préparation ; ne pas devenir un agenda général ni imposer d'activité pendant la séance. |
| Flighty A-R10 — [Behind the Design, Apple, 05/06/2023](https://developer.apple.com/news/?id=970ncww4) et P02-D § 5 | Statut contextualisé, détails et changements significatifs ; information proportionnée. | Disponibilité et intervention exceptionnelle, pas de suivi de chaque tâche backend ; aucune promesse de Live Activities natives, de notification ni de délai de traitement. |

Constat interne : [audit P01](../audit/P01-A-PARCOURS-UX.md) montre déjà reprise, prochaines séances, modules et compteurs. A-09 a reproduit une séance passée présentée comme prochaine ; A-30 la perte de paramètres au retour Auth. A-32 (hors ligne) et les défauts de versions/synchronisation restent à traiter selon D016/T01/T08. Les propositions ne les corrigent pas.

## 3. Trois hiérarchies plausibles (mêmes objets et navigation)

H1 — Reprise dominante : conserver Reprendre en première zone lorsqu'une activité valide existe, puis prochaine séance, nouveautés et révision. Si rien à reprendre, remplacer la zone par une action d'étude disponible. Inspirations Apple Books/Things. Atout : repère stable et geste immédiat ; risque : préparation imminente ou nouveauté peut passer au second plan. Ne pas qualifier une lecture terminée d'activité à reprendre.

H2 — Une action contextualisée, accès stables (recommandation proposée) : zone principale de suggestion, avec une raison intelligible ; elle peut inviter à reprendre, préparer, découvrir ou réviser selon le contexte réel. Une zone de reprise distincte reste à emplacement prévisible, sauf si l'action principale est déjà la reprise (pas de doublon inutile). Prochaine séance, nouveautés et révisions restent identifiables et directement accessibles même quand elles ne sont pas la suggestion. Inspirations Flo/Gentler/Things. Atout : ouverture utile même sans séance prévue, sans supprimer la liberté ; risque : hiérarchie imprévisible ou recommandation opaque. La suggestion ne réordonne pas les autres sections en permanence et ne déplace jamais une action pendant un geste ou une lecture.

H3 — Prochaine séance / rythme temporel dominant : priorité au repère de la prochaine séance et à sa préparation ; reprise, nouveautés et révision dans les zones suivantes. En l'absence de séance pertinente, conserver une ouverture utile sans fausse urgence. Inspirations Structured/Things. Atout : préparation immédiatement compréhensible ; risque : trop d'espace agenda, consultation spontanée moins centrale, séance future éloignée artificiellement privilégiée.

Schémas fonctionnels, non maquettes :

```text
H1                         H2                         H3
Reprendre                  Suggestion contextualisée  Prochaine séance / préparer
Prochaine séance           Reprise si distincte       Reprendre
Nouveautés                 Prochaine séance           Nouveautés
Révisions recommandées     Nouveautés / révisions     Révisions recommandées
```

H2 recommandé comme hypothèse : Q-A02 n'établit pas de priorité unique entre préparation et lecture libre, Q-A05 confirme la recommandation adaptative et UX-03 prévoit un accueil contextuel. H2 préserve une zone stable de reprise et une liberté de choix ; H1 est un contrepoint simple et robuste si l'utilisateur préfère la continuité fixe ; H3 favorise les études structurées par séances. Aucun ordre strict, règle de classement, fenêtre temporelle, style de carte ou composant décidé. D028 ne vaut pas validation H2. **Q-C01 : choisir H1, H2 ou H3.**

## 4. États et coexistence — premières propositions à arbitrer après Q-C01

Les états sont indépendants : séance prévue, disponibilité des supports, activité d'étude interrompue, recommandation pédagogique, réseau/synchronisation, exception. L'accueil peut montrer plusieurs faits vrais ; ne pas les fusionner en une note ou un statut global. La suggestion ne promet jamais une activité indisponible. Les libellés et la densité exacts restent à concevoir.

| ID / situation fictive | Contenu/action utile | Risque et contrôle futur |
|---|---|---|
| HC-01 : lecture interrompue, support accessible | Reprendre au passage/version, accès au module et à d'autres activités. | Pas de saut silencieux, ni substitution par version plus récente. |
| HC-02 : séance prochaine, historique disponible | Repère de date réelle et préparer depuis les supports antérieurs admissibles. | A-09 : exclure dates passées des prochaines, distinguer déplacement/annulation, fuseau et absence d'historique. Aucun seuil d'imminence fixé. |
| HC-03 : séance attendue mais transcription absente après cours | Attente discrète uniquement si contexte utile ; étudier autre chose. | Absence de transcription ≠ panne ni preuve de capture ; aucun délai promis, pas d'écran d'écoute en direct. |
| HC-04 : import ou traitement en cours | Autres contenus accessibles ; information passive optionnelle. | Pas de checklist, pourcentage artificiel ou alerte par étape. |
| HC-05 : nouveau support admissible (publication totale ou partielle) | Accès au cours et à ses supports réellement disponibles ; nouveauté retrouvable après avoir différé. | D018/D019 : conserver l'enseignement clair sans exiger une source externe ; isolation seulement des éléments affectés ; disponibilité ≠ preuve bibliographique. |
| HC-06 : recommandations de révision disponibles | Démarrer ou différer une activité recommandée ; raison issue des observations disponibles. | D/T07 définira la recommandation, jamais une urgence inventée ni un score de maîtrise globale. |
| HC-07 : aucune activité à reprendre, pas de séance pertinente/révision | Accueil calme : explorer Cours, Carnet, Vocabulaire ou étudier librement. | Pas de tâche artificielle ; distinguer absence avérée et panne. |
| HC-08 : corpus vide | Expliquer comment les cours apparaîtront ; chemins libres et aide/contrôle à la demande. | Pas de fausses données de cours, pas d'import obligatoire. |
| HC-09 : exception réellement actionnable | Information concise et accès au détail, reste du corpus accessible. | D018/D019 : pas d'alerte pour seule référence non précisée/non retrouvée ; E arbitre criticité et notification. Ne pas remplacer systématiquement la reprise. |
| HC-10 : connexion perdue/données anciennes | Limite de fraîcheur et contenu effectivement local ; action de reprise si disponible. | Pas de faux « à jour » ou « aucun cours » ; C.5/T08 définissent cache, droits et synchronisation. |
| HC-11 : chargement/erreur de lecture partielle | Préserver navigation, états et éléments connus ; message et repli adapté. | Pas de page vide silencieuse, d'indicateur éternel ou de réinitialisation de position. |
| HC-12 : résultat tardif, source/version modifiée ou conflit multiappareil | Maintenir activité/lecture en cours ; proposer une actualisation explicite si utile. | Jamais écraser une lecture, une réponse ou un état local non synchronisé ; préciser version et possibilités. |

Ces 12 situations affinent les scénarios EX existants, pas de nouveaux besoins ou de nouvelles obligations pédagogiques. D016 et D019 prévalent sur les exemples historiques de P02.

### Coexistence (hypothèses comparatives)

Même contenu fictif : une lecture interrompue, une prochaine séance à préparer, un nouveau cours et une révision recommandée. H1 met la reprise en premier ; H3 met la préparation en premier ; H2 peut choisir la préparation si pertinente avec reprise immédiatement retrouvable. Dans tous les cas, les autres actions restent accessibles sans retour par le centre de contrôle ; l'étudiant peut choisir autre chose. En cas d'absence de réseau, la suggestion doit être réalisable localement ou expliquer sa limite, pas faire disparaître les intentions. En cas d'exception, un accès explicite et non intrusif est prévu ; sa criticité relève d'E. Une arrivée de contenu ne recompose pas l'interface sous le doigt. Aucun arbitrage de priorité entre reprise, préparation et révision n'est adopté sans Q-C01 ; les seuils et règles d'éligibilité seront précisés séparément.

## 5. Parcours et contrats de reprise (propositions)

- Reprendre : Accueil → activité identifiée → même support/version et position ou reprise explicite de l'activité interrompue. Si version devenue indisponible, expliquer la limite et proposer l'original disponible, la nouvelle version ou l'accès à la séance ; aucune réécriture silencieuse d'ancre. Historique préservé. Distinction reprise de lecture, état du guidage et révision ; D/T07 précise la reprise d'activité pédagogique.
- Préparer : Accueil → prochaine séance → support antérieur admissible, ou module si rien à consulter ; repli Cours → module → séance précédente. Date/fuseau confirmés, pas de génération payante déclenchée simplement en ouvrant l'accès.
- Découvrir : Accueil → séance publiée → support choisi librement ou guidage facultatif. En cas de disponibilité partielle, présenter ce qui peut être étudié, non le plan de production. D018/D019.
- Réviser : Accueil → recommandation → démarrage/choix, ou Révisions. Aucune cadence ni durée imposée, aucune évaluation déduite d'un favori. D/T07 décide du format.
- Retour : préserver état de l'accueil, section et scroll lorsque pertinent ; depuis une source ou un terme, retour au passage d'origine. Ne pas perdre query/ancre à l'authentification (A-30). Une simple actualisation de données ne doit pas faire perdre le contexte.

## 6. Comparaison et critères de recette à transmettre

| Critère | H1 | H2 | H3 |
|---|---|---|---|
| Reprise immédiate | Prioritaire et prévisible | Prioritaire si pertinente, accès stable sinon | Disponible sous la préparation |
| Préparation de séance | Visible, secondaire | Peut devenir principale | Prioritaire |
| Jour sans séance | Pertinent si reprise valide | Suggestion adaptable, calme si rien à proposer | Nécessite un repli explicite |
| Révision recommandée/nouveau cours | Zones secondaires | Peut devenir principal selon règle explicite | Zones secondaires |
| Stabilité / charge visuelle | Risque faible de réorganisation | Risque de changement du contenu principal ; zones stables | Risque de densité calendrier |

Comparer sur EX-01/02/03/05/07–09/11/12/14–17/18–22 pertinents. Mêmes données fictives et tâches sur mobile et ordinateur. Mesurer ultérieurement : retrouver reprise en une action quand disponible (hypothèse T4 M1-R), préparation depuis raccourci en deux actions quand disponible (T2), accès aux autres intentions sans détour, compréhension de la raison d'une suggestion, retour au contexte, lisibilité avec zoom et largeur réduite, absence de déplacement inattendu. Vérifier affichage des dates passées/annulées/futures, première ouverture, vide vs erreur, accès privé, état hors ligne réel, changements de version, réduction du mouvement, clavier/VoiceOver et confort à une main. Aucun résultat de test, budget de performance ou conformité revendiqué.

Q-C01 seule qualification immédiate : priorité fixe à la reprise (H1), suggestion contextualisée à accès stables (H2) ou préparation temporelle dominante (H3). Après réponse, préciser les règles de coexistence et les conditions de reprise sans demander à nouveau les choix déjà validés ; poursuivre C.2. Détails de personnalisation, calendrier, seuils, notifications et adaptation desktop restent ouverts. Aucun code, données privées, achats, prototype externe ou déploiement.
