# Première utilisation d’Ilm V2 · dossier de décision D058

**12 décembre 2026 · À examiner.** Branche `codex/p10-d-preparation-doc`, base et autorisation documentaire [aa60dbd7e32b72d85a0655d66fe8790604a0e26a](https://github.com/SachaRM7/SuiviCours-Ilm/commit/aa60dbd7e32b72d85a0655d66fe8790604a0e26a). Aucun droit d’exécution dans ces documents. **V1 demeure la seule production et le repli pour les vrais cours.**

## Décider dans quel ordre

1. **Voir l’expérience maintenant.** P10-B permet la consultation sur données fictives. P10-C est autorisé pour le parcours d’apprentissage local. Attendre ses preuves de concordance C.0 et de recette C.5 avant de présenter ce parcours comme intégré.
2. **Lire un premier cours personnel.** Retenir en priorité l'étude d'une séance locale fermée, sur un poste du propriétaire, à partir d’une copie déjà détenue légalement, sans compte de production ni accès au dépôt par le lecteur. [Conditions et décisions pilote](PILOTE.md). Il faut d'abord autoriser et éprouver sur données fictives le mode sans persistance, absent des preuves actuelles. Si l'isolation ou l'origine de la copie ne peut être démontrée, rester sur V1.
3. **Automatiser l’arrivée des cours.** Examiner le [mandat P10-D local](MANDAT-LOCAL.md) dès maintenant, le réconcilier avec C livré puis décider de son exécution. Parallèlement, instruire les droits et coûts de chaque service, les paramètres privés B0 et la cible de recette. [Dépendances et jalons](TRAJECTOIRE.md).

Le pilote répond à « puis-je lire un cours dans la V2 ? ». Il ne démontre ni import automatique, ni continuité personnelle, ni bascule. Ne pas attendre la qualification de toutes les recherches bibliographiques pour lire un enseignement clair. Toute affirmation qui dépend d'une preuve externe reste suspendue jusqu'à obtention de cette preuve.

## Bulletins indépendants

| Objet de la décision future | Documents à joindre | Ce que l’accord ne couvre pas |
|---|---|---|
| Réalisation locale après C | [Mandat D et critères](MANDAT-LOCAL.md) | Toute connexion, fusion ou donnée réelle |
| Mode de lecture isolé puis séance privée | [Deux décisions dissociées](PILOTE.md) | Lecture directe V1, inventaire, migration, production |
| T02, Granola | [Préparation des notes et extraction](GRANOLA.md) | Dot, surveillance et transfert |
| T03, MCP Ilm | [Cible, exposition et connexion](MCP.md) | Écriture d'import par Dot |
| T02, Dot | [Lecture, transfert et surveillance](DOT.md) | Fonctionnement permanent |
| T04, Claude API | [Cas A puis B–F](CLAUDE.md) | Génération d’un cours propriétaire |
| T05, Kutub | [Fiche Kutub](KUTUB.md) | Qaf et droits de republication |
| T05, Qaf | [Fiche Qaf](QAF.md) | Kutub et droits de republication |
| Recettes T06 à T09 et convergence | [Matrice et conditions de décision](TRAJECTOIRE.md) | P11, P12 et P13 automatiques |

Chaque ligne renvoie à des demandes dont les plafonds sont **proposés**. Appliquer le [cadre de décision](DECISION.md) à chaque sous-porte séparément. Références, prix et points non établis dans le [registre daté](REFERENCES.md). Aucun choix de fournisseur documentaire, d’algorithme, de technologie définitive ou de plafond acté.

## Statut et vérification documentaire

[Coordination D058](../D058-COORDINATION-CODEX.md) · [mandat reçu](../P10-D-QUALIFICATIONS-PREPARATION-CODEX.md) · [décisions](../../06-DECISIONS.md) · [revue D057](../D057-REVUE-INDEPENDANTE.md) · [plan P10](../../P10-PLAN-INTEGRATION-REPRISE.md). Les mentions antérieures « accords attendus » sont historiques. D058 valide les expériences dans leurs limites. B0 opérationnel reste ouvert. Aucune tête de livraison C n'a été utilisée.

Travail réalisé sur les documents, les contrats et quelques extraits de code en lecture seule. Pas de rejeu des expériences, d’inspection de compte, de recherche de secrets, de lecture de cours, d’essai connecté ni de création d’environnement. Seuls les fichiers de ce dossier sont proposés. Pour examiner la livraison depuis la branche, contrôler le périmètre et les références avec les commandes Git de lecture suivantes.

```sh
git rev-parse HEAD
git diff --name-status aa60dbd7e32b72d85a0655d66fe8790604a0e26a HEAD
git diff --check aa60dbd7e32b72d85a0655d66fe8790604a0e26a HEAD
git ls-remote origin refs/heads/refonte/v2 refs/heads/codex/p10-d-preparation-doc
```

## Feuille d’arbitrage rapide

**Priorité proposée** · examiner P-F si une copie licite existe déjà et si une lecture ponctuelle sur ordinateur répond au besoin. Sinon consacrer cet effort à C puis D. En parallèle, vérifier sur déclarations les conditions d'isolation des services avant de solliciter une lecture. Les décisions suivantes ne sont ni groupées ni acquises.

| Porte | Dépendance minimale spécifique | Maximum proposé, hors contrôles techniques du bulletin |
|---|---|---|
| P-F / P-L | Branche fictive dédiée / revue de la variante et accord privé | 2 jours / 45 min, aucune sortie réseau, 0 € |
| D-local | C accepté, note d'architecture locale et concordance relues | 5 jours, 0 appel externe, 0 € |
| G0 / G1 | Espace isolé si création nécessaire / deux témoins disponibles | 45 min, 2 créations et 2 retraits / 60 min, 42 lectures, 0 € |
| M0 / M1 / M2 | Cible fermée approuvée / sécurité validée / exposition contrôlée réussie | 2 h, 40 requêtes internes / 30 min, 12 sondes / 45 min, 8 statuts, 0 € |
| L / I / S | G1 / L et M2 / I et source de surveillance dédiée | 45 min / 2 h / 30 min, 0 €, détail par outil dans la fiche Dot |
| A / B–F | Transport dédié contrôlé / revue A et coût rapproché | 30 min, 2 Messages et 2 comptages, 0,10 USD / 90 min, 10 Messages et 10 comptages, 0,50 USD |
| K-C, K-S, Q-C, Q-S | Droits du canal, quotas et coût confirmés, un fournisseur à la fois | 45 min et 5 appels par décision, 0 € |
| T08 / T06 / T07 / T09 | Cible de sécurité / C / C / E et services qualifiés | 3 h / 2 h / 3 h à 0 € puis 4 h à 2 USD pour T09 sous réserve du chiffrage préalable |

Tous les plafonds sont TTC. Les fenêtres sont des bornes d'autorisation proposées, sans engagement de délai de livraison. Les annexes détaillent les arrêts, contrôles, obligations de retrait et limites de preuve.
