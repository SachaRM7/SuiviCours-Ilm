# T01-B0 · Décider d’un inventaire privé B1

**12 décembre 2026 · Dossier soumis à revue ChatGPT puis validation du propriétaire. B0 ouvert. B1–B4 interdits.** La décision demandée maintenant porte sur la qualité de ce dossier. Le propriétaire pourra ensuite refuser, reporter ou autoriser B1 séparément, en privé.

**Recommandation proposée** — reporter B1 tant que la portée effective des lectures, les bornes de consommation et la révocation ne sont pas établies. Retenir la mesure la moins intrusive qui répond à la question. Un simple décompte ne prouvera ni les liens ni l’exhaustivité. Aucun besoin de bloquer P10-B sur données fictives.

| Pour décider | Document à utiliser |
|---|---|
| Délimiter et signer en privé | [Checklist B0, tableau de portée, permissions, demande B1 et sortie](DECISION-B1.md) |
| Borner la mesure avant le premier accès | [Tarifs publics datés, grille, calcul fictif et arrêt](COUTS.md) |
| Savoir quelles preuves préparer | [Cohérence, conservation, manifeste privé, restauration, risques et compte rendu expurgé](PREUVES.md) |

Ne compléter aucun modèle dans Git ou dans la conversation. Toute valeur réelle, y compris les décomptes, dates opérationnelles, chemins, empreintes et écarts, resterait dans le circuit privé approuvé. Aucun secret à transmettre.

## Référentiel et portée des preuves

Base et autorisation `refonte/v2` à `f8da162c9aa2a2e771808b2dd761bc3dff40d98c`, branche isolée `codex/t01-b0-doc`. [Mandat](../T01-B0-CADRAGE-CODEX.md), [coordination](../D057-COORDINATION-CODEX.md), [D057, D055, D-T01-A et D016](../../06-DECISIONS.md), [plan P10](../../P10-PLAN-INTEGRATION-REPRISE.md), [revue P10-A](../P10-A-REVUE-INDEPENDANTE.md), [ATLAS](../../design/ATLAS-REFERENCE-VALIDEE.md). Le statut antérieur « à autoriser » du [protocole historique](https://github.com/SachaRM7/SuiviCours-Ilm/blob/d3b4d08bb369980150daefc6751073ada57e195b/docs/ressources/refonte-v2/missions/T01-B-PROTOCOLE-PRIVE.md) évolue uniquement pour la préparation documentaire B0. La chaîne B expérimentale de P10 est distincte de T01-B. V1 reste seule en production. L’hypothèse Firebase sert à instruire la préservation de l’existant.

[Rapport et relevés T01-A](https://github.com/SachaRM7/SuiviCours-Ilm/tree/e3f1bb7a018a2fb12ee280ac0c0af7cf6d05be20/docs/ressources/refonte-v2/missions/t01-a), code `1ddd1d303efb79304f2f6cabe3057538ec002d53`. Sur jeu fermé, 30 documents dans 17 collections ou sous-collections, 4 objets, 15 fichiers contrôlés, égalité après réimport et reconnexion, copie incomplète refusée et 11 refus en mémoire. Les relevés execution.txt, manifest.json, integrity.json et zip.json montrent les limites détaillées dans la matrice de risques. Aucun rejeu ici. Ni découverte exhaustive, ni encodage natif général, ni signature indépendante, ni cohérence de services actifs démontrés. Le ZIP de consultation omet notamment le brut et l’historique, avec 2 images archivées sur 3 annoncées. Il ne permet pas la restauration.

[D016 et contrôles reportés](../../audit/P01-BC-CLOTURE.md) restent ouverts. Avant toute migration ou écriture de masse, T01 exige inventaire, empreintes, sauvegarde privée complète et restauration isolée sous accords distincts. Aucune exclusion silencieuse. Préserver ce qui subsiste, sans promettre de récupérer une perte antérieure. T03/T08 avant exposition ou déploiement (IAM, règles, secrets, dépendances, autorisations), T02–T06/T09 avant autonomie (contrats, tâches réelles, coûts et reprise), P10/T08 pour les régressions d’intégrité et provenance, P09/P12 pour appareils physiques, accessibilité FR/AR, corpus et performances. Aucun défaut V1 corrigé ici.

## Contrôle documentaire reproductible

Depuis un checkout propre de la branche livrée, à la racine, avec Git et Python 3. Le SHA du dossier est celui rendu par la première commande et indiqué dans le rapport de livraison.

```sh
git rev-parse HEAD
base=f8da162c9aa2a2e771808b2dd761bc3dff40d98c
git diff --check "$base" HEAD
git diff --name-status "$base" HEAD
git ls-tree -r HEAD .github/workflows
git show HEAD:.github/workflows/deploy.yml | head -10
cd docs/ressources/refonte-v2/missions/t01-b0
python3 - <<'PY'
import re, pathlib, math
files = sorted(pathlib.Path('.').glob('*.md'))
assert len(files) == 4
for f in files:
    for link in re.findall(r'\]\(([^)]+)\)', f.read_text()):
        assert link.startswith('https://') or pathlib.Path(link).is_file(), link
for n, expected in [(1, .12291684), (2, .13820448)]:
    subtotal = (30000+n*10000)*.03/100000 + n*10000*.09/100000 + 5*(30+n)*24*.000027397
    assert math.isclose(subtotal, expected)
b1 = (12000*.03/100000+40*.005/1000+20*.0004/1000+.1*.12+.05)*1.30*.95*1.20
assert math.isclose(b1, .097527456)
print(len(files), round(b1, 9))
PY
```

Attendus pour la revue — quatre documents ici, liens locaux résolus, deux sous-totaux vérifiés, sortie `4 0.097527456`. Aucun changement applicatif. Workflow unique Deploy sur push main ou lancement manuel, à ne pas déclencher. Les contrôles portent sur le dossier et l’arithmétique. Aucun test de droits, devis réel, inventaire, capture, restauration ou preuve de production.
