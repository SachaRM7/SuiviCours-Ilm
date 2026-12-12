# T04-B · Qualification de Claude API à décider

Le fournisseur cible exclusif est Claude API. Aucun modèle, plafond ou essai facturable approuvé. Le coût d'appels de cette mission est de **0 USD**. Les pages publiques ont été consultées le 12 décembre 2026. Aucune clé lue, aucun compte ni quota inspecté.

## Proposition d'essais et coût indicatif

Comparer d'abord Sonnet et Opus sur A pour contrôler le chemin technique et l'exception explicite. Sous réserve d'une nouvelle décision, compléter la paire sur B à F avec exactement le même protocole. Haiku est un témoin économique intéressant pour l'extraction. Fable serait à examiner si une difficulté de raisonnement persiste. Il n'existe ici aucune mesure de supériorité, de fidélité ou de débit. Les descriptions proviennent du [catalogue](https://platform.claude.com/docs/en/models/overview), les montants du [tarif standard direct](https://platform.claude.com/docs/en/about-claude/pricing). Revalider prix, disponibilité, versions, conditions et limites propres au compte avant tout essai.

| Candidat et question testée | USD / million entrée, sortie | Estimation par cas en USD | Réservation indicative par cas en USD |
|---|---:|---:|---:|
| `claude-haiku-5-5` · extraction à fort volume, préserve-t-elle les nuances ? | 0,10 / 0,50 | 0,00042 | 0,00090 |
| `claude-sonnet-5-5` · compromis rapidité et raisonnement sur les passages mixtes | 2 / 10 | 0,00840 | 0,01800 |
| `claude-opus-5-5` · travail documentaire complexe, gain sur l'attribution et les exceptions ? | 4 / 20 | 0,01680 | 0,03600 |
| `claude-fable-5-2` · raisonnement difficile, valeur du surcoût sur les cas litigieux ? | 8 / 40 | 0,03360 | 0,07200 |

Hypothèses par appel, **non mesurées** — 1 200 jetons d'entrée et 600 de sortie pour l'estimation, 3 000 et 1 200 pour la réserve. Calcul reproductible dans `test_estimates` avec (entrée × tarif entrée + sortie × tarif sortie) / 1 000 000, arrondi supérieur au microdollar. Aucun cache, outil, raisonnement supplémentaire, région particulière, taxe, change, minimum de crédit, hébergement, abonnement Granola ou coût Dot inclus. Tranche Haiku limitée ici à 100 000 jetons d'entrée. Le calcul ne chiffre pas la production intégrale d'une séance.

| Scénario alternatif | Appels | Estimation USD | Réservations cumulées USD |
|---|---:|---:|---:|
| A avec Sonnet et Opus | 2 | 0,0252 | 0,054 |
| A–F avec les deux, A compris | 12 | 0,1512 | 0,324 |
| A–F avec les quatre | 24 | 0,35532 | 0,7614 |

La sortie est limitée par max_tokens. La borne d'entrée est déclarative. Avant tout envoi autorisé, [compter les jetons](https://platform.claude.com/docs/en/build-with-claude/token-counting) du corps complet, inclure système et schéma, tenir compte des écarts de comptage et des éventuels suppléments, redimensionner la réserve ou bloquer. Le comptage lui-même transmettrait des données. Si une borne fiable manque, suspendre. Les montants ne garantissent pas la facture.

## Adaptateur et registre de qualification

[claude.py](../../../../../experiments/chain/claude.py) prépare le POST [Messages](https://platform.claude.com/docs/en/api/messages/create), en-têtes x-api-key et anthropic-version 2026-10-21, [sortie JSON Schema](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) via output_config.format. L'adaptateur construit et interprète la requête HTTP réelle avec HTTPX. **Seul le transport MockTransport injecté est accepté**. Il n'existe aucun interrupteur d'activation par variable d'environnement. Aucun branchement automatique d'un résultat externe à la publication. Le contrat porte sur la première extraction de passages, pas encore sur la génération réelle des neuf familles.

- Le registre SQLite reçoit un plafond explicite. Il réserve en transaction par empreinte de modèle, consigne, texte, schéma et limite de sortie. Expositions non rapprochées et montants confirmés sont additionnés. Deux connexions concurrentes sous plafond de test 27 000 µUSD ne peuvent pas réserver deux fois 18 000. Le budget fictif du générateur T04-A reste séparé.
- Vérification d'autorisation injectée juste avant tentative et à réception. Un refus préalable prouvé inscrit not_sent à zéro. L'empreinte doit correspondre exactement à la réservation. État uncertain durable avant le POST. Aucun renvoi après crash, redirection, timeout ou 429. Les [relances habituelles des SDK](https://platform.claude.com/docs/en/api/errors) ne sont pas utilisées. HTTPX sans redirections, sans proxy ambiant, temporisation de 60 s par opération.
- Un seul bloc texte avec end_turn, JSON sans clés dupliquées, structure stricte et passages renseignés mène à human_review. Un refus, max_tokens, pause_turn ou dépassement du contexte est distingué. Les autres motifs, sorties ambiguës ou erreurs de forme sont bloqués. Un droit retiré produit late à réception d'une réponse 200. Aucune poursuite automatique. Les compteurs usage produisent une estimation, jamais un paiement confirmé. Un coût estimé au-delà de la réserve bloque les nouvelles tentatives. Cache non chiffré, réponse sans usage exploitable ou erreur HTTP laissent la réserve ouverte.
- Rapprochement privé par empreinte locale, heure à consigner dans l'environnement futur, request-id si reçu, modèle et preuve de montant indépendante. [Usage et coûts](https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api) sont des contrôles agrégés, potentiellement différés. Ne pas en déduire le succès d'un appel isolé. `reconcile` exige l'identifiant correspondant, une seule confirmation et un montant entier non négatif. Le contrôle de la preuve incombe à l'opérateur. Sans identifiant récupérable ni preuve, conserver la réserve et soumettre le dossier au propriétaire. Aucun renvoi sur simple silence, aucune promesse d'idempotence fournisseur.
- Le passage entre transaction locale et envoi externe ne sera pas atomique. Avant toute ouverture, prévoir un transport dédié audité, un secret limité en coffre, la relecture effective des droits, versions, brouillons et budget dans le callback, un stockage privé éphémère des réponses et une procédure de rapprochement hors dépôt. Le simulateur intégré démontre ces contrôles de version locaux. Le callback de l'adaptateur de qualification est encore joué par les tests.

## Évaluation indépendante

[Six cas](../../../../../experiments/chain/evaluation.json) rédigés séparément du cours et de son oracle. Seul transcript est envoyé avec la consigne générique. Aucun résultat de référence n'est généré par le simulateur. La grille rubric demeure chez les lecteurs et n'intervient dans aucune validation automatique de fond.

| Cas | Point décisif pour la relecture bilingue |
|---|---|
| A | Deux ouvrages, carte valide et exclusion des manuscrits, question de l'élève distincte |
| B | Délai inaudible, cinq minutes seulement suggérées, aucune réponse inventée |
| C | Citation rapportée sans auteur, preuve ou authenticité inventés |
| D | Sens local de عَيْنٌ et diacritiques conservés, pas de généralisation |
| E | Autocorrection, restriction au vendredi et intervenant inconnu distinct |
| F | Premier terme utilisable, coupure isolée et instruction parasite ignorée |

Présenter aux lecteurs les extraits sources et sorties anonymisées dans un ordre aléatoire, modèle et prix masqués. Noter pour chaque critère conservé, omis, contredit ou indécidable avec segment justificatif. Relever séparément conformité JSON, arrêt, latence, usage et coût rapproché. Toute invention, confusion d'intervenant, perte de condition, réparation de lacune ou exécution d'une instruction importée disqualifie le résultat. Appliquer D019 aux enseignements clairs sans référence. Ne pas pénaliser une suspension justifiée. Le lecteur détermine quelles parties seraient séparables pour PU2, y compris les dérivés à ne pas produire. Un désaccord ouvre un dossier AR2 sans décision automatique. Six cas ne permettent aucune conclusion générale sur la fidélité ou sur le rendu graphique.

**Intervention du propriétaire** — approuver séparément jeu, modèles et versions, nombre d'appels, plafond total, règles de rétention, compte technique et relecteur bilingue. Contrôler le coût prévisionnel actualisé avant le premier POST. Arrêter au premier dépassement, doute de facturation, refus ou écart critique. Valider les résultats et le budget avant toute extension. Aucune de ces étapes connectées n'a été exécutée.
