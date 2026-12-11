# P03-C.6 — Référence fonctionnelle consolidée de l'expérience d'étude

11 décembre 2026. **P03-C et la présente référence fonctionnelle validés par le propriétaire (D038).** Les décisions du propriétaire D029–D037 sont actées ; ce document rassemble leurs conséquences, les propositions de fonctionnement et critères de contrôle des cinq sous-lots. Il ne valide ni interface finale, ni direction artistique, ni algorithme, ni architecture, ni disponibilité technique. M1-R reste la référence d'architecture validée (D028) ; cette synthèse complète, sans remplacer, ses destinations et invariants.

Sources de référence : [besoins et usages P03-A](P03-A-BESOINS-USAGES.md) (D020, 37 entrées, 24 scénarios), [M1-R](P03-B-CONSOLIDATION.md) (D028), [plan P03-C](P03-C-PLAN.md), [C.1 accueil/reprise](P03-C1-ACCUEIL-REPRISE.md), [C.2 modules/séances](P03-C2-MODULES-SEANCES.md), [C.3 lecteur/visuels](P03-C3-LECTEUR-SUPPORTS-VISUELS.md), [C.4 approfondissement/carnet](P03-C4-APPROFONDISSEMENT-CARNET.md), [C.5 continuité/portabilité](P03-C5-CONTINUITE-PORTABILITE.md), [P02-E](P02-E-SYNTHESE.md), [clôture P01](../audit/P01-BC-CLOTURE.md), [pipeline](../03-PIPELINE.md), [règles UI/UX](../04-DESIGN-UX.md). Reprise de la tête `e5968ec9d6b0c45df53082b24bc9c6e9d2b8eee8` et consolidation avec D037. Les dossiers C contiennent les comparaisons, références documentaires P02 et limites. Pas de nouveau benchmark externe, prototype exécuté, mesure UX, accès privé, test ni migration. Les formulations historiques d'attente d'un arbitrage dans les dossiers antérieurs sont dépassées par D029–D037 et cette synthèse.

## 1. Arbitrages renseignés

| Qualification | Choix acté | Conséquence / limite |
|---|---|---|
| Q-C01 / D029 | H2 — Accueil contextuel | Suggestion principale explicable et facultative ; accès stables, reprise directe. Critères d'éligibilité et départage non arrêtés. |
| Q-C02 / D030 | S1 — Sommaire éditorial de la séance | Choix des supports disponibles et guidage facultatif. Reprise et liens ciblés directs ; aucun format d'entrée forcé. |
| Q-C03 / D031 | L1 — Lecture immersive, outils à la demande | Contenu prioritaire, retour et outils explicites, sélection et zoom préservés ; aucune forme de menu ou gestuelle définitive. |
| Q-C04 / D032 | A1 — Consultation contextuelle puis approfondissement facultatif | Détail court, accès complet et retour au même passage/version ; références longues intégralement accessibles. |
| Q-C04bis / D033 | K2 + K3 facultatif | Sélection immédiate et organisation personnelle facultative, génération de fiche sur demande à partir de passages choisis, conservation volontaire. Contrats, coûts et contrôles K3 à qualifier ; aucun appel autorisé ici. |
| Q-C04ter / D034 | N3 — Surlignage et annotations facultatifs | Après le cours, marques et remarques personnelles liées à un passage/version, distinctes du texte, favoris et connaissances. |
| Q-C05 / D035 | O3 — Téléchargement mixte et contextuel | Préparation limitée autorisée et sélection manuelle. Disponibilité réelle, persistance, droits, limites de stockage à qualifier. |
| Q-C05bis / D036 | U3 — Étude étendue hors ligne | Lecture active, K2/N3 et activités préparées compatibles si toutes les dépendances et droits sont disponibles ; synchronisation non destructive. Pas d'IA distante hors connexion. |
| Q-C05ter / D037 | E2 — Exports personnalisables | PDF propre par défaut, marques personnelles facultatives ; carnet intégral/ciblé avec périmètre explicite. Sauvegarde restaurable distincte. |

Les alternatives historiques H1/H3, S2, L2, A2, K1 seul, K3 comme voie imposée (non retenue), N1/N2, O1/O2, U1/U2 et E1 ne doivent pas être réintroduites comme décisions concurrentes. K1 est inclus dans K2 ; U1/U2 sont des sous-ensembles et replis explicites, pas une réduction de la cible. Les choix majeurs ultérieurs restent soumis au propriétaire. Q-A03 demeure : écouter le cours sans utiliser App Ilm en direct.

## 2. Parcours de référence détaillés

Les parcours ci-dessous combinent les décisions et les contrats proposés de C.1–C.5 ; aucune disposition finale, nombre de gestes mesuré ou temps d'exécution promis. Départ authentifié si nécessaire, contenu et droits disponibles sauf cas secondaire indiqué.

| ID | Intention et parcours nominal | Retour, variante et contrôle |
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

Tous les accès historiques de M1-R § 4 restent à préserver ou à faire correspondre explicitement, avec leurs identifiants, paramètres et ancres : authentification/déconnexion, modules/rayons/archives, cours/supports/versions/édition et brouillons, images, sources, recherche, révision, vocabulaire, import/traitement manuel et prompts dans contrôle, erreurs/introuvable. Ne pas supprimer un acquis parce que sa surface change. A-30 : restaurer query/ancre après Auth ; A-03/A-28/A-29 : préserver zoom, gestes, bidi et focus. A-14/A-17/A-25/A-32 restent ouverts. Ce n'est pas une nouvelle matrice de routes techniques.

## 3. États et surfaces de conception à transmettre

Inventaire fonctionnel préliminaire, pas inventaire final d'écrans P03-F ni DA/maquette. Conserver les cinq destinations M1-R, l'accueil central et la recherche indépendante. Adapter l'ordinateur sans changer les objets ni les intentions.

| Surface / dossier | États et variantes à représenter |
|---|---|
| Accueil C.1 | HC-01–12 : reprise, prochaine séance, attente, traitement, nouveauté admissible, révision, aucun candidat, corpus vide, exception, hors ligne, chargement/erreur, résultat tardif/conflit. |
| Cours/module/séance C.2 | Actif/futur/terminé, filtre vide, séance future, partiellement disponible, support ancien, accès direct, guidage/sortie, erreur/introuvable/hors ligne. |
| Lecteur/visuels C.3 | Outils fermés/ouverts, titre long, texte significatif, sommaire interne, réglages, zoom, recherche locale, sélection, ancre/version, visuel grand ou absent, export et retour, erreur. |
| Recherche/vocabulaire/source C.4 | Résultats par nature, requête vide/aucune correspondance/erreur, variants et homonymes, local vs distant, détail court/complet, référence disponible/non précisée/non retrouvée, véritable ambiguïté, version perdue. |
| Carnet/annotations C.4 | Connaissances et Favoris, enregistrement simple, organisation facultative, surlignage/annotation, retrait, origine modifiée, brouillon, proposition K3/échec/renoncement, retour, données en attente. |
| Continuité C.5 | CP-01–08 : non téléchargé, préparation, local, partiel, version ancienne, échec/espace, accès retiré, retrait local. SU-01–06 : saisie, local en attente, synchronisation, confirmé, erreur/droit, conflit. Périmètre O3/U3 explicite. |
| Exports C.5 | Support propre/personnalisé, carnet global/ciblé, sélection et aperçu à concevoir, fichier incomplet, résultat confirmé, échec, ressources locales/serveur ; sauvegarde distincte. |
| Révisions et contrôle | Points d'entrée et retours préservés ; détail des formats/feedback/progression en D ; états de pipeline, exception, droits, coûts et reprise en E. |

Ne pas additionner HC/CP/SU comme des états mutuellement exclusifs : ils peuvent coexister. Disponibilité locale, fraîcheur/version, publication, provenance documentaire, synchronisation, activité de lecture et acquisition pédagogique sont distinctes. Les états des dossiers détaillés sont conservés sans renumérotation. Aucun indicateur technique ne devient une note de maîtrise.

## 4. Traçabilité des 37 besoins

Vérification de couverture fonctionnelle (traité, interface de passage ou report explicite), pas de preuve de réalisation. B-A04 reste une hypothèse de question/ remarque ultérieure dans la cartographie historique ; D034 confirme les annotations facultatives hors séance, sans créer un workflow de questions ni une obligation pendant l'écoute. B-A12 est qualifiée D034. D035–D037 précisent Q-A07. Les priorités historiques ne sont pas reclassées.

| Besoin | Parcours/dossier et suite |
|---|---|
| B-A01 | PC-01, C.1 H2 ; règle de suggestion à qualifier. |
| B-A02 | PC-02, C.1/C.2 ; dates, historique, accès réel. |
| B-A03 | Q-A03, aucun usage obligatoire pendant le cours ; C.1/C.2/E. |
| B-A04 | PC-10, remarque ultérieure facultative D034 ; question spécifique non décidée. |
| B-A05 | PC-03/18, association et secours en E/T02/T09. |
| B-A06 | PC-04/18, supports admissibles et publication partielle D018/D019 ; E. |
| B-A07 | PC-04/05/06, lecteur L1, FR/AR, zoom. |
| B-A08 | PC-04/05/09, original et versions, provenance D010. |
| B-A09 | PC-08/09, lexique et contexte, variantes et sens. |
| B-A10 | PC-09/18, détail documentaire D019 ; T05/E. |
| B-A11 | PC-05/06/09/14, reprise et ancre/version. |
| B-A12 | PC-10/14, N3, marques à revoir distinctes. |
| B-A13 | PC-04/07, supports libres et visuels ; T06. |
| B-A14 | PC-07/14, exercices préparés sans fabrication manuelle ; D/T07. |
| B-A15 | PC-07/14, correction utile et feedback ; D/T07. |
| B-A16 | PC-01, recommandations et liberté ; D/T07. |
| B-A17 | PC-07/14, progression distincte de lecture et disponibilité ; D/T07. |
| B-A18 | PC-03/08, filtres et recherche ; compatibilité M1-R. |
| B-A19 | PC-08/09, occurrences et retour ; index à instruire. |
| B-A20 | PC-04/09/11/12, relations et schémas justifiés ; D/T06. |
| B-A21 | PC-11/15/16/17, conservation, versions, export et sauvegarde. |
| B-A22 | PC-01/18, information utile ; E définit notifications. |
| B-A23 | PC-04/18, continuité partielle, autres contenus accessibles. |
| B-A24 | PC-18, exception réelle uniquement ; E/T09. |
| B-A25 | PC-17/18, centre de contrôle, coûts, historique ; E/T09. |
| B-A26 | PC-17/18, accès secours historique ; E/T02/T09. |
| B-A27 | PC-10/11/14/17, correction non destructive, requalification ; E/T01/T08. |
| B-A28 | PC-05/13/14, O3/U3, droits et accessibilité ; T08/P09/P12. |
| B-A29 | PC-13/14/15/16/17, isolation et confidentialité ; E/T03/T08. |
| B-A30 | PC-05/07/14, état par activité, synchronisation et conflits ; D/T07/T08. |
| B-A31 | PC-04/07/14, guidage facultatif, sortie et reprise ; D. |
| B-A32 | PC-10/14, Favoris et retrait distincts. |
| B-A33 | PC-11/12/14, K2/K3 facultatif, provenance ; E/T04–T09. |
| B-A34 | PC-15, PDF propre/personnalisé E2 ; T06. |
| B-A35 | PC-15, graphique individuel ; T06. |
| B-A36 | PC-16, carnet global/ciblé et périmètre ; T06/T08. |
| B-A37 | PC-17, sauvegarde distincte ; T01 avant migration, aucune restauration réelle. |

## 5. Couverture des 24 scénarios validés

| Scénario | Contrôle de conception et suite (non exécuté) |
|---|---|
| EX-01 | PC-01/02/03 : jour de cours, absence de support, préparation sans faux délai. |
| EX-02 | PC-05/18 : arrivée de nouveau contenu sans interrompre la lecture ou changer de version sous le doigt. |
| EX-03 | PC-05/06/09/10 : lecture mixte FR/AR, zoom, retour au passage, annotation facultative. |
| EX-04 | PC-08/09 : rechercher une notion, retrouver origine et source, revenir à la requête ; variantes FR/AR. |
| EX-05 | PC-07/14 : révision, erreur et reprise ; feedback, annulation et recommandation à préciser D. |
| EX-06 | PC-05/09/10/14 : référence ou version obsolète, requalification, ancre et historique préservés. |
| EX-07 | PC-17/18 : exception, accès ou budget, détail et intervention autorisée ; E. |
| EX-08 | PC-01/05/13/14 : lenteur, vide, hors ligne ou erreur distingués, repli réaliste. |
| EX-09 | PC-05/06/10/14 : multiappareil, clavier, zoom, VoiceOver et position. |
| EX-10 | PC-03/15/17 : ancien cours et export, version et accès de secours. |
| EX-11 | PC-04/07/14 : choix d'un visuel, guidage facultatif, sortie et reprise. |
| EX-12 | Q-A03 : écoute exclusive ; aucune étape dans App Ilm pendant le cours. |
| EX-13 | PC-08/09/10/11/12/16 : favori, carnet, source et retour ; N3, K2/K3 distincts, retrait non destructif. |
| EX-14 | PC-01/07/14 : recommandations selon observations disponibles, choix libre, D/T07. |
| EX-15 | PC-04/18 : publication des supports admissibles ; isoler les ajouts substantiellement non admissibles, E. |
| EX-16 | PC-17/18 : rattachement ambigu malgré contrôles autorisés, intervention utile uniquement, E. |
| EX-17 | PC-05/12/14/18 : correction et dérivés concernés requalifiés sans écrasement, E/T08. |
| EX-18 | PC-04/09/12/18 : enseignement clair sans référence externe, restitution et dérivés fidèles accessibles. |
| EX-19 | PC-09/18 : référence attribuée non retrouvée, ne pas déclarer vérifiée ni bloquer l'enseignement indépendant. |
| EX-20 | PC-09/12/18 : véritable ambiguïté de capture ou ajout non étayé, original préservé et dérivés affectés isolés. |
| EX-21 | PC-13/14/17 : ouverture froide hors connexion, O3/U3, contenu partiel, droits et retrait local, A-32. |
| EX-22 | PC-05/07/10/14 : lecture et activités multiappareil, opérations locales, synchronisation confirmée, conflits et doublons. |
| EX-23 | PC-15/16 : PDF propre/annoté, graphique et carnet E2 ; FR/AR, provenance, fichiers manquants et confidentialité. |
| EX-24 | PC-17 : sauvegarde/restauration privée autorisée, inventaire et empreintes sur cible isolée ; T01/D016. |

Affiner les cas de recette à partir des définitions originales dans P03-A § 8–9, sans changer les IDs. Les cas supplémentaires PC/HC/CP/SU sont des outils de conception, pas de nouvelles obligations pédagogiques ou des tests réussis.

## 6. Invariants et contrôle de sortie

| Axe UX | Preuve documentaire / contrôle ultérieur |
|---|---|
| UX-01 étude avant production | PC-01–16 ; contrôle/exception à part, aucun passage administratif obligatoire. |
| UX-02 identité et immersion | L1, priorité au texte et aux connaissances ; DA originale non figurative à explorer P04, aucun style décidé. |
| UX-03 accueil contextuel/liberté | H2/S1, accès stables, aucune routine imposée. |
| UX-04 lecteur éditorial | L1/A1, sommaire et détails à la demande, contenu au premier écran. |
| UX-05 apprentissage actif | Guidage facultatif, U3 compatible ; contenu pédagogique D/T07 non défini. |
| UX-06 connaissances reliées | D025/D026, K2/K3 et visuels justifiés ; liens aux sources, pas de graphe doctrinal imposé. |
| UX-07 provenance/versions | D010/D018/D019, ancre/version, distinction professeur/IA/personnel ; requalification et sauvegarde. |
| UX-08 interaction continue | Retour stable, zoom/sélection, commandes non exclusivement gestuelles ; tests P08/P09/P12. |
| UX-09 autonomie observable | H2/PC-18, état réel et intervention exceptionnelle ; E/T09. |
| UX-10 FR/AR/accessibilité/continuité | C.3/C.5, 390 CSS px et reflow 320 CSS px, zoom 200 %, bidi, contrastes et focus selon objectifs WCAG 2.2 proposés, VoiceOver, performance et états multiappareils ; aucune conformité acquise. |

Critères de sortie C : neuf qualifications renseignées (D029–D037), 18 parcours consolidés, états secondaires et retours documentés, 37 entrées et 24 scénarios reliés à des parcours ou reports, compatibilité M1-R/P01 maintenue, références et alternatives dans C.1–C.5, contrats de passage explicites. Le contrôle porte sur les documents ; ni prototype ni produit testé. Risques à traiter : qualité du contenu au premier écran, découvrabilité outils L1, empilement de détails A1, densité des marques N3, contexte de retour H2/S1, recherche FR/AR et collisions, provenance et coûts K3, cache privé et droits O3, concurrence et pertes U3, PDF/notes E2. Ne pas présenter ces risques comme corrigés.

### Reports et dépendances

- P03-D/T07 : formats, contenu et séquence de guidage facultatif, génération d'exercices fidèles, correction/feedback, évaluation et auto-évaluation, révision libre/adaptative, planification, progression honnête, reprise/annulation, tentatives et éligibilité hors ligne U3. Aucun algorithme, fréquence obligatoire ou score de maîtrise globale décidé.
- P03-E/T02–T05/T09 : autonomie Granola/Dot/MCP/backend, preuves d'accès, traitement et publication partielle, exceptions D018/D019, notifications, secours, contrôle des coûts, droits, traçabilité, contrats K3 et reprise. D033 ne transforme pas le pipeline ordinaire en validation humaine systématique.
- P03-F : consolider P03-A/B/C/D/E en inventaire global d'écrans/états, critères de recette et validation avant P04. C.6 ne remplace pas ce lot.
- P04–P09/P11/P12 : explorer 3–5 directions artistiques distinctes, haute fidélité iPhone/ordinateur et états secondaires, assets non figuratifs, design system, motion, prototypes exécutés et vérification de fidélité ; gestes natifs, VoiceOver, FR/AR, reflow, performance. Pas d'interface ni conformité finale validée.
- T01/T03/T06/T08/P10/P13 : inventaire et sauvegarde privée restaurée/contrôlée avant migration ou écriture de masse (D016), règles/IAM et confidentialité effectifs, contrats renderer/export, stockage/cache et synchronisation non destructifs, compatibilité, tests de non-régression et déploiement sous accord. P01-A1 restaure un échantillon fictif, pas le corpus réel. A-03/A-09/A-13/A-14/A-16/A-17/A-20/A-25/A-28/A-29/A-30/A-32/A-35 restent des constats à traiter selon les jalons ; aucun correctif revendiqué. Aucun changement de production autorisé.

## 7. Proposition de clôture

D038 proposée : accepter P03-C et cette référence fonctionnelle consolidée de l'expérience d'étude, avec ses contrats proposés, limites et reports, puis autoriser P03-D — Parcours pédagogiques, révisions et progression. D029–D037 restent actées indépendamment de la validation de C.6. Jusqu'à accord explicite : **P03-C à valider ; P03-D à faire**. Aucun nouveau choix de pédagogie, DA, architecture, accès ou dépense approuvé ; aucun code, téléchargement, export, génération, restauration réelle ou déploiement effectué.

## 8. Validation actée

11 décembre 2026 : le propriétaire valide explicitement P03-C et sa référence fonctionnelle consolidée et demande d'engager P03-D. D038 actée ; la proposition § 7 est conservée comme trace historique avant accord. Les décisions D029–D037, limites, critères et reports § 6 sont maintenus. Voir [plan P03-D](P03-D-PLAN.md) et [D.1 formats d'exercices](P03-D1-FORMATS-EXERCICES.md). P03-D en cours ; P03-E/F non engagés. Aucune DA, pédagogie détaillée, implémentation, recette physique, dépense, migration ou autorisation de production déduite de cet accord.
