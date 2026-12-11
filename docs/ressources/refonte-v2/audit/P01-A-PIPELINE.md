# P01-A — Pipeline documentaire et IA

Base `9ac1e0e`. Les valeurs de modèles, caractéristiques opérationnelles et prix ci-dessous décrivent la configuration et la documentation présentes dans le dépôt. La disponibilité, la facturation, les quotas et les politiques des services distants restent à vérifier.

## Entrées, étapes et publication

Le formulaire `NewCoursePage.tsx` propose un professeur, un module, un numéro et une date, puis ouvre le traitement. Le titre et l’audio sont facultatifs selon le parcours. La correction peut commencer à partir d’un texte collé sans transcription enregistrée. Dans `TreatmentPage.tsx:109–207`, les étapes suivantes s’ouvrent selon le drapeau `fait` du prérequis.

| Étape | Déclencheur et entrée | Fournisseur/modèle configuré | Sortie, contrôle, sauvegarde |
|---|---|---|---|
| Transcription | Déposer/sélectionner audio, relancer la transcription de toutes ses parties, ou coller le texte. Téléversement avant appel. | Groq Whisper Large V3 par défaut, Meta Muse Voice Transcribe en option. Pas de modèle texte de `/prompts` appliqué dans ce chemin ; consigne Whisper côté serveur, biais de vocabulaire pour Muse. | Résultat par partie joint par le client et placé en brouillon. Relecture puis enregistrement Markdown en `transcription_brute`. Multi-parties séquentielles ; pas de reprise automatique à la partie interrompue. La relance repart de la première partie, comme le confirme le complément P01-A.1 (R-02). |
| Correction | Texte brut annexé si présent, ou préparation manuelle et collage direct ; vocabulaire de module. | OpenCode Go Qwen 3.8 Max recommandé. | Markdown `transcription_corrigee`, bloc `TERMES_NOUVEAUX` récolté. La sauvegarde marque également la transcription faite. Étape de correction sans original possible. |
| Synthèse | Correction enregistrée, modèle sélectionnable. | OpenCode Go GLM-5.3 recommandé. | Markdown `synthese` ; `TITRE_COURT` remplace le titre et repasse en attente de validation ; termes extraits de « Points de définition ». |
| Sources | Synthèse enregistrée, sortie collée ou résultat du job, bouton « Extraire les références ». | OpenCode Go Qwen 3.8 Max recommandé. Aucun appel de recherche documentaire identifié. | Tableau Markdown → documents `references/ref-NN` ; statut exact, paraphrase, allusion, introuvable ; UI de décisions sur texte/source. Aucun artefact du tableau brut publié. Le drapeau d’étape est posé avant parsing et validation. |
| Fiche | Étape sources marquée faite, synthèse et références déjà validées si présentes, via le gabarit. | OpenCode Go Qwen 3.8 Flash recommandé. | Fiche Markdown enregistrée, réutilisée par le mode révision et le prompt image. Contrôle humain possible avant clic « Enregistrer ». |
| Image | Après fiche : prompt image depuis la fiche, dépôt du résultat d’un outil externe, vérification. | OpenCode Go Qwen 3.8 Flash pour le texte. Générateur d’image hors app ; contrôle via copie d’un prompt puis saisie manuelle. | `prompt_image`, image Storage + document `images`, décision conforme/défauts et prompt de réparation copiable. Le même drapeau couvre stockage du prompt et existence de l’image, alors que la vérification est indépendante. |
| Vocabulaire | Effet secondaire d’une sauvegarde correction/synthèse. Écran de gloses et cartes de révision en lecture. | Texte déjà produit, aucun appel fournisseur supplémentaire. | Clé translittérée normalisée ; conservation de la glose initiale, alternatives et occurrences. Pas de validation humaine obligatoire avant réinjection dans des prompts. |

Le prompt effectif dérive du document actif à version maximale pour l’étape, puis des variables mises à disposition `professeur`, `duree`, `vocabulaire`, `sources_validees` (`promptRepository.ts:36–50,87–197`). L’annexe automatique `CONTENU SOURCE` suit un séparateur constant. Le parcours copie manuelle peut proposer les sources à coller séparément. `/prompts` modifie titre, gabarit, état et métadonnées de modèle en place. Le traitement utilise son propre sélecteur. Les numéros de versions contenus dans Firestore et l’historique des prompts actifs ne sont pas connus par la lecture du dépôt.

## Fournisseurs et limites

| Implémentation serveur | Contrats constatés et coût potentiel |
|---|---|
| OpenCode Go (`functions/index.js:185–270`) | Session dérivée de l’utilisateur et du cours ; Qwen 3.8 Max/Flash via Messages, GLM-5.3 via Chat Completions. Budgets par étape 16k correction, 8k synthèse/sources, 5k fiche, 3k image. Dépend du compte, du contrat et du modèle actif. |
| Anthropic (`142–183`) | Messages, `max_tokens: 12000`, défaut codé `claude-sonnet-5-20260715`. Retourne les blocs texte joints. Aucun appel d’outils ni schéma en sortie. Tarification et disponibilité à vérifier. |
| OpenAI (`100–140`) | Responses, effort medium, défaut codé `gpt-5.6-luna`. Vérifie réponse HTTP et texte présent. Coût potentiel et disponibilité à vérifier. |
| Groq texte (`359–532`) | `qwen/qwen3.8-27b` autorisé, sortie plafonnée à 1 000 tokens. Découpe seulement la correction longue avec marqueur reconnu, parties de 2 400 caractères, attente 61 s, contrôle de certains motifs de troncature et suppression de rapports de segment. Les budgets et la capacité effective du compte restent inconnus. |
| Groq Whisper (`603–649`) | Requête multipart, contexte français avec termes arabes. Un bloc sans diarisation. L’aide indique Free Tier ; ni disponibilité ni gratuité effective testée. |
| Meta Muse (`818–1025`) | Conversion ffmpeg mono WAV PCM 24 kHz, segments de 570 s, soumission multipart séquentielle, biais FR/AR et mots-clés bornés, tours annotés par locuteur dans la réponse. Coût indicatif de l’aide ~0,18 USD/heure, sans vérification. Vérifier la stabilité des identifiants de locuteurs entre segments. |

Un dépôt est borné à 25 Mio de part et d’autre. La durée totale, le nombre de parties et le volume de texte réinjecté n’ont pas de quota métier constaté. Le worker texte dispose de 1 800 s. Le callable audio et la génération directe sont à 540 s. Les erreurs HTTP ou les réponses vides sont traitées selon l’adaptateur. La correction Groq contrôle des motifs spécifiques, tandis que le chemin normal n’applique pas de contrat uniforme de complétude ni de journal des tokens et coûts.

## Cycle d’un job texte

1. `TreatmentPage.tsx:548–594` fabrique le prompt côté navigateur. `startPipelineJob` authentifie, valide des champs chaîne et la liste d’étapes, écrit un document `queued`, puis enfile le job.
2. `processPipelineJob` lit le document, vérifie l’UID attendu selon la configuration et passe `running`. Cloud Tasks est configuré pour un dispatch simultané et une tentative. Le job et le brouillon sont mis à jour en transaction en cas de succès. Le prompt est retiré à la fin normale.
3. `aiJobsRepository.ts:64–95` suit les 30 entrées les plus récentes. Le shell signale les traitements et résultats ; la page de traitement applique le dernier résultat non acquitté par étape dans le lot observé. L’utilisateur relit, édite et sauvegarde pour publier.
4. Le navigateur remplace le brouillon entier après temporisation. L’audio utilise le callable direct, sans ce cycle de file. Il accumule les sorties partielles en mémoire puis en brouillon. Le contrôle `queueingStep` ou l’activité affichée servent d’anti-double clic, sans identifiant de requête durable fourni au serveur.
5. « Relancer » conserve les artefacts et marque les dépendants obsolètes. Les sauvegardes/restaurations depuis le lecteur/éditeur rafraîchissent leur propre étape sans réappliquer le graphe. Les lecteurs signalent l’obsolescence à des endroits distincts. Aucune relation stockée entre une version de sortie et les versions exactes de ses entrées.

## Rigueur documentaire

`texteCours`, `texteExact`, `texteArabe`, statut et décisions séparées sont à préserver. Le job sources part d’une synthèse, où la provenance de chaque formulation peut déjà être perdue. Un statut parsé ou une marque de validation représente une classification ou un choix d’interface. Le modèle ne conserve ni identifiant externe de passage, ni édition/pagination fiable, ni preuve de consultation, ni date de vérification. La transcription brute peut être déposée, éditée, versionnée ou écartée. La diarisation aide à séparer les interlocuteurs dans Muse mais ne fixe pas l’identité du professeur ni le passage d’origine.

## Constats pipeline

| ID et domaine | Gravité · priorité · statut | Preuve et attendu → réel | Impact · recommandation · dépendances |
|---|---|---|---|
| A-21 · validation et publication | Critique · haute · reproduit en recette locale | `TreatmentPage.tsx:203–205,787–847` et `SourceValidationPage.tsx:201–224` ; fiche après arbitrage → sortie sans tableau essayée, statut « Fait » affiché sans écran de validation ; le déverrouillage dépend du drapeau. | L’absence de résultat valide peut être présentée comme une étape terminée. Distinguer détection, décision d’absence, validation et publication. Dépend de A-15, A-22 et des règles d’arbitrage. |
| A-22 · provenance | Critique · haute · confirmé statiquement et parseur reproduit | `pipelineParsers.ts:26–54,110–129,185–199` ; statut inconnu conservé comme incertain → défaut `exacte`, et pipe échappé décale les champs. Aucune preuve documentaire dans `CourseReference`. | Citation mal attribuée ou supposée exacte. Exiger validation de schéma, preuve reliée au passage et blocage des statuts inconnus. Dépend du format et des futurs accès Kutub/Qaf. |
| A-23 · file et reprise | Majeur · haute · confirmé statiquement | `functions/index.js:667–814` ; demande idempotente et reprise observable → nouvel ID à chaque appel, aucun garde de transition avant `running`, maxAttempts 1, aucun mécanisme de reprise des jobs bloqués constaté. | Résultat tardif, répétition payante ou job bloqué après interruption. Prévoir clé de requête, verrou, limites, états terminal/récupérable et réconciliation. Dépend de l’IAM et du contrat de publication. |
| A-24 · brouillons et acquittement | Majeur · haute · confirmé statiquement, course à reproduire | `TreatmentPage.tsx:305–396`, `cloudStateRepository.ts:20–25`, `functions/index.js:769–796` ; fusion durable → le worker fusionne en transaction et l’onglet réécrit tout `value` avec sa copie différée. | Brouillon ou résultat récent susceptible d’être masqué ou écrasé par une autre session ; accusé sans confirmation de sauvegarde navigateur. Recetter deux onglets et résultats tardifs, introduire révision de brouillon et contrat d’acquittement. Dépend de A-23. |
| A-25 · obsolescence | Majeur · haute · reproduit pour l’édition | `libraryRepository.ts:557–700,1180–1218`, `TreatmentPage.tsx:203–205` ; même règle pour toute mutation → la relance a invalidé l’aval, l’édition de la synthèse a laissé ses dérivés à jour ; les prérequis se limitent à `fait`. | Les fiches, références et images peuvent rester présentées à jour après édition/restauration d’une source. Tester les transitions et ancrer les dépendances dans les versions. Dépend de A-14/A-15 et du graphe à faire valider. |
| A-26 · traçabilité et coûts | Majeur · haute · confirmé statiquement | `promptRepository.ts:70–85`, `aiJobsRepository.ts:29–42`, `functions/index.js:769–813` ; relier entrée/version/prompt/modèle/usage à la sortie → prompt mutable, texte et modèle du job conservés sans chaîne de versions ni coût exploitable. | Reproduction, diagnostic et plafond de dépenses difficiles ; portée d’un ancien résultat incertaine. Journaliser empreintes, version, statut de fin et consommation, et recetter la confidentialité des traces. Dépend de A-23 et de la politique des données. |
| A-27 · audio | Majeur · haute · confirmé statiquement | `TreatmentPage.tsx:597–628`, `functions/index.js:851–1006` ; reprise au segment et liaison à l’original → boucle séquentielle à chaque relance et concaténation simple, conversion complète avant découpe Muse. | Reprise potentiellement payante, résultat partiel et confusion des locuteurs aux frontières. Tester échec partie N avec stub puis évaluer checkpoints, métadonnées et séparation original/correction. Dépend des formats d’entrée et de Granola. |

Reproduction sans fournisseur, depuis la copie du commit :

```bash
node --experimental-strip-types --input-type=module <<'JS'
import { parseReferences } from './src/lib/pipelineParsers.ts'
console.log(parseReferences('Sortie sans tableau').length)
console.log(parseReferences('| 1 | Note | Exemple | Formulation | كتاب | Document fictif | inconnu |')[0].statutAuto)
const row = String.raw`| 1 | Note | A \| B | Forme fictive | كتاب | Document fictif | paraphrase |`
console.log(parseReferences(row)[0].sourceIdentifiee)
JS
```

Résultats `0`, `exacte`, `كتاب` (attendu pour le dernier champ : « Document fictif »). Contrôles nominaux séparés réussis pour titre court, tableau de glossaire et `TERMES_NOUVEAUX`. La recette locale ne sollicite aucune génération.

## Prédispositions et obstacles pour la cible

| Intégration future | Appui existant | Obstacle et vérification préalable |
|---|---|---|
| Granola | Création sans audio et dépôt de texte brut ; modèle professeur/module/séance. | Absence de clé externe de séance, import idempotent et provenance immuable. Vérifier obtention du texte complet, délais, pagination, droits et association ambiguë sur données fictives. |
| Dot / MCP | Callables et état de job existants ; liens de reprise. | API dédiée à l’interface et droits mono-UID, aucune interface MCP ni périmètre d’action par rôle. Vérifier capacités de surveillance, appel authentifié, scopes, révocation, erreurs et fallback durable si indisponible. |
| Claude API | Adaptateur Messages déjà présent, points de configuration et prompts administrables. | Sélecteur réel OpenCode, formats Markdown et opérations audio hors adapter. Vérifier modèle disponible, coûts, limites, schéma, troncature et confidentialité sur contrat isolé. |
| Kutub et Qaf | Structure candidats/décisions, rendu arabe, sources réinjectables. | Aucun accès implémenté ni preuve de passage. Vérifier interfaces autorisées, édition/page, exigences de licence, attribution et disponibilité hors ChatGPT. |
| Graphique par code | Fiche Markdown, prompt image, visionneuse, dépôt et export. | Données de composition non structurées, média raster et dépôt manuel. Préserver les images existantes et leurs décisions, puis préparer une recette distincte de contrat de rendu, sécurité, FR/AR et exports. |

Ces pistes restent des propositions pour revue. Les connexions, coûts et comportements des services cibles n’ont pas été testés.

## Complément P01-A.1

La recette confirme qu’une relance audio repart de la première partie (R-02). Elle confirme aussi le résidu d’un ancien lot, l’écriture partielle ou concurrente des décisions, la non-invalidation après changement de choix et remplacement du brouillon par un résultat tardif. Les tests de handlers et du callable audio utilisent des stubs locaux. [Preuves sources, jobs et audio](P01-A1-COMPLEMENT.md#sources-et-obsolescence)
