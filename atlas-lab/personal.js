function notebook() {
  return (
    (space!==11&&historyStack.length?back("Retour au contexte"):"")+
    head("Carnet", "", "Espace personnel") +
    '<div class="switch">' +
    btn(11, "Connaissances", "note") +
    btn(12, "Favoris", "tag") +
    "</div>" +
    (S.saved
      ? group(
          "Mes fiches",
          row(
            "card",
            esc(S.label) || terms[S.savedTerm ?? 1][1],
            S.ai ? "Proposition IA conservée · v2" : "Séance 04 · v2",
            2,
          ),
        )
      : '<div class="feature illustrated">' +
        landscape(2) +
        "<div><h2>Un recueil à composer</h2>" +
        note(
          "Gardez une notion ou un passage à votre rythme. Les supports de cours restent dans Cours.",
        ) +
        btn(8, "Voir une notion", "compass") +
        "</div></div>") +
    (S.retained || [])
      .map((card, i) =>
        row(
          "stored" + i,
          esc(card.label) || terms[card.term][1],
          card.ai ? "Proposition IA conservée · v2" : "Fiche personnelle · v2",
          "note",
        ),
      )
      .join("") +
    personalGroups() +
    group("Annotations", allNotes()) +
    actions(btn(13, "Créer une fiche", "plus"), btn(25, "Exporter", "down"))
  );
}
function favorites() {
  return (
    head("Carnet", "", "Espace personnel") +
    '<div class="switch">' +
    btn(11, "Connaissances", "note") +
    btn(12, "Favoris", "tag") +
    "</div>" +
    (S.fav
      ? row(
          "favorite",
          S.favorite?.kind || "Définir une notion",
          "Passage sauvegardé · Partie " +
            (S.favorite?.part || 2) +
            ", v" +
            (S.favorite?.version || 2),
          "tag",
        ) + btn("fav", "Retirer des favoris", "close")
      : box(
          "Aucun favori",
          note("Utilisez le signet du lecteur pour revenir à un passage."),
          "tag",
        ))
  );
}
function compose() {
  return (
    back("Retour") +
    head("Conserver une fiche", "", edition()) +
    cap("Passage sélectionné") +
    '<p class="lead">' +
    definition +
    "</p>" +
    (S.proposal
      ? box(
          "Proposition IA · simulation",
          note(
            "La définition sert à distinguer une notion des notions voisines. Vérifiez la nuance dans le passage sélectionné.",
          ),
          "lens",
        ) +
        actions(
          primary("keepAI", "Garder la proposition"),
          btn("decline", "Renoncer"),
        )
      : group(
          "Choisir la forme",
          row(
            "keep",
            "Garder le passage",
            "Lien direct à la source · sans IA",
            "tag",
          ) +
            (S.scene === "GP-12"
              ? note(
                  "Assistance indisponible. Le lien simple reste disponible.",
                )
              : row(
                  "propose",
                  "Demander une proposition",
                  "Claude · Source limitée au passage ci-dessus",
                  "lens",
                )),
        ))
  );
}
function annotation() {
  return (
    back("Retour au texte") +
    head("Note de lecture", "", edition(S.version || 2)) +
    "<blockquote>" +
    esc(S.selection || definition) +
    "</blockquote>" +
    field("draft", "Ma note", S.draft ?? S.comment, true) +
    (S.localSession ? note("Copie locale · aucune transmission.") : "") +
    (S.version === 1 && (S.part || 2) === 2
      ? btn("compareAnchor", "Comparer avec la v2", "compare")
      : "") +
    actions(
      btn("mark", S.mark ? "Retirer la couleur" : "Surligner", "pen"),
      btn("flag", S.flag ? "Marque posée" : "À revoir", "flag"),
    ) +
    actions(
      primary("saveNote", "Enregistrer"),
      S.comment ? btn("removeNote", "Retirer la note", "close") : "",
    ) +
    note("Brouillon de démonstration · conservé dans cet onglet seulement.")
  );
}
function guided() {
  return (
    back("Retour") +
    head(
      "Étude guidée",
      "Deux blocs à parcourir dans l’ordre de votre choix.",
      edition(),
    ) +
    (S.block ? blockSteps() : "") +
    (S.block
      ? '<div class="answer">' +
        cap("Bloc 0" + S.block) +
        '<p class="lead">' +
        (S.block === 1
          ? definition
          : "Un exemple illustre un cas particulier. Il ne suffit pas à définir la notion.") +
        "</p>" +
        actions(
          primary(
            S.block === 1 ? "fe1" : "fe8",
            S.block === 1 ? "Essayer un rappel" : "Appliquer la distinction",
          ),
          btn("nextBlock", "Changer de bloc", "arr"),
        ) +
        "</div>" +
        actions(
          btn("pauseGuide", "Faire une pause", "time"),
          btn("deferBlock", "Reporter"),
        )
      : (S.pausedBlock
          ? row(
              "block" + S.pausedBlock,
              "Reprendre le bloc " + S.pausedBlock,
              "Pause · votre place est conservée",
              "time",
            )
          : "") +
        group(
          "Les blocs",
          row("block1", "Préciser le sens", "Lire et tester son rappel", 0) +
            row(
              "block2",
              "Distinguer le cas particulier",
              "Exemple et application",
              1,
            ),
        )) +
    row("resume", "Lire librement", "Retour au parcours possible", "book")
  );
}
function results() {
  return (
    back("Retour") +
    head("Bilan", "", S.exercise.round == null ? edition() : "Révisions") +
    itinerary() +
    nextRound() +
    (S.exercise.round === 2
      ? ""
      : box(
          testData()[0],
          note(
            S.outcome?.replace(
              (rounds[S.exercise.round]?.source || "") + " · ",
              "",
            ) || "Aucune réponse enregistrée pour cette activité.",
          ),
          "cards",
        )) +
    group(
      "Pour poursuivre",
      row(
        rounds[S.exercise.round]?.origin || "resume",
        S.exercise.round == null ? "Relire la distinction" : "Relire la source",
        "Revenir au cours sans changer la tentative",
        "book",
      ) +
        row(16, "Choisir un exercice", "Réviser selon vos besoins", "compass") +
        row(20, "Consulter les observations", "Par connaissance", "time"),
    ) +
    actions(
      S.block ? btn("nextBlock", "Bloc suivant", "arr") : "",
      btn("tab1", "Terminer", "home"),
    )
  );
}
function progress() {
  let none = S.scene === "PR-01" || S.scene === "PR-09";
  return (
    back("Retour") +
    head(
      "Suivi des connaissances",
      "Méthodologie d’étude · 5 au 12 décembre",
      "Observations",
    ) +
    (none
      ? btn(16, "Choisir une activité", "cards")
      : group(
          "La définition",
          row(21, "Rappel avec indice", "5 décembre · Auto-évaluation", 1) +
            (S.outcome ? row(21, S.outcome, "12 décembre · v2", "time") : "") +
            note(
              "Une lecture indique un passage consulté. Seule une tentative précise la méthode utilisée et la réponse.",
            ) +
            btn("fe1", "Revoir cette notion", "cards"),
        ))
  );
}
function attempts() {
  return (
    back("Retour") +
    head("Historique", "Distinctions · Séance 04", "La définition") +
    (S.log || [])
      .map((t) =>
        box(
          t,
          note(
            t.includes(" · v1") || t.includes(" · v2")
              ? "12 déc."
              : "12 déc. · v2",
          ),
          "cards",
        ),
      )
      .join("") +
    box(
      "5 décembre · 10 h 30",
      note(
        "Séance 04 · v1 · Rappel avec indice. Auto-évaluation « En partie ». Cette observation reste liée à la version étudiée.",
      ),
      "time",
    ) +
    row("old", "Retrouver le texte", "Version 1", "book") +
    row(6, "Changement de version", "Historique de la source", "stack")
  );
}
function personalAction(a) {
  if (["keep", "keepAI"].includes(a)) {
    const term = page === 8 ? (S.term ?? 1) : 1,
      ai = a === "keepAI";
    if (S.saved && ((S.savedTerm ?? 1) !== term || !!S.ai !== ai)) {
      (S.retained ??= []).unshift({
        term: S.savedTerm ?? 1,
        label: S.label,
        ai: S.ai,
      });
      const found = S.retained.findIndex(
        (c) => c.term === term && !!c.ai === ai,
      );
      S.label = found < 0 ? "" : S.retained.splice(found, 1)[0].label;
    }
    S.saved = true;
    S.savedTerm = page === 8 ? (S.term ?? 1) : 1;
    S.ai = a === "keepAI";
    S.proposal = false;
    go(11);
    return true;
  }
  if (a === "card") {
    S.editLabel = S.label;
    modal(
      "Fiche personnelle",
      field(
        "editLabel",
        "Nom de la fiche",
        S.label || terms[S.savedTerm ?? 1][1],
      ) +
        note(
          S.ai
            ? "La définition sert à distinguer une notion des notions voisines."
            : terms[S.savedTerm ?? 1][2],
        ) +
        row("resume", "Origine", edition(), "book") +
        actions(
          btn("rename", "Renommer", "pen"),
          btn("drop", "Retirer du carnet", "close"),
        ),
    );
    return true;
  }
  if (a === "rename" || a === "drop") {
    if (a === "rename") S.label = S.editLabel ?? S.label;
    if (a === "drop") {
      S.saved = false;
      S.label = "";
      notice("Fiche retirée · Source conservée");
    }
    draw();
    return true;
  }
  if (a === "propose") {
    modal(
      "Proposition limitée au passage",
      note(
        "Droit de démonstration uniquement. Aucun appel Claude. Coût réel nul, estimation future à autoriser. La fiche ne sera pas ajoutée automatiquement.",
      ) +
        actions(
          primary("request", "Simuler la demande"),
          btn("dismiss", "Annuler"),
        ),
    );
    return true;
  }
  if (["request", "decline"].includes(a)) {
    S.proposal = a === "request";
    draw();
    return true;
  }
  if (a === "mark")
    S.markContext = [S.kind || "Cours complet", S.version || 2, S.part || 2];
  if (a === "mark" || a === "flag") {
    S[a] = !S[a];
    draw(scrollY, a);
    return true;
  }
  if (a === "saveNote" || a === "removeNote") {
    S.comment = a === "saveNote" ? S.draft : "";
    S.notes[S.noteKey].selection = S.selection;
    S.draft = S.comment;
    pop();
    notice(
      S.comment ? "Note conservée dans la démo" : "Annotation mise à jour",
    );
    return true;
  }
  if (["block1", "block2", "nextBlock", "pauseGuide"].includes(a)) {
    if (a === "pauseGuide") S.pausedBlock = S.block;
    else S.pausedBlock = null;
    S.block =
      a === "pauseGuide" ? 0 : a === "nextBlock" ? 3 - S.block : +a.at(-1);
    if (page === 15) draw();
    else go(15);
    return true;
  }
  return false;
}
