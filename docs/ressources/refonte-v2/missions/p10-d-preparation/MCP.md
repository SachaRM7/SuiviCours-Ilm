# T03 · Cible de recette et MCP Ilm

[Bulletin](DECISION.md) et [références techniques](REFERENCES.md) applicables à chacune des trois décisions. Les témoins FastMCP sur boucle locale et les clés éphémères de B ne fournissent ni hébergement, ni émetteur de confiance, ni politique de production. Aucune URL active proposée.

## M0 · Valider une cible fermée, avant exposition

> Demande de revue T03/T08 par opérateur et vérificateur de sécurité sur une cible de recette préexistante et autorisée, isolée, sans ingress public. Deux heures, 0 € TTC, zéro appel distant, au plus 40 requêtes internes synthétiques. Identités de test distinctes, lecture de configuration expurgée et transactions sur leur espace jetable seulement.

- [ ] Approuver auparavant la cible, son responsable, la région, les dépendances, le coût de fermeture, les règles et droits effectifs, le domaine dédié et l’émetteur. Si manquants, soumettre création/configuration séparément avec devis borné. Tester comptes étrangers, dépendances vulnérables, secrets absents du client et impossibilité d'atteindre V1 même avec un appel malformé.
- [ ] Modéliser usurpation de ressource, rebinding, jeton détourné, fuite par erreur ou journal, élévation de droit et épuisement de quota. TLS valide, adresse exacte avec chemin /mcp, filtrage réseau, Host attendu en bordure, contrôle Origin, liste fermée et refus 403 sur origine étrangère. Justifier et tester le cas sans Origin pour clients natifs authentifiés. Neutraliser les en-têtes transférés non fiables. Borner débit, taille, durée et concurrence, aucune redirection vers une autre cible.
- [ ] OAuth 2.1, code + PKCE S256, état lié à la requête, redirection exacte sans joker, découverte de ressource protégée RFC 9728 et de l’émetteur attendu, paramètre resource exact, audience Ilm unique, client enregistré compatible. Valider signature, algorithme autorisé, émetteur, sujet lié au compte, expiration courte, identifiant de jeton, portée `ilm.demo` du témoin et droits par ressource côté serveur. Rotation, révocation, échec de renouvellement et retrait du sujet. Aucun jeton Granola retransmis.
- [ ] Aucun corps, paramètre sensible ni Authorization dans les journaux de passerelle, serveur, traces et erreurs. Vérifier 401 sans jeton, refus avec audience/émetteur incorrects, jeton expiré ou révoqué, droit insuffisant et accès croisé. Revoir la protection des données de test, la purge et le coupe-circuit.

Réussite si toutes les cases ont une preuve et si les refus sont sans effet. Sinon bloquer M1. Sortie par fermeture du banc, retrait des habilitations et preuve de non-exposition.

## M1 · Exposition temporaire de contrôle

> Après M0 et accord explicite d’exposition, autoriser le seul vérificateur sur l’adresse HTTPS de recette, 30 minutes, 0 € TTC, 12 sondes fonctionnelles au plus, aucune note ni écriture. Cible déjà approuvée, sans tunnel ni déploiement implicite.

Valider depuis la bordure le certificat et le chemin, le défi 401, la découverte OAuth et le refus des cibles/origines étrangères. Comparer les journaux expurgés. Arrêter sur route inattendue, défaut de filtrage ou écart de version. Réussite si tous les refus prévus sont observés et aucun effet produit. Refermer l’accès et vérifier la fermeture. Aucune installation de plugin.

## M2 · Connexion du client de recette en lecture

> Après M1, autoriser une fenêtre dédiée de réouverture et de connexion du seul client ChatGPT de recette à Ilm, 45 minutes, 0 € TTC. Au plus 8 appels d’outil, tous de statut. Aucun transfert, aucun accès Granola. Réutiliser la cible contrôlée, aucune administration exposée.

Reprendre la [procédure Dot de B](https://github.com/SachaRM7/SuiviCours-Ilm/blob/715932469d3ac69b17fc0da39b0a97f777b52eca/docs/ressources/refonte-v2/missions/t02-t03-b-t04-b/RECETTE-DOT.md) pour consentement explicite et découverte. Exiger uniquement les outils prévus `ilm_status`, `ilm_upload`, `ilm_commit`, ces deux derniers sans droit d’usage. Statut planned en attente à zéro, extra refusé. Retirer le droit et vérifier le refus, révoquer le jeton et constater 401. Interdire toute utilisation nouvelle et contrôler séparément les travaux acceptés. Fermer passerelle, sessions, consentement et accès de recette.

Une future fenêtre Dot exige que l'autorisation mentionne explicitement la réouverture de la même cible, la nouvelle liaison temporaire et ses droits. En cas de changement, reprendre les contrôles concernés. Un consentement réussi ne prouve ni complétude, ni écriture, ni planification.
