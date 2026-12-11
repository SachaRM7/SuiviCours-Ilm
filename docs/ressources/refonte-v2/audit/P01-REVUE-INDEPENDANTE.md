# P01 — Revue indépendante de P01-A (ChatGPT)

Date : 11 décembre 2026. Livraison examinée : `2cea88aea05e46cd6340a4d5b0f0ff1e180707c0` (parent `9ac1e0e`, base applicative identique). Statut : revue intermédiaire, P01-B en cours ; P01-A recevable mais à compléter et à valider par le propriétaire ; P01-C non engagé.

## Vérifications réellement effectuées

- GitHub : HEAD de refonte/v2 = livraison annoncée ; diff du commit : 9 Markdown et 2 PNG, aucun fichier applicatif modifié ; 0 workflow associé au SHA. main reste sur a49c6f8. Lecture du référentiel, des cinq rapports et de leurs deux captures fictives (1440×900, 390×844, polices de repli et bannière émulateur). Les observations visuelles ne sont pas une recette réelle de l'iPhone.
- Relecture ciblée de `pipelineParsers.ts`, `libraryRepository.ts`, `TreatmentPage.tsx`, `SourceValidationPage.tsx`, `promptRepository.ts`, `ArtifactEditorPage.tsx`, `exportLibrary.ts`, `functions/index.js` et `public/sw.js`.
- Exécution locale indépendante du parseur : Node 22.16.0, fichier copié depuis le résultat GitHub et vérifié par `git hash-object` = `56d646973c08ef48380e64dd68b901bad793f335` (blob exact). Aucun Firebase, réseau, compte réel ni génération IA utilisé.

```js
import {parseReferences} from './pipelineParsers.ts';
const row = (status) => '| 1 | Note | Exemple | Formulation | كتاب | Document fictif | '+status+' |';
console.log(parseReferences('Sortie sans tableau').length); // 0
console.log(parseReferences(row('inconnu'))[0].statutAuto); // exacte
console.log(parseReferences(String.raw`| 1 | Note | A \| B | Forme fictive | كتاب | Document fictif | paraphrase |`)[0].sourceIdentifiee); // كتاب
console.log(parseReferences(row(''))[0].statutAuto); // exacte
console.log(parseReferences('Note | Divers | Exemple | Formulation | كتاب | Document fictif | inconnu')[0].statutAuto); // exacte
console.log(parseReferences(row('non exacte'))[0].statutAuto); // exacte
```

Commande : `node --experimental-strip-types --input-type=module` dans un dossier temporaire contenant le fichier exact. Les trois derniers cas complètent les reproductions de Codex. L'absence de tableau est un résultat du parseur, pas une preuve indépendante de l'état de l'interface.

## Vérification des risques prioritaires

| Constat | Conclusion indépendante et preuve | Exigence proposée |
|---|---|---|
| A-15, A-21, A-22 | Confirmés statiquement : libraryRepository:1069–1101 écrit les références par rang sans retrait des anciennes ; promptRepository:122–154 relit les validées sans lot courant ; TreatmentPage:787–847 marque l'étape avant parsing et décisions ; :203–205 teste seulement fait. Parseur reproduit sur 6 cas, dont 3 supplémentaires. | État d'extraction distinct de validation et publication, résultat zéro explicitement reconnu, lot versionné, pas de statut exact par défaut, preuve documentaire effective. Séparer classement textuel et preuve d'authenticité/consultation. |
| A-14 | Confirmé statiquement : libraryRepository:557–700, 701–741. Version issue de la tête, écritures séparées, suppression du parent et recréation à v1 ; restauration depuis version choisie si tête absente. Aucun test concurrent Firestore indépendant. | Historique append-only, identifiant stable, contrôle de concurrence et échec intermédiaire, tests de recréation/restauration. |
| A-17 | Confirmé statiquement : exportLibrary:6–12, 79–151 et libraryRepository:1427–1459. ZIP export de consultation, pas sauvegarde complète ; image non OK ignorée. L'export nominal de Codex ne prouve aucune restauration. | Distinguer export de lecture et sauvegarde ; inventaire, manifeste, contrôle d'intégrité et exercice de restauration isolé avant toute migration. |
| A-25 | Confirmé statiquement : saveArtifact/restoreArtifactVersion ne réappliquent pas downstreamSteps ; isUnlocked ignore obsolete. | Cohérence des dépendances sur toutes les mutations, pas seulement la relance. |
| A-18/A-19/A-23/A-34 | Garde UID conditionnel à une valeur non vide, worker sans contrôle de transition avant running, accès Firestore global au compte autorisé, déploiement sans règles. Pas de preuve d'exposition en production. | Qualification de la configuration réelle seulement sous autorisation dédiée ; tests locaux des limites de rôle, identité, doubles demandes et reprise ; aucun test externe intrusif. |
| A-32 | Code SW confirme absence de précache des chunks et fallback HTML non limité aux navigations. Page vide reproduite par Codex ; pas de relecture offline indépendante. | Recette de chargement, erreurs hors ligne, données privées et mise à jour des builds, à distinguer du choix produit de lecture offline. |

## Compléments de revue (propositions de suivi, sans renuméroter l'audit initial)

- R-01 (extension A-25, gravité majeure proposée, statique) : `saveReferenceDecision(s)` (libraryRepository:1127–1178) et `SourceValidationPage.tsx:201–224` ne réappliquent pas le graphe d'obsolescence lors d'une modification des choix de sources. Cas à recetter : fiche déjà publiée, modification du texte/source, ancien support marqué à jour.
- R-02 (clarification A-27) : le tableau du rapport pipeline évoque « reprise automatique par partie absente » mais `TreatmentPage.tsx:597–628, 650–674` repart d'un tableau vide, puis appelle chaque partie à chaque relance. Corriger la description documentaire si aucun autre mécanisme prouvé ; tester avec stub sans coût.
- R-03 (reproductibilité) : le harnais complet est signalé dans une archive hors dépôt, non accessible dans la présente session ChatGPT. Le protocole est détaillé, mais je n'ai pas rejoué les scénarios émulateur/Chromium. Demander preuve durable ou archive transmissible avec empreinte et instructions ; vérifier l'environnement Node 22 de la CI, la recette Codex ayant utilisé Node 24.
- R-04 (périmètre UX) : 20 URL ouvertes sur deux tailles n'équivalent pas à 20 parcours entièrement exercés. Les deux seules captures concernent la synthèse. Les interactions documentées sont surtout desktop ; plusieurs variantes et états restent statiques. Les avis npm audit ne prouvent pas à eux seuls une vulnérabilité exploitable ; demander qualification, sans mise à jour de dépendances pendant l'audit.

## Revue produit/UX intermédiaire (P01-B)

Observé sur les deux captures : chevauchement manifeste retour/titre ; répétition du titre, grande en-tête avec compteurs ressources et workflow, onglets documentaires et commandes de réparation avant le contenu. Sur le mobile 390×844, les compteurs, marque et onglets occupent presque tout le premier écran ; aucun texte de cours n'est visible sur la capture. L'émulateur et les polices bloquées limitent la fidélité ; ne pas en déduire une mesure physique. Le problème est plus large que le chevauchement CSS : hiérarchie centrée sur la production plutôt que l'apprentissage (D005). Recommandation : traiter lecture, reprise et révision comme activités principales, dissocier les outils de production, sans encore fixer un écran ou une DA.

La révision actuelle (RevisionPage.tsx, rapports A-06/A-35) expose des cartes/extraits et marques binaires, pas de preuve de maîtrise ou progression pédagogique. Préserver les données existantes et distinguer à l'avenir quantité de supports, activité d'étude et maîtrise. Les mécanismes précis restent à concevoir et valider en P03. Pas d'affirmation sur les préférences pédagogiques non confirmées.

P01-B reste incomplet : captures des autres parcours, états vides/lents/erreur, lecteur FR/AR avec polices réelles, accessibilité et iPhone/Safari physique restent ouverts. La prochaine recette devra permettre une vraie analyse comparée ; ne pas engager P02 avant revue croisée.

## Verdict et prochaine action

La livraison est sérieuse, cohérente et respecte la séparation documentaire. P01-A n'est pas définitivement validé : preuves émulateur non rejouées indépendamment, concurrence, restauration, sécurité de configuration et couverture UX encore ouvertes. Proposer le complément ciblé P01-A.1 (pas un nouvel audit intégral), puis terminer P01-B/P01-C. Ne pas exiger que les défauts de l'ancienne application soient corrigés pour reconnaître l'audit ; exiger qu'ils soient prouvés/qualifiés, tracés et que les limites restantes soient explicitement arbitrées. Sauvegarde/restauration réelle et accès/IAM de production requièrent un protocole privé autorisé ; aucun travail de production ou d'intégration nouvelle n'a été exécuté. Aucun arbitrage architectural ou esthétique acté par cette revue.
