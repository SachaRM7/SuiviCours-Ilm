# P01-B/C — Revue de clôture proposée

Livraison examinée : dc22d1cf0a72cfc1f720651a799404751bf581ba. Diff : 12 Markdown et 32 PNG, aucun fichier applicatif. Lecture du rapport complémentaire, des relevés, de la galerie et du début du protocole de reconstruction. Inspection effective de huit captures mobiles : accueil, module, lecture, lecture-tableau, révision, sources, traitement, recherche. Pas de rejeu indépendant du harnais, ni vérification indépendante du SHA-256 annoncé.

## Conclusions techniques
Les relevés concordent avec les risques statiques de la revue précédente : écrasements de cours et versions (A-13/14), ruptures Storage (A-16), lots de sources résiduels et validation partielle (A-15/21/22/25), résultat tardif et reprise audio (A-24/27). Les tests de concurrence imposent un entrelacement ; ils démontrent la possibilité de perte, non sa fréquence. Les handlers VM/stubs ne prouvent pas le runtime Cloud Tasks. L'export/import émulateur conserve les empreintes des dix collections échantillonnées et trois objets, mais aussi les incohérences préexistantes ; ce n'est pas une sauvegarde de production. ZIP de consultation distinct d'une sauvegarde complète. Node 22 build/typecheck rapportés réussis. Aucun accès de production par cette revue.

## Revue produit/UX
- Accueil et module : compteurs de documents, étapes restantes et actions de traitement dominent la reprise d'étude.
- Lecteur : chevauchement visible, métadonnées et onglets avant le texte ; mesure Codex du début de l'article à 933 px pour viewport 844 px. Tableau étroit, texte fragmenté, zoom restreint selon relevés.
- Révision : grand en-tête et quatre filtres empilés avant la carte ; aucune preuve de maîtrise dans le modèle actuel.
- Recherche : résultats du même cours répétés par type, y compris prompt image ; distinction étude/production insuffisante.
- Sources et traitement : arbitrages manuels, compteurs de validation et workflow, sans preuve suffisante de consultation documentaire. Le statut technique ne doit pas signifier fiabilité religieuse.
- Les captures sont fictives avec bannière d'émulateur ; pas de conclusion sur Safari physique ni sur la totalité des 32 images non inspectées.

## Proposition d'arbitrage P01-C
Accepter P01-A et A.1 comme audit de référence, P01-B comme revue produit suffisante pour engager la recherche P02, sous validation du propriétaire. Ne pas lancer un troisième audit général. Reporter explicitement les vérifications suivantes sans les considérer réalisées :
- T01 avant toute migration ou écriture de masse : sauvegarde privée complète, restauration isolée, inventaire et empreintes ; autorisation distincte. Préserver les données encore présentes, ne pas supposer que les pertes historiques sont récupérables.
- T03/T08 avant intégration exposée ou déploiement : règles/IAM effectifs, secrets, qualification des dépendances et tests d'autorisation.
- T02–T06/T09 : contrats externes et Cloud Tasks réel, coûts et reprise avant autonomie effective.
- P09/P12 : Safari/iPhone physique, PWA, VoiceOver, gestes natifs, lecture FR/AR et accessibilité ; tests sur corpus représentatif et performances avant recette finale.
- P10/T08 : intégrer les scénarios d'intégrité et de provenance en tests de non-régression, sous validation de l'architecture.

En attendant, éviter les régénérations de sources, abandons/recréations et écritures simultanées sur les cours existants lorsque possible ; ne pas assimiler le ZIP à une sauvegarde. Aucun correctif ou déploiement demandé. Les risques critiques restent ouverts comme défauts produit même après validation de l'audit. P02 ne requiert pas de données réelles ni de modification applicative. P01-C reste à valider par le propriétaire ; P00 reste distinctement à valider.
## Arbitrage acté

11 décembre 2026 : le propriétaire accepte la proposition ci-dessus (D016). P00/P01 validés ; P02 engagé. Aucun contrôle résiduel n'est réputé réalisé.
