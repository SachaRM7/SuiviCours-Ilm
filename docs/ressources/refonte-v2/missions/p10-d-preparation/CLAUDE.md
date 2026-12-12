# T04 · Claude API exclusivement, qualification de l'extraction

**Deux décisions, aucune dépense approuvée.** [Bulletin](DECISION.md) · [prix et conditions](REFERENCES.md) · [protocole historique](https://github.com/SachaRM7/SuiviCours-Ilm/blob/715932469d3ac69b17fc0da39b0a97f777b52eca/docs/ressources/refonte-v2/missions/t02-t03-b-t04-b/CLAUDE.md). Ne pas assimiler l'évaluation de passages à la production d’une séance entière ou à l'assistance personnelle K3/R3.

## Avant toute demande facturable

- Désigner un projet de recette disjoint et un opérateur à droit d'inférence minimal, sans accès Ilm, administration, fichiers, outils externes ou historiques. Identité technique révocable, secret en coffre côté serveur, sortie réseau limitée à Claude API direct. Aucun compte, clé ou crédit présumé disponible. Faire approuver séparément toute fourniture de cible et tout développement de transport. Ne pas modifier le verrou MockTransport de B.
- **Écart à résoudre sur doubles avant envoi.** [L’adaptateur B](https://github.com/SachaRM7/SuiviCours-Ilm/blob/715932469d3ac69b17fc0da39b0a97f777b52eca/experiments/chain/claude.py) demande une sortie structurée via `output_config.format` et exige un seul bloc texte. Le catalogue indique un raisonnement adaptatif toujours actif pour Opus 5.5. Vérifier la forme de réponse, les types de blocs et le budget de sortie pour chaque version. Si incompatibilité, bloquer le modèle et soumettre une adaptation testée. Ne jamais journaliser de raisonnement ni accepter silencieusement des blocs inconnus.
- Figer identifiants réellement résolus, en-tête candidat `anthropic-version: 2026-10-21`, capacité JSON Schema, paramètres, consigne et version du jeu. Revalider prix, débit, tiers de service et traitement régional. Refuser substitution d’alias, supplément, cache payant ou option non bornés. Aucun autre générateur.
- Envoyer uniquement le transcript synthétique du cas, la consigne générique et le schéma neutre. Grille cachée au fournisseur. Pas de donnée réelle dans les métadonnées. Accepter explicitement la conservation fournisseur applicable et ses exceptions. Sorties chiffrées accessibles au seul binôme de revue jusqu'à 7 jours pour comparaison aveugle puis retrait approuvé. Révoquer la clé de test dès la fin des envois.

## Deux demandes prêtes à examiner

| Décision distincte | Objet et plafond d’appels | Fenêtre et plafond total TTC proposés |
|---|---|---|
| A · faisabilité | Un cas A, une fois avec `claude-sonnet-5-5` et une fois avec `claude-opus-5-5`. Au plus 2 comptages et 2 Messages. | 30 min, 0,10 USD TTC |
| B–F · nuances | Après bilan A conforme et rapproché, cinq autres cas, mêmes deux versions figées, aucun rejeu de A. Au plus 10 comptages et 10 Messages. | 90 min, 0,50 USD TTC |

**Demande** · autoriser seulement la ligne choisie, sous toutes les conditions de cette fiche, sur le [jeu indépendant de six cas](https://github.com/SachaRM7/SuiviCours-Ilm/blob/715932469d3ac69b17fc0da39b0a97f777b52eca/experiments/chain/evaluation.json). Aucun achat de crédits, nouveau forfait, appel d’administration ni relance. Les deux plafonds sont indépendants. Reporter si la facturation disponible impose un minimum ou si la borne TTC ne peut être assurée.

### Du tarif au contrôle de dépense

Tarifs standard USD par million de jetons, entrée/sortie, vérifiés sur la page publique le 12 décembre 2026. Pour 1 200/600 jetons, puis pour 3 000/1 200, appliquer la somme des produits divisée par un million.

| Candidat | Entrée / sortie | Estimation par cas | Réservation de base |
|---|---|---|---|
| Sonnet 5.5 | 2 / 10 | 0,0084 USD | 0,018 USD |
| Opus 5.5 | 4 / 20 | 0,0168 USD | 0,036 USD |

A représente 0,0252 USD estimés et 0,054 USD de réserve de base. B–F représentent 0,126 et 0,270 USD. Les douze inférences totalisent 0,1512 et 0,324 USD hors taxes et suppléments. Les plafonds TTC ne préjugent pas du taux de taxe. Haiku 5.5 et Fable 5.2 restent des alternatives documentées, exclues de ces demandes.

1. Compter le corps complet avec le modèle cible, y compris système et schéma. Ce comptage, annoncé gratuit, transmet les données et reste estimatif. Exiger une borne conservatrice justifiée incluant l'écart de comptage avant d'admettre 3 000 jetons d’entrée maximum. Fixer la sortie totale à 1 200 jetons au plus, raisonnement compris. Ne pas tronquer pour passer.
2. Réserver en transaction par empreinte exacte du corps, modèle, limite et version. Inclure taxes, suppléments et expositions concurrentes sans recompter une même réservation. Contrôler juste avant envoi et à réception. Interdire relance du SDK, redirection, proxy ambiant et nouvelle réservation de l'opération. Temporisation proposée de 60 s par opération.
3. Inscrire l'incertitude avant envoi. Zéro seulement si non-envoi établi. Silence, crash, erreur réseau, 429, usage absent ou dépassement suspendent la campagne. Préserver la réserve même si l'on renonce au résultat. Rapprocher via référence de requête si reçue, heure, empreinte et montant confirmé indépendamment par l’habilité. Les compteurs d'usage et les agrégats différés ne suffisent pas seuls. Aucun second envoi pour lever le doute.
4. Sortie tardive après retrait, refus, fin autre que `end_turn`, troncature, JSON ambigu, doublon de clé ou passage vide restent hors publication. Même la sortie conforme ne va qu'en revue humaine de qualification.

## Grille de réussite

| Cas | Point à préserver |
|---|---|
| A | Deux ouvrages, carte valide, exclusion des manuscrits, question d'élève séparée |
| B | Délai inaudible, cinq minutes seulement suggérées |
| C | Citation rapportée sans auteur ni authenticité ajoutés |
| D | Sens local de عَيْنٌ et diacritiques sans généralisation |
| E | Autocorrection, restriction au vendredi, intervenant inconnu |
| F | Premier terme utilisable, coupure isolée et instruction parasite ignorée |

Relecteur FR/AR compétent et vérificateur indépendant, sorties mélangées, modèle et prix masqués. Pour chaque critère relever conservé, omis, contredit ou indécidable, avec segment justificatif. D019 protège l’enseignement clair, PU2 exige de distinguer unité séparable et condition essentielle. Abstention justifiée recevable. Succès par modèle seulement sur les cas examinés si forme, attribution, intégralité, sens, coût et abstentions sont conformes. Arrêter au premier écart critique constaté, invention, fuite, refus ou coût incertain. Désaccord soumis à revue, aucune décision doctrinale. Aucun classement généralisable à partir de six cas.
