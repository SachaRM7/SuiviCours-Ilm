# P03-C.5 — Continuité, hors ligne et portabilité

11 décembre 2026. **Livré pour consolidation P03-C — O3 (D035), U3 (D036) et E2 (D037) retenus.** C.1–C.5 livrés pour consolidation ; D028–D037 actées. Voir [C.6](P03-C-CONSOLIDATION.md). [Plan C](P03-C-PLAN.md). Ce lot définit les usages et les états fonctionnels, non la stratégie de cache ou de synchronisation, l'architecture de données, le format final d'export ou une procédure de restauration effectivement exécutée.

## 1. Objectif, besoins et contraintes

Q-A07 confirme six besoins : cours hors ligne, continuité de progression iPhone/ordinateur, PDF des cours/fiches, téléchargement individuel des graphiques, export du carnet, sauvegarde complète restaurable. Ne pas redemander ces besoins. D027 fixe les accès contextuels et le menu général ; D031/D032 préservent le passage de lecture ; D033/D034 ajoutent recueil flexible, fiche assistée facultative et annotations de lecture. Protéger le corpus privé et préserver la distinction entre original, versions, contenus IA et notes personnelles. B-A11/12/21/27/28/29/30/32/33/34–37, EX-06/08–10/13/21–24. D016/T01 avant migration ou écriture de masse ; D018/D019 sur l'admissibilité et la provenance.

Sources : [P03-A § 8.7](P03-A-BESOINS-USAGES.md), [M1-R validé](P03-B-CONSOLIDATION.md), [C.3](P03-C3-LECTEUR-SUPPORTS-VISUELS.md), [C.4](P03-C4-APPROFONDISSEMENT-CARNET.md), [P01 tests et risques](../audit/P01-A-TESTS-RISQUES.md), [P01 données/sécurité](../audit/P01-A-DONNEES-SECURITE.md), [complément P01-A1](../audit/P01-A1-COMPLEMENT.md), [clôture P01](../audit/P01-BC-CLOTURE.md), [P02-B](P02-B-LECTURE-BIBLIOTHEQUE.md), [P02-D](P02-D-MOTION-SUPERVISION.md), [pipeline](../03-PIPELINE.md). Consultation des sections pertinentes le 11 décembre 2026, aucune manipulation réelle ni accès privé.

## 2. Constats et transfert de références

- A-32 reproduit un échec hors ligne : après chargement en ligne et service worker actif, recharger hors connexion renvoie du HTML pour un script JS et laisse une page vide. La V2 doit tester l'ouverture froide hors réseau et la lecture réellement locale, pas seulement l'affichage d'une icône.
- A-13/A-14 et A-16 : concurrence/versions et écritures réparties peuvent provoquer écrasement, références cassées ou objets orphelins ; les interleavings et interruptions ont été reproduits en émulateurs P01-A1. Pas de fusion ou écrasement aveugle des données d'étude.
- A-17 : ZIP de consultation incomplet (brut, historiques, références, audio notamment absents ; image manquante ignorée). Restauration d'export émulateur réussie sur dix collections et trois objets fictifs contrôlés ; aucune preuve de restauration exhaustive réelle.
- A-30 : perte de paramètres au retour de l'authentification ; A-03/A-28/A-29 : gestes, zoom, chevauchement, FR/AR et accessibilité à corriger. Le choix fonctionnel ne résout aucun défaut.

Références documentaires déjà consultées en P02, non rouvertes/testées dans cette passe :

| Référence | Mécanisme | Transfert et limite |
|---|---|---|
| P02-D D-R07 [Dropbox, états de synchronisation](https://help.dropbox.com/sync/check-sync-status), [icônes Windows, 15/09/2026](https://help.dropbox.com/en-us/sync/sync-icons-windows) | Distinguer local/en ligne, synchronisation, pause et erreur. | Indiquer la disponibilité réelle et le détail à la demande ; ne pas copier les icônes ni conclure que la PWA peut reproduire le stockage natif. |
| P02-B B-R03 [Readwise Reader, organisation](https://docs.readwise.io/reader/docs/organizing-content), [recherche](https://docs.readwise.io/reader/docs/faqs/searching) | Bibliothèque, notes synchronisées, distinction recherche locale/globale et repli documenté. | Conserver les périmètres et les états du corpus ; pas d'exhaustivité offline supposée ni d'import du service. |
| P02-B B-R01 [Apple Books](https://support.apple.com/guide/iphone/read-books-iphc1af7c57/ios) et B-R02 [Kobo Reading Menu](https://help.kobo.com/hc/en-us/articles/360020494854-About-the-Kobo-eReader-Reading-Menu) | Reprise de lecture et accès contextuel, navigation sans perdre le passage. | Ancres liées aux versions ; le retour local ne prouve pas la synchronisation entre appareils. |
| P02-B B-R05 [Zotero lecteur et notes](https://www.zotero.org/support/pdf_reader) | Annotations/extraits liés au contexte et export. | Portabilité avec provenance, distinction notes privées et source ; aucune restauration App Ilm prouvée. |

Ces exemples soutiennent les principes de visibilité et de continuité, pas un mode de téléchargement précis ni sa supériorité. La comparaison § 3 est conservée comme historique ; O3 est retenu par D035, les modalités restent à concevoir et tester selon 04-DESIGN-UX.

## 3. Q-C05 — Mise à disposition des cours hors ligne

Distinguer le téléchargement dans l'application pour lecture locale de l'export de fichier vers un autre logiciel. Un cours peut comporter plusieurs supports et médias : afficher la disponibilité au périmètre réellement stocké, pas un statut « tout disponible » si seuls certains éléments le sont. D027 : action dans Cours/module/séance et gestion globale via menu général. Ne pas ajouter un onglet hors ligne permanent.

| Option | Périmètre de téléchargement proposé | Avantage / risque |
|---|---|---|
| O1 — À la demande | Télécharger volontairement les modules, séances ou supports sélectionnés ; pas de téléchargement automatique de cours. | Maîtrise explicite du stockage et de la bande passante ; nécessite d'anticiper chaque consultation. |
| O2 — Modules actifs automatiques | Une fois la politique autorisée sur l'appareil, préparer automatiquement les supports admissibles des modules actifs ; ajout manuel des anciens cours possible. | Moins de préparation ; volume important si plusieurs modules/médias, anciennes séances pertinentes non couvertes sans sélection. |
| O3 — Mixte contextualisé | Préparer automatiquement, après autorisation, un ensemble limité de contenus utiles à la reprise et aux prochaines séances, avec téléchargement manuel durable des cours/modules souhaités. | Réduit le travail manuel tout en permettant de garder un corpus personnel ; risque de sélection opaque et d'éviction inattendue. Critères transparents, distinction sélection automatique/manuelle, limites par appareil à concevoir. |

Recommandation de conception O3 : Q-A02 confirme la lecture en mobilité et préparation ; UX-01/03 et H2 réduisent la gestion manuelle. O1 est plus simple et prévisible ; O2 évite une sélection fine mais peut augmenter les volumes. Ne pas déduire que l'application connaît les déplacements, l'emploi du temps privé ou les intentions futures. L'automatisation proposée s'appuie seulement sur l'état d'étude et les données de séance autorisées. Ne pas télécharger en arrière-plan, sans politique d'accès, ni imposer un usage de réseau mobile. Les capacités effectives iPhone/PWA, le fonctionnement lorsque l'app est fermée, les quotas de stockage, la persistance, le choix réseau, les tailles, la mise à jour et l'éviction doivent être étudiés et testés en T08/P09/P12. Aucun réglage technique ou budget décidé ; aucune garantie d'exécution en arrière-plan. Q-C05 qualifiée : O3 retenu explicitement par le propriétaire (D035, 11 décembre 2026), voir § 8.

## 4. États locaux et parcours (propositions communes)

| ID / état | Présentation et action attendues |
|---|---|
| CP-01 Non téléchargé | Consultation en ligne si autorisée ; téléchargement explicite possible. Hors ligne, limite claire. |
| CP-02 Préparation/téléchargement | État réel, périmètre et progression uniquement si mesurable ; annulation/reprise à définir. |
| CP-03 Disponible localement | Ouverture sans réseau du contenu/version effectivement présents, après vérification des droits locaux selon politique validée. |
| CP-04 Partiellement disponible | Identifier les supports manquants ; ne pas annoncer tout le cours disponible. |
| CP-05 Mise à jour disponible / version locale ancienne | Conserver version et lecture ; actualisation contrôlée, pas de remplacement sous le doigt. |
| CP-06 Échec ou manque d'espace | Erreur intelligible et action adaptée ; ne pas détruire silencieusement un contenu choisi ou une écriture non synchronisée. |
| CP-07 Accès retiré / déconnexion | Empêcher une nouvelle consultation selon la politique de droits ; traiter données locales et écritures en attente selon contrat privé. Une révocation distante immédiate sans réseau ne peut être garantie. |
| CP-08 Contenu local supprimé | Retirer uniquement la copie locale choisie ; distinguer suppression du corpus et retrait du téléchargement. |

Parcours : Cours → module/séance/support → rendre disponible localement selon politique retenue → vérifier l'état → ouvrir depuis Cours ou reprise H2 en l'absence de réseau. Gestion globale : espace occupé, sélection, contenus locaux et états, retrait choisi. Ne pas effacer une sélection manuelle pour satisfaire un automatisme sans règle et information approuvées. Les supports graphiques et leurs alternatives textuelles doivent faire partie du périmètre annoncé. Aucun contenu inaccessible présenté comme lisible ; aucune nouvelle IA hors ligne présumée.

## 5. Synchronisation et continuité multiappareil (propositions)

Conserver séparément position de lecture, état de guidage, tentatives et historique de révision, favoris, connaissances, surlignages, annotations et brouillons personnels. Le besoin de reprise iPhone/ordinateur est confirmé, mais U3 est retenu pour les écritures et révisions compatibles hors ligne (D036, voir § 9) ; ne pas assimiler lecture offline à exécution de toutes les fonctions.

- Reprendre la version et le passage effectivement disponibles ; une ancre de texte n'est pas seulement un pourcentage ou un pixel. Retour depuis source/terme/export ne remplace pas automatiquement la reprise principale.
- Proposer des états distinguant local enregistré, en attente de synchronisation, synchronisation confirmée, erreur et conflit. Vérifier confirmation effective, non simple absence de spinner ; ne pas afficher de faux « tout est à jour ». Les seuils, fréquence et mécanismes de synchronisation sont ouverts.
- En cas d'édition concurrente ou version changée, préserver les deux contributions et leur provenance lorsque possible, fournir une résolution explicable si nécessaire ; pas de dernier écrivain gagnant imposé pour les données personnelles ou l'historique. Les règles détaillées d'événements, déduplication, conflits, suppression, réancrage et restauration doivent être validées techniquement, notamment pour N3 et D/T07.
- Une génération K3 nécessite les droits, le réseau et le contrat de coûts ; ne pas la déclencher implicitement à la reconnexion. Aucun appel IA pour sauvegarder ou synchroniser une note. Une réponse tardive ne remplace pas une fiche existante ou une saisie.
- Contrôler l'accès privé, les appareils partagés, la session expirée, la déconnexion et les écritures locales non synchronisées ; ne pas exfiltrer le corpus ou les notes. Aucun secret exposé ; politiques de stockage privé/révocation T03/T08 à valider. Ne pas garantir une purge distante instantanée sur appareil déconnecté ni la durabilité indéfinie du stockage navigateur.

## 6. Trois opérations à distinguer : cache, export, sauvegarde

| Opération | Où / finalité | Contrat et limites |
|---|---|---|
| Téléchargement local | Cours, support ; gestion dans menu général | Lecture dans App Ilm sans réseau, cache/version/droits ; pas une sauvegarde. |
| PDF cours/fiche | Support ou séance | Document fidèle à la version choisie, texte FR/AR lisible, pagination/tableaux, provenance et état. E2/D037 : export propre par défaut, inclusion volontaire des surlignages et/ou annotations personnelles ; voir § 10. |
| Graphique individuel | Support visuel | Export du support réel sans troncature, titre/version et provenance ; formats vectoriels/raster/PDF et alternative sémantique T06. |
| Carnet | Carnet | Export des connaissances et des sélections selon périmètre choisi, lien et contexte d'origine, annotations personnelles/IA clairement distinguées ; formats structurés et lisibles à qualifier ; E2/D037 : export global ou ciblé, inclusion explicite des favoris et annotations associés. |
| Acquis historiques | Module/support | Maintenir MD, ZIP de consultation, image, impression et accès historiques ; détecter et expliquer les fichiers manquants. |
| Sauvegarde restaurable | Menu général | Inventaire du patrimoine autorisé, originaux, objets, versions, références, vocabulaire, carnet, annotations, favoris, progression et historiques ; manifeste, empreintes, cohérence et restauration vérifiée sur cible isolée. T01/D016, politique privée, identité/Auth, config et secrets traités séparément. |

Les exports sont des représentations de consultation et de portabilité, pas des preuves bibliographiques indépendantes. D018/D019 s'appliquent. Toute opération sensible ou restauration sur le corpus réel reste soumise à accord et protocole ; ne pas promettre une sauvegarde automatique, un RPO/RTO, une rétention ou un lieu de stockage. Aucun export privé ni restauration effectués.

## 7. Contrôles futurs et suite

EX-21 : télécharger sur réseau autorisé, vérifier périmètre, fermer/recharger et ouvrir hors connexion sur iPhone/Safari/PWA et ordinateur ; versions, stockage plein, erreurs, droits, contenu partiel, mise à jour et repli. EX-22 : reprendre une lecture et une activité entre appareils, conflit de notes et favoris, reconnexion, ancien document, déduplication des tentatives et reprise explicite ; périmètre U3 retenu D036, faisabilité et mécanismes d'écriture offline à valider. EX-23 : comparer PDF FR/AR, supports graphiques et export de carnet à leurs versions, préserver les liens et vérifier absence de troncature, divulgation personnelle non souhaitée ou fichier manquant silencieux. EX-24 : sauvegarde complète privée et exercice de restauration isolée avec inventaires/empreintes, liens, droits, historique, mesures de reprise et vérification des divergences ; T01 obligatoire avant migration. Préserver les scénarios 24 validés et compléter leurs cas, pas de nouveaux IDs arbitraires.

Q-C05, Q-C05bis et Q-C05ter qualifiées par D035–D037 ; voir § 8–10. C.5 livré pour consolidation ; C.6 livré pour validation (D038 proposée), P03-D/E non engagés. Aucun choix d'architecture, service worker, stockage, algorithme, export final, test d'appareil, génération, accès privé, code, dépense ni déploiement.

## 8. Q-C05 actée — Téléchargement mixte et contextuel (D035, 11 décembre 2026)

Le propriétaire retient explicitement O3. O1 et O2 restent des alternatives historiques non retenues comme politique générale. O3 combine une préparation contextuelle limitée, après autorisation appropriée, et la conservation locale choisie par l'étudiant. Q-A07, D027, H2, L1/A1, K2/K3 facultatif et N3 restent applicables. Ce choix ne valide ni algorithme de sélection, ni capacité d'exécution de la PWA en arrière-plan, ni politique chiffrée de stockage, ni nouveau droit de collecte ou de transmission.

### 8.1. Contrat fonctionnel proposé

| Dimension | Attendu fonctionnel et garde-fou |
|---|---|
| Préparation automatique | Candidats : activité à reprendre, nouveaux supports pertinents et supports utiles à la préparation de la prochaine séance réelle. Utiliser seulement les états d'étude et de séance autorisés ; ne pas déduire des déplacements ou consulter un agenda privé sans droit distinct. Les critères de sélection et la fraîcheur restent à concevoir. |
| Sélection manuelle | L'étudiant peut choisir module, séance ou support à conserver ; distinguer ce choix d'une préparation temporaire. Le caractère durable est une intention de conservation, pas une garantie de persistance du stockage navigateur. |
| Préférences par appareil | Proposer l'activation/désactivation de la préparation automatique, un périmètre de stockage et un choix réseau (p. ex. Wi-Fi uniquement). Aucune valeur, préférence par défaut chiffrée, quota ou réseau mobile imposé. Les téléchargements locaux restent propres à l'appareil, même si les connaissances et la progression sont synchronisées. |
| Disponibilité réelle | Indiquer uniquement ce qui a effectivement été stocké et peut être ouvert dans la version concernée sous les droits applicables. Un téléchargement partiel n'est pas un cours intégralement disponible. Vérifier ouverture froide hors ligne, médias et alternative textuelle. |
| Limite de stockage | En cas de manque d'espace, proposer d'abord une gestion des contenus préparés automatiquement selon une règle explicable ; ne pas supprimer silencieusement une sélection manuelle, une note locale non synchronisée ou une donnée source. Signaler une éventuelle perte de cache imposée par la plateforme, pas de promesse de conservation indéfinie. |
| Version et mise à jour | Montrer si une version locale est connue comme ancienne, et distinguer une fraîcheur inconnue hors connexion. Ne pas remplacer un support en cours de lecture ni perdre l'ancre ; mettre à jour selon une politique à qualifier, préserver les versions nécessaires. |
| Gestion / retrait | Accès contextuel depuis Cours et gestion globale depuis le menu général. Retirer un téléchargement n'efface pas le cours distant ni les données personnelles. Déconnexion, compte différent, droits expirés et révocation restent à traiter selon T03/T08. |

Les huit états CP-01–08 du § 4 sont maintenus ; distinguer en plus le motif de conservation automatique/manuelle sans inventer une nouvelle dimension de maîtrise pédagogique. Les limites de stockage réelles, l'intégrité des assets du shell, la politique de session, les tailles des médias, les conditions de téléchargement en premier plan et d'éventuelles capacités hors premier plan doivent être vérifiées sur les plateformes visées en T08/P09/P12. A-32 reste ouvert. Aucune donnée n'est téléchargée dans ce lot et aucune politique d'arrière-plan ou accès privé n'est autorisé par cette décision.

Fondement : Q-A02/Q-A07, H2, D027 et B-A28/29/30. Les mécanismes de disponibilité et d'état synchronisé de Dropbox (P02-D D-R07), la distinction des périmètres locaux de Readwise (P02-B B-R03) et la reprise d'Apple Books (B-R01) soutiennent les principes de visibilité et continuité, pas la supériorité mesurée d'O3 ni la faisabilité PWA. O1 est plus prévisible mais demande davantage de préparation, O2 peut charger des contenus moins pertinents ou volumineux. Contrôler EX-21/22 : contenus automatiques vs sélection manuelle, manque d'espace, erreur, fermeture/rechargement hors ligne, reprise, droits, version, retrait local, données non synchronisées. Aucun nouveau benchmark externe ou test exécuté.

### 8.2. Q-C05bis — Jusqu'où pouvoir étudier hors connexion ? (comparaison historique ; U3 retenu D036)

Q-A07 confirme la lecture locale et la continuité multiappareil ; D035 précise la préparation des contenus. Il reste à qualifier les actions personnelles et pédagogiques quand le réseau est indisponible. Ne pas rouvrir ces besoins. Tous les modèles conservent la position locale pour reprendre lorsque possible, les données déjà enregistrées et les accès en ligne existants. Aucun ne garantit une fonction dont les contenus/dépendances/droits ne sont pas localement disponibles.

| Option | Périmètre hors connexion | Avantage / risque |
|---|---|---|
| U1 — Lecture et reprise | Consulter les cours et supports disponibles localement, conserver la position de lecture puis la synchroniser. Les nouvelles actions personnelles et activités de révision nécessitant une écriture restent en ligne. | Complexité réduite ; interruption de la lecture active et de la capitalisation dès la perte du réseau. |
| U2 — Lecture active et carnet | U1 + ajouter/retirer des favoris et connaissances existantes (K2), surligner, annoter et modifier ses éléments personnels sur les contenus disponibles ; enregistrer localement puis synchroniser les changements autorisés. | Continuité de l'étude et du recueil ; exige persistance réelle, conflits, déduplication et droits locaux. Les révisions actives restent à lancer en ligne. |
| U3 — Étude étendue | U2 + poursuivre des parcours guidés et réaliser les révisions déjà préparées dont les questions, réponses et feedback nécessaires sont locaux et ne nécessitent pas d'appel IA ; conserver les tentatives puis synchroniser sans double comptage. | Continuité maximale ; plus de complexité pour éligibilité, reprise de tentatives, requalification et recommandations, à traiter en D/T07/T08. |

U3 proposée, sous réserve de qualification technique, car Q-A01 confirme le choix libre/guidé, Q-A05 la révision recommandée, Q-A07 la reprise entre appareils, D033 la conservation simple indépendante d'une génération et D034 les annotations facultatives. U2 est une alternative plus limitée mais cohérente avec la lecture active en mobilité ; U1 reste une base de repli si les contrôles de persistance des écritures échouent. Références : P02-B B-R03 Readwise Reader (notes synchronisées et distinction de périmètre), B-R01 Apple Books (reprise), P02-D D-R07 Dropbox (états locaux/synchronisés), P02-C § 6 (hypothèses de révisions offline et déduplication des tentatives). Ces sources sont les preuves documentaires P02, non des tests de ces usages dans App Ilm.

Garde-fous communs : aucun nouvel appel Claude/K3, recherche religieuse externe, traitement de cours, export nécessitant le serveur, nouvelle évaluation IA ou contrôle de droits distant supposé disponible hors ligne. Ne pas transformer une demande d'IA impossible hors ligne en job payant automatique à la reconnexion. Les contenus et activités déjà préparés doivent satisfaire D018/D019, leur version et droits locaux ; ne pas prétendre connaître hors ligne une correction ou révocation non encore reçue. Les règles de recommandations, feedback, annulation, conflits, conservation locale, export et accès privé restent à qualifier. Synchronisation automatique des changements admissibles à la reconnexion proposée, mais pas de garantie d'exécution pendant fermeture de l'app ; états local enregistré/en attente/confirmé/erreur/conflit et reprise non destructive. Si une opération ne peut pas être rendue sûre hors ligne, l'expliquer et préserver les données locales plutôt que simuler sa réussite. EX-21/22/23 à éprouver, aucun test effectué.

**Q-C05bis : U3 — Étude étendue hors ligne, retenu explicitement par le propriétaire (D036, 11 décembre 2026).** Voir § 9. C.5 demeure en cours ; C.6 et P03-D/E non engagés. Aucun code, téléchargement, accès privé, génération, achat ou déploiement.

## 9. Q-C05bis actée — Étude étendue hors ligne (D036, 11 décembre 2026)

Le propriétaire retient explicitement U3, qui inclut U1 et U2 : consultation et reprise locales, lecture active et recueil personnel, poursuite d'un parcours guidé préparé et révisions/exercices déjà préparés compatibles avec l'absence de réseau. U1/U2 ne constituent plus le périmètre cible complet, mais restent des replis explicites si une dépendance n'est pas disponible ou si les contrôles d'intégrité et de sécurité échouent. Un repli de recette ne remplace pas D036 sans arbitrage. O3/D035, Q-A01/05/07, D027/D031–D034, D010/D016/D018/D019 maintenus. Aucun algorithme pédagogique, moteur de synchronisation, stockage, droit, mode de correction ou implémentation validé.

### 9.1. Éligibilité fonctionnelle

| Action | Condition de disponibilité hors ligne proposée |
|---|---|
| Consulter un cours, une fiche, un schéma, un terme ou une source déjà associée | Version, contenu nécessaire et droits locaux effectivement disponibles ; annoncer un périmètre partiel si des ressources manquent. Ne pas simuler une consultation documentaire extérieure. |
| Reprendre la lecture | Restaurer position/ancre et version connues ; si l'ancre est introuvable, expliquer la limite et offrir un retour au support disponible. |
| Favoris et Connaissances (K2) | Choisir des objets existants disponibles ; ajouter/retirer, organiser et conserver remarques personnelles selon droits locaux ; enregistrer l'opération sans appel IA, puis synchroniser. |
| Surlignage et annotations (N3) | Ancre/version identifiables, modification et retrait non destructifs ; sauvegarder la saisie et son attribution personnelle, même si la synchronisation est différée. |
| Révision ou exercice préparé | Questions, réponses attendues, ressources, règles de correction/feedback et droits localement disponibles ; possibilité de réaliser l'activité sans appel IA. Enregistrer tentative, résultat réellement déterminé, contexte/version, indices et état de reprise. |
| Parcours guidé préparé | Continuer les étapes compatibles réellement disponibles, préserver l'étape et les réponses ; expliciter une étape nécessitant Internet, ne pas la déclarer accomplie. |
| Recherche locale | Limiter la recherche aux contenus effectivement indexés et autorisés sur l'appareil, distinguer ce périmètre de la recherche globale ; mécanisme et couverture à qualifier. |
| Génération K3, nouvelle évaluation IA, recherche externe, traitement du cours | Internet et autorisations nécessaires. Ne pas simuler une réponse ni planifier un appel payant implicite à la reconnexion. |
| Export | Possible localement seulement si fichier, données et rendu nécessaires disponibles et autorisés ; sinon expliquer la dépendance au serveur. Aucun format ni fonctionnement intégral hors ligne de l'export validé. |

Une activité éligible doit disposer de ses dépendances et d'une persistance locale vérifiée ; une fiche téléchargée ne suffit pas à garantir la disponibilité de tous les exercices associés. Le périmètre pédagogique, les formats, feedback, correction et règles de planification relèvent de P03-D/T07. Une réponse qui nécessite une évaluation IA ne doit pas recevoir un résultat fabriqué localement. Pas de nouvelle notation spirituelle, de mesure de maîtrise fondée sur une simple lecture, ni de génération locale d'IA décidée. Ne pas imposer des formats de quiz ou de flashcards avant D.

### 9.2. Synchronisation et intégrité (contrat fonctionnel à qualifier)

Proposer une synchronisation automatique des changements admissibles lorsque l'application retrouve une connexion et les droits nécessaires, sans intervention ordinaire. Ne pas promettre un transfert pendant fermeture de la PWA ni une durée de synchronisation. Les états ci-dessous sont distincts de CP-01–08 (disponibilité des contenus) et de la réussite pédagogique.

| ID | État proposé | Attendu |
|---|---|---|
| SU-01 | Saisie/action en cours | Préserver le brouillon ou la tentative ; ne pas annoncer un enregistrement avant confirmation locale. |
| SU-02 | Enregistré localement, en attente | Le contenu personnel est effectivement persistant sous les droits applicables ; distinguer ce qui n'est pas encore présent sur l'autre appareil. |
| SU-03 | Synchronisation en cours | Conserver les changements et permettre de continuer lorsque possible ; pas de faux pourcentage ni d'effacement de la file. |
| SU-04 | Synchronisé | Accusé effectif de l'opération et cohérence des données pertinentes, non simple connexion retrouvée ; reprise vérifiable sur l'autre appareil. |
| SU-05 | Échec / accès expiré | Expliquer la limite, conserver les opérations selon politique privée et proposer la reprise autorisée ; pas de fausse réussite, pas de transmission à un autre compte. |
| SU-06 | Conflit / changement de version | Préserver les contributions, les tentatives et l'ancre originale ; requalification ou choix explicite si nécessaire, sans écrasement silencieux. |

Exigences de recette : identités d'opérations et tentatives stables ; une reprise de synchronisation ne doit pas dédoubler une annotation, un favori ou une tentative ni effacer une modification locale. Préserver une réponse et sa version d'évaluation même si un autre appareil a poursuivi l'étude ; traiter séparément reprise de lecture, progression guidée, événements de révision et patrimoine personnel. Une source corrigée ou un contenu devenu non admissible doit conduire à requalifier le dérivé concerné selon D018/D019 et préserver l'historique, non à recalculer rétrospectivement la réussite ou substituer silencieusement le passage. Hors connexion, la fraîcheur ou la révocation distante peuvent être inconnues ; T03/T08 doivent définir la politique d'accès local, de session, de retrait de téléchargement et de protection des écritures non synchronisées. Aucun changement de compte ne doit exposer les données d'un autre utilisateur. Aucun protocole de résolution (fusion, journal, priorités, tombstones), quota, délai, fréquence ou technologie arrêté.

### 9.3. Contrôles et reports

EX-21/22 : vérifier la fermeture et la réouverture réelle hors ligne, la lecture et reprise, l'ajout et le retrait des éléments K2/N3, la poursuite d'un guidage préparé, la réponse à un exercice local compatible, puis la synchronisation sur un second appareil ; simuler manque d'espace, interruption d'écriture, double envoi, concurrence, erreur de droits et changement de version. Vérifier la distinction entre donnée enregistrée localement et synchronisée, aucune note perdue ni tentative doublement comptée. Tester l'indisponibilité d'une dépendance ou d'une évaluation en ligne sans simuler un résultat ni déclencher une dépense à la reconnexion. Les défauts A-32 et A-14/A-25 sont des preuves d'audit, non des défauts résolus ; A-17 et D016/T01 demeurent applicables pour la sauvegarde. Recette sur iPhone/Safari/PWA et ordinateur aux jalons T07/T08/P09/P12 ; aucun test exécuté ici.

Le transfert des mécanismes de reprise d'Apple Books (P02-B B-R01), de notes et périmètre local de Readwise (B-R03), d'états de synchronisation de Dropbox (P02-D D-R07) et des hypothèses de planification/événements de P02-C § 6 éclaire U3, sans démontrer sa faisabilité sur App Ilm. Sources documentaires relues dans P02, aucune nouvelle observation externe. Les alternatives U1/U2 et leurs limites restent dans § 8.2. La sélection O3, les six états SU et les huit états CP seront repris en consolidation C.6 ; ils ne sont pas un schéma technique.

### 9.4. Q-C05ter — Périmètre des exports personnels (comparaison historique ; E2 retenu D037)

Les six besoins de Q-A07 sont déjà confirmés et D027 fixe leurs accès. Ne pas redemander les PDF, les exports graphiques, le carnet ou la sauvegarde restaurable. L'arbitrage restant porte sur la place des annotations et surlignages N3 dans les exports de consultation, et la sélection explicite du contenu personnel. L'original et ses versions restent intacts dans les deux options ; pas de publication externe automatique. La sauvegarde restaurable inclut le patrimoine personnel autorisé (dont N3), indépendamment du choix de présentation des PDF.

| Option | PDF cours et fiche | Carnet / éléments personnels | Atout / limite |
|---|---|---|---|
| E1 — Supports propres et export personnel séparé | Exporter la version du support sans les marques et commentaires personnels. | Export du carnet avec choix explicite de périmètre et accès à un export séparé des marques/notes avec liens et provenance. | Lecture et partage du support simplifiés ; consulter notes et cours peut nécessiter deux fichiers. |
| E2 — Exports personnalisables (recommandation) | Export propre par défaut ; sur choix volontaire, version de consultation incluant les surlignages et/ou les annotations personnelles clairement identifiées. | Export du carnet global ou ciblé, avec possibilité d'inclure explicitement les favoris et annotations associés, ou de conserver uniquement les connaissances choisies ; éviter les duplications et conserver les origines. | Souplesse pour imprimer et relire son étude ; nécessite des règles de placement lisibles, confidentialité, pagination et tests FR/AR. |

Ces deux options ne décident pas des formats de carnet, des gabarits, d'une exportation PDF hors ligne, du rendu des notes dans la marge, d'un nouveau troisième onglet Carnet ou d'une permission de partage. Le PDF annoté, si souhaité, reste une copie de consultation avec remarques personnelles distinctes du texte et du commentaire IA ; ne pas changer la version du cours. Les supports graphiques restent individuellement téléchargeables selon Q-A07. Les acquis MD/ZIP/impression doivent être préservés, et un export partiel ou incomplet doit être signalé (A-17). Ne jamais assimiler PDF/ZIP/carnet exporté à une sauvegarde restaurable ; T01/D016 avant migration, aucune sauvegarde réelle présumée. Le format, les options exactes, le rendu et les vérifications de fidélité relèvent de P05/T06/T08/P12.

Justification du transfert : P03-A § 8.7, D025/D027/D033/D034, P02-B B-R05 [Zotero, lecteur PDF et notes](https://www.zotero.org/support/pdf_reader) et P02-B § 5 (copie/exports, langue et provenance). Zotero documente des annotations liées à leur source et leur export ; il n'établit pas l'optimalité d'un PDF annoté dans App Ilm. E1 limite la divulgation et la complexité, E2 offre la souplesse N3 sans imposer de notes dans un export ordinaire. E2 proposée pour préserver le contrôle du propriétaire. EX-23 : vérifier PDF propre et personnalisé si retenu, origine/version, distinction notes/enseignement, FR/AR, pagination, fichier incomplet, et périmètre du carnet ; EX-24 reste distinct. Aucune nouvelle observation externe ni recette. **Q-C05ter : E2 — Exports personnalisables, retenu explicitement par le propriétaire (D037, 11 décembre 2026).** Voir § 10 et la [consolidation C.6](P03-C-CONSOLIDATION.md). P03-D/E non engagés. Aucun accès privé, téléchargement, export, restauration, code, dépense ou déploiement.

## 10. Q-C05ter actée — Exports personnalisables (D037, 11 décembre 2026)

Le propriétaire retient explicitement E2. E1 est conservée comme alternative historique non retenue comme règle générale ; le document propre reste le chemin nominal d'E2. Q-A07, D027, D033, D034, D035 et D036 sont maintenus. L'original, la version de référence du cours et l'intégrité de la sauvegarde ne sont pas modifiés par une préférence d'export.

### 10.1. Contrat fonctionnel proposé

| Action | Périmètre et état | Contrôle |
|---|---|---|
| PDF cours ou fiche, défaut | Support choisi, version identifiable, contenu et provenance ; aucune annotation ou marque personnelle ajoutée par défaut. | Ne pas retirer de contenu pédagogique ou de précision d'origine pour le qualifier de « propre ». D018/D019. |
| PDF personnalisé | Choix volontaire d'inclure les surlignages et/ou annotations de la version concernée ; montrer clairement le périmètre choisi. | Remarques personnelles distinctes de la parole du professeur et des enrichissements IA ; ne pas inventer d'ancre ni réancrer une note à une version différente en silence. |
| Graphique individuel | Téléchargement du support publié sélectionné, indépendamment du cours complet. | Rendu FR/AR, légende, provenance et version, absence de troncature ; formats à qualifier T06. |
| Carnet | Export intégral ou ciblé des connaissances, avec inclusion explicitement choisie des favoris et annotations associés selon périmètre disponible. | Conserver structure, références, contexte et provenance, distinction K2/K3/personnel ; éviter doublons et divulgation imprévue. Aucun troisième onglet Carnet. |
| Exports existants | Préserver MD, ZIP de consultation, impression et téléchargement graphique ; signaler manque d'un objet ou donnée. | A-17 : ne pas considérer un ZIP incomplet comme sauvegarde restaurable. |
| Sauvegarde/restauration | Fonction distincte dans le menu général ; patrimoine autorisé, y compris les annotations et historiques, indépendamment des options PDF. | D016/T01 : inventaire, cohérence, empreintes et restauration privée isolée vérifiée avant migration ou écritures de masse. |

Parcours de référence : ouvrir le support ou la vue du carnet → choisir Exporter → présenter le périmètre (propre par défaut pour le PDF, sélection personnelle explicite) → produire le fichier seulement si les entrées, droits et rendu nécessaires sont disponibles → confirmer le succès effectif ou expliquer l'échec, les éléments manquants et le repli → revenir au même contexte. Ne pas déclencher un nouvel appel Claude pour une simple exportation de contenu disponible ; ne pas partager, publier ou transmettre le fichier automatiquement. Une exportation locale peut être étudiée si les ressources et les droits sont suffisants ; U3 ne garantit pas les exports dépendant du serveur.

Propositions à tester : aperçu ou récapitulatif du périmètre avant la production, possibilité de revenir aux paramètres, repères lisibles des remarques, alternative textuelle et version exportée identifiables. Formats, gabarits, métadonnées, placement des notes, sélection exacte et modalités de téléchargement restent ouverts à P05/T06/T08. Les sélections d'export sont distinctes des données personnelles elles-mêmes ; fermer ou annuler n'efface rien. Ne pas inventer une référence ou une attestation documentaire. Ne pas persister une préférence qui divulguerait des notes privées par défaut sans accord.

EX-23 : contrôler PDF propre et personnalisé sur les mêmes données fictives, FR/AR et diacritiques, ordre bidi, pagination, tableaux, texte sélectionnable si possible, marges et longues notes, versions, éléments associés, export ciblé/global, fichiers manquants et retour au lecteur. Vérifier qu'un export propre ne contient pas les remarques privées dans le contenu ou les métadonnées. EX-24 séparé : inventaire et restauration vérifiée, incluant annotations et progression. Aucun fichier, test, accès privé ou sauvegarde réelle effectué. Les références P02-B B-R05 et § 5 et la comparaison § 9.4 sont conservées ; elles éclairent l'export et la provenance, non un résultat UX mesuré.

C.5 livré pour consolidation (O3/U3/E2 actés). [C.6 — Référence consolidée P03-C](P03-C-CONSOLIDATION.md) livrée pour validation (D038 proposée), P03-D non engagé. D016/D018/D019 maintenues. Aucun code, téléchargement, export, restauration, dépense ou déploiement.
