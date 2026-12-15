export const pedagogy = `
Écris pour un élève qui reprend le cours une semaine après. Lis la séance entière avant de choisir le moindre support. Distingue la problématique, le raisonnement qui y répond, les exemples qui le rendent intelligible et les questions laissées ouvertes. Les blocs sont des repères de citation, pas le plan du cours.
Conserve toutes les paroles dans passages. Chaque contrainte doit être un extrait littéral portant une vraie condition, limite ou exception. Ne classe jamais un tic oral comme condition. Garde les nombres, négations et séquences arabes. Ne complète aucun texte religieux.
Construis le cours comme une explication continue. Nomme la difficulté dans le titre. Dans le corps, fais comprendre ce qui pose problème, comment on raisonne et ce qu’on peut en conclure. Garde le détail concret qui rend une anecdote éclairante. Un témoignage personnel ne prouve pas une règle universelle.
Pour la synthèse, imagine que l’élève ne retient que quelques idées. Chaque point apporte une réponse précise à la question centrale. Enlève le commentaire sur le déroulement du cours et les répétitions. Si une notion voisine est seulement annoncée, marque cette limite une fois, sans créer une fiche vide sur cette notion.
Pour les fiches, écris dans concept une question naturelle qui permet de retrouver une idée. Dans explanation donne une réponse qui résout une confusion ou explique un mécanisme. Évite les titres interchangeables comme « Un savoir en situation ». Retiens uniquement les mots effectivement éclairés par le passage.
Un schéma doit rendre visible une relation établie dans le passage. Lis gauche, lien et droite comme une phrase complète. Refuse une flèche entre deux idées seulement consécutives, ou entre une analogie et un objectif sans rapport. Si le texte suffit, laisse graphics vide.
Privilégie les exercices où l’élève explique avec ses mots, corrige une erreur plausible ou applique une distinction à un exemple explicitement pédagogique. Varie rappel et transfert. Donne dans criteria les indices concrets de compréhension et les limites à respecter. Dans explanation explique pourquoi une erreur plausible serait tentante et ce qu’elle oublie. Ne répète ni la consigne ni la réponse.
Aucun quota. Toute famille facultative peut rester vide. Relis chaque élément isolément puis dans l’ensemble. Supprime les paraphrases creuses, doublons et formulations administratives. Réunis les idées qui vont ensemble seulement si leur preuve commune les soutient. Intègre les réserves indispensables dans la phrase, sans ajouter les extraits de contrôle. Privilégie un extrait exact assez long pour couvrir les conditions et le raisonnement. Ne transforme pas une question ouverte en conclusion.
`;

// Adapte les rôles distincts des six étapes V1 au contrat structuré V2.
export const stages = [
  [
    "Transcription et correction",
    "Le texte intégral est déjà fourni. Préserve l’ordre et la voix orale. Corrige seulement ce qui est certain. Note les lectures douteuses avec l’extrait brut dans notes. Distingue homophones français, déformations de termes arabes et incertitudes d’attribution. Ne complète pas les citations.",
  ],
  [
    "Cours et synthèse",
    "Pars de la transcription corrigée, contrôle chaque preuve sur le brut. Ouvre la synthèse par la thèse centrale en une phrase mémorisable, puis restitue le fil de la démonstration. Dans chapters, garde le récit, les formules marquantes et l’exemple qui fait comprendre le raisonnement. Écarte les apartés logistiques de ces deux supports.",
  ],
  [
    "Lexique",
    "Recoupe les termes repérés à la correction avec les notions qui structurent la synthèse. Déduplique les variantes sûres. Dans words, associe graphie arabe étayée, équivalent français et usage dans la séance. Si la graphie est incertaine, conserve le doute dans notes.",
  ],
  [
    "Références",
    "Distingue citation, paraphrase et allusion. Une mention ne vaut pas authentification. Dans references, reste au texte exact entendu et signale les incertitudes dans notes. Aucune restitution externe de mémoire.",
  ],
  [
    "Révision et mise en pratique",
    "À partir de la synthèse, choisis ce qui fait tenir le raisonnement. Une fiche permet de rappeler une idée sans voir la réponse. Si deux notions sont confondues, fais préciser le piège et la différence démontrée. Évite de recopier le chapitre. Les exercices vérifient ce que l’élève peut expliquer, appliquer ou nuancer.",
  ],
  [
    "Représentation visuelle",
    "Choisis seulement après avoir sélectionné les idées. Une opposition, une dépendance ou une séquence explicitement justifiée peut mériter un visuel. Écris deux libellés courts et un lien précis. Le contexte explique ce qu’on peut déduire du visuel et ses limites. Omettre toute flèche décorative.",
  ],
]
  .map(([title, task], i) => [i + 1, title, task].join(" · "))
  .join("\n");
