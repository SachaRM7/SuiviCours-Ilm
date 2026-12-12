# P03-F.2 — Parcours et interactions transversales

12 décembre 2026. **Livré pour consolidation partielle — NT2 acté (D-F02).** IF2 retenu (D-F01). Pré-cadrage parallèle, références D/E à réconcilier avant clôture. Ce lot définit la continuité fonctionnelle, non une stack de navigation, une route, une animation, une persistance technique ou un rendu définitif.

## 1. Objet et références

D022–D028 M1-R, D029 H2, D030 S1, D031 L1, D032 A1, D033–D037, D039–D043, D010/D016/D018/D019. B-A11/27/28/30, UX-03/04/07/08/10. Conserver les liens directs et retours, la liberté de changer d'activité et les états indépendants. D.6 livrée pour validation ; ne pas anticiper E.

Références relues : [P03-B § 2–3/6](P03-B-CONSOLIDATION.md), [C.1](P03-C1-ACCUEIL-REPRISE.md), [C.2](P03-C2-MODULES-SEANCES.md), [C.6 PC-01–18](P03-C-CONSOLIDATION.md), [D.6 PD-01–15](P03-D-CONSOLIDATION.md), [P02-A HIG-A01](P02-A-ACCUEIL-IMMERSION.md), [P02-D D-M03](P02-D-MOTION-SUPERVISION.md), [P02-E](P02-E-SYNTHESE.md), [04-DESIGN-UX](../04-DESIGN-UX.md). Apple HIG [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars?changes=_5), documentation relevée le 11 décembre 2026 en P02-A : destinations identifiables, préservation de leur état. P02-D : détail contextuel, interruption, alternatives explicites, focus de retour. Transfert à une PWA à qualifier ; aucune manipulation nouvelle ni résultat mesuré.

## 2. Invariants communs, déjà issus des décisions actées

- Un changement volontaire de destination n'est pas une suppression d'activité. Conserver les ancres, versions, filtres, brouillons et tentatives selon leurs contrats ; aucune note ou réussite inventée. Une actualisation asynchrone n'entraîne pas de déplacement de l'étudiant.
- Retour contextuel différent d'un changement d'espace : lecteur → terme/source/annotation → retour au passage et focus pertinent ; résultat de recherche → objet/version → retour à la requête et aux filtres ; révision → cours → retour à la tentative.
- Entrée directe par lien/raccourci : l'intention et l'objet ciblés prévalent sur une ancienne position. Préserver la destination de retour réelle ; si accès direct sans contexte antérieur, fournir une voie vers la séance ou destination parente ; jamais de redirection silencieuse vers une version différente.
- Les états de lecture, guidage, révision, carnet, recherche et traitement restent distincts. Aucune reprise ne déclenche un appel Claude, une relance, une écriture destructrice ou une notification.
- Authentification, retrait de droit, hors ligne, conflit, ancre perdue et données obsolètes : état réel, repli autorisé, pas de fausse reprise. D016/T03/T08 ; règles E non anticipées.
- Même contrat logique tactile/clavier/pointeur et navigateur. Le lecteur peut adapter ses commandes L1 ; les destinations et retours explicites restent retrouvables. Pas de geste seul pour une action indispensable ; animation et disposition en P04–P09.

## 3. Q-F02 — Retour dans un espace après changement de destination

Les deux options préservent les activités, données, ancres, filtres et brouillons. Elles ne changent ni les retours contextuels A1 ni le rôle des cinq destinations. La différence porte sur la première vue affichée après sélection volontaire d'une destination principale précédemment visitée, dans la même session de navigation.

| Option | Comportement | Bénéfice / risque |
|---|---|---|
| NT1 — Retour à la vue d'entrée | Sélection d'un espace principal → sa vue d'entrée ; reprendre le dernier travail par une action explicite et contextualisée. Filtres/activité préservés, pas de remise à zéro. | Repères simples ; aller-retour fréquent peut multiplier les actions et interrompre l'immersion. |
| NT2 — Continuité indépendante par espace (recommandation) | Revenir dans un espace → sa dernière vue significative valide, avec contexte préservé ; accès explicite à sa vue d'entrée. Accueil affiche toujours l'accueil H2 ; recherche et liens directs suivent leur intention. Les outils transitoires ne se rouvrent pas automatiquement ; brouillons/tentatives préservés. | Facilite les allers-retours entre lecture et étude active, conforme à l'esprit HIG-A01 ; risque de perdre le repère d'entrée ou retrouver une vue devenue indisponible. Prévoir accès clair à la vue d'entrée, contexte, repli et reprise explicables. |

L'arbitrage ne choisit pas le comportement au second tap, la durée de conservation des états de navigation, la conservation de chaque détail après fermeture complète de l'app, ni une synchronisation des piles de navigation entre appareils. La reprise durable de l'étude, déjà actée C.5/D, reste indépendante et doit fonctionner selon droits et disponibilité réels. Reprendre une destination n'est pas nécessairement reprendre toute l'activité : pas de réouverture forcée d'un panneau, d'une confirmation ou d'une demande IA.

Exemple fictif : depuis Cours, lire une fiche au paragraphe 12 ; passer dans Vocabulaire pour une recherche libre, puis sélectionner Cours. NT1 revient à la liste de modules et propose la reprise exacte ; NT2 revient à la fiche au paragraphe 12, avec accès clair aux modules. Si le départ était une ouverture contextuelle de terme depuis la fiche, le retour exact est commun aux deux options. Accueil doit toujours permettre de décider quoi faire ; une nouvelle séance disponible ne chasse pas la fiche en lecture.

**Q-F02 : NT1 — Vue d'entrée à chaque changement d'espace, ou NT2 — Continuité indépendante par espace ?**

## 4. Parcours transversaux à recetter (propositions, pas tests)

| ID | Situation | Résultat fonctionnel attendu / référence |
|---|---|---|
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

## 5. Contrats, risques et reports

Décrire séparément le contexte d'espace (vue, filtre, position), le contexte de retour d'une exploration ponctuelle (origine, objet, version, focus), les données durables de l'étude (ancres, brouillons, tentatives) et l'état métier (publication, droits, synchro, etc.). Aucune structure de stockage, durée, pile ou synchronisation technique décidée. Ne pas conserver une vue privée devenue interdite. Un contenu actualisé ne justifie pas une redirection de l'utilisateur ; informer et laisser le choix si nécessaire. Pour NT2, vérifier accès au niveau d'entrée sans deviner un double tap, pas d'empilement infini de vues, libellé/repère clair, repli si cible absente et traitement des entrées directes. Pour NT1, vérifier reprise accessible et aucun détour imposé à chaque consultation contextuelle.

Critères de sortie : arbitrage Q-F02, parcours FT reliés à PC/PD et états IF2 ; retours, reprise et erreurs explicites, compatibilité M1-R, réserves E identifiées, contrôle de couverture F.3 et recette future F.4/P08/P09/P12/T08. D/E à réconcilier avant référence finale. Aucun test produit, donnée de cours, code, appel Claude, accès privé, achat ou déploiement.

## 6. Q-F02 actée — NT2 (D-F02, 12 décembre 2026)

Le propriétaire retient NT2 — Continuité indépendante par espace. NT1 conservée comme alternative historique, non retenue comme règle générale. Dans une même session, lors d'un changement volontaire vers une destination déjà visitée, restaurer sa dernière vue significative valide et son contexte ; accès explicite à sa vue d'entrée. Accueil affiche toujours H2 ; recherche globale et accès directs suivent leur intention. Les panneaux et confirmations transitoires ne se rouvrent pas automatiquement ; préserver brouillons/tentatives/ancres selon leurs contrats, sans appel ni dépense implicite. D028–D044, D-F01, D018/D019 et retours A1 maintenus.

| Contexte | Retour attendu |
|---|---|
| Cours | Module/séance/support, version/ancre et filtre/position précédents si valides. |
| Révisions | Dernière vue significative (sélection, activité, progression), tentative et aide conservées selon contrats D. |
| Carnet | Connaissances/Favoris, détail ou édition en cours ; brouillon conservé, même si outil transitoire fermé. |
| Vocabulaire | Lexique/terme, recherche locale et position si valides. |
| Accueil | Toujours vue H2, sans écraser d'autre espace. |
| Recherche globale et lien direct | Objet ciblé, retour réel à la requête/aux filtres ou contexte d'origine ; aucune ancienne vue imposée. |

FT-03 applique NT2 ; FT-01–13 maintenus. Si cible devenue indisponible ou interdite, expliquer et proposer un repli autorisé ; pas de restitution privée ni changement silencieux de version. Distinguer contexte de navigation, reprise durable d'étude et retour ponctuel. Aucun double tap, durée de conservation après fermeture, synchronisation des piles, architecture, DA ou geste final décidé. F.2 livré pour consolidation partielle ; D044 actée, E à consolider. Aucun test effectué.

## 7. Réconciliation finale après D050

NT2/D-F02 maintenue. Les 13 FT sont conservés et reliés à PC/PD/PE dans [F.4](P03-F4-CONSOLIDATION.md) et ses annexes. FT-09 : NO2/AR2, Auth, objet et version revalidés, aucun ancien contexte imposé. FT-10 : U3 et droits effectifs, version/résultat tardif, aucun écrasement. FT-12 : détail et secours depuis contrôle ou contexte, décision AR2 explicite, retour à l'étude sans perte ni sollicitation ordinaire. D045–D050 intégrées, aucun changement de NT2, geste, route ou canal décidé. F.2 consolidé ; F.4/P03 à valider.
