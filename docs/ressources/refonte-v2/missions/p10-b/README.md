# App Ilm V2 • Corpus et continuité

**P10-B et T08 local livrés pour revue indépendante le 12 décembre 2026. Décision du propriétaire en attente.** Le code fonctionne exclusivement sur des fixtures synthétiques. V1 reste seule en production.

[26 planches ATLAS et React](Comparaisons.pdf) · [PDF de lecture produit par l’application](Exemple-lecture.pdf) · [18 captures](captures) · [Code](../../../../../v2) · [Rapport T08 et reproduction](T08.md) · [Matrice et réserves](MATRICE.md) · [Contrats et 21 liens hérités](CONTRATS.md)

| Reprendre le fil | Lire et annoter | Retrouver ses notes |
|---|---|---|
| ![Accueil mobile](captures/390-home.png) | ![Annotation d’un passage](captures/390-annotation.png) | ![Carnet de démonstration](captures/390-notebook-filled.png) |

## Exécution locale

Branche **codex/p10-b-local**, clonage complet. Node 24.22.3 et npm 11.19.1 utilisés. À la racine d’une copie de travail propre, avec les paquets publics du verrou déjà en cache, lancer les commandes suivantes. Si les dépendances sont déjà installées, commencer à la deuxième ligne.

```bash
npm ci --ignore-scripts --offline --no-audit --no-fund
npm --prefix v2 run build
export ILM_LAB_DIR="$(mktemp -d)"
npm --prefix v2 start
```

Ouvrir http://127.0.0.1:4178/ dans un **profil de navigateur vierge dédié**. Ne rien saisir de privé. Le serveur lit le build en mémoire. Pour reprendre après Ctrl+C, conserver le même profil, le même répertoire ILM_LAB_DIR et relancer la dernière commande dans le même terminal. Sans cette variable, le processus crée un nouveau répertoire temporaire privé à chaque démarrage. Le cookie local a une durée limitée. Le processus et le stockage sont dissociés de V1. Pour repartir de zéro sans toucher aux essais conservés, utiliser un autre profil et un autre dossier temporaire. Aucun secret, compte connecté, émulateur ou service externe requis pour parcourir l’application.

## Parcours de revue proposé

1. **Lire.** Cours → Méthodologie d’étude → séance 04. Ouvrir le texte, sélectionner quelques mots du premier paragraphe, toucher la plume, surligner et saisir une note. Revenir au passage, ouvrir le terme puis revenir. Changer d’espace et reprendre. Le contexte de lecture est distinct de la tentative de rappel.
2. **Explorer.** Chercher التعريف puis taʿrīf, filtrer par nature, ouvrir le terme et conserver le passage avec une remarque personnelle. Dans Carnet, distinguer Connaissances, annotations et Favoris. L’assistance K3 reste indisponible. Consulter une deuxième séance et vérifier son origine.
3. **Comparer.** Ouvrir [le lien froid local](http://127.0.0.1:4178/?auth=required&legacy=%2Fcours%2Fmodule-0-4%2Ftranscription_corrigee%3Fversion%3D1%23part-2). Après l’écran d’accès fictif, vérifier la v1 puis choisir la v2 dans Original et versions. Retour navigateur vers le contexte. Dans le menu, essayer Publication partielle, Supports suspendus ou Accès refusé. Chaque situation a son propre espace.
4. **Préparer et reprendre.** Revenir à Lecture libre. Menu → Copies locales → Méthodologie d’étude → sélectionner le module → appliquer. Étudier hors connexion. Relancer la page, annoter un passage préparé et terminer le rappel libre. Dans Continuité, revenir en ligne puis déclencher explicitement la synchronisation locale. Une copie non préparée reste indisponible.
5. **Vérifier les droits.** Dans le scénario normal, après avoir conservé le terme de la séance 04 et préparé le module, Menu → Continuité → retirer le terme. Vérifier le Carnet, le lexique, le schéma et le rappel. Révoquer, constater le refus et rétablir les droits fictifs. L’ancienne file reste isolée. La [suite continuité](../../../../../v2/tests/continuity.cjs) reproduit aussi un conflit et la conservation des deux contributions.
6. **Exporter.** Lecteur → Exporter → partie courante ou toutes les parties disponibles. Comparer les aperçus sans et avec marques. Refaire depuis le schéma puis le Carnet avec une seule origine. Choisir l’enregistrement PDF du navigateur, sans en-tête ou pied ajouté par le navigateur. Ces documents servent à la consultation. Ils ne permettent aucune restauration.

## Concordance de livraison

- [Autorisation et coordination](../D057-COORDINATION-CODEX.md), [mandat](../P10-B-CORPUS-CONTINUITE-CODEX.md) et [revue A](../P10-A-REVUE-INDEPENDANTE.md) sur refonte/v2 à f8da162c9aa2a2e771808b2dd761bc3dff40d98c. AGENTS.md, six documents de pilotage, plan P10, D016, D025–038/D047, références P03-B/C/F.4 et [ATLAS validé](../../design/ATLAS-REFERENCE-VALIDEE.md) appliqués. La restriction historique de conception a été levée par D056 puis D057 pour les lots explicitement autorisés.
- [P10-A et ses preuves](https://github.com/SachaRM7/SuiviCours-Ilm/tree/1718983c5974a70f07432b93b655e912544346dd/docs/ressources/refonte-v2/missions/p10-a) conservés. Reprise exacte du seul dossier v2/ au commit 7c7c82820b9df87c32777d2fa12c85926a6a8ac0. Aucun import en bloc de branche. Référence visuelle 3c9f171611b21706e54353bd81cdbc0fbe2d22f6.
- Application et premier relevé e81e0b7ef9990f33466bd5c50cc5a146e1e4c51f, finition contrôlée et preuves finales 1cf8aee42ebd906189f13949014fd49ca85ae068. Les fichiers d’exécution, tests et outils sont dans v2/. Les rapports publics sont ici.
- Chaîne B à 715932469d3ac69b17fc0da39b0a97f777b52eca laissée distincte. Aucun raccordement de T05/T06/T07, aucun traitement de données privées ou service réel. Les choix locaux de stockage et de transport restent réversibles.

**Porte de sortie.** Soumettre cette tranche et T08 local à revue. Maintenir les réserves D016 et le périmètre des lots suivants. Aucun démarrage de P10-C/D, aucune validation implicite ou décision d’architecture définitive.
