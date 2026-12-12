# T08 local · résultats et concordance P10-A

Sources de contrôle · [IF2](../../design/P03-F4-CATALOGUE-IF2.md) · [états](../../design/P03-F4-ETATS-RECETTE.md) · [CR2](../../design/P03-F4-MATRICE-RECETTE.md) · [pipeline](../../03-PIPELINE.md) · [D016](../../06-DECISIONS.md). Les lignes suivantes indiquent les recoupements réellement exercés, sans modifier les statuts historiques P03. Un identifiant mentionné ne signifie pas que son contrat entier est recetté.

| Surfaces et états concernés | Parcours et contrôles | Exécution locale et limite |
|---|---|---|
| SF-01 · HC-01/02/05/06 | PC-01/02/05, PD-09, PE-13, FT-01, RC-01/02 | Reprise H2 partie 3, titre long, prochaine séance déplacée et raccourcis. Date et raison de suggestion fictives. Aucun ordonnanceur, calcul P2 ou envoi NO2 |
| SF-02/03/04 · HC-02/05, CT-03 | PC-03/04/18, PE-12, FT-02/03, RC-01/02/08 | Deux filtres, module, séance, texte, synthèse et fiche, retour au module et index. Liste historique et rayons incomplets |
| SF-04/05/08 · CPUB-01/05/09/10 | PC-04/05/06/09, PE-09/10/12/20, FT-04/13, RC-02/03/08/09 | Extrait autonome, sommaire limité, recherche arabe, origine et attribution, A1 mobile et volet large. Contrôle de projection sur états fournis. Aucune preuve documentaire externe ou recherche globale |
| SF-05 et accès SF-06 · HC-12, CPUB-11 | PC-05/06, PE-16, FT-10, RC-03/06 | Lecture v1 préservée avec mention v2, refus des dérivés indisponibles. Pas de comparaison d'originaux, ouverture froide ou résolution multiappareil |
| SF-16/17/18/19 · CF-01/02/04/07, RV-06, PR-04 | PD-03/07/09/10/11/15, FT-03/07, RC-05 | FE-01, aide persistante dans la session, révélation, lecture imbriquée, auto-évaluation ou passage, bilan, retour sans double comptage. Pas de dossier de progression, correction distante, guidage ou autre famille |
| SF-01/02 et refus · HC-08/11, CPUB-10 | PC-01, PD-15, FT-10, RC-06/08 | Vide, attente, panne, refus et suspension. Aucun accès aux outils de lecture protégés depuis ces entrées. Pas de contrôle serveur, de conservation locale ou d'authentification réelle |
| SF-10/11/27/28 · CT-12 | PC-17, PE-18/19, FT-03/12, RC-04/08 | Navigation vers Vocabulaire et Carnet, menu et fermeture. Indisponibilité explicite du lexique complet, des écritures personnelles et de la supervision. Aucune opération simulée présentée comme effective |
| Transversal · M1-R, NT2 | FT-01/02/03/04/07/13, RC-09 | Piles indépendantes, focus clavier et historique, geste court/long à la souris, rotation par dimensions, arrêt du mouvement. Pas de VoiceOver ni d'iPhone physique |
| Hors UI · IM2, GP-10, CPUB-07/09/10 | PE-03/04/06/08/10/11/12/15/16/19, RC-08 | [Rejeu B](CHAINE-B.md) indépendant, refus et reprise. Aucun échange avec le paquet React, aucune action AR2 engageante |

**Non exercés comme parcours complets** — SF-06/07/09–15/20–29, notamment K2/K3/N3, O3/U3/E2, exports et restauration RC-07, PC-07/08/10–16, PD-01/02/04–06/08/12–14, FT-05/06/08/09/11, les autres PE et les variantes hors tableau. Les résumés d'état ne remplacent pas les contrats. Le chargement, l'erreur et le refus sont des scénarios séparés. Pas de mesure de performance sur appareil, d'audit complet d'accessibilité, de test réel du tactile, de production ou d'autonomie.

## Preuves d'exécution

| Vérification | Constat |
|---|---|
| [Build](proofs/build.txt), [tests et empreintes](proofs/tests.txt) | Vite 7.3.6, 49 modules. TypeScript strict et lint V2 sans avertissement. tsc -b racine et npm run lint réussis. 11 tests Node réussis. Build de diffusion V1 non lancé |
| [Chromium 156](proofs/chromium.json), [WebKit 27.2](proofs/webkit.json) | 82 vues par moteur, 35 et 34 contrôles de parcours réussis. Aucun débordement horizontal de page, identifiant DOM en double ou cible active mesurée sous 44 px dans ces vues. Tolérance de mesure 0,05 px. Retour à 222 px et focus term sur les deux moteurs |
| Réseau de l'application | Interception de toutes les requêtes des contextes de test et refus hors origine 127.0.0.1:4178, service workers bloqués, contrôle WebSocket et erreurs console. Listes de chemins locales dans chaque JSON, erreurs et tentatives externes vides. CSP connect-src 'none'. Aucun appel réel observé. Ce contrôle ne mesure pas tout le trafic système |
| [Comparaison](Comparaisons.pdf), [70 paires et SHA-256](proofs/comparison.json) | 10 vues par largeur en Chromium à 320×568, 390×844, 430×932, 844×390, 1024/1280/1440×930. Une vue agrandie par largeur et cinq états à 390 en supplément. Même navigateur, dimensions, polices chargées et mouvement réduit pour chaque témoin. Ordre des empreintes ATLAS puis V2. bbox donne le rectangle des différences et meanRGB l'écart absolu moyen sur 255 par canal. Aucun score de conformité |
| Zoom et mouvement | 30 px mesurés après réglage sur les deux moteurs. Zoom visuel Chromium 200 % par CDP, distinct du reflow à 320 CSS px et du zoom de texte système. Animation M02 active puis arrêt dynamique sur préférence réduite. Annulation à 22 px et retour à 110 px sur la poignée A1 à 390. Pas de qualification physique des courbes et de la fluidité |

**Corrections recontrôlées** · [Échecs et mesures intermédiaires](proofs/before.json). Le filtre A + Méthode sélectionne module-0 et module-5. L'assertion vérifie désormais les deux identités. Le contrôle Naskh attend la police réellement chargée et vérifie direction et langue. Le témoin reçoit les mêmes dimensions que l'application. L'ajustement optique mobile de 0,93 réduisait le choix explicite de 30 à 27,9 px. Il est limité à la valeur par défaut. La règle ATLAS de 795 px avait été filtrée à cause d'une exclusion SF-28 dans :not(). Elle est conservée et testée. À 1280, l'écart moyen rouge sur le rappel passe de 8,133 à 0,0031. Les différences de contenu restantes portent notamment sur le schéma et l'historique indisponibles, les occurrences de démonstration et la liste réduite des séances. Les chevrons, le masque du signe et certaines espaces typographiques diffèrent aussi. Les 16 planches sont une sélection, pas une recette P11.

## Intégrité · distinguer signature et correctif

[Sortie ciblée](proofs/legacy.txt) · [recette source](../../audit/P01-A1-RECETTE.md) · [tests V2](../../../../../v2/tests). Sur émulateurs locaux exclusivement, reprise des scripts de recette contrôlés par empreinte. V1 extraite en répertoire temporaire, UID fictif dans les règles temporaires, projet demo-ilm-audit. Aucun changement de règles du dépôt.

| Invariant | Résultat et statut |
|---|---|
| A-13 | Deux retours m-audit-40 et compteur 43 puis 42 malgré deux documents. Défaut historique reproduit |
| A-14 | Écrasement de v3, recréation de v1/v2 et tête sans historique après interruption. Défaut historique reproduit |
| A-13/14 · essai positif séparé | [atomic.mjs](../../../../../v2/tests/atomic.mjs) utilise des écritures REST conditionnelles sous identité administrateur de l'émulateur. Une création concurrente gagnante, une mise à jour gagnante, ancienne version conservée, précondition périmée rejetée sans v3 résiduelle. Aucun correctif V1 ou test de règles d'autorisation déduit |
| A-16 | Un objet après upload interrompu sans partie et une partie pointant vers un objet supprimé. Défauts reproduits. Pas de réconciliateur de production |
| A-17/23/24/25 | Quatre contrats T01-A rejoués, ZIP incomplet, double livraison, tardif et brouillon, indivisibilité et restauration. Le fichier d'intégrité historique correspond octet pour octet à T01-A |
| A-21/22 | Tests de refus sur voix, statut, provenance, source, versions, parents, absence de contexte. B vérifie aussi la troncature et l'enveloppe. Pas de correction du parseur historique ni de qualification T05 |
| A-23/24/25 · B | Coûts inconnus, concurrence, plafonds, retrait des droits, effets tardifs et reprise testés dans le harnais figé. Aucune facturation |
| A-27 | Oracle T08 sur disque, échec certain au deuxième segment fictif, reprise limitée et substitution refusée. Aucune conversion audio, diarisation, interruption de processus audio ou garantie de facturation |

D016 reste ouvert dans son intégralité. Ces résultats n'autorisent ni écriture réelle, ni transfert de données, ni migration.

## Recette reproductible

Clonage complet avec les objets des branches de conception et d'expérimentation. Depuis la racine, [construire et lancer la V2](README.md) dans un premier terminal. Dans un second, préparer hors dépôt des dépendances publiques isolées, disponibles en cache. Playwright 1.66.0 avec WebKit et ses bibliothèques, Chromium /usr/bin/chromium, Python 3.12.14 avec reportlab 4.4.9, Pillow 13.0.0, fonttools 4.61.1 et brotli 1.2.1. Pour les seuls émulateurs, Java 21, firebase-tools 14.27.0 et playwright-core 1.66.0, caches Firestore 1.19.8 et Storage rules 1.1.3. Suivre la préparation publique de P01-A.1 sans compte. TOOLS et T01_TOOLS désignent deux dossiers d'outillage séparés contenant node_modules.

```bash
set -e
node_modules/.bin/tsc -b
npm run lint
npm --prefix v2 test
node v2/tools/atlas.mjs
git diff --exit-code -- v2/src/atlas
export NODE_PATH="$TOOLS/node_modules"
shots=$(mktemp -d)
P10_SHOTS="$shots" node v2/tests/browser.cjs chromium
node v2/tests/browser.cjs webkit
python3 v2/tools/compare.py "$shots"
T01_TOOLS="$T01_TOOLS" bash v2/tools/legacy.sh
```

[Commandes B](CHAINE-B.md) séparées. La recette navigateur réécrit ses deux JSON et le comparateur reproduit le PDF, les métriques et huit PNG sur la branche de travail. Utiliser une copie jetable pour préserver les témoins publiés. Le script legacy attend les ports libres définis par P01-A.1, vérifie le document source et les fichiers V1, extrait le code de base 6b83154 et les contrats e3f1bb7, puis compare le résultat d'intégrité. Les journaux d'outillage bruts et bases temporaires ne sont pas publiés. [legacy.txt](proofs/legacy.txt) conserve les assertions et signatures utiles. L'installation des outils et les dépendances système sont distinctes du trafic applicatif contrôlé.
