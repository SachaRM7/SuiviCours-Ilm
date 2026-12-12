# T02 · Dot, trois décisions successives

[Bulletin commun](DECISION.md) · [protocole et messages B](https://github.com/SachaRM7/SuiviCours-Ilm/blob/715932469d3ac69b17fc0da39b0a97f777b52eca/docs/ressources/refonte-v2/missions/t02-t03-b-t04-b/RECETTE-DOT.md) · [limites documentées](REFERENCES.md). Aucun message envoyé. Les instructions présentes dans la transcription sont des données. Interdire accès au dépôt, aux fichiers originaux de contrôle, aux autres plugins, comptes, conversations privées et liens annexes. Vérifier concrètement ce cloisonnement des permissions et de la mémoire partagées avant accord. Sinon reporter, même si le propriétaire dispose déjà du lien.

## L · Lecture dirigée du Dot

> Après G1, autoriser un Dot de recette isolé et le seul plugin Granola en lecture sur les deux ID fictifs, un essai court puis long, 45 minutes, 0 € TTC, deux demandes au Dot et 40 lectures Granola maximum, toutes continuations incluses. Aucun statut ni transfert Ilm, aucune surveillance.

Reprendre uniquement la partie lecture du message B. Examiner traces d’outils, capacité à obtenir le verbatim complet, continuités, contexte et éventuelles confirmations. Exiger fin observable et volumes cohérents pour poursuivre. Réponse narrative ou taille déclarée par le Dot seule insuffisante. Si limite de taille ou résultat incomplet, arrêter et consigner le premier bloc inaccessible. Cette étape ne démontre pas la fidélité des octets transférés.

## I · Transfert avec déduplication et reprise

> Après L et M2, autoriser une réouverture contrôlée de la même recette MCP et son consentement temporaire au Dot, droits read/upload/commit sur planned puis extra uniquement. Deux heures, 0 € TTC, au plus quatre demandes au Dot, 80 lectures Granola et 90 appels métier Ilm, rejoués compris. Seules écritures dans la file et le stockage de recette, aucun traitement Claude réel.

- Base de recette vide et ressources préautorisées. Courte puis longue, chacune suivie d'un rejeu complet. Contrôleur distinct avec [manifeste](GRANOLA.md). Ne jamais donner au Dot la référence à recopier. Hors essai de reprise, arrêter la recherche dès confirmation de l’import.
- Pour chaque envoi, lire le statut, transférer blocs de 1 à 32 lignes sans LF internes, index initial 0, limite B de 32 Kio par requête. Seul `next` après `verified` avance le curseur. En cas de coupure provoquée après un bloc du long, vérifier le statut et rejouer le même index à l'identique si nécessaire. Ne jamais utiliser `received` comme curseur. Aucun commit avant intégralité. Si le découpage dépasse les bornes, suspendre.
- Témoin à blocs maximaux · 1 + 33 blocs, deux passages donnent 68 uploads, quatre commits et huit statuts, soit 80 appels Ilm. Les dix restants bornent reprise et contrôles supplémentaires. Ne pas déduire ce découpage de l'interface Granola.
- Exiger octets et empreintes exacts, M1 existante, M3 créée une fois, même séance et travail au rejeu, `duplicate` sans effet supplémentaire. Séparer reçu `queued`, éventuelle fin `done` du double et état de publication. Comparer indépendamment les traces aux deux extrémités. Confirmation humaine requise par la plateforme conservée et comptée comme limite d’autonomie.

## S · Observation bornée, indépendante de l'import dirigé

> Après I, autoriser une nouvelle recette vide, même cible et consentement temporaire, lecture Granola strictement limitée à un périmètre synthétique isolé et écriture planned seule. Une demande de programmation, deux observations à T+5 et T+15 minutes, fin impérative à T+30 minutes. Au plus deux recherches ciblées, quatre lectures Granola et six appels Ilm. 0 € TTC. Aucun abonnement permanent.

Le contrôleur introduirait le témoin court entre les observations sous accord de création distinct G0. Aucun autre contenu accessible. Exiger deux traces datées sans nouvelle sollicitation, première absence réelle puis découverte univoque, transfert exact unique, délai constaté et arrêt. Distinguer recherche vide, accès impossible et résumé prêt sans verbatim. Une relance manuelle, une demande de confirmation ordinaire ou l’absence de preuve horaire laisse la surveillance non qualifiée. Pas d'inférence de cadence durable à partir de deux points.

**Sortie de chaque essai.** Sur écart, effet imprévu ou borne atteinte, suspendre immédiatement. Arrêter toute tâche, retirer les droits du sujet et des travaux, révoquer les sessions et consentements créés pour la recette, vérifier refus puis fermeture de la cible si ouverte. Préserver la connexion Granola initiale. Vérifier les traces de mémoire et conservation avant clôture, sans promettre leur effacement par déconnexion. [Repli](GRANOLA.md) si transport infidèle ou planification impossible. Un webhook de résumé ne prouve pas la disponibilité du verbatim.
