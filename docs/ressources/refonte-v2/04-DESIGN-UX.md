# 04 — Méthode de conception et exigences UI/UX

Statut : méthode actée ; ATLAS retenue par D052. [Référence artistique de travail](design/P04-C-ATLAS.md), paramètres précis candidats à éprouver en P05/P07.

## Référence de niveau

Flo inspire la qualité d'immersion, de personnalisation, de hiérarchie, de mouvement et de cohérence entre surfaces. Ne pas en copier les éléments de marque ni la palette. Le niveau d'exigence vaut pour tous les écrans, pas seulement l'accueil.

## Principes

- Premier plan : apprentissage, lecture et révision. Second plan : production, administration et exceptions.
- Concevoir l'expérience et les interactions avant de coder. Éviter la grille de cartes génériques comme solution par défaut ; laisser respirer le contenu.
- Créer une identité exclusive, respectueuse du contexte religieux et des contraintes de représentation : privilégier objets, architecture, typographie et formes abstraites, sans représentation d'êtres animés.
- Typographie éditoriale française/arabe, rythme des espacements, états visuels et iconographie originaux. Les couleurs, polices, formes et ornements seront sélectionnés après exploration.
- Immersion sans surcharge : le contenu de cours reste prioritaire ; illustration et mouvement soutiennent une action ou une compréhension.
- Accessibilité, navigation mobile native dans son ressenti, gestes naturels, retour immédiat et prise en compte du mode de réduction des animations.
- Lecture : réglages, FR/AR, sens de lecture mixte, notes et outils contextuels à explorer ; zoom et exports sans perte de lisibilité.
- Révisions : parcours actifs, explication des réponses, feedback pédagogique, progression honnête. Ne pas confondre quantité de documents et maîtrise des acquis. Éviter la gamification forcée.

## Recherche (phase 02)

Étudier des produits pertinents pour la direction, le motion design, la lecture et l'apprentissage actif. Références de départ : Flo, Apple Books, Headspace, Brilliant. Ce ne sont ni des choix visuels ni une liste exhaustive. Produire un inventaire argumenté par écran et interaction, avec URL, capture autorisée, date, intérêt et limites. Pas de copie directe de contenus propriétaires.

La recherche documentaire et ses dix principes UX-01…UX-10 sont validés par le propriétaire (D017) : [synthèse P02-E](design/P02-E-SYNTHESE.md). Ils constituent le cadre de [P03](design/P03-PLAN.md). Les priorités, mécanismes et critères détaillés restent à préciser et arbitrer ; aucune solution détaillée ni DA n'est validée par la recherche.

### Justification des arbitrages UI/UX structurants

Suite à la revue P03-B du 11 décembre 2026, toute recommandation structurante de navigation, hiérarchie, interaction ou présentation doit être reliée à des références concrètes (source, surface, date, comportement documenté/observé), à au moins une alternative plausible et aux besoins actés d'App Ilm. Expliquer le bénéfice attendu, les risques et les limites de transfert ; distinguer recommandations de plateforme, prix ou réputation d'un produit, documentation, captures, manipulations et tests mesurés. Un prix, une capture statique ou un décompte théorique d'actions ne démontre pas à lui seul l'efficacité du choix. Si les preuves sont incomplètes, qualifier la proposition d'hypothèse et définir les contrôles ultérieurs sur mobile et ordinateur. Les choix majeurs restent soumis à l'accord du propriétaire. La [revue ciblée P03-B § 12](design/P03-B-ARCHITECTURE-NAVIGATION.md#12-vérification-ciblée-de-la-recherche-et-préférence-conditionnelle-q-b01bis-11-décembre-2026) illustre cette exigence, sans prétendre à un test utilisateur.

## Conception

1. Cartographier les besoins et les parcours réels, séparer usage d'étude et administration, définir les états et exceptions.
2. Explorer 3 à 5 directions artistiques réellement distinctes sur des écrans comparables ; expliquer les choix ; obtenir une sélection explicite.
3. Maquetter en haute fidélité les écrans et leurs états (mobile + desktop), y compris le lecteur, la bibliothèque, les révisions et le centre de contrôle.
4. Produire les assets exclusifs et définir les licences, dimensions, formats, conventions et variantes.
5. Documenter le design system : tokens, typographies, composants, variants, spacing, layout, iconographie, supports FR/AR, focus, contrastes, chargements, erreurs, animations et gestes.
6. Spécifier le motion design : déclencheurs, durée, courbes, transition interrompable, réaction au geste, défilement, feedback et alternative reduced-motion.
7. Prototyper les parcours, tester sur appareils et itérer avant implémentation du produit.
8. Fournir à Codex des maquettes exactes, assets, contrats, comportements, états et critères d'acceptation ; ne pas le laisser improviser une identité.
9. Comparer captures de l'implémentation et maquettes sur les mêmes données fictives et tailles d'écran ; lister puis corriger les écarts.

## Conditions d'acceptation (à préciser avec les maquettes)

- Direction visuelle et parcours approuvés.
- Contrôles de fidélité par écran, pas de validation à partir d'une capture isolée.
- Aucun texte tronqué ni chevauchement aux dimensions cibles ; zoom, clavier, FR/AR, lecteur, carrousels et gestes fonctionnels.
- Contrastes et cibles tactiles vérifiés ; pas de suppression du focus clavier.
- Animations fluides et interruptibles, compatibles avec la réduction de mouvement et les performances d'un téléphone courant.
- États vides, chargement, erreur, hors ligne et succès conçus, pas laissés au hasard.
- Recette PWA iPhone et ordinateur, ainsi que parcours critiques et régressions ; conserver les preuves.
- Définir avec le propriétaire les seuils mesurables de performance et de fidélité avant la phase d'intégration.
