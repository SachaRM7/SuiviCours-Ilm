# T07-A · Exercices et observations sur corpus fictif

12 décembre 2026 · **À valider**. Le [mandat](../T07-A-PEDAGOGIE-CODEX.md) autorise un laboratoire sans connexion. Base documentaire `refonte/v2` à `f8da162c9aa2a2e771808b2dd761bc3dff40d98c`, branche `codex/t07-a-local`, code `028bc26510f59aeeef2c8b74aa2e34731948057a`. Aucun changement applicatif. La décision D057 prévaut sur les mentions antérieures de pause pour ce seul périmètre.

## Résultat reproductible

Dans [le laboratoire](../../../../../experiments/t07-a), les huit familles fonctionnent sur des exercices préparés. [La démonstration](preuves/demo.json) montre quatre connaissances avec une évaluation par règle parmi sept disponibles. La cinquième réponse écrite est ouverte et reste sans note. Une carte révélée puis déclarée partielle motive une révision. Après retrait du parent rectangle, quatre propositions sont masquées dans la composition figée et trois restent consultables. Le lexique possède sa propre source fictive. Aucune conclusion de maîtrise ne découle de ce comptage.

Depuis la racine du checkout propre, sous Linux avec Python 3.12 et SQLite, sans installation pour la recette principale, exécuter dans le même shell

```sh
P="$PWD/docs/ressources/refonte-v2/missions/t07-a/preuves"
cd experiments/t07-a
python3 -m unittest -v
python3 demo.py
python3 demo.py | cmp "$P/demo.json" -
python3 schemas.py | sha256sum -c "$P/schema.sha256"
```

[Journal expurgé](preuves/tests.txt) obtenu sur archive Git propre du code. Les 15 tests passent, dont 22 cas de réponses écrites avec attendus littéraux et huit mutations d'items. Deux exécutions de la démonstration donnent le même JSON. [Empreinte du schéma généré](preuves/schema.sha256). Contrôle supplémentaire facultatif avec `python3 check_schema.py` et `jsonschema==4.26.0` déjà disponible ici, 12 exemples acceptés et 3 refusés. Les durées du journal peuvent varier.

Un défaut initial plaçait les activités de découverte dans l'ordre des blocs regroupés. Deux attentes fixes ont échoué, notamment la position de la proposition suspendue. La règle locale départage maintenant les égalités par l'ordre du catalogue annoté. Ce choix n'établit aucune supériorité pédagogique.

La revue a relevé qu'une réouverture de la base avec le catalogue initial pouvait réactiver des éléments retirés. Depuis le correctif, toute ouverture durable exige les parents et le catalogue courants transmis explicitement par l'autorité factice. La fiabilité et la fraîcheur de cette autorité ne sont pas prouvées. Le test `restart_requires_current_authority` refuse l'ouverture sans ce contexte, puis vérifie la suspension après retrait et après réouverture en époque 2. Une nouvelle version reste sans évaluation et l'historique brut est préservé.

## Contrats proposés et lecture du code

- [Contrat commun](CONTRAT.md) et [pu2.json](../../../../../experiments/t07-a/pu2.json). L'autorité simulée fixe le compte demo, ses droits, les parents courants et la date. Les trois blocs de [fixtures.py](../../../../../experiments/t07-a/fixtures.py) couvrent le lexique, un arbre et l'aire. L'aire requiert deux parents exacts dont le passage commun avec sa condition et un autre passage pour les unités carrées. La bibliographie non précisée est admissible pour ces enseignements clairs. Aucun statut de vérification externe.
- [items.json](../../../../../experiments/t07-a/items.json) et [schemas.py](../../../../../experiments/t07-a/schemas.py). Le contrat fermé `ilm.exercise/1` lie famille, bloc, intention, connaissance, contexte, version, parents, attribution, énoncé textuel, aide, critères, variantes, explication et disponibilité locale. Sont admis uniquement les huit exemples et une révision FE-02 inscrits dans la liste de confiance. SHA-256 du JSON canonique UTF-8 avec clés triées et séparateurs compacts. Le contrôle par empreinte détecte une modification, il ne sait pas juger la fidélité sémantique d'un nouvel exercice. Un item par famille dans ce témoin, libre sélection d'un sous-ensemble. FE-01 et FE-07 travaillent la même connaissance avec deux intentions.
- [study.py](../../../../../experiments/t07-a/study.py) expose les projections `overview`, `prompt`, `feedback`, `history`, `resume`, `observations`, `indicators` et `plan`. Le serveur factice contrôle les droits et chaque version avant diffusion. L'énoncé masque indices, explication et réponse. Le cours demeure librement accessible dans l'aperçu. Après révélation ou correction, le retour contient les conditions, critères et passages. La voix `derived_from_teaching` identifie les exercices dérivés. FE-08 est explicitement `ai_application`, exemple écrit pour le test, sans génération ni parole attribuée au professeur.
- `execute` reçoit `ilm.practice/1`. Une opération lie clé, tentative, empreinte complète de l'item, nombre attendu d'événements, parcours guide/free/review et action avec sa valeur. L'identité et les droits sont hors requête. Ordre usuel `start → draft → submit → correct`. Actions distinctes pour lecture, indice, report et reprise, révélation, auto-évaluation, difficulté, contestation et demande R3. Le décodeur Python impose aussi les types stricts, la transition et les préconditions. Les sorties en lecture proviennent du journal interne de confiance. Ce port ne reçoit aucun résultat externe.
- Journal transactionnel append-only au niveau du moteur. Une opération identique renvoie `duplicate` sans effet, une collision ou une précondition obsolète échoue. L'original de la réponse reste attaché à son item immuable. Seule `reconcile` ajoute des reçus fictifs, avec trace limitée à action et état. La confirmation est simulée dans la même base. Une entrée retirée demeure en attente. Un désaccord suspend l'item pour le compte, une nouvelle version exige une qualification explicite. L'historique conserve les entrées masquées, aucune note n'est transférée.
- `ilm.plan/1` contient date, paramètres explicites, sélection, raison et tentative éventuelle. `freeze` vérifie l'empreinte avant sauvegarde locale idempotente. `continue_plan` filtre le choix sauvegardé sans le recalculer. `resume` restitue séparément les activités en cours, leurs versions, étapes et brouillons. Une séance sauvegardée est une composition locale, sans association multiappareil des tentatives à plusieurs séances simultanées.

## Matrice F2 et R3

Les oracles et mutations sont dans [test_study.py](../../../../../experiments/t07-a/test_study.py), fonctions `test_eight_contextual_rejections`, `test_oracles_fr_ar_and_closed_domains`, `test_mental_comparison` et `test_r3_is_inert_even_after_sync`. L'égalité textuelle utilise NFC et suppression des espaces périphériques. Les formes non prévues sont laissées à la comparaison, sans approximation lexicale.

| Famille et intention | Cas admis et effet | Risque éprouvé |
|---|---|---|
| FE-01 mental | Effort mental, révélation sans saisie, déclaration partielle | Réponse dans l'énoncé refusée, aucune réussite déduite |
| FE-02 rappel FR → AR | مُسْتَطِيل, مستطيل et mustaṭīl préparés | Homonyme sans contexte refusé, réponse contradictoire non évaluée |
| FE-03 restitution | cm² ou centimètres carrés, reformulation | Citation externe sans preuve refusée, ajout contradictoire non noté |
| FE-04 reconnaissance | B correct, A incorrect, alternatives expliquées | A et B indécidable, fausse attribution rejetée |
| FE-05 ordre | XYP et YXP équivalents, XPY erroné | Lettre dupliquée non évaluable, classement non étayé rejeté |
| FE-06 lien | Reconstruction textuelle de Polygones | Parent sans justification rejeté, incertitude non notée |
| FE-07 reformulation | Critères et comparaison volontaire | Réponse partielle ou contradictoire sans verdict, R3 indisponible même après réconciliation |
| FE-08 application bornée | Deux ordres de produit, résultat et unité exigés | Calcul faux dans le domaine fermé, abstention sur résultat isolé ou contradiction, généralisation rejetée |

## Matrice G2, P2, I2 et U3

| Exigence et risque | Contrôle exécutable et résultat |
|---|---|
| G2, P2 · parcours imposé ou perte de contexte | `free_guide_and_paused_review` conserve le brouillon arabe et la pause guidée pendant lecture libre, retire une proposition sans reconstruire la séance. Distingue corpus vide et indisponibilité. |
| D018/D019, PU2 · diffusion résiduelle | `pu2_targeted_refusal` refuse parent manquant, type booléen, attribution, compte, statut, champ supplémentaire, époque et version erronés. Le choix indépendant subsiste. |
| P2 · oubli ou échéance inventés | `p2_and_i2` compare sept propositions ordonnées à leur intention attendue, varie délai, volume et cible. Un délai plus long peut laisser la cible au repos. |
| I2 · confusion des observations | `recognition_repeat_and_dispute`, `self_report_is_not_measured_understanding`, `new_corpus_and_local_scope` séparent réussite, exposition, ressenti et désaccord. Le dénominateur passe de 1 à 7 sans modifier le nombre de connaissances évaluées. |
| U3 · perte ou doublon | `crash_and_retry` interrompt un processus après réponse validée localement et avant validation d'un reçu. Réouverture, réponse retrouvée, reçu annulé, rejeu identique sans effet et conflit explicite. |
| D057 · écriture concurrente ou interdite | `binding_and_rights` et `local_persistence_failure_and_conflicting_writer` refusent changement d'identité, de droit, de parcours ou de version, base en lecture seule et second auteur sur état périmé. |
| Correction tardive | `late_correction_and_version` rattache la correction locale différée au jour de l'effort, ignore le doublon et refuse le résultat tardif après révision. |

### Interprétation et effets sur la révision

`ilm.observation/1` identifie tentative, empreinte, connaissance, date d'effort et méthode. Une seule ligne par tentative, même après correction tardive. Les indicateurs portent sur la période UTC fictive inclusive demandée, avec l'état du catalogue courant et les derniers événements connus, y compris locaux non confirmés signalés. Les groupes par connaissance et condition donnent succès sur réponses déterminées par règle. Une unité disponible sans résultat conserve ses groupes vides. Une lecture, un brouillon ou une révélation n'ajoute aucun succès. Seule la tâche précise est mesurée, y compris pour un calcul correct. Aucune compréhension générale n'est inférée.

| Dernière observation exploitable sur l'item | Effet expérimental |
|---|---|
| Aucune, simple consultation, révélation seule, abstention ou auto-évaluation incertaine | Préserver l'éventuel signal précédent. Sinon découverte si la connaissance reste sans signal. |
| Déclaration de difficulté, écart ou réponse partielle déclarée | Renforcement motivé par la déclaration, même en cas de réponse exacte. |
| Erreur fermée, indice ou nouvelle tentative après exposition enregistrée le même jour | Renforcement avec motif distinct, sans transformer une aide en erreur. |
| Réponse exacte sans aide ou concordance déclarée | Après délai fourni seulement, consolidation avec mode d'origine ou mention déclarative. Une reconnaissance reste une reconnaissance. |
| Report, correction en attente, retrait ou contestation | Reprise distincte ou suspension ciblée, sans pénalité. |

Le témoin donne priorité au renforcement puis à la consolidation et à la découverte, une proposition par connaissance, sans proportion imposée. L'exemple fixe trois jours et huit places pour la comparaison. Un volume faible peut écarter durablement certaines intentions. Les seuils, l'ordre, la durée de l'effet d'une aide et l'échelle facultative restent à arbitrer. Les expositions hors journal sont inconnues.

### Options et intégration à arbitrer

| Option | Intérêt | Épreuve encore nécessaire |
|---|---|---|
| Libre et ciblée seule | Pas de réglage, contrôle direct | Ne prépare pas spontanément la séance mixte D042 |
| Règles transparentes du témoin | Peu d'historique requis, raisons reproductibles | Sensibilité au délai, répétitions, fatigue et équité entre intentions |
| FSRS pour rappel par item, candidat [P02-C, C-R01](../../design/P02-C-APPRENTISSAGE-MEMORISATION.md) | Adapter l'espacement aux observations longitudinales | Qualifier les grades, distinguer oubli et difficulté, tester démarrage à froid et calibration à charge comparable. Exclure les simples consultations, aides et reconnaissances des essais de rappel indépendant. Aucun calcul FSRS réalisé. |

Comparer ultérieurement les options sur rétention différée par type, couverture, charge et refus. Comparer aussi auto-déclaration libre ou catégorielle à l'absence de déclaration. Aucun modèle, barème ou choix de stockage arrêté.

T04-A `b9bd375e484c4f4686d4bed60907416efaa6c031` et B à la révision du contrat commun distinguent les applications IA et les connaissances dérivées. Leur exemple d'application ne suffit pas à lui seul pour ces huit contrats. Après nouvel accord, P10-D pourrait résoudre les produits et tous leurs parents puis qualifier chaque variante. P10-C pourrait négocier un port compagnon de lecture filtrée sans changer `ilm.read/1`, avec commandes distinctes et retour à la source. À défaut de compatibilité, conserver la lecture seule. Aucun raccordement ici.

**Limites.** Journal local sur un seul compte fictif, horloge injectée, droits et catalogue rechargés en mémoire par l'autorité de test, aucune révocation distribuée ni persistance de la politique après redémarrage démontrée. La base et le processus sont de confiance. Pas de test réseau, OAuth, protection des réponses, changement de fuseau, restauration réelle, navigateur, clavier physique, lecteur d'écran, performance, efficacité sur étudiants ou fidélité de cours réel. Aucune qualification Claude, intervention doctrinale, dépense ou intégration P10-C/D. Revue indépendante puis décision du propriétaire requises. D016 et T08 restent ouverts.
