# Chaîne B · proposition de validation locale

12 décembre 2026 · Rejeu D056 effectué sur la livraison [7159324](https://github.com/SachaRM7/SuiviCours-Ilm/tree/715932469d3ac69b17fc0da39b0a97f777b52eca/docs/ressources/refonte-v2/missions/t02-t03-b-t04-b). [Journal expurgé du rejeu](proofs/chain-b.txt) · [Script](../../../../../v2/tools/replay-b.sh).

**Décision demandée séparément** — accepter la chaîne expérimentale sur les deux témoins fictifs et ses interfaces locales, avec les limites ci-dessous. Conserver les sorties comme témoins de compatibilité pour une future projection de lecture P10-D. T02, T03, T04, T08 et D016 restent ouverts. La V2 de cette livraison lit ses propres fixtures. Aucun raccordement de B au frontend.

## Rejeu contrôlé

Comparaison Git du répertoire experiments/chain avec le code 26da3ebabaea210497532de34c38f013f304e057, sans divergence. Extraction en répertoire temporaire, environnement sans identifiants hérités, proxy invalide hors boucle locale, versions Python contrôlées par pip check et comparaison du gel complet. Le script appelle le run.sh figé, sans ouvrir de serveur persistant. Les tests utilisent des sockets locales, deux serveurs simulés, un client jouant le Dot et des bases sur disque. Le vérificateur indépendant Node relit les publications et les deux originaux. Les quatre sorties transfer.jsonl, manifest.jsonl, planned.json et reopening.txt sont identiques octet pour octet aux témoins Git. Empreintes dans la preuve. Original absent et saut de ligne supplémentaire refusés.

| Original fictif | HTTP local | IM2 et reprise | Sortie |
|---|---|---|---|
| planned · 406 octets UTF-8 | 1 page, 4 lignes sur 4 | M1 existante, rejeu duplicate | done, 15 effets sur 9 familles |
| extra · 92 568 octets UTF-8 | 33 pages, 1 028 lignes sur 1 028 | M3 créée une fois, rejeu duplicate | done, 15 effets sur 9 familles |

Les 1 024 lignes techniques bilingues supplémentaires sollicitent le transfert. Elles sont exclues de la matière pédagogique. Aucune conclusion sur la compréhension d'un long cours.

## Portée des 19 tests réussis

- **6 contrats** — original immuable, dépendances multiples et condition graphique, refus total explicitement représenté, changement de brouillon avant départ, retrait après départ et absence de reçu. Le graphique dépend du vocabulaire et du cours. Une révision invalide les deux résultats affectés, le reste demeure. Le Carnet reste personnel.
- **5 contrôles HTTP** — découverte, expiration, origine et portée, révocation par ressource, erreurs d'intégrité et journal, entrées courtes/longues, deux clients concurrents, coupure réelle du processus après effet et reprise par une nouvelle instance. Le rejeu ne multiplie pas les travaux. L'altération d'une voyelle arabe bloque la finalisation.
- **7 contrôles Claude** — transport simulé, enveloppe structurée et revue humaine distincte, estimation, plafonds, réservations concurrentes sur disque, arrêt et 429 sans relance aveugle. Avant départ, seul un non-envoi démontré permet la libération immédiate. En cas d'incertitude conserver la réserve et rapprocher. Après changement des droits, isoler le résultat tardif de la publication. Les valeurs du journal sont des entrées de simulation héritées. Aucun tarif constaté, modèle retenu, coût réel ou preuve de fidélité Claude.
- **1 contrôle de signature** — clé de test épinglée, sujet, audience, portée et révocation. Aucune qualification d'un émetteur OAuth réel.

## Conditions avant toute suite

Conserver le protocole de pages, ordre et empreintes de l'original, identité de source, décision IM2, reçu durable et clé de travail. Ne jamais traiter un résumé comme original. Contrôler de nouveau version, droit, brouillon, coût et ensemble des parents au départ, à la réception et à la projection. Une publication PU2 partielle requiert une limite visible dans chaque vue et aucune propagation des parties différées. D018/D019 maintiennent la parole claire, la provenance et la séparation des ajouts. AR2 réserve au propriétaire les vrais choix et le report. NO2 n'autorise aucun envoi ici.

Restent à qualifier sous accords distincts le Dot réel via sa connexion Granola existante en priorité, la visibilité effective des transcriptions, l'autonomie, OAuth/TLS et les droits minimaux, la recette distante T03, la qualité des six cas indépendants Claude et les tarifs à jour. Puis établir la correspondance versionnée avec les projections V2, y compris les refus et les résultats incertains. Aucun besoin démontré de nouvelle clé Granola. Ni B validée, ni transport Claude déverrouillé, ni sauvegarde privée T01-B entreprise.

## Reproduction depuis la racine

Avec les objets Git requis et les paquets publics déjà disponibles dans un dépôt de roues local, un environnement isolé sans compte suffit. Python 3.12.14 et Node 24.22.3 utilisés.

```bash
lab=$(mktemp -d)
git show 715932469d3ac69b17fc0da39b0a97f777b52eca:experiments/chain/requirements.txt > "$lab/requirements.txt"
python3 -m venv "$lab/env"
export PYTHON="$lab/env/bin/python"
"$PYTHON" -m pip install --no-index --find-links "$WHEELS" -r "$lab/requirements.txt"
bash v2/tools/replay-b.sh
```

WHEELS désigne le répertoire de dépendances publiques figées. Si le venv dédié est déjà installé, définir PYTHON et exécuter seulement la dernière ligne. Aucun besoin de reconstituer les laboratoires précédents.
