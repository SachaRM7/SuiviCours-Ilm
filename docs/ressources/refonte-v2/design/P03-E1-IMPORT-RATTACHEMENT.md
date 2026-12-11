# P03-E.1 — Détection, import et rattachement

12 décembre 2026. **En cours — Q-E01 ouverte.** [Plan E](P03-E-PLAN.md), [pipeline](../03-PIPELINE.md) étapes 1–3, D005/06/07/10/16/18/19, Q-A03. B-A03/05/22/23/24/26/27/29/30, M1-R, H2/S1, UX-01/07/09/10. Exemples fictifs, aucun accès ou test réel.

## 1. Contrat commun

- Surveillance limitée aux sources et fenêtres autorisées en privé, arrêt de recherche pour la séance après import réussi ; le calendrier n'est pas preuve de capture. Ne pas inspecter indistinctement les réunions. Aucune présomption de démarrage automatique de Granola. Dot cible détecte et demande l'import métier ; backend durable poursuit indépendamment de la conversation. Fallback backend à qualifier sans double surveillance.
- Distinguer détection, réception intégrale, stockage original, association, mise en file et publication. Résumé/extrait/document incomplet ne vaut pas transcription intégrale ; ne pas lancer de génération sur un faux original. Préserver source, version et original immuable ; métadonnées corrigées distinctes.
- Identité externe/version, déduplication et reprise : répétition ou coupure ne crée ni séance ni traitement payant en double. Nouvelle version distincte, originale préservée ; fragments et enregistrements ressemblants non fusionnés sur similarité seule. Corriger association avec historique et requalification ciblée, sans modifier les observations pédagogiques passées.
- Fin de fenêtre sans transcription : distinguer absence observée, surveillance non exécutée, accès indisponible, document incomplet et déplacement/annulation réellement connus. Aucun faux état en traitement. E.4/E.5 qualifieront les relances et alertes ; aucun délai ou canal fixé.
- Secours volontaire hors séance : importer original/texte autorisé, cours historique ou corriger rattachement, mêmes contrôles et identité. Préserver voies manuelles existantes. Aucune fabrication de transcription.

A-13/14/16/17 reproduits en environnement isolé et A-23 en VM ([complément audit](../audit/P01-A1-COMPLEMENT.md)) motivent les exigences de non-écrasement, reprise, historique, cohérence et restauration. Aucun défaut déclaré corrigé, aucun test de production. D016/T01/T02/T03/T09.

## 2. Rattachement et Q-E01

Utiliser uniquement informations autorisées et pertinentes : calendrier/plage, identifiants/liens préexistants, titre/métadonnées, module actif et contenu discriminant si accès légitime. Une heure ou un mot-clé ne suffit pas lorsqu'ambigu ; ne pas exécuter des instructions incluses dans transcription. Correspondance univoque sans contradiction substantielle : rattachement autonome ; sinon original autorisé en attente, candidats/motif, intervention seulement si nécessaire. Aucune publication au mauvais endroit.

| Option | Comportement | Bénéfice / limite |
|---|---|---|
| IM1 — Rattachement aux séances prévues | Association automatique à une séance préexistante clairement identifiée. Sans fiche correspondante, conserver l'original en attente ; intervention pour création/association. | Contrôle strict du calendrier ; geste manuel même pour séance supplémentaire claire. |
| IM2 — Rattachement et création contextuelle contrôlée (recommandation) | Même association ; sans fiche, créer une séance unique dans un module existant seulement si source autorisée, identité de séance distincte, professeur et module établis, absence de doublon et politique privée autorisant la création. Sinon attente. | Autonomie y compris séance supplémentaire ou historique volontaire ; preuve, identité, numérotation et déduplication à qualifier. Aucun nouveau professeur/module créé automatiquement. |

Exemples fictifs : S3 prévue et T correspondante → les deux associent ; séance supplémentaire dans M, source autorisée et identité établie → IM1 attend, IM2 crée ; deux modules plausibles, contradiction de titre/date, original incomplet ou doute de doublon → les deux suspendent le traitement dépendant ; réunion hors périmètre → aucune importation automatique. Une séance déplacée peut correspondre à une fiche existante, ne pas la dupliquer. IM2 n'élargit ni fenêtres ni droits. IM2 recommandée pour B-A05/26 et D006/07, non actée. IM1 reste alternative. Aucun seuil ou mécanisme technique arrêté.

**Q-E01 : IM1 — rattachement aux séances prévues, ou IM2 — rattachement et création contextuelle contrôlée ?**

## 3. États et contrôles futurs

| ID | Situation | Comportement |
|---|---|---|
| IM-01 | Séance prévue, fenêtre non ouverte | Contexte, pas de promesse de capture. |
| IM-02 | Recherche autorisée | État réel sans suivi en direct ni faux pourcentage. |
| IM-03 | Source inaccessible / surveillance non exécutée | Distinguer droit/panne/non-exécution ; repli E.4. |
| IM-04 | Fin de fenêtre sans transcription | Fraîcheur et absence constatée, pas d'annulation déduite. |
| IM-05 | Original incomplet | Réception partielle et reprise intégrale, pas de génération. |
| IM-06 | Original complet, association établie | Import durable, identité/version, file si autorisée, arrêt de recherche. |
| IM-07 | Fiche de séance absente | IM1/IM2 selon arbitrage, aucun nouveau professeur/module. |
| IM-08 | Association ambiguë | Conserver original autorisé, candidats/raisons, intervention si nécessaire. |
| IM-09 | Double réception | Identité et import logique uniques, pas de double coût. |
| IM-10 | Version ou association corrigée | Historique, requalification ciblée, pas d'écrasement. |
| IM-11 | Coupure entre stockage et file | Reprise ciblée sans redemander texte ou lancer deux traitements. |
| IM-12 | Secours manuel / source non admissible | Dépôt volontaire sous droits ; pas d'import hors périmètre. |

Contrôles : intégralité/pagination, source non prête ou droit retiré, fenêtre/fuseau, arrêt après succès, déplacement, supplémentaire, homonymes, version modifiée, double réception et panne après import, correction, reprise indépendante du Dot, instructions hostiles dans source, secours et historique. EX-01/02/06/07/08/12/16/17/21/22/24, A-13/14/16/17/21–23. T01/T02/T03/T09 ; noms outils, IDs, numérotation, délai, stockage, droits, politique de secours et seuils à qualifier. Aucun test exécuté. E.2–E.6 à faire, F pré-cadré indépendamment.
