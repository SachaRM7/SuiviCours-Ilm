# P03-E — Expérience d'automatisation et traitement des exceptions

12 décembre 2026. **À valider** (D050 proposée ; engagement D044), après validation de [P03-D](P03-D-CONSOLIDATION.md). Base réconciliée : `af9f448f61f603d81854b1fe6a5c7cee0ced0ad8`. P03-F pré-cadré parallèlement sur accord du propriétaire ; clôture F/P03 et passage P04 seulement après validation E et réconciliation. Aucun choix technique, droit, budget ou implémentation validé.

## Objectif et dépendances

Écoute exclusive Q-A03, puis supports admissibles sans production, lancement ou contrôle manuel routinier. D005–D010 : Granola, Dot via MCP métier, backend durable, Claude API seul fournisseur cible de génération, visuels par code, provenance et patrimoine. D018/D019 : publication partielle, parole claire du professeur fidèlement restituée sans obligation de référence externe, ajouts contrôlés séparément, intervention seulement nécessaire. D013/D014 restent propositions. D033/K3 et D041/R3 volontaires et distincts du pipeline ordinaire ; D035/D036 hors ligne qualifié ; D039–D043 maintenues.

Sources : [pipeline](../03-PIPELINE.md), [P03-A](P03-A-BESOINS-USAGES.md) B-A03/05/06/08/10/14–16/22–30, EX-01/02/06/07/08/12/15–22/24 ; [M1-R](P03-B-CONSOLIDATION.md), [P03-C](P03-C-CONSOLIDATION.md), [P03-D](P03-D-CONSOLIDATION.md), [UX-01/07/09/10](P02-E-SYNTHESE.md), [audit données](../audit/P01-A-DONNEES-SECURITE.md), [complément](../audit/P01-A1-COMPLEMENT.md). Défauts A-13/14/16/17 et risques jobs A-21–23 restent ouverts D016.

| Sous-lot | Périmètre et livrable | État |
|---|---|---|
| E.1 | [Détection/import/rattachement](P03-E1-IMPORT-RATTACHEMENT.md), contrat de réception, association et secours, IM1/IM2 | Livré pour consolidation, IM2 retenu (D045) |
| E.2 | [Production autonome des supports](P03-E2-PRODUCTION-SUPPORTS.md), dépendances, sélection contextualisée, AU1/AU2, rendu et indépendance K3/R3 | Livré pour consolidation, AU2 retenu (D046) |
| E.3 | [Rigueur religieuse, admissibilité et publication](P03-E3-ADMISSIBILITE-PUBLICATION.md), provenance et preuve, contrôles, dépendances, PU1/PU2 et requalification | Livré pour consolidation, PU2 retenu (D047) |
| E.4 | [Exceptions et reprises ciblées](P03-E4-EXCEPTIONS-REPRISES.md), trois conduites, critères d'escalade, action humaine, AR1/AR2, abstention et non-duplication | Livré pour consolidation, AR2 retenu (D048) |
| E.5 | [Supervision, notifications et contrôle](P03-E5-SUPERVISION-CONTROLE.md), centre de contrôle, NO1/NO2, permissions, journal, coûts et limites | Livré pour consolidation, NO2 retenu (D049) |
| E.6 | [Référence fonctionnelle consolidée](P03-E-CONSOLIDATION.md), 20 parcours PE, 60 états conservés, liens besoins/scénarios/CR2, contrôles et reports | Livrée pour validation (D050 proposée) |

Découpage proposé ajustable. Ne pas redemander les fournisseurs cibles, la publication partielle ni l'écoute exclusive.

## Frontières et critères de sortie

T01/D016 : inventaire, préservation des identités/versions/objets, restauration isolée avant migration. T02/T03 : accès Granola intégral (pagination, délais, version, permissions), surveillance réelle du Dot et fallback backend, idempotence, OAuth/scopes, commandes métier, journal et révocation. T04/T05/T06/T07/T09 : Claude, outils religieux autorisés, qualité, exactitude, provenance, rendu, admissibilité, coûts, reprise et recette d'autonomie. T08/P09/P12 : confidentialité locale, CP/SU, reprises et conflits, accessibilité FR/AR, mobile/ordinateur. Réglages privés et données de cours hors dépôt public. Réconcilier F et E avant clôture. Aucun nouveau choix de DA, schéma ou signature MCP.

Décrire parcours nominal et secours, distinguer disponibilité/rattachement/contrôle/publication/exception, prévoir cas valide et échec pour chaque frontière, preuves/choix/conséquences de chaque intervention, droits et coûts à qualifier, journal et états accessibles sans bloquer étude. Aucun blocage pour référence absente seule ; aucun doublon, écrasement, appel payant implicite ou état fictif. Tests et inconnues explicités. Aucun accès privé, code, achat, appel réel ou déploiement.
