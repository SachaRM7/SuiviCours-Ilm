# App Ilm V2 · P10-D / T08 local

**Livraison de recette soumise à revue indépendante**, 12 décembre 2026. Autorisation [D059](../D059-COORDINATION-CODEX.md), [mandat](../P10-D-PRODUCTION-SUPERVISION-CODEX.md), [revue antérieure](../D058-REVUE-INDEPENDANTE.md), [concordance D.0](D0.md), [rapport et reproduction T08](T08.md), [comparaisons ATLAS](Comparaisons.pdf). Le [mandat détaillé](https://github.com/SachaRM7/SuiviCours-Ilm/blob/da9335c5cf9d3d7ac1d48a7c1a9439e91939095c/docs/ressources/refonte-v2/missions/p10-d-preparation/MANDAT-LOCAL.md) et les [oracles](https://github.com/SachaRM7/SuiviCours-Ilm/blob/da9335c5cf9d3d7ac1d48a7c1a9439e91939095c/docs/ressources/refonte-v2/missions/p10-d-preparation/ORACLES.md) sont figés sur la préparation approuvée.

## Découvrir la version

Depuis la racine de la branche `codex/p10-d-local`, avec Node 24, Python 3.12 et jsonschema 4.26.0. Dépendances du verrou racine présentes ou disponibles en cache. [Aide au lancement](../../../../../v2/LIRE-MOI.md).

```bash
npm ci --ignore-scripts --offline --no-audit --no-fund
npm --prefix v2 run build
export ILM_LAB_DIR="$(mktemp -d)"
bash v2/start.sh
```

Ouvrir [Production autonome](http://127.0.0.1:4178/?case=production) sur le même ordinateur, dans une nouvelle fenêtre privée. La route sans paramètre conserve C, avec accès par Menu → Production simulée. Ne rien saisir de personnel. Un profil de navigateur distinct donne un autre compte fictif. L’état est propre au couple session/scénario. Ctrl+C pour arrêter. Relancer dans le même terminal, avec le même profil et le même répertoire pour retrouver la file. Le cookie du banc expire après un jour. Fermer la fenêtre privée à la fin de la recette. Les données SQLite persistent dans le répertoire choisi.

1. Laisser travailler le centre. La séance planifiée M1 et la séance ajoutée M3 arrivent sans approbation. Ouvrir un traitement pour distinguer réception, mise en file, fin du travail et publication. Laisser l’onglet fermé et revenir dans la même session est possible tant que le serveur tourne. Le détail donne aussi les dépendances et un exemple de calcul ajouté par le double IA.
2. À « 2 sur 2 accessibles », choisir **Mesurer un rectangle → Ouvrir la séance**. Préparer hors connexion si souhaité. Lire le calcul, son original et la fiche bilingue, vérifier la formule rapportée sans auteur. La dernière exception inaudible est écartée. Tester aussi **Une aire, deux langues**, issue du long transfert. Les repères techniques n’allongent pas artificiellement la leçon.
3. Depuis la séance, **Des dimensions à l’aire → Étudier le calcul → S’exercer**. Saisir « 6 cm² », vérifier et ouvrir l’historique. Recommencer avec un indice ou comparer sans donner de réponse. L’observation reste contextualisée. Depuis Vocabulaire, chercher « مستطيل », garder un terme dans le Carnet. Depuis Accueil et Révisions, retrouver les séances produites. L’atelier C conserve ses propres huit familles.
4. **Menu → Continuité** distingue les opérations locales. Le retour en ligne n’engage aucune synchronisation. Choisir **Synchroniser localement** pour confirmer auprès du banc. En cas de retrait, une opération ancienne peut rester protégée, sans réattribution. Le téléchargement de données et la synchronisation sont distincts.
5. Pour inspecter les droits, **Menu → Centre de production → Accès et préférences**. Les actes sensibles exigent une seconde pression sur le même choix à état constant. Activer les avis puis consulter le centre. Pour tester la plage silencieuse, l’activer avant les avis sur un profil neuf. La protection ne donne accès à aucune restauration réelle.

| Essai | Manipulation et résultat à observer |
|---|---|
| [Incident](http://127.0.0.1:4178/?case=incident) | Attendre le coût incertain de M1 et le schéma incomplet de M3. Rapprocher le reçu M1 sans renvoyer. Reprendre le schéma M3, seule étape à refaire. Après succès, 31 effets et 62 unités fictives confirmées au total. |
| [Ambiguïté](http://127.0.0.1:4178/?case=ambiguous) | Interventions → reporter, puis confirmer M ou refuser. Le dossier cite les deux modules. Aucun des choix n’est lancé à l’ouverture. Aucun jugement religieux demandé. |
| [Secours](http://127.0.0.1:4178/?case=manual) | Aucun balayage. Interventions propose création contextuelle pour M3, collage, deux parties audio simulées ou support joint pour M1. Ces trois chemins reprennent le même témoin court et sont dédupliqués. Aucun vrai fichier ni micro. |
| Révision | Commencer l’application de M1. Saisir sans envoyer, revenir au centre via le menu, choisir la nouvelle révision du premier dossier. Utiliser Retour depuis le centre après publication. L’ancienne réponse reste à part. Accueil mène à v2 sans acquis transféré. |
| Retrait | Au détail M1 retirer le passage du mot. Le schéma, la fiche du mot et le terme disparaissent avec leurs marques, le calcul et M3 restent. Le retrait global du droit aux cours produits masque les deux dossiers. Rétablir ne publie rien. Requalifier explicitement au détail du dossier. Le jeton du Dot concerne la détection et l’admission, séparément des travaux déjà reçus. |

## Témoins de la livraison

[Centre](captures/390-D-centre.png) · [Dossier](captures/390-D-dossier.png) · [Traitement](captures/390-D-travail.png) · [Coût incertain](captures/390-D-unknown.png) · [Séance](captures/390-D-seance.png) · [Terme](captures/390-D-mot.png) · [Schéma](captures/390-D-schema.png) · [Résultat](captures/390-D-result.png). Les PDF [Lecture](Lecture.pdf) et [Graphique](Graphique.pdf) sont les exports de non-régression C. L’[aperçu D](captures/390-D-export.png) est contrôlé séparément.

Aucune qualification de fournisseur ou d’appareil physique. Aucun appel de génération, observation de compte réel, nouveau service, sauvegarde, migration, fusion ou déploiement. T08 global et D016 restent ouverts. Arrêt après D.5.
