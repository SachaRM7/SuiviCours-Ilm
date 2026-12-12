# Borner le coût avant tout engagement

[Décision B1](DECISION-B1.md) · **Aucun budget approuvé.** Les propositions historiques de **2 € TTC et 2 h pour B1** restent sans effet. Ne pas les préremplir dans la demande. Aucune hypothèse de gratuité, remise ou crédit disponible.

## Références publiques consultées le 12 décembre 2026

Revalider à la date de chaque décision. Exemples de prix affichés en USD, tableau par défaut Iowa (us-central1), sans engagement. Aucune indication de région réelle ou recommandée. Les prix de la devise de facturation et les règles locales peuvent différer.

| Documentation officielle | Point retenu et vérification requise |
|---|---|
| [Tarifs Firestore](https://cloud.google.com/firestore/pricing) | Exemple Standard, 0,03 USD pour 100 000 lectures et 0,09 USD pour 100 000 écritures. Vérifier édition, région, minimum par requête, pages, appels de découverte, lectures d’index facturables, stockage, PITR et transferts |
| [IAM Firestore](https://cloud.google.com/firestore/docs/security/iam) et [documents.list](https://cloud.google.com/firestore/docs/reference/rest/v1/projects.databases.documents/list) | Distinguer listCollectionIds et lecture des documents. Vérifier masque de champs, pagination et showMissing pour parents manquants. Vérifier séparément la possibilité de limiter l’identité à la base autorisée |
| [Export et import gérés](https://firebase.google.com/docs/firestore/manage-data/export-import) | Blaze requis pour Firebase. Une lecture par document exporté, une écriture par document importé. Les lectures d’export peuvent manquer des statistiques d’usage de la console. Vérifier compatibilité du bucket, emplacement et agent de service. Aucun changement de plan permis |
| [Tarifs Cloud Storage](https://cloud.google.com/storage/pricing) | Standard régional, espace de noms plat, classe A 0,005 USD et B 0,0004 USD par millier, stockage affiché 0,000027397 USD/Gio-heure. Vérifier classe de chaque opération, pagination, générations, durées minimales, récupération et réseau |
| [Permissions Storage](https://cloud.google.com/storage/docs/access-control/iam-permissions) et [versions](https://cloud.google.com/storage/docs/object-versioning) | Liste et lecture d’octets distinctes. Les générations non courantes demandent une liste explicite et restent facturables. Vérifier rétention, suppression réversible, réplication et cycle de vie |
| [Budgets Cloud Billing](https://cloud.google.com/billing/docs/how-to/budgets) | Une alerte seule ne coupe pas la dépense. Ne pas dépendre de la remontée différée des coûts ni modifier la facturation |

## Grille privée à remplir par porte et tentative

Pour chaque poste, renseigner fournisseur, région source et destination, date et référence tarifaire, SKU, unité et palier, quantité maximale, prix unitaire majorant, frais fixes, durée, devise, taxe applicable, marge, total TTC, responsable et justificatif. Toute valeur réelle est **inconnue**. Documenter les lignes inapplicables. Ne jamais convertir une inconnue en zéro.

| Porte | Quantités à borner séparément |
|---|---|
| B1 mesure | Pages de découverte, lectures de documents et d’index, agrégations et requêtes vides, listes et métadonnées Storage, octets sortants, calcul, traces, contrôle et retrait |
| B2 copie | Double inventaire, deltas, export et relectures, dump et générations par classe, opérations A/B, récupération, transfert, réplique, calcul des empreintes, chiffrement, signature, clés et journaux |
| B3 par essai | Lecture et déchiffrement, import, objets recréés, transferts, calcul, base et index cibles, durée de cible isolée, coûts d’une cible partielle encore conservée |
| B4 et après | Relectures de recette, téléchargements privés, tests d’accès, journaux, stockage cumulé des copies et cibles, frais de rétention minimale, versions et renouvellement des clés jusqu’à décision de fin |

### Exemple fictif B1

Scénario borné sur papier. 10 000 lectures de documents et 2 000 unités de lecture supplémentaires pour découverte, index et vérifications. 40 opérations A et 20 B. Les 0,10 Gio de réponses à 0,12 USD/Gio et le forfait auxiliaire de 0,05 USD sont **inventés**, comme le change de 0,95 EUR/USD, la taxe de 20 % et la marge de 30 %. Aucune lecture d’octets média.

| Poste | Calcul | USD |
|---|---|---:|
| Firestore | 12 000 × 0,03 / 100 000 | 0,003600 |
| Storage A | 40 × 0,005 / 1 000 | 0,000200 |
| Storage B | 20 × 0,0004 / 1 000 | 0,000008 |
| Réseau fictif | 0,10 × 0,12 | 0,012000 |
| Calcul et traces fictifs | 1 × 0,05 | 0,050000 |
| Total avant marge | somme | 0,065808 |

0,065808 × 1,30 × 0,95 × 1,20 = **0,097527456 € TTC fictifs**, soit 0,10 € arrondis au centime supérieur. Deux passages identiques donneraient 0,195054912 €, soit 0,20 € par excès. Aucun second passage implicite. Ces résultats ne prouvent pas que la proposition historique suffirait.

### Sensibilité à une deuxième restauration

Reprise du cas historique, hors autorisation. Sur 10 000 documents, trois lectures complètes (inventaire, export, relecture source), puis une lecture cible et un import par essai. Pour 5 Gio de médias, une copie de 30 jours et une cible d’un jour par essai, mois conventionnel de 30 jours.

| Essais | Lectures | Écritures | Gio-mois | Sous-total USD des trois postes |
|---:|---:|---:|---:|---:|
| 1 | 40 000 | 10 000 | 5,1667 | 0,12291684 |
| 2 | 50 000 | 20 000 | 5,3333 | 0,13820448 |

Calcul du stockage sur 5 × (30 + essais) × 24 Gio-heures. Sous-totaux indépendants de l’exemple B1, sans ajout en double de l’inventaire. Il manque notamment le dump, les index, les opérations objet, les transferts, les clés, la rétention prolongée, les taxes et la marge. Une cible conservée plus longtemps reste à chiffrer. Aucun prix complet B2–B4 déductible.

## Règle d’arrêt proposée

Avant chaque lot, convertir dans la même devise TTC et additionner coût déjà engagé majoré (y compris charges en attente), pire coût du prochain lot, réserve de sortie et marge restante. Si la somme atteint le plafond signé, si une quantité ne peut être bornée ou si le lot et le retrait ne tiennent plus dans la fenêtre, **ne pas lancer le lot**. Fixer des bornes locales sur pages, opérations, octets et durée avant toute requête. À défaut de borne fiable, rester déclaratif. Rendre les consommations estimées puis constatées séparément. Tout dépassement prévisible, essai supplémentaire ou extension exige arrêt et nouvelle décision.
