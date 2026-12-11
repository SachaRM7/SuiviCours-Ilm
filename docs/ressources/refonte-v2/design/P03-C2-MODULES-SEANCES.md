# P03-C.2 — Modules, séances et choix des supports

11 décembre 2026. **Livré pour consolidation P03-C — S1 retenu (D030, Q-C02).** D028 valide M1-R ; D029 retient H2. [Plan P03-C](P03-C-PLAN.md) et [C.1](P03-C1-ACCUEIL-REPRISE.md) pour l'accueil. Données de démonstration fictives uniquement. Ce lot définit la navigation interne d'étude et les états, pas une DA, une structure de base, un moteur de rendu, le contenu religieux ou l'algorithme de guidage.

## 1. Objectif et dépendances

Retrouver un module actuel ou ancien, accéder à la séance et à ses supports, étudier librement ou choisir le guidage, reprendre une activité sans détour. D024 : modules en priorité, filtres professeur et discipline, pas de sélection obligatoire d'un regroupement. D027 : téléchargement et export dans leur contexte. Q-A01 : accès libre, fiches/schémas et guidage facultatif. Q-A02 : préparer la prochaine séance, lecture en mobilité, recherche ponctuelle ; Q-A03 : aucune interaction obligatoire pendant le cours. D010/D018/D019 : conservation, fidélité, publication partielle, isolement des seules incertitudes réelles. D016/T01 avant migration et écriture de masse. Ne pas modifier le produit ni rouvrir les destinations M1-R.

Besoins principaux B-A02/03/05/06/07/08/11/13/18/23/28/30/31/34/35 ; liens B-A09/10/12/14–17/20/21/22/24/25/26/27/29/32/33/36/37 selon lots. EX-01/02/03/04/06/08/09/10/11/12/15–23 pertinents. [P03-A](P03-A-BESOINS-USAGES.md), [M1-R validé](P03-B-CONSOLIDATION.md) § 2–5, [audit P01](../audit/P01-A-PARCOURS-UX.md), [pipeline](../03-PIPELINE.md), [règles UI/UX](../04-DESIGN-UX.md).

## 2. Références de conception et alternatives

Relecture ciblée des références P02-A/B/C/D consignées le 11 décembre 2026. Les pages externes n'ont pas été reconsultées ni les applications manipulées dans cette passe ; aucune nouvelle observation ou mesure. D/V ci-dessous renvoie aux preuves documentaires et éventuelles captures historiques du corpus P02.

| Référence | Mécanisme documenté | Transfert proposé et limite |
|---|---|---|
| P02-B B-R03 Readwise Reader, [organisation](https://docs.readwise.io/reader/docs/organizing-content) et [vues filtrées](https://docs.readwise.io/reader/guides/filtering/default-views), D/V (capture historique 2022) | Bibliothèque, regroupement et filtres, contexte de lecture, notes synchronisées. | Accès au même module sous plusieurs filtres, retour à la liste ; ne pas importer le service, ses tags ou sa densité. |
| P02-B B-R01 Apple Books, [guide iPhone](https://support.apple.com/guide/iphone/read-books-iphc1af7c57/27/ios/27), D/V | Reprise et accès au texte, sommaire et commandes contextuelles. | Alternative lecteur direct (S2) et liens de reprise qui évitent une page intermédiaire. Ne pas transposer les conventions du livre paginé à tous les supports ni présumer la reprise multiappareil V2. |
| P02-B B-R04 Quran.com, [Study Mode 22/01/2026](https://quran.com/en/product-updates/new-study-mode-on-quran-com), [Pin & Compare 16/01/2026](https://quran.com/fr/product-updates/new-pin-and-compare-verses), D/V | Étude d'un passage, approfondissement contextuel et choix de vue. | Accès aux sources et termes depuis le passage sans perdre son contexte. Cours ≠ mushaf ; ne pas reproduire ses contenus ou l'interface par ayah. |
| P02-C C-R03 Brilliant, [Learning Paths](https://brilliant.org/help/features/what-are-learning-paths/), D/V | Organisation par concepts, activités structurées et feedback. | Entrée de guidage visible, distincte de la consultation libre ; ne pas imposer la séquence, transposer ses exercices STEM ou ses mesures. D/T07 définira la pédagogie. |
| P02-C C-R08 NotebookLM, [flashcards et quiz mobiles, 06/11/2025](https://blog.google/innovation-and-ai/models-and-research/google-labs/notebooklm-app-quizzes-flashcards/), [citation et retour au passage](https://support.google.com/gemininotebook/answer/16179559), D/V | Plusieurs supports issus des mêmes sources, retour documentaire ; capture Studio historique. | Approche S1 : accès à plusieurs formes d'étude dans une même séance et provenance commune. Aucun transfert de fournisseur, service ou contenu privé ; une citation du cours n'est pas une vérification bibliographique. |
| P02-D § 5, Apple Feedback/Progress indicators | État proportionné, détail contextuel et centre de contrôle distinct. | Supports disponibles au premier plan ; aucune liste de jobs ou badge d'incertitude systématique. D018/D019 prévalent sur les exemples historiques. |

Ces références justifient la comparaison de deux portes d'entrée crédibles (§ 5), non une supériorité testée de l'une. L'audit P01 a établi des routes et acquis de bibliothèque/lecteur, exports, archives et rayons ; défauts A-28 et A-30 (chevauchement, perte de contexte) et A-32 (hors ligne) restent ouverts. Ne pas construire une page de séance qui reproduit un tableau de bord de production.

## 3. Parcours des modules (proposition fonctionnelle)

Cours présente les modules sans niveau préalable, filtres professeur et discipline accessibles et réversibles ; les actifs au premier plan, accès aux modules à venir et terminés. Le regroupement précis, la combinaison des filtres, la représentation et le tri restent à concevoir, sans classer une discipline automatiquement. Afficher l'attribution et l'identité pédagogique du module ; si discipline non renseignée, le module reste accessible. Les filtres, scroll et sélection doivent être restaurés au retour. Aucune duplication de contenu.

Module → contexte pédagogique (titre, professeur, discipline si connue), séances identifiables, accès à poursuivre et prochaine séance si pertinente. Proposer une liste respectant la séquence des enseignements (date/numéro si établi) avec accès aux séances antérieures ; le sens du tri, le regroupement, la recherche locale, les rayons de supports et les repères de position restent à préciser. Distinguer le statut du module (actif, à venir, terminé) de la disponibilité des supports et du travail effectivement réalisé par l'étudiant. Un module terminé n'est pas nécessairement maîtrisé ; une séance suivie n'est pas automatiquement étudiée. La séance future n'est pas un document à lire : accéder à son contexte et aux supports antérieurs existants. Préserver les accès historiques par type de support, archives ZIP, et les anciens liens P01 ; ne pas imposer de passage par le module à une reprise ou un résultat de recherche direct.

Parcours nominal proposés :
- Cours → module → séance → support choisi ; retour à la même liste de séances et de modules avec son filtre.
- Préparation depuis accueil H2 → prochaine séance → support antérieur admissible ; si historique absent, contexte du module sans inventer de contenu.
- Reprise depuis H2 ou module → activité commencée/version et position ; pas de vue intermédiaire obligatoire.
- Recherche / favori / source / exercice → objet visé directement ; lien vers séance/module pour le contexte, puis retour au point d'origine. Ne pas réinitialiser une reprise significative par une consultation contextuelle.

## 4. La séance : un même corpus, plusieurs intentions

Surface de séance : identifier le cours, son module et son professeur, le sujet et la date/numéro si établis. Faire apparaître les supports réellement disponibles et les actions adaptées. La transcription originale et les versions restent accessibles même si les dérivés sont partiellement indisponibles, sous réserve de droits. D018/D019 : une parole clairement enseignée sans référence bibliographique est un contenu fidèle utilisable ; ne pas dégrader sa présentation. Distinguer original brut, transcription corrigée, cours restructuré/synthèse/fiche et enrichissement IA ; ne pas annoncer tous les formats présents. Les familles suivantes sont des vues fonctionnelles candidates, non des formats obligatoires à produire pour chaque séance.

| Famille | Intention d'étude | Frontière |
|---|---|---|
| Cours complet / texte | Lire le développement de l'enseignement, retrouver un passage | Original distinct de la version restructurée ; fidélité, ancre, FR/AR. |
| Synthèse / fiche | Vue condensée, préparation ou rappel | Ne pas présenter une reformulation comme citation du professeur. Préserver les types historiques ; détails de distinction et contenu à concevoir en C.3/D/T04. |
| Supports visuels | Comprendre une relation, une structure, un tableau ou schéma | Support de plein droit, accessible sans guidage ; alternative textuelle, téléchargement contextuel, contrôle T06. |
| Sources / termes | Approfondir les références ou définitions associées | Liens vers passages, provenance, preuve réellement consultée et variantes ; accès direct ou contextuel C.4. |
| Étude guidée / activités | Choisir un accompagnement structuré | Option facultative, pas de prérequis aux autres supports ; sortie et reprise, modalités D/T07. |

Un guidage commence seulement sur action de l'étudiant. Il utilise les mêmes supports et leur version, ne crée pas une autre bibliothèque. Ne pas confondre interruption de guidage et fin de lecture. En cours de guidage, accès libre à un support pertinent, puis retour au point guidé ou sortie explicite ; aucune réponse ou avancée fabriquée par l'ouverture d'un support. Si une version change ou un support devient non admissible, préserver historique, expliquer la limite et requalifier le parcours affecté. Les formats, séquences, questions et règles de progression sont instruits en D/T07, pas dans C.2.

## 5. Q-C02 — Première ouverture volontaire d'une séance

L'arbitrage concerne l'ouverture générique d'une séance publiée depuis Cours (ou « Découvrir »), lorsque l'utilisateur n'a pas explicitement demandé un support précis ou une reprise. La reprise H2 et les liens profonds vers un support/passage restent directs dans les deux cas. Ne pas rouvrir Q-A01 : consultation libre et guidage sont acquis.

S1 — Séance comme sommaire éditorial (retenu par D030) : ouvrir une vue compacte présentant sujet, contexte, supports disponibles et action facultative d'étude guidée. Accéder au cours complet, à la synthèse, aux fiches ou schémas sans déroulement imposé. Pas de longue introduction, catalogue de jobs, grille décorative obligatoire ni écran de choix supplémentaire entre Libre/Guidé. Transfert des vues de supports P02-C C-R08, choix de vue P02-B B-R04 ; bénéfice attendu : choix selon le moment, notamment accès direct aux schémas. Risque : une action supplémentaire pour la première lecture si le lecteur est souvent l'intention ; réduire la densité, prévoir liens directs et mesurer la mise à disposition du texte. Reprendre depuis Accueil contourne cette vue.

S2 — Lecteur en premier : ouvrir directement un support d'entrée disponible (p. ex. synthèse si nouvelle séance, ou texte selon préférence) avec une commande visible vers les autres supports et vers le guidage. Si aucun support d'entrée pertinent, repli sur la liste des supports. Inspiration P02-B B-R01/B-R02 (lecture immédiatement accessible). Bénéfice attendu : lecture rapide ; risque de présumer un format préféré, enfouir les schémas et outils ou faire commencer l'étude sans l'avoir choisi. Ne jamais imposer une synthèse ou le dernier format si indisponible. Aucune préférence de format par défaut confirmée.

```text
S1 — Vue de séance                  S2 — Lecteur d'abord
Titre / contexte                    Titre / accès aux supports
Étudier avec guidage (facultatif)   Texte du support disponible
Cours complet / synthèse            ...
Fiches / supports visuels           Autres supports / guidage
Sources / vocabulaire / original    Contexte / original / sources
```

Schémas fonctionnels, pas de maquettes ; ordre des familles et libellés illustratifs. Comparaison sur papier, départ de l'ouverture d'un module, une action = choix de séance/support/commande ; défilement, saisie, chargement, confirmations et cas où un élément n'est pas immédiatement visible exclus.

| Intention | S1 | S2 |
|---|---|---|
| Lire le support par défaut s'il est disponible | Séance → support = 2 actions | Séance → lecteur = 1 |
| Consulter une fiche ou un schéma différent du support d'entrée | Séance → support = 2 | Séance → autres supports → support = 3 (si choix en ligne, 2) |
| Commencer le guidage | Séance → guidage = 2 | Séance → guidage = 2 si accessible directement ; sinon +1 |
| Reprendre le dernier passage explicitement demandé | Lien direct dans les deux cas | Idem |
| Publication partielle, format d'entrée indisponible | Afficher les supports admissibles | Repli explicite vers supports disponibles |

S1 proposée, compte tenu de Q-A01 et du besoin de consultation des supports visuels, mais aucune fréquence relative ni préférence de lecture mesurée. S2 est une alternative sérieuse si la lecture directe est prioritaire. Préserver l'exigence P02-B d'un lecteur qui montre du contenu significatif dès son ouverture, quelle que soit la porte choisie. Cette comparaison initiale précède l'arbitrage. **Q-C02 : S1 retenu explicitement par le propriétaire (D030, 11 décembre 2026).**

## 6. États et contrôles futurs

| Situation | Comportement à concevoir |
|---|---|
| Module actif avec séances disponibles | Accès direct aux séances et reprise, préparer si prochaine séance réelle. |
| Module à venir/terminé | Contexte réel, historique si disponible, aucune confusion avec étude accomplie. |
| Séance future ou sans transcription | Distinguer date prévue et support absent, permettre préparation depuis contexte ; pas de faux délai. |
| Séance partiellement publiée | Accès aux seuls supports admissibles et à l'original disponible, limites contextualisées ; aucune alerte pour seule absence de référence externe. |
| Support ancien, mis à jour ou obsolète | Version et état compréhensibles, accès à l'ancienne version permise, pas de substitution ou perte d'historique silencieuse. |
| Filtre vide, module/séance introuvable, chargement/erreur | États distincts, retour conservé, réessayer ou autre chemin pertinent ; ne pas simuler un corpus vide. |
| Hors ligne | Contenu disponible localement identifié ; accès si droit/version/stockage valides ; aucune promesse de téléchargement actuel ni de synchronisation confirmée. |
| Guidage interrompu, passage en libre | Conserver la progression propre, reprendre sur choix explicite ; aucun verrou sur supports ni note fictive. |

Contrôles P09/P12 et T08/T06 : retrouver module ancien via filtres et retour ; distinguer calendrier/production/étude ; ouvrir directement une fiche/schéma et un texte significatif sur 390 CSS px et largeur réduite, FR/AR et zoom, clavier/VoiceOver ; absence de chevauchement A-28 ; lien profond avec query/ancre après Auth A-30 ; conserver position/version entre formats, guidage et retour ; lecture hors ligne réelle et erreurs ; export fidèle ; accès aux rayons et archives historiques. Comparer les alternatives sur les mêmes données fictives, ne pas déduire une supériorité du nombre d'actions seul. EX-01–04/08–13/15–23, contrôles D016 maintenus. C.3 traitera la lecture et les représentations, C.4 l'approfondissement, C.5 la continuité, D les activités et E la supervision.

Q-C02 qualifiée par D030 ; C.2 livré pour consolidation C.6, avec les compléments du § 7. C.1 livré pour consolidation ; C.3 engagé ; C.4–C.6 et P03-D/E non engagés. Aucun prototype exécuté, test sur appareils, nouvelle recherche externe, accès privé, code, achat ou déploiement.

## 7. Q-C02 actée — Sommaire éditorial de la séance (D030, 11 décembre 2026)

Le propriétaire retient explicitement S1. S2 est conservé comme alternative historique, non retenue pour l'ouverture générique d'une séance. La décision fixe une porte d'entrée éditoriale donnant accès aux supports disponibles et à l'étude guidée facultative, sans imposer de document par défaut ni de choix de mode préalable. Elle ne fixe pas l'ordre visuel des familles, la disposition des composants, les formats finaux, la DA ni la séquence pédagogique.

### 7.1. Contrat fonctionnel et accès directs

| Entrée | Destination de référence |
|---|---|
| Ouvrir une séance publiée depuis un module ou Découvrir | Sommaire éditorial de la séance, avec contexte et supports réellement disponibles. |
| Reprendre depuis H2 ou depuis un module | Support, version, passage ou activité interrompue ; pas de sommaire intermédiaire imposé. |
| Résultat de recherche, favori, lien vers une source ou exercice | Objet/passage ciblé, avec contexte et retour exact ; accès au sommaire de séance si souhaité. |
| Préparer une séance future | Contexte de la séance prévue, supports antérieurs admissibles ou module ; ne pas inventer de contenu de la future séance. |
| Étudier avec guidage | Entrée facultative dans un parcours lié aux mêmes supports ; reprise et sortie explicites ; P03-D définit l'activité pédagogique. |
| Support ancien ou indisponible | Expliquer la version et les limites ; retour au sommaire ou à une version permise, sans substitution silencieuse. |

Propositions de réalisation fonctionnelle : titre et attribution clairs, accès aux familles cours complet/texte, synthèse et fiche, visuels, sources/termes, original et versions, guidage si disponible. Les types historiques restent préservés ; aucune nouvelle obligation de produire toutes ces familles à chaque séance. Présenter le contenu utilisable plutôt que le nombre d'étapes achevées du pipeline. Les actions secondaires restent contextuelles (D027). Une séance sans support n'est pas une page fictive de lecture ; distinguer attente, indisponibilité, erreur et absence avérée. D018/D019 : supports admissibles accessibles même si un ajout ou une référence externe reste non résolu ; une parole clairement enseignée ne devient pas incertaine par absence de référence bibliographique.

### 7.2. Continuité et contrôle

Conserver filtre et position de la liste de modules/séances au retour ; les références vers un support, passage, source ou version sont stables et préservent les paramètres nécessaires. Ne pas confondre sommaire de séance (S1, choix du support) et sommaire interne du document (C.3, navigation dans le texte). La consultation libre n'est pas bloquée par le guidage. Si l'étudiant quitte un parcours guidé pour lire une fiche ou une source, conserver séparément son état et permettre de reprendre au bon point sans compter l'ouverture du support comme réussite. Les modalités de synchronisation et de requalification restent C.5/D/E/T07/T08. Une génération ou un nouvel export payant ne se déclenche pas simplement parce que le sommaire est ouvert.

Les références et la comparaison du § 2/5 éclairent le choix mais ne démontrent pas sa supériorité mesurée. Les contrôles § 6 sont maintenus, en particulier EX-11 et EX-23 : choisir un support, quitter/reprendre un guidage, ouvrir un passage direct, retrouver le contexte et exporter sans perdre la version. Vérifier également l'absence de doublon de navigation, la publication partielle D018/D019, les cas vides, anciens et locaux. Aucune recette exécutée.

C.2 livré pour consolidation C.6. S1 est acté par D030 ; les solutions détaillées sont proposées, non des écrans finalisés. [C.3 lecteur et supports visuels](P03-C3-LECTEUR-SUPPORTS-VISUELS.md) engagé ; Q-C03 ouverte. Aucun code ni déploiement.
