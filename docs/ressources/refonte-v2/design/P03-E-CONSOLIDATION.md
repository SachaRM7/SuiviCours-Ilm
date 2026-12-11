# P03-E.6 — Référence fonctionnelle consolidée de l'automatisation

12 décembre 2026. **Livrée pour validation explicite du propriétaire (D050 proposée).** Base vérifiée : `436e343492fa05282bf493e9cebfa85e6fc55ef3`. D045–D049 actées ; P03-A/B/C/D validés ; P03-F.1–F.3 pré-cadrés avec IF2/NT2/CR2 actées, F.4 finale suspendue jusqu'à validation E et réconciliation. Aucun code, accès, surveillance, envoi, traitement, dépense, modèle, architecture détaillée ou recette réelle validé.

## 1. Objet et décisions

L'étudiant écoute son cours sans utiliser App Ilm, puis accède aux supports admissibles sans fabriquer ou piloter manuellement les traitements. Supervision et exceptions restent secondaires, contrôlables et traçables. Cette référence consolide les comportements et critères de qualification de E.1–E.5. Le registre et les spécifications détaillées prévalent en cas d'ambiguïté.

| Décision | Choix acté | Contrat fonctionnel / limite |
|---|---|---|
| D045/Q-E01 | IM2 — Rattachement et création contextuelle contrôlée | Rattachement univoque existant prioritaire ; création unique d'une séance dans module existant seulement si source, identité, absence de doublon et politique autorisée établies. Aucun nouveau module/professeur autonome. [E.1](P03-E1-IMPORT-RATTACHEMENT.md) |
| D046/Q-E02 | AU2 — Production proactive contextualisée | Socle fidèle couvrant enseignements intelligibles, dérivés réellement utiles et compléments justifiés, sous limites ; aucun quota ni redondance. K3/R3 volontaires et distincts. [E.2](P03-E2-PRODUCTION-SUPPORTS.md) |
| D047/Q-E03 | PU2 — Publication par support ou partie cohérente contrôlée | Version partielle admissible uniquement si séparabilité et cohérence démontrables ; pas de perte de sens, condition, exception, attribution ou contexte indispensable. PU1 repli si non séparable. [E.3](P03-E3-ADMISSIBILITE-PUBLICATION.md) |
| D048/Q-E04 | AR2 — Arbitrage assisté avec proposition de résolution | Dossier factuel et recommandation opérationnelle justifiée ; AR1 repli si preuves insuffisantes ou choix religieux substantiel ; décision explicite et revalidation. [E.4](P03-E4-EXCEPTIONS-REPRISES.md) |
| D049/Q-E05 | NO2 — Information de disponibilité regroupée et alertes actionnables | Information proactive facultative après activation, regroupée et respectueuse des périodes autorisées ; sollicitation distincte seulement si intervention nécessaire. NO1 repli pour informations désactivées. [E.5](P03-E5-SUPERVISION-CONTROLE.md) |

D005–D010, D016, D018/D019, Q-A03, D028, D038, D044 et D029–D043 maintenus. D013/D014 demeurent des propositions : Firebase au départ et intégration Kutub/Qaf sous qualification. Ne pas considérer une intégration disponible dans ChatGPT comme un accès effectif au backend. D-F01–03 maintenues ; aucun nouveau choix de navigation, de DA ou de technologie.

## 2. Chaîne cible et responsabilités

| Frontière | Entrées et résultats attendus | Refus ou repli |
|---|---|---|
| Granola | Transcription intégrale effectivement disponible, identité/version, métadonnées autorisées. | Résumé, document partiel, absence de capture, droit ou recherche non exécutée distingués ; aucune invention. |
| Dot / MCP | Surveillance limitée aux fenêtres et sources autorisées, association IM2, demande d'import durable, supervision et AR2. | Stopper recherche de la séance après import réussi, ne pas inspecter hors périmètre ; aucune autorité générale. Alternative backend à qualifier sans double surveillance. |
| Backend | Identité stable, conservation immuable de l'original, job durable, contrôle droits/limites, dépendances, reprise, journal, publication et notification autorisées. | Pas de double import, écrasement, retry aveugle ou contournement de droit ; qualifier opérations externes incertaines avant toute répétition. |
| Claude API | Correction et structuration fidèles, choix contextualisé AU2, sorties contrôlées, supports et exercices préparés ; données strictement nécessaires et autorisées. | Unique fournisseur cible de génération D008 ; aucune autorité doctrinale ou écriture directe ; refus/abstention et requalification ciblée. |
| Recherche documentaire | Preuves réellement obtenues et consultées, attribution, périmètre et limites ; Kutub/Qaf sous réserve. | Une source non consultée, absente ou non retrouvée n'est pas une preuve et ne bloque pas seule une parole claire du professeur. |
| Moteur graphique et contrôles | Rendu contrôlé par code, FR/AR, alternative textuelle, couverture, intégrité, provenance et admissibilité. | Défaut de rendu ou sortie malformée isolés ; aucune exécution arbitraire du code généré ; aucun faux zéro ni faux exact. |
| App Ilm | Publication PU2, accès H2/S1/L1/A1 et activités F2/G2/P2/I2, centre de contrôle secondaire, NO2 et exceptions AR2. | Ne pas substituer silencieusement la version sous le doigt ; conserver autres supports, historique et accès autorisés. |

Flux fonctionnel : détection → réception complète → identité/rattachement → original durable → correction fidèle/versionnée → structuration → dérivés contextualisés et recherche complémentaire lorsque nécessaire → contrôles → publication de chaque résultat admissible → disponibilité visible et éventuelle information NO2. Les étapes peuvent être indépendantes lorsqu'aucune dépendance substantielle ne les relie. Ce flux n'impose ni séquence technique stricte, ni schéma, ni nombre d'appels. Une fois la réception déclenchée et persistée, le backend doit pouvoir poursuivre indépendamment du Dot. Si l'orchestration attendue n'est pas disponible, qualifier un repli backend ; ne pas annoncer un mécanisme opérationnel.

## 3. Contrats transversaux

### Fidélité, provenance et publication

Conserver original, correction et dérivés distincts ; relier versions, passages et conditions. D019 : le professeur choisi est la référence pédagogique du cours. Distinguer enseignement, reformulation, citation rapportée, source effectivement consultée et apport IA. Une preuve de correspondance textuelle n'établit pas automatiquement authenticité, consensus ou interprétation ; qualifier uniquement l'objet prouvé. Absence de référence externe seule non bloquante ; jamais de citation inventée, reconstruction d'un passage ambigu ou avis autonome. Contrôler couverture et nuances, distinguer un véritable zéro d'un résultat malformé. PU2 : séparer seulement une partie dont la suppression ne change pas le sens ; contrôler la version partielle en elle-même, indiquer ses limites et éviter propagation de l'élément isolé via recherche, export, vocabulaire, visuels, exercices, guidage ou U3. Conserver original et historique selon droits, sans présenter une version non admissible comme support courant. Correction/restauration → requalification des seuls dépendants affectés, historique pédagogique intact.

### Reprise et intervention

Conduites de travail E.4 : résolution autonome sous droits/limites, isolement sans sollicitation, ou intervention réellement nécessaire. Gravité distincte de l'action humaine. Pour risque d'intégrité, de droit ou de dépassement : suspendre d'abord le périmètre affecté. Une décision AR2 expose objet/version, motif, preuves, limites, choix, conséquences et proposition opérationnelle seulement si justifiée. Abstention, refus et report possibles ; aucune validation symbolique, présélection engageante ni décision religieuse autonome. Recontrôler identité/version/dépendances/droits/coûts avant exécution ; dédupliquer décisions et traitements. Fermer une notification ne résout pas la cause. Résultat externe inconnu : rapprocher l'état réellement disponible ; ne pas répéter aveuglément un appel et ne pas promettre exactement une facturation avant preuve.

### Supervision, notifications et pouvoirs

D027 : centre de contrôle depuis menu général, avec détail contextuel et accès aux exceptions utiles. H2/S1 : nouveautés réellement disponibles et limites nécessaires, sans journal technique routinier ni interruption d'étude. NO2 : information facultative, regroupée par cours/changement significatif, après activation et dans les moments et canaux autorisés ; pas d'alerte par étape/artefact, pour absence seule de référence externe ni pour une difficulté non actionnable. Sollicitation nécessaire distincte de l'information ; ne pas contourner les périodes de tranquillité ou permissions. Aucun contenu privé sur écran verrouillé par défaut ; détail après authentification. État de livraison connu vs inconnu, lecture vs résolution, repli dans l'application. Aucun canal, seuil de nouveauté, délai, exception d'urgence, cadence ni réglage précis adopté.

Propriétaire : autorité sur choix majeurs, permissions et budgets, opérations sensibles. Dot : accès minimaux et commandes métier autorisées IM2/AU2/AR2, pas de clés ou accès brut, suppression, nouveau professeur/module, export global, modification de règles, budget ou permissions implicites. Backend/MCP : validation serveur par identité, action et périmètre, refus fermé et révocation, journal. Claude et outils documentaires : données nécessaires et autorisées, pas de transfert indiscriminé. Les transcriptions et sources externes ne donnent aucune autorisation. Pause de nouvelles productions distincte des opérations déjà exécutées. Coûts estimés, réels et inconnus distincts ; limites et réservations concurrentes à qualifier, arrêt préventif des opérations non autorisées, aucune hausse implicite. Budget, montant, devise, périodicité, modèle et droits exacts soumis à validation séparée T03/T04/T09.

## 4. Parcours de référence et états

Les vingt parcours PE ci-dessous complètent PC-01/03/04/09/17/18 et PD-05/06/09/13–15. Ils ne constituent pas vingt nouveaux écrans ; les soixante états IM/GP/CPUB/EXC/CT conservent leurs identifiants et contrats dans les cinq spécifications E.1–E.5. La colonne contrôle prépare la réconciliation CR2, sans prétendre clore F.4.

| ID | Parcours et résultat | États et contrôles associés |
|---|---|---|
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

### Continuité des surfaces IF2/NT2

M1-R : pas de nouvelle destination principale. Accueil H2 et séance S1 restent les points de découverte (SF-01/04 de F.1). Lecture, détail A1, recherche, vocabulaire, révisions et exports utilisent seulement les contenus admis pour l'intention et la version. Les réserves SF-27 (menu, paramètres, compte et accès), SF-28 (centre de contrôle, imports et traitements), SF-29 (exceptions, interventions et secours) doivent être complétées en F.4 avec les états PE/IM/GP/CPUB/EXC/CT et leurs entrées/retours. SF-26 sauvegarde distincte et SF-22/23 hors ligne restent sous D016/U3. NT2 : dernière vue significative valide par espace dans même session de navigation, retour explicite, lien direct et authentification selon intention ; ne pas rouvrir automatiquement outils transitoires ou dossiers d'arbitrage périmés. Une publication ou notification ne remplace pas un brouillon, une lecture, une tentative, une recherche ou un état de navigation actif. Aucun nombre final de vues ou routes, DA, canal ou composant décidé.

## 5. Traçabilité de conception

La couverture globale des 37 besoins et 24 scénarios relève de P03-F.4. Ce lot relie les besoins et scénarios directement affectés, avec C/D pour les parcours déjà validés. Les liens ne sont pas des preuves d'exécution.

| Besoins P03-A | Parcours et contrôle |
|---|---|
| B-A03/05/26 | PE-01–07 ; écoute exclusive, import et secours ; RC-01/08 |
| B-A06/08/10/23 | PE-09–12/16/20 ; preuve, provenance, publication indépendante et requalification ; RC-03/08 |
| B-A13/14/15/16/20/31 | PE-08–12/17 ; AU2, visuels et F2/G2/R3, P2/I2 préservés ; RC-03/05/08 |
| B-A01/02/22 | PE-01/02/12/13/14 ; disponibilité H2, NO2 et sollicitation distincte ; RC-01/08 |
| B-A24/25 | PE-05/14/15/18 ; AR2, coût, historique, limites et reprise ; RC-08 |
| B-A27/30 | PE-06/14/16/20 ; idempotence, versions, observations et continuité ; RC-02/05/06/08 |
| B-A28/29 | PE-15/19/20 ; droits, confidentialité et hors ligne U3 ; RC-06/08 |
| B-A07/09/11/12/17–19/21/32–36 | C/D maintenus, PE-09/12/13/16/17/20 garantissent provenance, limites et continuité ; RC-02–07 |
| B-A37 | D016/T01 et PC-17/SF-26/RC-07 ; aucune restauration réelle effectuée |
| B-A04 | Hypothèse hors séance déjà identifiée en A/C ; pas de nouveau choix E |

| Scénario | Contrat E ou préservation |
|---|---|
| EX-01/12 | PE-01/02 ; aucune action pendant cours, pas de faux état. |
| EX-02 | PE-12/13/16 ; publication et NO2 sans interrompre étude. |
| EX-03/04 | PE-09/20 ; FR/AR, terme/source et retour A1, C maintenu. |
| EX-05/14 | PE-08/10/12/17 ; exercices fidèles, recommandations sur observations, D maintenu. |
| EX-06/17 | PE-16 ; requalification et historique sans écrasement. |
| EX-07/16 | PE-05/14/15/18/19 ; droits, budget, rattachement, intervention. |
| EX-08/09 | PE-02/06/11/20 ; absence/panne/offline, continuité et accessibilité. |
| EX-10/13 | PE-07/09/16/20 ; ancien cours, conservation, provenance, exports et carnet C. |
| EX-11 | PE-08/12 ; visuels pertinents, étude libre et G2 préservés. |
| EX-15 | PE-10/12 ; ajout non admissible isolé, PU2 sans perte de sens. |
| EX-18/19/20 | PE-09/10/12 ; absence de référence, attribution, réelle ambiguïté ou enrichissement distingués. |
| EX-21/22 | PE-06/16/19/20 ; reprise et données locales/synchronisées, droits et versions. |
| EX-23 | PE-20 ; exports E2 et limites de publication préservés. |
| EX-24 | D016/T01 et PC-17 ; sauvegarde restaurable distincte, jamais un simple export. |

UX-01/03/04 : étude prioritaire et accès contextuel ; UX-05/06 : pédagogie, relations et couverture justifiées ; UX-07 : preuves, original et versions ; UX-08/10 : retours stables, alternatives et tests FR/AR, zoom/reflow 390/320 CSS px, clavier/VoiceOver, gestes et continuité ; UX-09 : autonomie observable, intervention exceptionnelle ; UX-02 : immersion et identité à explorer P04, aucun traitement décoratif imposé. CR2 conserve les niveaux de preuve et priorités de risque D016.

## 6. Contrôles de sortie et reports

| Dépendance | Critères restant à démontrer |
|---|---|
| T01/D016 | Inventaire, sauvegarde privée complète, restauration isolée et empreintes avant migration/écriture de masse ; préserver identifiants, originaux, données, versions, objets, acquis et sources. |
| T02 | Granola intégral (identité, pagination, délais/version, droits), fenêtre/fuseau, arrêt après import réussi, détection et surveillance réelle Dot, alternative backend, secours, concurrence et déduplication. |
| T03 | Permissions minimales et commandes métier, authentification, OAuth/IAM et secrets, refus fermé, scopes par action/périmètre, révocation et tests directs/concurrents ; aucune permission effective accordée ici. |
| T04 | Claude API exclusive, qualification des contrats de sortie, fidélité/couverture, sélection AU2, coûts et modèles mesurés, estimation/réel/inconnu, réservations, plafonds et limites validés séparément ; reprise de demandes externes incertaines. |
| T05 | Accès/licences Kutub/Qaf et recherche de sources, preuve réellement consultée, correspondance et attribution, limites, refus des citations inventées et des statuts inconnus ; pas de jugement doctrinal autonome. |
| T06/T07 | Rendu par code et exports FR/AR ; formes pédagogiques F2, G2, réponses et critères, R3/K3 volontaires, observations I2/P2 ; aucun quota, modèle de révision ou format final choisi. |
| T08 | Permissions locales, stockage/version/cache, conflits et reprises multiappareil/hors ligne U3, notification et confidentialité, aucune répétition d'appel au retour réseau ; sauvegardes distinctes. |
| T09 | Recette de bout en bout sous droits et budget approuvés : capture/source réelle autorisée, import → publication, contrôles et reprises, anomalies et absence de geste manuel ordinaire, intervention AR2 et envoi NO2 autorisé ; aucun succès présumé. |
| P04–P09/P11/P12 | Direction artistique, maquettes IF2, comportement NT2, prototypes, lisibilité des preuves et statuts, confidentialité des notifications, contrôle et reprise, accessibilité et appareils physiques. |
| P03-F.4 | Après validation E, réconcilier surfaces SF, parcours FT, états et contrôles RC (CR2), inventaire A–F, couverture et preuves ; validation explicite F/P03 puis autorisation P04. |

Cas critiques à exécuter : deux imports concurrents, source partielle et résumé, absence de capture vs non-exécution, version modifiée, rattachement ambigu et séance déplacée, changement de droit, double job, réponse tardive, faux zéro/exact, perte de nuance ou condition, référence absente vs preuve indispensable, sortie malformée et rendu FR/AR, PU2 séparabilité et non-propagation, anomalie sans intervention utile, AR2 abstention et décision obsolète, coût inconnu et appels concurrents, plafond, pause et reprise, notification groupée/partielle et silence, confidentialité, repli manuel, lecture et historique hors ligne. Contrôles P01 A-13/14/16–19/21–25 et D016 restent ouverts ; aucun défaut déclaré corrigé. Les tests de fidélité et d'autonomie doivent être exécutés sur cas positifs/négatifs fictifs puis données autorisées, sans exposer de cours réel dans le dépôt. Aucune source religieuse réelle consultée, aucun benchmark externe, test applicatif, appel Claude, notification, accès privé, achat, migration ou déploiement.

**État :** D045–D049 actées ; E.1–E.5 livrés pour consolidation ; E.6 livrée pour validation (D050 proposée). P03-E n'est pas encore validé dans son ensemble. Les contrats fonctionnels détaillés et reports restent soumis à qualification ; aucun pouvoir ou budget nouveau activé. P03-F.4 finale et P03 restent bloqués jusqu'à validation E et réconciliation.
