# App Ilm V2 · P10-C et T08 local

12 décembre 2026 · Branche isolée `codex/p10-c-local` · **À valider** par revue indépendante puis décision du propriétaire. [Mandat](../P10-C-APPRENTISSAGE-VISUELS-CODEX.md) · [D058](../D058-COORDINATION-CODEX.md) · [Concordance](C0.md) · [Intégration et arbitrages](Apprentissage.md) · [Recette](T08.md)

[Comparatifs ATLAS / application](Comparaisons.pdf) · [Exemple de support graphique avec texte](Graphique.pdf) · [Captures](captures) · [Résultats bruts](proofs)

| Exercice de vocabulaire | Compréhension et couverture |
|---|---|
| ![Rappel écrit en arabe](captures/390-arabic.png) | ![Progression de l’atelier](captures/390-progress.png) |

## Démarrer en local

Utiliser un dossier de travail distinct, un profil navigateur neuf et uniquement des données fictives. Depuis le dépôt sur cette branche, à la racine, avec Node 24, npm 11 et Python 3 accessible par `python3` (3.12 testé, bibliothèque standard suffisante pour jouer). Le serveur utilise SQLite intégré à Node. Les paquets sont ceux du verrou racine, aucun SDK ni compte à configurer.

```bash
npm ci --ignore-scripts --offline --no-audit --no-fund
npm --prefix v2 run build
export ILM_LAB_DIR="$(mktemp -d)"
npm --prefix v2 start
```

Si les dépendances racine sont déjà installées, commencer à la construction. Le mode hors connexion de npm suppose un cache rempli. Sur un poste neuf, préparer le cache des dépendances publiques verrouillées avant la séance. Utiliser un répertoire dédié, vide au premier lancement. Ouvrir **http://127.0.0.1:4178/** sur ce même poste. L’adresse exacte est contrôlée. Pas de serveur Vite exposé. Arrêter par Ctrl+C. Pour retrouver les confirmations après arrêt, conserver le même dossier, le profil et son cookie, puis relancer seulement la dernière commande dans le même terminal. Sans dossier imposé le serveur crée un espace temporaire à chaque démarrage.

## Essayer un parcours

1. Dans **Cours**, ouvrir **Géométrie bilingue**, puis **Le rectangle et les formes**. Raccourcis depuis l’accueil, Révisions ou le menu général → Atelier de géométrie. Le panorama historique reste dédié à la continuité de lecture.
2. Choisir **Préparer l’atelier hors ligne**. Lire un passage, puis revenir aux supports graphiques et ouvrir **Calculer l’aire du rectangle sans perdre la condition sur les unités**. Essayer 200 %, Étape 2, Texte, Passage d’origine et Exporter avec le texte. Le PDF de consultation ne permet aucune restauration.
3. Depuis le schéma, choisir **Étudier le calcul**, puis **Marquer comme lu**. Essayer le texte à compléter avec `cm²`. Comparer les critères, revenir au passage, ouvrir le bilan et l’historique. La lecture reste distincte d’une réponse corrigée.
4. Dans **Séance mixte**, choisir un volume et **Commencer la sélection**. Révéler une carte mentale, indiquer son appréciation, continuer, reporter et reprendre. Revenir à l’accueil ou recharger, puis **Ma séance mixte**. La sélection engagée et les propositions recalculées sont distinctes. Les exercices restent accessibles individuellement plus bas.
5. Pour le vocabulaire, demander un indice, saisir مُسْتَطِيل puis reporter. Dans le menu, **Continuité → Étudier hors connexion**. Retrouver la tentative via l’atelier. Vérifier la saisie et le retour. Tester aussi le choix, le classement, la relation, la reformulation et le calcul fictif `3×2=6 cm²`. La comparaison d’une réponse libre ne donne aucune note. Le mode volontaire est distinct d’une vraie coupure réseau.
6. Ouvrir **Progression**, choisir une connaissance, inspecter l’historique et cibler la révision. Dans **Continuité**, revenir en ligne, puis **Synchroniser localement**. Attendre les accusés. Le serveur local n’est sollicité pour envoyer les écritures que sur cette action.
7. Sur cette seule démonstration, utiliser les commandes de recette de Continuité pour retirer le rectangle. Vérifier que le calcul et ses dérivés disparaissent, tandis que le vocabulaire et les relations autonomes restent. Rétablir les droits, puis préparer à nouveau la copie. Passer le vocabulaire en v2 et vérifier l’absence de report automatique de progression. Une contestation suspend son item dans ce scénario. Un profil de test distinct permet de recommencer sans effacer le premier.

La copie et la session sont expérimentales, limitées dans le temps et en clair. Les opérations non confirmées restent liées à leur compte et à leur époque. N’utiliser aucun contenu personnel. V1 reste seule en production. T08 global et D016 restent ouverts. Arrêt ici avant P10-D et toute connexion réelle.
