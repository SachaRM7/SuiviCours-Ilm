# P03-F.4 — Matrice CR2 réconciliée (annexe B)

12 décembre 2026. D050 et D051 actées ; annexe validée comme référentiel de conception, aucun résultat de test V2 validé. [Catalogue IF2](P03-F4-CATALOGUE-IF2.md), [index des états](P03-F4-ETATS-RECETTE.md), [F.3 historique](P03-F3-COUVERTURE-RECETTE.md). Statut des tests V2 ci-dessous : **non exécuté**. Les preuves P01 restent historiques. Les liens proposés ne démontrent ni exhaustivité sémantique ni conformité.

## 1. Groupes de contrôle et preuves attendues

| ID | Intention | Surfaces | Attendu | Jalon |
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

RC-08 : inclure toutes les frontières E.1–E.5 (IM2, AU2, PU2, AR2, NO2), import/rendu et contrôles religieux, preuve de séparation et propagation, délais/fraîcheur, coûts/droits, reprise, notification et sécurité ; T02–T06/T08/T09 et P09/P12. RC-09 couvre tout état/variante applicable. RC-06 : ne pas garantir une révocation distante instantanée sans réseau ; contrôler droits effectifs et politique locale T03/T08.

## 2. Matrice des 37 besoins

| Besoin | Intention | Surfaces | RC | Scénarios | Parcours |
|---|---|---|---|---|---|
| B-A01 | Comprendre ce qui est pertinent maintenant et choisir une activité | SF-01 | RC-01 | EX-01 | PC-01; PD-09; PE-13 |
| B-A02 | Préparer une séance en retrouvant son contexte et le cours précédent | SF-01, SF-03 | RC-01 | EX-01 | PC-02; PE-01, PE-02 |
| B-A03 | Se consacrer exclusivement à l'écoute pendant le cours, sans utiliser App Ilm | SF-01, SF-04, SF-28 | RC-01, RC-08 | EX-12 | PE-01, PE-02, PE-04 |
| B-A04 | Noter une question ou une remarque lors d'une étude ultérieure (hypothèse initiale pendant le cours écartée par Q-A03) | SF-14 | RC-04 | EX-03, EX-13 | PC-10 |
| B-A05 | Recevoir le cours associé au bon module automatiquement | SF-03, SF-28, SF-29 | RC-08 | EX-16 | PC-03; PE-04, PE-05, PE-06 |
| B-A06 | Accéder aux supports admissibles, même lorsque d'autres éléments du cours restent incertains | SF-04, SF-05, SF-08, SF-17, SF-28 | RC-03, RC-05, RC-08 | EX-15, EX-18–20 | PC-04, PC-18; PE-09, PE-10, PE-12 |
| B-A07 | Lire une synthèse ou le cours complet confortablement | SF-05 | RC-03, RC-09 | EX-03 | PC-04, PC-05, PC-06 |
| B-A08 | Revenir aux paroles exactes du professeur, à l'original et aux versions | SF-05, SF-06 | RC-03, RC-08 | EX-06, EX-17, EX-18 | PC-04, PC-05, PC-09; PE-09, PE-16 |
| B-A09 | Comprendre un terme arabe ou translittéré | SF-08, SF-10 | RC-03 | EX-03, EX-04 | PC-08, PC-09; PD-03 |
| B-A10 | Consulter les sources religieuses associées à un cours ou passage, examiner une référence, citation, origine ou incertitude | SF-06, SF-08 | RC-03, RC-08 | EX-18–20 | PC-09; PE-09, PE-10 |
| B-A11 | Retrouver sa place après interruption ou consultation contextuelle et reprendre entre iPhone et ordinateur | SF-05, SF-23 | RC-02, RC-06 | EX-03, EX-09, EX-22 | PC-05, PC-14; FT-01, FT-03, FT-04, FT-10 |
| B-A12 | Annoter, surligner et marquer une notion à revoir | SF-14, SF-16 | RC-04, RC-05 | EX-03, EX-13 | PC-10, PC-14; PD-10 |
| B-A13 | Choisir le support adapté à l'intention d'étude, notamment les fiches et schémas visuels | SF-04, SF-07, SF-15 | RC-03, RC-05 | EX-11 | PC-04, PC-07; PD-01, PD-02; PE-08 |
| B-A14 | Réviser sans fabriquer soi-même les exercices | SF-16, SF-17, SF-28 | RC-05, RC-08 | EX-05, EX-14 | PD-02, PD-03, PD-04, PD-05, PD-10; PE-08, PE-12 |
| B-A15 | Tester un rappel ou une compréhension et obtenir une correction utile | SF-17, SF-18 | RC-05 | EX-05 | PD-03, PD-04, PD-05, PD-06 |
| B-A16 | Recevoir automatiquement des recommandations de révision selon les acquis et difficultés, sans surcharge | SF-01, SF-16, SF-20 | RC-01, RC-05 | EX-14 | PD-09, PD-10, PD-11; PC-01 |
| B-A17 | Connaître sa progression d'apprentissage sans fausse certitude | SF-20, SF-21 | RC-05 | EX-14, EX-22 | PD-12, PD-13 |
| B-A18 | Retrouver un cours ancien par professeur, module, date, titre ou notion | SF-02, SF-03, SF-09 | RC-02 | EX-04, EX-10 | PC-03, PC-08; FT-02, FT-05 |
| B-A19 | Retrouver des passages ou occurrences sur plusieurs cours | SF-09, SF-10 | RC-02, RC-03 | EX-04 | PC-08, PC-09; FT-05 |
| B-A20 | Comprendre des relations, distinctions et structures de connaissances | SF-07, SF-08, SF-17 | RC-03, RC-05 | EX-11, EX-18 | PC-04, PC-09; PD-04; PE-08 |
| B-A21 | Conserver et réutiliser ses connaissances dans le temps | SF-06, SF-11, SF-12, SF-25, SF-26 | RC-04, RC-07 | EX-06, EX-13, EX-23, EX-24 | PC-11, PC-16, PC-17; PE-16, PE-20 |
| B-A22 | Être informé de la disponibilité des supports et sollicité uniquement lorsqu'une intervention est nécessaire | SF-01, SF-28, SF-29 | RC-01, RC-08 | EX-02, EX-07, EX-15 | PC-18; PE-13, PE-14 |
| B-A23 | Poursuivre l'étude même si une partie d'une séance ou une autre séance est bloquée | SF-04, SF-28, SF-29 | RC-03, RC-08 | EX-15, EX-20 | PC-04, PC-18; PE-10, PE-12, PE-15 |
| B-A24 | Intervenir uniquement sur un rattachement, une source ou un résultat nécessitant réellement une décision humaine | SF-29 | RC-08 | EX-07, EX-16 | PE-05, PE-14 |
| B-A25 | Contrôler traitements, coûts, versions, reprises et paramètres si besoin | SF-27, SF-28, SF-29 | RC-08 | EX-07 | PC-17; PE-15, PE-18, PE-19 |
| B-A26 | Ajouter ou traiter une séance manuellement si automatisation indisponible | SF-28, SF-29 | RC-08 | EX-10, EX-16 | PC-17; PE-07, PE-18 |
| B-A27 | Corriger une erreur, une annotation ou une classification sans perdre l'historique | SF-06, SF-14, SF-21, SF-29 | RC-04, RC-05, RC-08 | EX-06, EX-17, EX-22 | PC-10, PC-14; PD-13; PE-16 |
| B-A28 | Consulter les cours hors ligne et étudier dans les conditions d'accès réelles | SF-05, SF-22, SF-23 | RC-06, RC-09 | EX-08, EX-09, EX-21 | PC-13, PC-14; PD-14, PD-15; PE-20 |
| B-A29 | Garder un contrôle privé sur son corpus et les accès des agents | SF-22–29 | RC-06, RC-07, RC-08 | EX-07, EX-21, EX-23, EX-24 | PC-17; PE-15, PE-19, PE-20 |
| B-A30 | Retrouver une activité interrompue et sa progression entre iPhone et ordinateur sans recommencer inutilement | SF-05, SF-15, SF-17, SF-23 | RC-02, RC-05, RC-06 | EX-05, EX-22 | PC-05, PC-07, PC-14; PD-07, PD-14; PE-16, PE-20 |
| B-A31 | Suivre un parcours d'étude guidé lorsque souhaité, tout en conservant la liberté de consulter les supports | SF-04, SF-15, SF-17 | RC-01, RC-05 | EX-11 | PC-07; PD-01, PD-02, PD-07, PD-08 |
| B-A32 | Enregistrer un passage dans les favoris et le retrouver facilement | SF-12, SF-14 | RC-04 | EX-13 | PC-10, PC-11; FT-06 |
| B-A33 | Constituer et consulter un carnet personnel de connaissances | SF-11, SF-13 | RC-04 | EX-13 | PC-11, PC-12; PE-17 |
| B-A34 | Télécharger les cours et fiches en PDF | SF-24 | RC-07 | EX-23 | PC-15; PE-20 |
| B-A35 | Télécharger individuellement les supports graphiques | SF-07, SF-24 | RC-07 | EX-23 | PC-15; PE-20 |
| B-A36 | Exporter son carnet personnel de connaissances | SF-25 | RC-07 | EX-23 | PC-16; PE-20 |
| B-A37 | Disposer d'une sauvegarde complète et réellement restaurable | SF-26 | RC-07 | EX-24 | PC-17; PE-18, PE-19 |

B-A04 reste l'hypothèse hors séance du référentiel A, complétée par N3 actée ; aucune prise de notes pendant cours. B-A37/T01 : preuve privée obligatoire avant migration, pas un ZIP.

## 3. Matrice des 24 scénarios

| Scénario | Contrat de départ C.6 | RC | FT/technique | Parcours réconciliés | Attendu déterminant |
|---|---|---|---|---|---|
| EX-01 | PC-01/02/03 : jour de cours, absence de support, préparation sans faux délai. | RC-01 | FT-01, FT-02 | PC-01, PC-02, PC-03; PE-01, PE-02 | Préparation/date réelles, absence de support et autre étude possible. |
| EX-02 | PC-05/18 : arrivée de nouveau contenu sans interrompre la lecture ou changer de version sous le doigt. | RC-01, RC-08 | FT-01, FT-12 | PC-05, PC-18; PE-12, PE-13, PE-16 | Nouveauté/notification ne modifie ni lecture, ni ancre, ni tentative. |
| EX-03 | PC-05/06/09/10 : lecture mixte FR/AR, zoom, retour au passage, annotation facultative. | RC-02, RC-03, RC-04, RC-09 | FT-04, FT-13 | PC-05, PC-06, PC-09, PC-10; PE-09, PE-20 | Retour exact, FR/AR, zoom et annotation facultative. |
| EX-04 | PC-08/09 : rechercher une notion, retrouver origine et source, revenir à la requête ; variantes FR/AR. | RC-02, RC-03 | FT-05 | PC-08, PC-09; PE-09, PE-20 | Résultats contextualisés, variantes et retour à la requête. |
| EX-05 | PC-07/14 : révision, erreur et reprise ; feedback, annulation et recommandation à préciser D. | RC-05 | FT-07 | PC-07, PC-14; PD-03, PD-05, PD-06, PD-07, PD-13, PD-14; PE-08, PE-12, PE-17 | Indice, partiel, aide et résultat distincts ; reprise sans double comptage. |
| EX-06 | PC-05/09/10/14 : référence ou version obsolète, requalification, ancre et historique préservés. | RC-02, RC-03, RC-04 | FT-04, FT-06, FT-10 | PC-05, PC-09, PC-10, PC-14; PD-13; PE-16 | Version et provenance conservées, dépendants requalifiés. |
| EX-07 | PC-17/18 : exception, accès ou budget, détail et intervention autorisée ; E. | RC-08 | FT-12 | PC-17, PC-18; PE-05, PE-14, PE-15, PE-18, PE-19 | Dossier AR2, budget/droits, suspension et reprise explicite. |
| EX-08 | PC-01/05/13/14 : lenteur, vide, hors ligne ou erreur distingués, repli réaliste. | RC-06, RC-09 | FT-10, FT-13 | PC-01, PC-05, PC-13, PC-14; PD-14, PD-15; PE-02, PE-06, PE-11, PE-20 | Vide/panne/ancien/local distincts, repli réaliste. |
| EX-09 | PC-05/06/10/14 : multiappareil, clavier, zoom, VoiceOver et position. | RC-02, RC-06, RC-09 | FT-03, FT-10, FT-13 | PC-05, PC-06, PC-10, PC-14; PD-14; PE-20 | Multiappareil, clavier, zoom et lecteur d'écran, retour stable. |
| EX-10 | PC-03/15/17 : ancien cours et export, version et accès de secours. | RC-02, RC-07, RC-08 | FT-02, FT-11, FT-12 | PC-03, PC-15, PC-17; PE-07, PE-16, PE-20 | Ancien cours et secours/export sans perte d'original. |
| EX-11 | PC-04/07/14 : choix d'un visuel, guidage facultatif, sortie et reprise. | RC-01, RC-03, RC-05 | FT-02, FT-07 | PC-04, PC-07, PC-14; PD-01, PD-02, PD-07, PD-08; PE-08, PE-12 | Visuels libres, guidage facultatif et sortie/reprise. |
| EX-12 | Q-A03 : écoute exclusive ; aucune étape dans App Ilm pendant le cours. | RC-01, RC-08 | FT-01 | PC-02, PC-18; PE-01, PE-02, PE-04 | Aucune interaction App Ilm requise pendant le cours ; pas de capture présumée. |
| EX-13 | PC-08/09/10/11/12/16 : favori, carnet, source et retour ; N3, K2/K3 distincts, retrait non destructif. | RC-04, RC-05 | FT-06, FT-07 | PC-08, PC-09, PC-10, PC-11, PC-12, PC-16; PE-09, PE-17, PE-20 | Favori, carnet, K3 et notes distincts, origine et retrait non destructif. |
| EX-14 | PC-01/07/14 : recommandations selon observations disponibles, choix libre, D/T07. | RC-05 | FT-08 | PC-01, PC-07, PC-14; PD-09, PD-10, PD-11, PD-12; PE-08, PE-12 | P2 explicable, I2 sans faux acquis, choix libre. |
| EX-15 | PC-04/18 : publication des supports admissibles ; isoler les ajouts substantiellement non admissibles, E. | RC-08 | FT-12 | PC-04, PC-18; PE-10, PE-12, PE-13 | PU2 partie cohérente, élément isolé non propagé. |
| EX-16 | PC-17/18 : rattachement ambigu malgré contrôles autorisés, intervention utile uniquement, E. | RC-08 | FT-12 | PC-17, PC-18; PE-04, PE-05, PE-14 | IM2 sans doublon ; ambiguïté résiduelle et décision explicite. |
| EX-17 | PC-05/12/14/18 : correction et dérivés concernés requalifiés sans écrasement, E/T08. | RC-05, RC-08 | FT-07, FT-10, FT-12 | PC-05, PC-12, PC-14, PC-18; PD-13; PE-16 | Résultat tardif, correction et historique sans écrasement. |
| EX-18 | PC-04/09/12/18 : enseignement clair sans référence externe, restitution et dérivés fidèles accessibles. | RC-03, RC-05, RC-08 | FT-04, FT-12 | PC-04, PC-09, PC-12, PC-18; PD-02, PD-06; PE-09, PE-10, PE-12 | Enseignement clair sans référence externe admissible sur ce point. |
| EX-19 | PC-09/18 : référence attribuée non retrouvée, ne pas déclarer vérifiée ni bloquer l'enseignement indépendant. | RC-03, RC-05, RC-08 | FT-04, FT-12 | PC-09, PC-18; PE-09, PE-12 | Référence attribuée non retrouvée distincte de preuve, enseignement préservé. |
| EX-20 | PC-09/12/18 : véritable ambiguïté de capture ou ajout non étayé, original préservé et dérivés affectés isolés. | RC-03, RC-05, RC-08 | FT-04, FT-12 | PC-09, PC-12, PC-18; PD-06; PE-10, PE-12 | Ambiguïté réelle/apport non étayé : isolement sans règle amputée. |
| EX-21 | PC-13/14/17 : ouverture froide hors connexion, O3/U3, contenu partiel, droits et retrait local, A-32. | RC-06 | FT-10 | PC-13, PC-14, PC-17; PD-14, PD-15; PE-19, PE-20 | Ouverture froide, éligibilité et retrait effectif, aucun faux état. |
| EX-22 | PC-05/07/10/14 : lecture et activités multiappareil, opérations locales, synchronisation confirmée, conflits et doublons. | RC-04, RC-05, RC-06 | FT-03, FT-07, FT-10 | PC-05, PC-07, PC-10, PC-14; PD-13, PD-14; PE-06, PE-16, PE-20 | Local vs synchronisé, conflits, déduplication et reprise. |
| EX-23 | PC-15/16 : PDF propre/annoté, graphique et carnet E2 ; FR/AR, provenance, fichiers manquants et confidentialité. | RC-07, RC-09 | FT-11, FT-13 | PC-15, PC-16; PE-20 | PDF propre/personnalisé, graphique et carnet, provenance et confidentialité. |
| EX-24 | PC-17 : sauvegarde/restauration privée autorisée, inventaire et empreintes sur cible isolée ; T01/D016. | RC-07 | T01 (contrôle technique) | PC-17; PE-18, PE-19 | Sauvegarde complète privée et restauration isolée avec empreintes ; pas un ZIP. |

## 4. Index des 66 parcours PC/PD/PE/FT

Contrats sources conservés. Les 18 PC, 15 PD, 20 PE et 13 FT sont distincts des onze tâches de B et des lots techniques T01–T09. Surfaces/RC dans l'annexe A ; états individuels dans l'index dédié.

| ID | Intention/parcours | Contrat source |
|---|---|---|
| PC-01 | Accueil H2 → choisir une suggestion pertinente ou autre activité → préparer/reprendre/découvrir/réviser | C.1 § 7 : raison intelligible, repères stables, aucun classement imposé ; repos, vide, panne, hors ligne et coexistence distincts. |
| PC-02 | Préparer depuis H2 → prochaine séance réelle → support antérieur admissible | Repli Cours → module ; date passée/annulée, module sans historique : ne pas inventer de contenu ou de délai. |
| PC-03 | Cours → modules, filtres facultatifs → module → séance S1 | Modules actifs en priorité, anciens/futurs accessibles, filtre et position restaurés au retour ; aucun classement doctrinal automatique. |
| PC-04 | S1 → choisir librement texte/synthèse/fiche/visuel/source/terme disponible | Même corpus, pas de mode obligatoire ; accès à l'original et aux versions, publication partielle D018/D019 ; pas de grille de jobs. |
| PC-05 | Reprendre → support/version et ancre ; lire dans L1 | Accès direct sans S1, texte au premier écran, outils à la demande, zoom natif ; version ou ancre indisponible : choix explicite. |
| PC-06 | Lecteur → sommaire interne, réglages, recherche locale ou changement de support → revenir | Ne pas confondre sommaire du document et séance ; garder ancre, requête, sélection et focus selon intention, FR/AR. |
| PC-07 | S1 → étude guidée si souhaitée → consulter librement un support → reprendre ou sortir | Étape et tentative séparées de la position de lecture ; ne pas imposer séquence ou exercice, pédagogie en D. |
| PC-08 | Recherche globale → résultats par nature → passage/objet ciblé → détail/retour | Contexte et version, recherche locale distincte, variantes FR/AR/translittération, pas de fusion abusive ni de réponse IA inventée. |
| PC-09 | Lire → terme ou source associée → détail A1 → fermer ou approfondir | Retour au même passage, accès intégral si nécessaire ; D019, preuves réellement disponibles, lexique global distinct. |
| PC-10 | Sélectionner → surligner/annoter N3 ou ajouter aux Favoris | Actions distinctes, facultatives et réversibles sur les éléments personnels ; ancre/version, attribution et saisie préservées. |
| PC-11 | Conserver un objet en Connaissances (K2) → organiser si souhaité → retrouver son origine | Pas de classement/rédaction imposés ni d'appel IA ; retrait non destructif, distinction Favoris/Vocabulaire. |
| PC-12 | Choisir des passages → demander K3 → proposition contrôlée → conserver ou renoncer | Facultatif, provenance et nuances, Claude seul cible, contrat coûts/droits E/T04–09 ; ne pas faire d'un accord personnel une vérification religieuse. |
| PC-13 | O3 préparer/télécharger → vérifier disponibilité locale → ouvrir hors connexion | Distinguer sélection manuelle et automatique, version, contenu partiel et absence de réseau ; stockage, droits, actualisation et retrait. |
| PC-14 | U3 étudier hors ligne → enregistrer localement K2/N3/tentatives compatibles → synchroniser à la reconnexion → reprendre sur l'autre appareil | Dépendances locales, historique, pas de double comptage ; SU distinct de CP ; si correction distante nécessaire, ne pas simuler un résultat ou déclencher une dépense. |
| PC-15 | Support → PDF propre ou personnalisé E2 / graphique individuel → export → retour | Choix explicite des marques, version et rendu FR/AR, absence de troncature ou de partage automatique ; erreur ou résultat incomplet expliqué. |
| PC-16 | Carnet → export global ou ciblé → choix des éléments personnels → fichier | Contexte, versions et provenance ; inclusion explicite des favoris/annotations ; export distinct de la sauvegarde. |
| PC-17 | Menu général → gestion téléchargements, paramètres, contrôle ou sauvegarde | Accès transversal D027 ; actions sensibles autorisées séparément, aucun effacement silencieux ; restauration T01. |
| PC-18 | Nouveau support admissible ou exception réelle → accès contextuel au support/détail → continuer l'étude | D018/D019 : seuls dérivés affectés isolés, intervention utile seulement ; supervision et secours en E. |
| PD-01 | Séance, étude volontaire G2 | Aperçu des blocs et ressources admissibles ; choix de commencer, reprendre ou lire librement. Si indisponible : accès au cours et explication réelle. GD-01/02. |
| PD-02 | Comprendre un bloc | Lecture/schéma contextualisés, exercice F2 pertinent si disponible, retour à la source ou poursuite ; pas de rupture du raisonnement ni verrou. GD-03/04. |
| PD-03 | Rappel ou vocabulaire | Énoncé, effort, indice volontaire, réponse/révélation, retour fidèle, distinction aide/évaluation ; accès FR/AR et origine. CF-01–04. |
| PD-04 | Relations, choix ou structure | Interaction adaptée, solution expliquée et alternative textuelle/clavier, contexte et versions ; pas de reconnaissance assimilée au rappel. CF-03/05. |
| PD-05 | Reformulation ou application bornée | Critères, comparaison, auto-évaluation éventuelle ; analyse Claude uniquement sur demande, si admissible et autorisée. CF-04–06/08/09. |
| PD-06 | Retour non évaluable ou contesté | Conserver réponse, expliquer limite, s'abstenir, permettre retour au cours et signalement ; pas de note forcée ni alerte de production systématique. CF-06/09/10. |
| PD-07 | Interruption, report ou lecture libre | Conserver brouillon/tentative et version, revenir au passage A1 ou au carnet sans écraser reprise guidée ; passer ou quitter sans pénalité. GD-05/06, CF-07, RV-06. |
| PD-08 | Fin de bloc ou parcours | Bilan des activités et observations réelles, consolidation inter-blocs si liens établis, choix de suite libre ; aucun acquis déduit du seul achèvement. GD-07, PR-02/10. |
| PD-09 | Accueil H2 / Révisions | Séance P2 prête à commencer selon candidats admissibles, intention et raison ; découverte, renforcement et consolidation quand pertinentes, aucun ratio. RV-01–04. |
| PD-10 | Révision ciblée ou libre | Choisir module, séance, notion, vocabulaire ou marque à revoir ; retour à la source et à la sélection, aucun passage obligé par P2. RV-04/05/10. |
| PD-11 | Fin de révision | Résultats réellement disponibles, raisons de prochaine suggestion, choix de poursuivre, différer ou arrêter ; absence de candidat ≠ panne. RV-05/10, PR-10. |
| PD-12 | Progression qualitative I2 | Dans Révisions, connaissances et indicateurs explicables, historique/détail à la demande ; accès à la source et à la révision. PR-01–06/09/10. |
| PD-13 | Historique, correction ou nouvelle version | Conserver original et observations attachées à leur version ; correction tardive/requalification explicite, pas de double comptage ni résultat transféré silencieusement. GD-09, CF-09/10, RV-08/09, PR-06/07. |
| PD-14 | Réseau absent ou synchronisation | Continuer uniquement activités préparées éligibles, sauvegarder localement, montrer état SU et périmètre ; résoudre conflits sans écrasement, aucune analyse distante simulée. GD-08/10, CF-08, RV-07/09, PR-08. |
| PD-15 | Corpus partiel, accès retiré ou panne | Expliquer disponibilité réelle, repli autorisé et accès aux autres supports ; jamais faux zéro ou résultat fictif, appliquer D018/D019. GD-02/10, RV-05/10, PR-09. |
| PE-01 | Séance prévue → écoute exclusive → surveillance autorisée quand pertinente ; aucune ouverture App Ilm exigée ni capture présumée. | IM-01, IM-02, CT-01 ; RC-01/08 |
| PE-02 | Source indisponible ou fin de fenêtre sans transcription → état réel/fraîcheur, accès aux autres cours et secours si nécessaire. | IM-03, IM-04, CT-01 ; RC-06/08 |
| PE-03 | Original incomplet → conserver réception autorisée partielle, obtenir intégralité avant traitement. | IM-05, GP-01 ; RC-08 |
| PE-04 | Original complet et identité univoque → rattacher séance existante ou créer séance unique selon IM2 → file durable. | IM-06, IM-07, GP-01 ; RC-08 |
| PE-05 | Rattachement ambigu → original en attente, dossier factuel AR2 si justifiable → choix explicite ou report. | IM-08, EXC-06, EXC-07, EXC-09 ; RC-08 |
| PE-06 | Double réception ou coupure stockage/file → rapprochement et reprise du job logique, sans nouvel import ou coût en double à qualifier. | IM-09, IM-11, GP-08, EXC-03 ; RC-06/08 |
| PE-07 | Secours manuel ou document hors périmètre → dépôt volontaire autorisé et mêmes contrôles ; refus de l'import hors périmètre. | IM-12, EXC-12, CT-11 ; RC-08 |
| PE-08 | Correction fidèle puis structuration → couverture du cours, choix AU2, format non pertinent explicitement distingué d'un échec. | GP-02, GP-04, GP-05, CT-02 ; RC-03/05/08 |
| PE-09 | Recherche complémentaire → attribution, preuve réellement consultée, limites ; absence de référence externe non bloquante pour parole claire. | GP-06, CPUB-01, CPUB-02, CPUB-03, CPUB-04 ; RC-03/08 |
| PE-10 | Ambiguïté réelle ou apport IA non étayé → isoler dépendants ; préserver contexte et enseignement clair, divergence non arbitrée. | GP-03, CPUB-05, CPUB-06, EXC-04, EXC-05, CT-04 ; RC-03/05/08 |
| PE-11 | Sortie malformée, tronquée ou rendu défectueux → refuser, reprise autorisée ciblée, autres supports indépendants préservés. | GP-07, CPUB-07, EXC-01, EXC-02 ; RC-03/08/09 |
| PE-12 | Support admissible ou partie cohérente → contrôler et publier PU2 ; sinon différer le résultat affecté, limite visible. | GP-10, CPUB-08, CPUB-09, CPUB-10, CT-03 ; RC-03/05/08 |
| PE-13 | Nouveau support significatif → H2/S1 et information NO2 si activée ; pas d'interruption, regroupement, confidentialité et repli interne. | CT-03, CT-06, GP-10 ; RC-01/06/08/09 |
| PE-14 | Véritable intervention → AR2, décision ou abstention, revalidation et reprise contrôlée, disponibilité et résolution distinctes. | EXC-06, EXC-07, EXC-09, EXC-10, EXC-12, CT-05, CT-07 ; RC-08/09 |
| PE-15 | Erreur externe incertaine, budget, intégrité ou droits → suspension ciblée, rapprochement, autorisation distincte si utile. | GP-09, EXC-03, EXC-08, CT-08, CT-09, CT-10 ; RC-06/08 |
| PE-16 | Source/version corrigée ou résultat tardif → préserver versions et brouillons, requalifier dépendants, historique des observations intact. | IM-10, GP-11, CPUB-11, EXC-11 ; RC-02/05/06/08 |
| PE-17 | Demande personnelle K3/R3 ou complément volontaire → flux distinct, droits/coûts et provenance, aucune exécution implicite. | GP-12, CT-09, CT-10 ; RC-04/05/08 |
| PE-18 | Centre de contrôle et détail → états, frais, preuves et journal accessibles selon droits ; pause/reprise et secours sans effets silencieux. | CT-01, CT-02, CT-04, CT-09, CT-11 ; RC-02/08/09 |
| PE-19 | Paramètres et accès → inspecter droits/connexions, révocation, limites et notifications ; toute extension nécessite autorisation. | CT-06, CT-08, CT-10, EXC-08 ; RC-06/08 |
| PE-20 | Hors ligne/reconnexion, export, recherche et réutilisation → admissibilité, contexte/version, droits locaux et état de fraîcheur réels ; aucune dépense implicite. | CPUB-12, CT-12 ; RC-03/05/06/07/08 |
| FT-01 | Accueil → reprise → lecteur → Accueil | H2 disponible ; ancre/version conservées, aucune perte ni déplacement par nouveau résultat. PC-01/05. |
| FT-02 | Cours filtrés → module → séance → support → retour | Même filtre, position et contexte ; distinguer sommaire de séance et sommaire du texte. PC-03/04/06. |
| FT-03 | Cours/lecteur → autre destination → Cours | Appliquer NT2 (D-F02) ; reprendre sans perte ; accès explicite à l'entrée. PC-05/07, PD-07. |
| FT-04 | Lire → terme/source → approfondir → retour | Même passage/version et focus ; aucune confusion lexique/carnet ou statut de source. PC-09. |
| FT-05 | Recherche indépendante → résultat → détail → retour | Requête/filtres/résultats retrouvables ; distinction recherche locale et globale. PC-08. |
| FT-06 | Carnet/favori/annotation → origine → retour | Version exacte ou choix explicite si non disponible ; brouillon conservé, retrait non destructif. PC-10–12. |
| FT-07 | Guidage/révision → cours → autre activité → reprise | Tentative, étape et lecture indépendantes ; aide/révélation et résultat distincts. PC-07, PD-02–08/10. |
| FT-08 | Progression → tentative → révision ciblée → retour | Contexte I2 et métriques interprétables ; aucun score global, pas de double comptage. PD-12/13. |
| FT-09 | Lien direct ancien, authentification ou accès depuis une notification autorisée | Cible exacte et paramètres conservés si autorisés ; lien périmé expliqué ; E pour politique de notification. M1-R § 4, PC-18. |
| FT-10 | Interruption réseau, version nouvelle, droit retiré ou conflit | Reprise locale admissible et état réel ; repli explicite, pas de donnée privée affichée après retrait effectif ; T03/T08 à qualifier. PC-13/14, PD-14/15. |
| FT-11 | Export/support puis annuler, erreur ou résultat | Revenir à l'objet et à l'état antérieur, aucune génération ni partage implicite. PC-15/16. |
| FT-12 | Menu/contrôle → exception puis reprendre étude | Conserver le contexte d'étude ; ne pas traiter une incertitude ordinaire en exception humaine. D018/D019, PC-17/18 ; **réserve E** pour détails, permissions et politiques. |
| FT-13 | Clavier, lecteur d'écran, bouton retour navigateur, geste annulé ou mouvement réduit | Retour cohérent et accessible, pas de boucle ni de double déclenchement ; contrôle mobile/desktop P08/P09/P12. UX-08/10. |

FT-09 : notification NO2/alerte AR2, objet et version revalidés après Auth. FT-10 : U3, droits et version, résultat tardif, conflit sans écrasement. FT-12 : détail et secours depuis contrôle ou contexte, décision AR2 explicite, retour à l'étude sans perte.

## 5. Huit familles F2

| Famille | Intention/retour | Exclusion/alternative | Surfaces/contrôles |
|---|---|---|---|
| FE-01 Rappel / flashcard | Rappel avant révélation, comparaison ou auto-évaluation déclarée. | Réponse prématurément visible, ambiguë ou arbitraire ; pas de saisie obligatoire pour rappel mental. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |
| FE-02 Vocabulaire FR/AR | Terme/sens/graphie selon direction, contexte et variantes. | Homonymes, diacritiques, translittération recevable ; comparaison si ambiguïté. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |
| FE-03 Texte à compléter | Restitution ciblée ; règle locale ou comparaison de sens. | Citation littérale uniquement si exactitude établie ; reformulation distinguée. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |
| FE-04 Choix | Reconnaissance, explication des options ; correction déterministe si réponse définie. | Distracteur faussement attribué ou trompeur ; pas de rappel libre inféré. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |
| FE-05 Association, comparaison, classement | Liens/ordre/groupements justifiés ; variantes recevables. | Pas de classement doctrinal inventé ; sélection/clavier sans geste obligatoire. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |
| FE-06 Reconstruction de schéma | Relations et étiquettes étayées ; retour sur les relations. | Structure non justifiée ou inaccessible : alternative textuelle, T06. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |
| FE-07 Reformulation | Sens, nuances et critères préparés ; comparaison ou assistance facultative. | Abstention et réponse partielle/non évaluable ; pas de verdict doctrinal. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |
| FE-08 Application bornée | Mobilisation d'une distinction dans un exemple suffisamment établi. | Pas de nouveau jugement religieux ni extrapolation hors conditions ; refus ciblé si contexte insuffisant. | SF-17, SF-18 ; RC-05/09 ; T07 (T06 aussi pour FE-06) |

## 6. Onze tâches M1-R

Actions théoriques, non une mesure. Préserver équivalences historiques M1-R § 4, sans routes V2 imposées.

| Tâche | Chemin cible | Actions théoriques | Contrôle/repli |
|---|---|---|---|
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

## 7. Risques P01 : 35 constats, aucun déclaré corrigé

Regroupement de la préparation F.4, fondé sur [audit](../02-AUDIT.md), [P02-E](P02-E-SYNTHESE.md) et [clôture P01](../audit/P01-BC-CLOTURE.md). D016 et jalons obligatoires maintenus.

| Constats | RC | Jalons |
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

## 8. Dix principes UX maintenus

| Principe | Orientation | Statut historique | Exigence source |
|---|---|---|---|
| UX-01 | Étude avant production | Acté D001/02/05 | Accueil, bibliothèque, lecteur et révision orientés intentions d'étude ; accès technique séparé, jamais préalable obligatoire à la lecture. |
| UX-02 | Identité exclusive et immersion utile | Acté D003/04 ; contraintes 04-DESIGN-UX | Explorer 3–5 directions distinctes non figuratives ; l'ambiance doit rester compatible avec une lecture longue, contraste et ressources limitées. |
| UX-03 | Accueil contextuel et liberté | Proposition A | Une action d'étude pertinente, reprise ou prochaine séance ; états coexistants, accès libre à tout contenu, pas de série punitive. Priorisation à décider. |
| UX-04 | Lecteur éditorial et contextualisation | Proposition B répondant à D005/D010 | Texte visible dès l'ouverture ; notes, sources, termes, sommaire, recherche et versions accessibles à la demande ; retour au passage et version. |
| UX-05 | Apprentissage actif et consolidé | Proposition C fondée sur C-S01–05 | Rappel avant réponse, feedback fidèle, révision ciblée/espacée à évaluer, distinction activité/rappel/compréhension, sans obligation ni score de maîtrise globale. |
| UX-06 | Connaissances reliées et représentations adaptées | Proposition B/C, orientation D009 | Liens vers passages et occurrences, arbres/tableaux/frises selon contenu ; relations documentées ou explicitement proposées, alternatives textuelles. |
| UX-07 | Provenance, versions et fiabilité visibles | Acté D010 | Original préservé ; distinction parole/correction/synthèse/enrichissement/note ; ancien et obsolète identifiables ; aucune référence inventée ou « vérifiée » sans consultation. |
| UX-08 | Interactions continues et accessibles | Acté D004/04-DESIGN-UX ; modalités D | Geste local et facultatif, réaction rapide, interruption, retour stable, réduction du mouvement ; spécification et preuve vidéo/recette, pas une image seule. |
| UX-09 | Autonomie observable et intervention exceptionnelle | Acté D005–D008/D010 ; présentation proposée D | Séparer information étudiant, détail et contrôle ; état réel, fraîcheur et actions autorisées ; aucun résultat tardif écrasant la lecture/saisie. |
| UX-10 | FR/AR, accessibilité, performance et continuité multi-écrans | Exigences 01/04 ; critères B/D proposés | Lecture bidi, diacritiques, zoom et reflow, clavier/VoiceOver, gestes natifs, états secondaires, appareil courant ; budgets et conformité à valider/tester. |

## 9. Contrat de preuve

CR2 : référencer ID besoin/scénario/surface/état, version/commit, préconditions, données fictives ou autorisées, appareil et dimensions, réseau, action, attendu, observé, preuve expurgée, anomalie/recontrôle et validation distincte. Statuts : non exécuté, réussi, échoué, bloqué, non applicable justifié. Mutualiser une preuve uniquement si elle démontre chaque exigence liée ; prioriser risques et dépendances sans supprimer des contrôles. D016 prime : T01 avant migration/écritures de masse, T03/T08 avant exposition/déploiement, T02–T06/T09 avant autonomie, P09/P12 avant validation physique. P04–P08 : conception ; P09 prototype exécuté ; T01–T09 qualification sous autorisations ; P10 intégration isolée ; P11 comparaison maquette/rendu ; P12 recette physique, accessibilité et intégrité ; P13 autorisation, sauvegarde/rollback et mise en service. Aucun test applicatif exécuté.
