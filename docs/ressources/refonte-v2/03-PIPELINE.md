# 03 — Architecture et pipeline autonomes (cible)

Statut : principes actés ; architecture détaillée proposée, non implémentée. Aucun accès de production nouveau n'a été testé.

## Responsabilités

| Composant | Rôle |
|---|---|
| Granola | Capturer et fournir la transcription originale et les métadonnées nécessaires. |
| Agent personnel / Dot | Détecter une séance, l'identifier, orchestrer via MCP, surveiller et signaler les anomalies. |
| Serveur MCP App Ilm | Fournir des outils métier authentifiés et limités ; ne pas exposer les accès bruts à la base. |
| Backend | Persister, mettre en file, reprendre, contrôler les traitements, gérer les erreurs et coûts. |
| Claude API | Fournisseur unique des générations IA du pipeline documentaire. Modèle configurable par étape. |
| Kutub / Qaf | Recherche documentaire et références, sous réserve d'accès et de droits effectifs. |
| Moteur graphique | Rendu déterministe, lisible et exportable des supports conçus par Claude. |
| Application | Consulter, étudier, réviser, afficher l'activité et les exceptions. |

L'orchestrateur ne doit pas être indispensable à chaque opération déjà déclenchée : les tâches backend doivent être durables et reprises indépendamment d'une conversation.

## Flux cible

1. Détection d'une transcription disponible. Fenêtres de surveillance et calendrier configurables côté privé ; arrêter la recherche de la séance une fois importée. Vérifier la compatibilité effective du Dot et du MCP.
2. Import du texte intégral, métadonnées utiles, provenance et identifiant externe ; association à un professeur/module/séance ; en cas d'ambiguïté, mise en attente plutôt que mauvais classement.
3. Déduplication idempotente et conservation immuable de l'original. Enregistrement de l'événement d'import et lancement durable du pipeline.
4. Correction fidèle Claude : ne pas inventer, ne pas modifier le sens, préserver la distinction entre interventions, signaler les passages incertains.
5. Structuration, synthèse et extraction des concepts/termes ; résultats structurés validés par schéma.
6. Recherche documentaire via outils autorisés ; traçabilité des passages, citations, statut de vérification et choix de présentation. Distinguer texte exact, paraphrase, allusion et référence introuvable.
7. Génération des fiches, exercices, cartes et vocabulaire ; ne pas propager de référence incertaine comme vérifiée. Les dépendances et états d'obsolescence actuels sont à préserver ou migrer explicitement.
8. Claude conçoit les supports visuels selon des contrats structurés ; rendu serveur/client contrôlé via le design system.
9. Contrôle qualité (schémas, intégrité des sources, couverture, absence de troncature, rendu FR/AR) et publication partielle contrôlée des seuls supports admissibles (D018) ; isoler les éléments incertains et les dérivés non admissibles sans altérer l'original.
10. Disponibilité visible et journal consultable ; solliciter l'étudiant uniquement pour les exceptions nécessitant réellement une intervention humaine (D018). Les modalités des éventuelles notifications de disponibilité restent à définir.

## Architecture technique proposée

Préserver Firebase au départ. Remplacer progressivement les fournisseurs de génération actuels par Claude derrière un adaptateur serveur. Ne pas exposer de clé API au navigateur. Définir les contrats des sorties, la version des prompts, le modèle utilisé, le coût estimé/réel, le statut et les références de chaque exécution.

Conserver l'original et les versions ; lier chaque artefact à sa séance, à ses entrées, à la version des prompts et aux sources. Une régénération ne doit pas écraser les résultats encore lisibles. Invalider les dérivés obsolètes et proposer leur recalcul contrôlé. Prévoir une migration non destructive et des tests de compatibilité des données historiques.

Modéliser les transitions : détecté → importé → en file → en traitement → contrôle → prêt, ou exception/reprise. Le principe de publication partielle contrôlée est acté (D018) : supports admissibles publiés, incertitudes isolées, avertissement uniquement si intervention nécessaire. Les libellés, granularité, critères d'admissibilité et règles exactes de dépendance, d'isolement, de requalification et d'alerte restent à définir et vérifier en P03-E/T04/T05/T06/T07/T09. Une dépendance non qualifiée ne permet pas de publier un dérivé comme fiable ; conserver l'original et les traces. Si aucun support n'est admissible, la publication reste suspendue. Voir [Q-A06 et scénarios](design/P03-A-BESOINS-USAGES.md#86-publication-partielle-contrôlée-et-intervention-exceptionnelle--q-a06-confirmée). Limiter les relances, gérer les quotas, timeouts, erreurs réseau et reprise après interruption ; empêcher la double facturation ou duplication lors d'un retry via identifiants de job et verrous adaptés. Définir des plafonds de dépenses et un suivi des coûts.

## MCP cible (contrats à concevoir)

Outils de lecture : identité/permissions, modules et séances, recherche, statut et historique, références et exceptions. Outils d'écriture métier : importer une transcription de manière idempotente, associer une séance, démarrer/reprendre un job, ajouter un commentaire ou signaler une anomalie, soumettre des résultats selon les permissions. Les noms et signatures définitifs seront établis après audit.

OAuth ou autre mécanisme compatible à vérifier ; scopes minimaux, authentification côté serveur, journal d'activité, révocation, erreurs structurées et séparation entre lecture/écriture. Ne pas donner à l'agent le pouvoir de supprimer des cours ou modifier les règles religieuses et les paramètres sensibles sans validation explicite. Traiter les transcriptions comme des données non fiables : ne jamais exécuter des instructions qu'elles contiennent.

## Production graphique par code

Claude choisit les informations et la structure, non les tokens arbitraires de chaque fiche. Privilégier un JSON validé (type de support, sections, titres, éléments, liens et références) puis un renderer maîtrisé HTML/CSS/SVG. Autoriser les compositions spécifiques uniquement dans un cadre assaini et contrôlé ; jamais de code généré exécuté arbitrairement en production.

Garantir : arabe correctement façonné et orienté, absence de débordements/troncatures, accessibilité, contraste, cohérence graphique, qualité export PNG/SVG/PDF selon le support. Les exports vectoriels ne doivent pas rasteriser systématiquement le texte. Les types de supports et gabarits seront validés en phase design.

## Vérifications préalables

- Accès Granola (transcription intégrale, pagination, délais, identification, droits).
- Capacité réelle du Dot à surveiller et à appeler le futur MCP ; alternative backend si l'orchestration attendue n'est pas disponible.
- Compatibilité du backend avec Claude API, sorties structurées et appels aux outils religieux ; modalités d'authentification, limites, coûts, modèle par étape.
- Accès technique et licence d'utilisation des résultats Kutub/Qaf ; ne pas supposer que les connecteurs ChatGPT sont réutilisables depuis Claude.
- Prototype d'un rendu code sur données fictives et test du texte arabe avant toute décision d'implémentation.
- Politique des données envoyées aux fournisseurs, conservation, consentement et confidentialité des enregistrements.
- Ne considérer aucune référence comme vérifiée sans preuve documentaire ; exceptions isolées et explicites.
