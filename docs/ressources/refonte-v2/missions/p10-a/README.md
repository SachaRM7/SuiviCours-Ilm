# App Ilm V2 · P10-A

**Première tranche applicative locale soumise à revue le 12 décembre 2026.** D056 en autorise l'exécution. La validation de la tranche, celle de B et les choix d'architecture restent au propriétaire.

[Comparaison ATLAS / React · 16 planches PDF](Comparaisons.pdf) · [Code](../../../../../v2) · [Matrice et T08](RECETTE.md) · [Reprise B](CHAINE-B.md) · [Architecture et proposition B0](ARCHITECTURE.md)

| Accueil, 390 px | Lecture, 430 px | Rappel, 390 px |
|---|---|---|
| ![Accueil et reprise](captures/390-home.png) | ![Texte français et arabe](captures/430-reader.png) | ![Rappel avant révélation](captures/390-recall.png) |

Autres captures sans retouche · [320 px](captures/320-home.png) · [Publication partielle](captures/390-partial.png) · [Taille 30 px](captures/390-zoom.png) · [Détail en deux volets](captures/1024-detail.png) · [Accueil 1440 px](captures/1440-home.png).

## Lancer l'application

Depuis la racine de la branche **codex/p10-a-local**, Node 24.22.3 et npm 11.19.1 utilisés. Les paquets proviennent du verrou V1 inchangé. Avec le cache public prérempli, l'installation fonctionne hors connexion. Sinon préparer les dépendances publiques dans un environnement isolé sans secrets. Ignorer la première commande si les dépendances sont déjà installées.

```bash
npm ci --ignore-scripts --offline --no-audit --no-fund
npm --prefix v2 run build
npm --prefix v2 start
```

Ouvrir http://127.0.0.1:4178/ sur la machine locale, puis arrêter avec Ctrl+C. Build statique dans v2/dist ignoré par Git. Aucun compte, variable privée ou service à configurer. Le paquet n'a besoin d'aucune branche expérimentale pour démarrer. Les tests de concordance, eux, lisent des objets Git figés.

1. Depuis **Cours**, filtrer sur Groupe A et Méthode. Ouvrir Méthodologie d'étude, la séance 04 puis Reprendre la lecture. Lire le passage bilingue, ouvrir La définition, revenir par bouton, geste sur la poignée ou historique navigateur. Vérifier la position, le focus et le retour à l'index. Sur grand écran, le passage reste visible à gauche.
2. Choisir la partie 3 par le sommaire interne et revenir à l'accueil. H2 change de titre et de partie. Reprendre, changer la taille de lecture puis consulter la synthèse ou la fiche via la séance. La recherche locale ignore les voyelles arabes lors de la comparaison. Le texte présenté reste intégral.
3. Depuis le lecteur, passer aux **Révisions**, commencer, demander un indice, visiter le Carnet puis reprendre la révision. Révéler, comparer et choisir « En partie ». Revenir aux cours puis aux révisions. Le bilan ne crée aucun score global. L'index de révision liste la tentative, son aide et sa version.
4. **Démo** ou le menu ouvre les situations fictives. On peut aussi utiliser la requête `?case=partial` pour la seule partie 2, `old` pour l'ancienne version, `suspended` pour un support sans contexte, `long`, `empty`, `loading`, `error` ou `denied`. Le chargement est maintenu volontairement et l'erreur se répète. Revenir au scénario normal via le sélecteur. Changer de scénario ou recharger réinitialise la session.

## Périmètre du code

- [Entrée](../../../../../v2/src/main.tsx), [application](../../../../../v2/src/App.tsx) et [configuration Vite](../../../../../v2/vite.config.ts) autonomes. envDir et publicDir désactivés, garde de compilation et politique CSP. Aucune modification du shell, du routeur, de l'authentification, des règles, des données ou de la CI V1.
- [Port de lecture et contrôles](../../../../../v2/src/domain.ts), [adaptateur fictif](../../../../../v2/src/fixtures.ts). Données asynchrones annulables, disponibilité, révision, origine et relations entre parties. Sept modules, une séance approfondie, trois parties, deux dérivés lisibles et un rappel. Les autres entrées montrent leur limite. Aucun contenu privé ni génération.
- [Navigation](../../../../../v2/src/navigation.ts), [composants](../../../../../v2/src/ui.tsx), [cours](../../../../../v2/src/Course.tsx), [lecteur](../../../../../v2/src/Reader.tsx), [révision](../../../../../v2/src/Review.tsx) et [mouvement](../../../../../v2/src/motion.ts). Piles, focus et tentatives en mémoire. L'historique du navigateur transporte un identifiant opaque. La reprise n'est garantie dans cette tranche que pendant la session, à disposition comparable.
- [Extraction ATLAS](../../../../../v2/tools/atlas.mjs) par lecture Git des ressources du laboratoire convergé et [empreintes](../../../../../v2/src/atlas/sources.json). Gravures, panorama, signe, glyphes, trois fontes locales avec licences, rôles CSS, styles utiles et paramètres de mouvement. Les trajectoires sont réalisées dans les composants. Les sélecteurs du laboratoire ne constituent pas une API de production. Ilm.html n'est servi que par interception dans le test comparatif, jamais intégré au build.

## Concordance et décision

Base refonte/v2 `f6c64a5eed01613fa9378f866cc7cc4872dcc7fa` vérifiée sur GitHub. Code et preuves [94a5f6a](https://github.com/SachaRM7/SuiviCours-Ilm/commit/94a5f6a50715217e4c0ec0ccb9765dc960c7d140). [Mandat](../P10-A-SOCLE-INTEGRATION-CODEX.md), [plan](../../P10-PLAN-INTEGRATION-REPRISE.md) et [référence D055](../../design/ATLAS-REFERENCE-VALIDEE.md) conservés. Livraison ATLAS cd8ac75be99cca3931570536e42e66e904ad286e, laboratoire 3c9f171611b21706e54353bd81cdbc0fbe2d22f6. Aucun remplacement de l'édition de conception ni fusion de ses branches. Les témoins T01-A, P01-A.1 et B restent séparés.

**Décisions soumises** — accepter ou amender P10-A avec ses résultats T08 locaux, statuer séparément sur la chaîne B fictive, arbitrer maintien des deux entrées et autorité d'écriture. B0 reste une proposition documentaire indépendante. Les lots suivants, les services, le patrimoine privé et les dépenses demandent leurs propres accords. Aucun lot technique ni défaut D016 clôturé.
