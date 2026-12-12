# P05 — Maquettes haute fidélité ATLAS

12 décembre 2026. **P05 validé comme référence de conception sur ED2 (D054, 12 décembre 2026).** D052 choisit ATLAS ; [P04-C référence de travail](P04-C-ATLAS.md), [P03-F.4 validé](P03-F4-CONSOLIDATION.md), [catalogue IF2](P03-F4-CATALOGUE-IF2.md), [états](P03-F4-ETATS-RECETTE.md), [matrice CR2](P03-F4-MATRICE-RECETTE.md), [méthode](../04-DESIGN-UX.md). Ce plan ne choisit pas les layouts finaux et n'autorise aucun code applicatif, achat, accès privé ou déploiement. Palette et échelle v0.1 candidates à éprouver, P07 après maquettes.

## Organisation proposée des lots (sans multiplier les validations théoriques)

| Lot | Périmètre primaire | Livrable attendu |
|---|---|---|
| P05-A | SF-01/04/05/08/16–18/28–29 : accueil, sommaire S1, lecteur FR/AR L1/A1, exercice/feedback R3, contrôle et arbitrage, iPhone + ordinateur | Première série haute fidélité Atlas et déclinaisons, avec comparaison aux intentions et anomalies ; choix de composition, intensité de motif et contraste à éprouver. |
| P05-B | SF-02–03/06–07/09–10 : bibliothèque, module, original/versions, visuels, recherche et lexique | Maquettes des surfaces et détails, états, variantes et retour NT2. |
| P05-C | SF-11–15/19–21 : Carnet, favoris, K3, N3, guidage, bilan, progression/historique ; compléments FE-01–08 et P2/R3 | Tous formats utiles et cas positifs/négatifs, pas de faux acquis ni aide involontaire. |
| P05-D | SF-22–27 : téléchargements, continuité, exports, sauvegarde, menu/compte/accès ; compléments contrôle SF-28–29 | États local/partiel/ancien/échec/conflit/droits, confirmations sensibles et retour ; pas d'activation réelle. |
| P05-E | Revue transversale et consolidation IF2/CR2 sur SF-01–29 | Matrice surface × états/variantes/appareils, cohérence, écarts, corrections et validation du propriétaire avant P06/P07 selon roadmap. |

Chaque surface reste couverte même si plusieurs états partagent un composant. 126 états numérotés et autres états qualitatifs : relier aux maquettes ou non-applicabilité justifiée, sans déduire le nombre de maquettes des 29 surfaces. Les lots sont une organisation de production réversible, pas une nouvelle priorisation de livraison ni une restriction du périmètre.

## Premier jeu P05-A

Même données fictives P04-A, contexte « Méthodologie d'étude », « Définir et distinguer les notions ». Aucune citation religieuse, identité ou preuve fictivement vérifiée. Largeurs de référence : 390 CSS px mobile, reflow 320 ; ordinateur 1440 CSS px comme candidat de comparaison, adaptation aux autres dimensions. Ne pas confondre dimension de planche et viewport. Contrats et critères :

- SF-01 H2 : reprise visible, autre intention stable, nouveauté admissible et coexistence avec exception, corpus vide/offline ; cinq destinations M1-R, recherche distincte. SF-04 : libre consultation, guidage volontaire, original/version et complément différé PU2 ; états futurs/partiels.
- SF-05/08 : texte prioritaire FR/AR long, outils fermés/ouverts, détail A1 et retour exact, source non précisée/non retrouvée vs ambiguïté réelle, ancien/version et absence ; ordinateur colonne lisible et détail à la demande, pas de panneau obligatoire.
- SF-16–18 : recommandation P2 explicable, rappel indépendant sans indice avant demande, aide/révélation, feedback déterministe/auto-évaluation/assistance volontaire, réponse partielle/non évaluable, erreur/hors ligne et reprise, alternatives FR/AR. Tester les variantes des huit FE en P05-C.
- SF-28/29 : contrôle depuis menu, état réel, complément différé sans action, exception AR2 distincte, dossier/preuve/choix/revalidation, report, retour ; coût estimé/réel/inconnu, permission et pause/reprise à la demande. Aucune action effective.

Pour chaque maquette : identifiant SF/état/PC/PD/PE/FT/RC applicable, intention, dimensions, données fictives, variante, entrée/retour, limite, preuve visuelle et corrections. Comparer style Atlas aux références P04-C et alternatives de composition lorsqu'un choix structurel subsiste. Contrôler FR/AR/bidi, textes longs, contraste et états focus, lecture zoom, gestes non exclusifs et reduced-motion. Les tests de prototype et mesures physiques restent P09/P12, pas revendiqués sur une image statique. Aucune palette, police, logo, nombre final de maquettes, technologie ou motion finale décidés à ce stade. Ne pas engager P10. P05-A cadré, rendu haute fidélité à produire et à revoir.

## D053 — transfert de réalisation à Codex

12 décembre 2026 : le propriétaire confie la réalisation P05–P09 à Codex. [Mandat maître ATLAS](../missions/P05-P09-ATLAS-DESIGN-CODEX.md), applicable à P05 et aux phases suivantes dans un environnement isolé. P05-A reste cadré, aucun rendu haute fidélité produit à la date du mandat. Les lots, critères de couverture, portes de validation et limites ci-dessus restent applicables. ChatGPT assure le pilotage et la revue indépendante ; ne pas considérer le transfert comme une validation des maquettes ni une autorisation d'intégration P10.

## Première édition reçue — revue indépendante

12 décembre 2026 : [livraison Codex](https://github.com/SachaRM7/SuiviCours-Ilm/blob/3bfe4fb12176af62ce49fa3ecf5d090899adf7af/docs/ressources/refonte-v2/design/p05/README.md) à `3bfe4fb12176af62ce49fa3ecf5d090899adf7af` sur `codex/atlas-design`, base `9a52c59dd9aa4a6a6c2bedbc4e1f84f43462afad`. Première proposition P05-A–D et laboratoire de maquettes livrés, P05-E ouvert. [Revue indépendante ciblée](P05-E-REVUE-INDEPENDANTE-ED1.md) : 21 captures examinées, fichiers et décomptes contrôlés, aucune réexécution indépendante. Conserver ATLAS, recommander une édition 2 ciblée sur ergonomie mobile, sous-vues, états métier, continuité et contrôles de rendu. Aucun choix majeur supplémentaire acté, P05 non validé, portes P06/P07 et P10 maintenues. D-T-PAUSE maintenue.

## Deuxième édition reçue — revue indépendante

12 décembre 2026 : [Deuxième édition P05-E](https://github.com/SachaRM7/SuiviCours-Ilm/blob/330d9de914a9bf9f526dc9dcbfa85dfcd72e411a/docs/ressources/refonte-v2/design/p05/ed2/README.md) reçue (`330d9de`, `codex/atlas-p05-e2`) ; [revue indépendante ED2](design/P05-E-REVUE-INDEPENDANTE-ED2.md) favorable à une validation de conception limitée, accord explicite du propriétaire attendu ; réserves tracées P06–P09/P12 et lots techniques en pause. ED1 préservée ; proposition ED2 référence principale et ED1 pour les vues non remplacées, index actif à maintenir. Ne pas solliciter de troisième édition générale ; les limites de conception/recette restent tracées et doivent être levées aux jalons appropriés. P05 ouvert jusqu'à accord du propriétaire. Aucun changement de DA, accès réel, P10 ou reprise technique autorisé.

## Validation P05 et transmission P06–P09

12 décembre 2026 : le propriétaire valide explicitement P05 sur la base de la deuxième édition ATLAS (D054). [Référence validée et reports](P05-REFERENCE-VALIDEE.md), [mandat de continuation](../missions/P06-P09-ATLAS-CONTINUATION-CODEX.md). Les états précédents du plan documentent la progression historique. P06 est autorisé ; P07–P09 suivent les dépendances et validations du mandat D053. Pas de nouvelle édition générale P05 ; approfondissements ciblés, index de référence active et preuves aux jalons appropriés. Aucune réalisation P06–P09 constatée ici ; aucun P10, accès réel ou reprise technique autorisé.

## Suivi J0067 · branche de conception

Les indications de lancement ci-dessus décrivent l’état au mandat. [Livraison P06 à P09, démonstrations et recette](atlas/README.md) soumise au propriétaire après reprise de 330d9de. La référence ED2 reste validée. Les propositions ultérieures attendent leur revue. Aucun passage à P10.
