// Every change is confined to the open fictitious session.
const rounds = [
  { fe: 1, source: "Méthodologie · Séance 04 · v2", origin: "resume" },
  { fe: 2, source: leaves[3].meta, origin: "readLeaf3" },
  { fe: 7, source: leaves[0].meta, origin: "readLeaf0" },
];
function itinerary() {
  const i = S.exercise.round;
  if (i == null) return "";
  return (
    '<div class="itinerary">' +
    rounds
      .map(
        (_, j) =>
          '<i class="' + (j < i ? "past" : j === i ? "now" : "") + '"></i>',
      )
      .join("") +
    "</div>" +
    cap("Traversée · " + (i + 1) + " / 3") +
    note(rounds[i].source)
  );
}
function crossing() {
  const i = S.trip?.index;
  return row(
    "trip",
    i == null ? "Croiser trois séances" : "Reprendre la traversée",
    i == null
      ? "Rappel, vocabulaire et reformulation · À votre rythme"
      : rounds[i].source,
    "compass",
  );
}
function nextRound() {
  const i = S.exercise.round;
  if (i == null) return "";
  const live = S.trip?.exercises[i] === S.exercise;
  if (!live) return note("Tentative conservée · cette traversée est terminée.");
  if (i === 2)
    return group(
      "Les trois séances",
      S.trip.exercises
        .map((e, j) =>
          row(
            rounds[j].origin,
            rounds[j].source,
            e.outcome.replace(rounds[j].source + " · ", ""),
            "book",
          ),
        )
        .join("") + actions(primary("endTrip", "Terminer la traversée")),
    );
  return primary("nextRound", "Séance suivante");
}
function personalGroups() {
  const items = S.shelf || [];
  if (!items.length) return "";
  const categories = ["Tout", "Langue", "Méthode", "Sans collection"];
  const chosen = S.category || 0;
  const rows = items.filter((item) => !chosen || (item.cat || 3) === chosen);
  return group(
    "Mes collections",
    '<div class="facets">' +
      categories
        .map(
          (s, i) =>
            '<button data-act="category' +
            i +
            '" aria-pressed="' +
            (i === chosen) +
            '">' +
            s +
            "</button>",
        )
        .join("") +
      "</div>" +
      (rows
        .map(({ id, memo, cat }) =>
          row(
            "memo" + id,
            leaves[id].name,
            bilingual(memo) + " · " + categories[cat || 3],
            "note",
          ),
        )
        .join("") || note("Aucun repère dans cette collection.")),
  );
}
function anchorComparison() {
  const old = S.notes[S.noteKey];
  modal(
    "Comparer les repères",
    cap("Ancre conservée · v1") +
      note(bilingual(old.selection || S.selection || raw)) +
      cap("Proximité de texte · v2") +
      note(definition) +
      note(
        "La ponctuation et la casse ont changé. Vérifiez le nouveau passage. Le commentaire v1 reste à sa place.",
      ) +
      actions(
        S.notes["Cours complet|2|2"]?.draft ||
          S.notes["Cours complet|2|2"]?.comment
          ? btn("viewTarget", "Ouvrir la note v2 existante")
          : primary("copyAnchor", "Préparer une copie en v2"),
        btn("dismiss", "Retour"),
      ),
  );
}
const checkpoints = {
  "IM-01": [
    "Fenêtre du 15 décembre",
    "18 h–20 h · Paris. Pendant le cours, aucune action dans Ilm. La recherche ne présume ni enregistrement ni présence.",
    "Accès au seul dossier autorisé. Aucun appel de démonstration.",
    "27",
    "Examiner les droits",
  ],
  "IM-04": [
    "Fenêtre close",
    "Recherche terminée le 11 décembre à 20 h. Aucun texte reçu. La tenue de la séance reste inconnue.",
    "Les cours antérieurs restent accessibles.",
    "2",
    "Autres modules",
  ],
  "IM-07": [
    "Lien unique · source 09",
    "Identifiant et horaire concordants. Module autorisé, aucune séance existante. Création contextuelle de la séance 06 simulée.",
    "Le texte intégral v1 rejoint une seule file. Aucun support disponible à ce stade.",
    "events",
    "Voir le journal",
  ],
  "IM-09": [
    "Même source, même version",
    "Deux réceptions · une seule empreinte. Conserver le lien à la séance 04 et le traitement déjà enregistré.",
    "Aucune seconde génération.",
    "imports",
    "Examiner le lien",
  ],
  "IM-11": [
    "File interrompue",
    "Original 09 · v1 déjà conservé. Pas de second import.",
    "Rétablir seulement le lien vers la file après contrôle.",
    "retryOne",
    "Simuler le rapprochement",
  ],
  "GP-05": [
    "Choix des supports",
    "Correction et plan disponibles. La distinction se prête à une fiche. Aucune succession de dates à représenter.",
    "Frise sans objet · aucun échec à relancer.",
    "4",
    "Ouvrir la séance",
  ],
  "GP-07": [
    "Schéma 03 isolé",
    "Libellés manquants. Le texte reste disponible. La version invalide ne doit pas être diffusée.",
    "Réexaminer seulement le schéma, sans autoriser de dépense.",
    "retryOne",
    "Simuler le réexamen",
  ],
  "CPUB-07": [
    "Sortie interrompue",
    "Fin du complément absente. Ne pas publier de fragment ni l’utiliser comme source.",
    "Les autres supports autonomes gardent leur version.",
    "retryOne",
    "Simuler le réexamen",
  ],
};
function controlEvidence() {
  const c = checkpoints[S.profile];
  if (!c) return "";
  return group(
    "Contrôle de la séance",
    S.reviewed
      ? box(
          "Réexamen simulé",
          note(
            S.profile === "IM-11"
              ? "Lien retrouvé · une seule entrée en attente. Aucun nouvel import."
              : "Support encore isolé · contrôle à refaire. Aucun envoi ni changement de publication.",
          ),
          "time",
        )
      : row("checkpoint", c[0], "Motif, portée et suites possibles", "list"),
  );
}
function journeyAction(a) {
  if (/^stored[0-9]+$/.test(a)) {
    const card = S.retained.splice(+a.slice(6), 1)[0];
    if (S.saved)
      S.retained.unshift({ term: S.savedTerm ?? 1, label: S.label, ai: S.ai });
    Object.assign(S, {
      saved: true,
      savedTerm: card.term,
      label: card.label,
      ai: card.ai,
    });
    draw(scrollY, "card");
    act("card");
    return true;
  }
  if (a === "checkpoint") {
    const [label, body, detail, action, title] = checkpoints[S.profile];
    modal(label, note(body) + note(detail) + btn(action, title));
    return true;
  }
  if (a === "retryOne") {
    S.reviewed = true;
    draw();
    return true;
  }
  if (a === "simulateArrival") {
    if (S.late) {
      go(6);
      return true;
    }
    S.late = true;
    // Replace only the label inside the reserved area. Never rebuild or scroll the article.
    const slot = app.querySelector("[data-arrival]");
    slot.textContent = "v2 disponible";
    app.querySelector("[data-act=simulateArrival]").textContent = "Versions";
    return true;
  }
  if (a === "meaning" || a === "meaningText") {
    const sign = a === "meaningText";
    modal(
      sign ? "Sens · signification" : "Sens · direction",
      cap(sign ? "Langue · séance 02" : "Lecture · séance 01") +
        Ar(sign ? "الْمَعْنَى" : "الاِتِّجَاهُ") +
        note(
          sign
            ? "La définition précise ce que veut dire un terme."
            : "La consigne indique de lire de droite à gauche.",
        ) +
        row(
          sign ? "readLeaf3" : "readLeaf6",
          "Passage d’origine",
          "v1 · Texte du cours",
          "book",
        ),
    );
    return true;
  }
  if (a === "compareAnchor") {
    anchorComparison();
    return true;
  }
  if (a === "copyAnchor" || a === "viewTarget") {
    const key = "Cours complet|2|2";
    const source = S.notes[S.noteKey];
    const target = (S.notes[key] ??= {});
    if (a === "copyAnchor" && !target.draft && !target.comment) {
      target.draft = source.draft || source.comment;
      target.selection = definition;
    }
    go(14, {
      version: 2,
      part: 2,
      kind: "Cours complet",
      selection: target.selection,
      noteKey: key,
    });
    return true;
  }
  if (/^category[0-3]$/.test(a)) {
    S.category = +a.at(-1);
    draw(scrollY, a);
    return true;
  }
  if (a === "collectLeaf") {
    const l = S.folio;
    const shelf = (S.shelf ??= []);
    if (!shelf.some((x) => x.id === l.id))
      shelf.push({ id: l.id, memo: l.text, cat: 3 });
    go(11, { category: 0 });
    return true;
  }
  if (a === "trip" || a === "nextRound") {
    const trip = (S.trip ??= { index: 0, exercises: [] });
    if (
      a === "nextRound" &&
      trip.exercises[trip.index] === S.exercise &&
      S.logged &&
      trip.index < 2
    )
      trip.index++;
    const round = trip.index;
    const exercise = (trip.exercises[round] ??= {
      fe: rounds[round].fe,
      round,
      pick: null,
      attempt: "",
    });
    go(exercise.logged ? 19 : exercise.revealed ? 18 : 17, { exercise });
    return true;
  }
  if (a === "endTrip") {
    S.trip = null;
    go(16, { exercise: {} });
    return true;
  }
  if (a === "unclear") {
    if (S.logged) {
      notice("Réponse déjà conservée");
      return true;
    }
    S.outcome =
      (rounds[S.exercise.round]?.source || "Séance 04 · v2") +
      " · Réponse ambiguë · sans évaluation";
    S.logged = true;
    (S.log ??= []).unshift(S.outcome);
    go(19);
    return true;
  }
  if (a === "inspectLocal") {
    S.localSession = true;
    go(5, { kind: "Cours complet", version: 2, part: 2 });
    return true;
  }
  if (a === "reconnect") {
    S.localSession = false;
    go(23);
    return true;
  }
  return false;
}
