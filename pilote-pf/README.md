# ATLAS · P-F 1 · Lecture fictive

**Linux x86-64, écran X11 local.** Décompresser le dossier puis ouvrir un terminal dedans. L’essai utilise le Python système, PyQt5 avec QtSvg, libseccomp 2 et /dev/shm. Vérifié sur Debian 13. Aucun serveur ni téléchargement au lancement. Si les prérequis sont absents, le lecteur reste fermé.

```sh
sha256sum -c SHA256SUMS
/usr/bin/python3 -IB lire.py
```

Choisir **Ouvrir le cours fictif** ou appuyer sur Espace. Lire *Le jardin des pluies*, descendre à « Condition de comparaison », avancer d’une partie puis revenir. Le lecteur retrouve la position tant que la fenêtre reste active.

| Commande | Effet |
|---|---|
| Page suivante / précédente, molette | Parcourir le texte |
| ← et → depuis le texte | Changer de partie |
| − et + | 18, 20, 24, 30 ou 40 px de corps français |
| Tab, Espace | Parcourir et activer les boutons |
| Échap, Fermer | Terminer le processus |

**Changer de fenêtre pendant la lecture termine aussi la séance.** Limite expérimentale de 30 minutes depuis le lancement. Relancer pour revenir à l’accueil. Aucun document restauré. Seul A peut être ouvert, B sert à vérifier les refus. Ne remplacer aucun fichier. Aucune entrée pour un cours personnel. Ne pas utiliser sur un poste partagé ou avec affichage distant.

## Rejouer les contrôles

Depuis ce dossier propre, avec strace et QtTest disponibles, exécuter `/usr/bin/python3 -IB essais.py`. Sur une machine sans écran, `env -u DISPLAY /usr/bin/python3 -IB essais.py` utilise le rendu Qt hors écran. Le test vise un environnement minimal comparable à la cible de qualification. Une configuration graphique différente peut échouer au contrôle des chemins ou des écritures. Examiner l’écart avant toute conclusion. Les essais utilisent deux textes publics fictifs et une copie de travail temporaire pour le test d’altération.

Le manifeste couvre le code, les essais, les deux témoins et les ressources ATLAS avec leurs licences. Le dossier est autonome et jetable. Aucune intégration V1/V2. Voir [la qualification et les limites](QUALIFICATION.md). **P-L interdit.**
