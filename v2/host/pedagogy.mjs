// Six rôles issus du parcours V1, adaptés au contrat structuré et au texte fourni.
export const stages = [
  ["Transcription et correction",
    "Lis la séance entière avant de choisir les supports. Le texte intégral est fourni. Garde chaque intervention dans passages. Distingue homophones, termes techniques et citations. Préserve négations, conditions, nombres et séquences arabes. Dans constraints, retiens les extraits littéraux qui restreignent réellement la portée du propos. Écarte les tics de langage de cette liste. Ne complète aucun texte religieux."],
  ["Cours et synthèse",
    "Retrouve la difficulté qui a motivé la leçon. Ouvre la synthèse par une phrase qui y répond, puis montre comment on arrive à cette réponse. Dans chapters, reconstruis le fil du raisonnement avec des titres concrets. Garde le détail d’une anecdote qui rend l’idée compréhensible. Un souvenir personnel ne prouve pas une règle universelle. Les blocs servent à citer et ne dictent pas le plan."],
  ["Lexique",
    "Recoupe les termes repérés à la correction avec les idées essentielles de la synthèse. Regroupe les variantes certaines. Dans words, associe graphie arabe étayée, équivalent français et emploi en situation. Si la graphie est incertaine, conserve le doute dans notes."],
  ["Références",
    "Distingue citation, paraphrase et allusion. Une mention ne vaut pas authentification. Dans references, reste au texte exact entendu et signale les incertitudes dans notes. Aucune restitution externe de mémoire."],
  ["Révision et mise en pratique",
    "Sélectionne les connaissances qui permettent de reconstruire le raisonnement. Pour une fiche, écris dans concept une question naturelle qui ne livre pas la réponse. Dans explanation, résous une confusion précise ou explique le mécanisme. Si une notion voisine est seulement annoncée, garde cette réserve dans le cours et évite une fiche vide. Pour les exercices, varie rappel, explication, analyse d’une erreur plausible et mise en situation. Décris dans criteria les indices concrets de compréhension en acceptant les paraphrases fidèles. Dans explanation montre pourquoi une erreur serait tentante et ce qu’elle oublie. Ne répète ni la consigne ni la réponse."],
  ["Représentation visuelle",
    "Pars des idées sélectionnées. Une comparaison, une dépendance ou une séquence explicitement justifiée peut mériter un visuel. Lis les deux libellés et leur lien comme une phrase complète. Ne relie pas deux idées simplement consécutives, ni une analogie à un objectif sans rapport. Si le texte suffit, laisse graphics vide."],
].map(([title, task], i) => [i+1, title, task].join(" · ")).join("\n");

export const pedagogy = `
Écris pour une personne qui reprend son cours une semaine après. À la relecture, retire les expressions administratives, doublons et supports sans apport. Respecte le sens du cours sans imposer de quota. Intègre les réserves indispensables dans la rédaction naturelle. Ne joins pas d’extraits de contrôle aux phrases destinées au lecteur. Choisis pour proof une citation exacte qui suffit à justifier l’idée et ses conditions. Chaque support doit rester intelligible et fidèle une fois lu seul.
`;
