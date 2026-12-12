# B0, Granola et MCP · Feuille de décision D060

12 décembre 2026 · [Mandat](PRECONDITIONS-B0-GRANOLA-MCP-CODEX.md) · [Coordination](D060-COORDINATION-CODEX.md) · [Réserves](D059-REVUE-INDEPENDANTE.md)

**Décision proposée · reporter B1, G0/G1 et M0.** Les demandes sont préparées. Aucune n’est prête à soumettre, autorisée ou exécutée. D058 valide le dossier B0, D059 les fiches externes. Le lien Dot–Granola est déclaré existant, ses droits restent inconnus. Les trois axes peuvent avancer indépendamment. Les préconditions privées ne bloquent pas E.0 fictif.

## Questions au propriétaire et pièces manquantes

Répondre de mémoire par oui, non ou inconnu, sans ouvrir de compte. Ne communiquer ni identité, adresse, chemin, contenu ni justificatif. L’habilité conserve les preuves dans le circuit privé uniquement.

| Question minimale | Acquis | Inconnue bloquante et preuve privée attendue |
|---|---|---|
| Poste, stockage chiffré et circuit privé disponibles ? | [B0 validé][b] | Avant B1, le propriétaire atteste accès réservés, régions, garde séparée des clés et échéance de revue. |
| Opérateur, vérificateur indépendant et habilité au retrait disponibles ? | Rôles définis | Avant chaque porte, le propriétaire fixe les responsabilités, la fenêtre et le contact d’arrêt. L’habilité justifie expiration et retrait vérifiable des sessions et droits hérités. |
| Une seule base suffit-elle, avec coût et durée bornables ? | [Grille][prix] | Avant B1, l’opérateur documente portée effective, champs, plafond TTC et temps de fermeture, contrôlés par le vérificateur. |
| Espace isolé, deux témoins déjà licites et verbatim intégral accessible ? | Lien déclaré, [manifestes B][jeu] vérifiés | Avant G0/G1, l’administrateur confirme séparément présence de chaque témoin, cloisonnement, offre, quotas, droits, rétention et retrait. Le contrôleur doit disposer d’une référence indépendante. |
| Une cible fermée distincte de V1 est-elle déjà autorisable ? | [B local][banc] et mandat [E.0.4](P10-E0-ARCHITECTURE-ADAPTATEURS-CODEX.md) | Avant M0, responsable E.0 et vérificateur T03/T08 fournissent plan d’isolation, identité, coûts, fermeture et accord propriétaire sur la même cible. |

## Quelle demande soumettre ensuite ?

Compléter **une seule** [fiche B1][b] ou un [bulletin privé][accord] par décision. Toutes les bornes ci-dessous sont proposées. Champ, coût maximal ou révocation incertains ⇒ reporter. À la première sortie de périmètre, arrêter, isoler les traces expurgées, retirer les seuls droits temporaires, faire confirmer le refus et rapprocher les coûts. Aucun passage automatique.

**B1 · Mesure minimale.** Si une déclaration suffit, rester en B0. Sinon proposer une seule consultation des métadonnées d’une base prédésignée, emplacement uniquement, via `datastore.databases.getMetadata` si la portée est effectivement bornée. Aucun parcours, document, index, bucket, Auth, appareil, export ou droit à créer. Sans restriction suffisante, s’abstenir. Fixer avant signature durée, plafond TTC et réserve de retrait, sans relance. Sortie [partielle][preuve], limites et retrait attestés. 2 € TTC et 2 h, restauration 4 h et revue à 30 jours sans purge automatique restent des hypothèses. B2–B4 distincts. [D016](../audit/P01-BC-CLOTURE.md) maintient T01 avant migration ou écriture de masse.

**[Granola][granola] · Choisir G1 ou G0.** Témoins publics [planned et extra][jeu] de 406 et 92 568 octets. Deux témoins disponibles et autorisés dispensent de G0. Sinon limiter G0 aux manquants. Pour les deux voies, exclure toute autre note, y compris partagée ou publique, tout changement d’espace et toute autre écriture. Un filtre par identifiant seul ne garantit rien. Préserver la liaison initiale.

- **G0** · Opérateur distinct du Dot, 45 min actives, 0 € TTC, au plus deux créations privées sans audio et deux retraits ciblés convenus sous 24 h. Le plafond porte sur les notes. Fixer aussi un maximum d’appels par partie, résumé automatique et retrait inclus. [L’import][import] peut fractionner le long ou renvoyer une note existante. Ne jamais retirer un objet préexistant. [Corbeille][trash] potentiellement 30 jours et [effacement du transcript][ret] laissant la note imposent de valider le sort de chaque copie.
- **G1** · Lecteur isolé sans écriture, 60 min, 0 € TTC, deux lectures de métadonnées et 4 + 36 lectures maximum, suites incluses. Contrôleur distinct, manifeste hors Dot. Comparer le verbatim complet court puis long, ordre, fin, octets UTF-8 et SHA-256 global et par ligne. Arrêt au premier écart, résumé seul ou suite non bornée. Aucun transfert Ilm.
- [Offre][offre] et [guide MCP][guide] relus le 12 décembre 2026. Import possible sur Basic, lecture intégrale MCP payante. Business 14 USD/mois par utilisateur, Enterprise dès 35. Seule une offre déjà couverte sans surcoût convient. Limite indicative de 5 requêtes/s pour la plupart des outils payants, quota effectif inconnu. Vérifier les [conditions applicables][tos] §3.4 et §12.3, notamment droits sur les témoins et restrictions de surveillance ou de comparaison de performances. En cas de doute, reporter. Repli sous accord distinct, dépôt volontaire d’un original licite, sans qualification Granola.

**[MCP][mcp] · Une cible commune avec E.0.** Réutiliser la cible approuvée si conforme. Si absente ou inadaptée, soumettre d’abord à part sa création ou configuration fermée, région, responsable, durée, budget incluant arrêt, réseau, stockage chiffré, rétention et retour arrière. Sans validation, aucune cible concurrente. Isoler de V1, sans prévisualisation ni tunnel. Garder le [transport Claude](T04-CLAUDE-TRANSPORT-PREPARATION-CODEX.md) désactivé.

- **M0** · Après approbation de la cible, revue interne seule, 2 h, 0 € TTC, 40 requêtes synthétiques maximum, zéro appel distant. [OAuth][auth] avec émetteur approuvé, découverte, PKCE S256, audience Ilm, sujet et portée minimale par ressource. Vérifier TLS, Host et Origin. Exiger refus sans effet sur autre compte ou mauvaise audience, expiration et révocation testées, journaux sans corps ni jeton et preuve indépendante de fermeture. Si l’émetteur exige une sortie réseau, revoir le périmètre avant accord.
- Plus tard, accords successifs M1 pour exposition temporaire après M0 concluant, M2 pour connexion de recette limitée au statut après succès et fermeture vérifiée de M1. [Dot][dot] reste suspendu. Après les portes MCP, soumettre séparément L (lecture après G1), I (transfert après L et M2), puis S (observation après I et création dédiée autorisée).

[b]: https://github.com/SachaRM7/SuiviCours-Ilm/blob/5f66d694c2b024670eb3fc0fcd0be079524cf5b6/docs/ressources/refonte-v2/missions/t01-b0/DECISION-B1.md
[prix]: https://github.com/SachaRM7/SuiviCours-Ilm/blob/5f66d694c2b024670eb3fc0fcd0be079524cf5b6/docs/ressources/refonte-v2/missions/t01-b0/COUTS.md
[preuve]: https://github.com/SachaRM7/SuiviCours-Ilm/blob/5f66d694c2b024670eb3fc0fcd0be079524cf5b6/docs/ressources/refonte-v2/missions/t01-b0/PREUVES.md
[accord]: https://github.com/SachaRM7/SuiviCours-Ilm/blob/da9335c5cf9d3d7ac1d48a7c1a9439e91939095c/docs/ressources/refonte-v2/missions/p10-d-preparation/DECISION.md
[granola]: https://github.com/SachaRM7/SuiviCours-Ilm/blob/da9335c5cf9d3d7ac1d48a7c1a9439e91939095c/docs/ressources/refonte-v2/missions/p10-d-preparation/GRANOLA.md
[mcp]: https://github.com/SachaRM7/SuiviCours-Ilm/blob/da9335c5cf9d3d7ac1d48a7c1a9439e91939095c/docs/ressources/refonte-v2/missions/p10-d-preparation/MCP.md
[dot]: https://github.com/SachaRM7/SuiviCours-Ilm/blob/da9335c5cf9d3d7ac1d48a7c1a9439e91939095c/docs/ressources/refonte-v2/missions/p10-d-preparation/DOT.md
[banc]: https://github.com/SachaRM7/SuiviCours-Ilm/blob/715932469d3ac69b17fc0da39b0a97f777b52eca/docs/ressources/refonte-v2/missions/t02-t03-b-t04-b/README.md
[jeu]: https://github.com/SachaRM7/SuiviCours-Ilm/blob/715932469d3ac69b17fc0da39b0a97f777b52eca/experiments/chain/fixtures/manifest.json
[offre]: https://www.granola.ai/pricing
[guide]: https://docs.granola.ai/help-center/sharing/integrations/mcp
[import]: https://docs.granola.ai/help-center/sharing/integrations/import-transcripts-with-mcp
[ret]: https://docs.granola.ai/help-center/consent-security-privacy/transcript-auto-deletion
[trash]: https://docs.granola.ai/help-center/taking-notes/deleting-notes
[tos]: https://go.granola.ai/platform-tos-pdf
[auth]: https://developers.openai.com/plugins/build/auth
