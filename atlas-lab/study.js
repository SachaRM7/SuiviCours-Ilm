const drills = [
  [
    "Rappel libre",
    "À quoi sert une définition ?",
    definition,
    "Pensez aux notions proches.",
  ],
  [
    "Vocabulaire",
    "Comment dit-on « définition » en arabe ?",
    Ar("التَّعْرِيفُ") + " · at-taʿrīf",
    "Le terme commence par " + Ar("التـ") + ".",
  ],
  [
    "Texte à compléter",
    "Un cas particulier qui illustre une notion est un …",
    "exemple",
    "Le terme commence par « ex ».",
  ],
  [
    "Choix",
    "Quel élément présente un cas particulier ?",
    "L’exemple",
    "On cherche une illustration.",
    ["La définition", "L’exemple"],
  ],
  [
    "Association",
    "Associez chaque expression à sa fonction.",
    "Définition → préciser le sens. Exemple → illustrer un cas.",
    "Commencez par la définition.",
  ],
  [
    "Schéma à compléter",
    "Reliez les deux idées à la notion.",
    "L’exemple illustre la notion. La définition en précise le sens.",
    "Recherchez le rôle du cas particulier.",
  ],
  [
    "Reformulation",
    "Expliquez avec vos mots ce qui distingue un exemple d’une définition.",
    definition + " Un exemple en illustre un cas particulier.",
    "Comparez leur portée.",
  ],
  [
    "Application",
    "Une fiche sur les figures mentionne un carré comme cas particulier. Quel rôle joue le carré ici ?",
    "Un exemple",
    "Distinguez le cas particulier du sens général.",
    ["Une définition", "Un exemple"],
  ],
];
function testData() {
  let f = S.fe || 1;
  if (S.exercise.round === 2)
    return [
      "Reformulation",
      "Comment distinguer vos annotations des mots du cours ?",
      leaves[0].text,
      "Pensez à la source.",
    ];
  if (S.exercise.round === 1)
    return S.reverse
      ? [
          "Vocabulaire",
          "Quel sens a " + Ar("التَّعْرِيفُ") + " ici ?",
          "La définition",
          "Nom commun",
        ]
      : [
          "Vocabulaire",
          "Comment dire « la définition » en arabe ?",
          Ar("التَّعْرِيفُ"),
          "Relisez mentalement la phrase.",
        ];
  if (f === 2 && S.reverse)
    return [
      "Vocabulaire",
      "Quel sens a " + Ar("التَّعْرِيفُ") + " dans le cours ?",
      "Définition",
      "On cherche un nom commun.",
    ];
  return drills[f - 1];
}
function drill() {
  let [t, q, , hint, choices] = testData();
  return (
    back("Quitter la question") +
    '<div class="practice">' +
    itinerary() +
    cap(t + (S.exercise.round == null ? " · Séance 04" : ""), "cards") +
    "<h1>" +
    q +
    "</h1>" +
    (S.fe === 8
      ? caseStudy(choices)
      : S.fe === 6
        ? relations()
        : S.fe === 5
          ? ["Définition", "Exemple"]
              .map((l, i) =>
                select("match" + i, l, [
                  "Choisir",
                  "Illustrer un cas",
                  "Préciser le sens",
                ]),
              )
              .join("")
          : choices
            ? choices
                .map((o, i) =>
                  btn(
                    "pick" + i,
                    "<i>" + (i ? "B" : "A") + "</i>" + o,
                    "",
                    "option",
                  ),
                )
                .join("")
            : [3, 7].includes(S.fe)
              ? field(
                  "attempt",
                  S.fe === 3 ? "Mot manquant" : "Votre reformulation",
                  S.attempt,
                  S.fe === 7,
                )
              : note(
                  "Formulez votre réponse de mémoire, puis comparez-la à celle du cours.",
                )) +
    (S.revealed
      ? note("Référence déjà consultée. Nouvelle comparaison uniquement.")
      : S.help
        ? box("Indice utilisé", note(hint), "lens")
        : btn("help", "Un indice", "lens")) +
    actions(
      !choices
        ? primary(
            "reveal",
            [5, 6].includes(S.fe) ? "Vérifier" : "Révéler la réponse",
          )
        : "",
      btn("pass", "Passer"),
      S.fe === 2 ? btn("direction", "Inverser le sens", "lang") : "",
    ) +
    "</div>" +
    note(
      rounds[S.exercise.round]?.source ||
        "Méthodologie d’étude · Activité issue du cours v2",
    )
  );
}
function feedback() {
  let [t, q, answer, , choices] = testData();
  let closed = choices || [5, 6].includes(S.fe);
  let response = choices?.[S.pick] || S.attempt || "";
  let ok =
    S.fe === 5
      ? S.match0 === "Préciser le sens" && S.match1 === "Illustrer un cas"
      : S.fe === 6
        ? S.relationA === verbs[1] && S.relationB === verbs[2]
        : S.pick === 1;
  let verdict = closed
    ? ok
      ? "Réponse exacte"
      : "À distinguer"
    : "Comparez votre réponse";
  let help = S.help
    ? "Avec indice"
    : closed
      ? "Reconnaissance"
      : "Sans indice demandé";
  let blocked = ["CF-06", "CF-09", "CF-10"].includes(S.scene);
  return (
    back("Retour") +
    itinerary() +
    head(blocked ? "Évaluation suspendue" : verdict, "", t + " · " + help) +
    (S.scene === "CF-09" ? delayed() : "") +
    '<div class="answer">' +
    cap("Référence du cours") +
    '<p class="lead">' +
    answer +
    "</p>" +
    note(
      closed
        ? definition + " Un exemple illustre un seul cas."
        : "Cherchez le sens et les distinctions, même si les mots diffèrent.",
    ) +
    btn(
      rounds[S.exercise.round]?.origin || "resume",
      "Lire le passage",
      "book",
    ) +
    "</div>" +
    (S.fe === 6 ? relationResults() : "") +
    (response ? box("Votre réponse", note(bilingual(response)), "pen") : "") +
    (S.fe === 8 && S.reason
      ? box(
          "Votre justification",
          note(bilingual(S.reason)) +
            note(
              "Seul le choix a été vérifié. Comparez votre explication au cours.",
            ),
          "pen",
        )
      : "") +
    (blocked
      ? btn("pass", "Poursuivre sans évaluer")
      : closed
        ? actions(
            primary(ok ? "right" : "miss", "Terminer"),
            btn("challenge", "Contester"),
          )
        : group(
            "Votre appréciation",
            actions(
              btn("right", "Retrouvé", "tick"),
              btn("some", "En partie", "cards"),
              btn("miss", "À revoir", "flag"),
              btn("pass", "Sans avis"),
            ),
          )) +
    (S.fe === 7 && !blocked
      ? btn("unclear", "Réponse ambiguë · ne pas évaluer", "flag")
      : "") +
    (S.fe === 7 && S.exercise.round == null && !blocked && S.scene !== "CF-08"
      ? btn("assist", "Demander un avis Claude", "compass")
      : "")
  );
}
function review() {
  let unavailable = ["RV-05", "RV-08", "RV-10"].includes(S.scene);
  return (
    head("Révisions", "", moduleName) +
    (unavailable
      ? row(4, "Consulter les supports disponibles")
      : '<div class="feature">' +
        print(1) +
        "<div>" +
        cap("Suggestion") +
        "<h2>Les distinctions</h2>" +
        note(
          S.scene === "RV-01"
            ? "Premier contact avec ces notions."
            : S.scene === "RV-03"
              ? "Dernier rappel le 5 décembre."
              : "Un indice vous a aidé au dernier rappel. Essayez cette fois de mémoire.",
        ) +
        primary("fe1", "Commencer") +
        "</div></div>") +
    (!unavailable && !S.partial && S.profile !== "CPUB-10" ? crossing() : "") +
    group(
      "Choisir une activité",
      drills
        .map(([t], i) =>
          row("fe" + (i + 1), t, i === 1 ? "Français ↔ arabe" : "", i),
        )
        .join(""),
      btn(20, "Suivi", "time"),
    )
  );
}
function control() {
  return (
    back("Retour") +
    head(
      "Centre de contrôle",
      "Dernière observation le 12 décembre à 14 h 08 · Paris",
      "Espace personnel",
    ) +
    pair(
      controlEvidence() +
        (S.profile === "IM-05"
          ? group(
              "Importation interrompue",
              unavailable(
                "Source 09 · Résumé seul",
                S.waiting
                  ? "Demande simulée · en attente du texte intégral. Production bloquée."
                  : "Original incomplet · aucune génération.",
              ) +
                (S.waiting
                  ? ""
                  : btn("completeSource", "Examiner la source", "list")),
            )
          : "") +
        (S.limit
          ? group(
              "Production suspendue",
              unavailable(
                "Source 09 · Plafond atteint",
                "Aucun nouvel envoi. Réserve 07 maintenue.",
              ) +
                actions(
                  btn("budget", "Examiner les coûts", "list"),
                  btn(4, "Lire la séance 04", "book"),
                ),
            )
          : "") +
        (S.profile === "GP-08"
          ? row(
              "events",
              "Réponse tardive · 07",
              "v1 écartée · v2 inchangée",
              "time",
            )
          : "") +
        group(
          "À examiner",
          S.resolution
            ? box(S.resolution, note("Source 08 · décision locale simulée."))
            : row(
                29,
                "Deux séances possibles",
                "Source 08 · Choisir le rattachement",
                "flag",
              ),
        ) +
        group(
          "Suivi des séances",
          row(
            "imports",
            "Importation",
            "Original 04 · intégral, associé à la séance",
            "down",
          ) +
            row(
              "jobs",
              "Production documentaire",
              S.limit
                ? "Séance 04 disponible · Source 09 suspendue"
                : "Séance 04 · disponible en partie",
              "stack",
            ) +
            row(
              "events",
              "Journal des opérations",
              "Sources, versions et reprises",
              "time",
            ),
        ),
      group(
        "Autorisations",
        row(
          "budget",
          "Coûts et limites",
          S.limit
            ? "Plafond atteint · Décembre"
            : "Décembre · un montant inconnu",
          "list",
        ) +
          row(27, "Accès et notifications", "Consulter les droits", "tuning") +
          row(
            "pause",
            S.paused
              ? "Reprendre la surveillance"
              : "Suspendre la surveillance",
            S.paused ? "En pause" : "Prochaine fenêtre le 15 décembre",
            "time",
          ) +
          row("rescue", "Ajout manuel", "Texte, audio ou support", "plus"),
      ),
    )
  );
}
function arbitration() {
  let stale = S.scene === "EXC-09" || S.scene === "CT-07";
  return (
    back("Retour") +
    head(
      "À quelle séance rattacher cette transcription ?",
      S.updated
        ? "Original 08 · v2 · Planning révisé"
        : "Original 08 · v1 · 11 décembre 2026",
      "Décision de rattachement",
    ) +
    box(
      "Pourquoi votre choix est nécessaire",
      note(
        "Deux séances du même module sont prévues le même jour. Le titre concorde avec A, mais le créneau a changé. La production de cet original reste suspendue.",
      ),
      "flag",
    ) +
    group(
      "Éléments disponibles",
      note(
        "Métadonnées de la source · « Organiser les connaissances » à 18 h. Le planning indique A déplacée à 19 h et B maintenue à 18 h.",
      ) +
        note(
          "Piste à vérifier · A, pour le titre exact. L’heure seule ne permet pas de trancher.",
        ),
    ) +
    (stale
      ? row(
          "reload",
          "Actualiser le dossier",
          "Nouveau planning requis",
          "time",
        )
      : group(
          "Choisir une séance",
          row(
            "choiceA",
            "A · Organiser les connaissances",
            "19 h · horaire modifié",
            "cal",
          ) +
            row(
              "choiceB",
              "B · Distinguer les illustrations",
              "18 h · horaire initial",
              "cal",
            ) +
            note(
              "Après confirmation et contrôle des droits, seule la séance choisie serait associée. Aucun envoi réel.",
            ),
        )) +
    actions(
      btn("defer", "Reporter", "time"),
      btn("abstain", "Je ne sais pas"),
      btn("refuse", "Refuser le lien"),
    )
  );
}
function reviewAction(a) {
  if (/^fe\d$/.test(a)) {
    go(17, { exercise: {} });
    Object.assign(S, {
      fe: +a.slice(2),
      pick: null,
      help: false,
      logged: false,
      revealed: false,
      attempt: S.scene === "RV-06" ? "Un exemple illustre…" : "",
      match0: "",
      match1: "",
      reverse: false,
    });
    draw();
    return true;
  }
  if (a === "help") {
    S.help = true;
    draw(scrollY);
    return true;
  }
  if (a === "direction") {
    S.reverse = !S.reverse;
    S.help = false;
    draw();
    return true;
  }
  if (a === "reveal" || a.startsWith("pick")) {
    if (
      S.fe === 6 &&
      ![S.relationA, S.relationB].every((v) => verbs.slice(1).includes(v))
    ) {
      notice("Complétez les deux liens.");
      return true;
    }
    if (S.fe === 5) {
      if (!S.match0 || !S.match1 || [S.match0, S.match1].includes("Choisir")) {
        notice("Choisissez les deux fonctions.");
        return true;
      }
      S.attempt = "Définition → " + S.match0 + " · Exemple → " + S.match1;
    }
    if (a.startsWith("pick")) S.pick = +a.slice(4);
    S.revealed = true;
    go(18);
    return true;
  }
  const ratings = {
    right: "Retrouvé",
    some: "En partie",
    miss: "À revoir",
    pass: "Non évalué",
    challenge: "Contesté",
  };
  if (ratings[a]) {
    if (S.logged) {
      notice("Tentative déjà enregistrée");
      return true;
    }
    S.logged = true;
    S.outcome =
      (S.exercise.round != null
        ? rounds[S.exercise.round].source + " · "
        : "") +
      (testData()[4] || [5, 6].includes(S.fe)
        ? "Reconnaissance · "
        : "Auto-évaluation · ") +
      ratings[a] +
      (S.help ? " · Indice utilisé" : "");
    (S.log ??= []).unshift(S.outcome);
    go(19);
    return true;
  }
  return false;
}
function controlAction(a) {
  const info = {
    imports: [
      "Original 04",
      "10 décembre · 19 h 12. Transcription intégrale v1 conservée. Module et séance identifiés sans ambiguïté. Recherche terminée.",
    ],
    jobs: [
      "Cours structuré v2",
      "Correction disponible. Schéma issu de la distinction et du lexique v2. Complément différé, passage indépendant ambigu. Aucune action nécessaire.",
    ],
    events: [
      "Journal · 10 décembre",
      "19 h 12 · Import 04, Dot simulé. 19 h 18 · Contrôle et publication partielle v2, Ilm. " +
        (S.resolution || ""),
    ],
    budget: [
      "Décembre 2026 · USD",
      "Registre fictif · 0,08 confirmé et 0,03 estimé pour le prochain support. Résultat 07 incertain, coût inconnu. Sa réserve reste bloquée sans nouvel envoi.",
    ],
    pause: [
      "Surveillance",
      S.paused
        ? "Revérifier les droits et reprendre la recherche sur le module autorisé."
        : "Interrompre les prochaines recherches. Les supports existants restent accessibles.",
    ],
    assist: [
      "Avis facultatif",
      "Simulation pour cette réponse et les critères de la séance 04. Autorisation de démonstration uniquement. Aucun appel ni coût réel.",
    ],
    rescue: [
      "Secours manuel",
      "Aucun transfert. Seuls des exemples préremplis sont disponibles.",
    ],
  };
  if (info[a]) {
    let [h, s] = info[a];
    modal(
      h,
      note(s) +
        (a === "pause"
          ? primary("togglePause", "Confirmer")
          : a === "assist"
            ? primary("opinion", "Simuler l’avis")
            : a === "rescue"
              ? row("mockFile", "Texte fictif", "Collage ou Markdown") +
                row("mockFile", "Audio fictif", "Deux parties") +
                row("mockFile", "Support fictif", "Image")
              : btn("dismiss", "Fermer")),
    );
    return true;
  }
  if (a === "togglePause" && S.revoked) {
    notice("Accès retiré · reprise bloquée");
    return true;
  }
  if (a === "togglePause") {
    S.scene = "";
    S.paused = !S.paused;
    draw(scrollY);
    return true;
  }
  if (a === "opinion") {
    modal(
      "Avis simulé",
      note(
        "Les nuances demandent une comparaison avec le passage d’origine. Aucun verdict automatique.",
      ),
    );
    return true;
  }
  if (a === "mockFile") {
    notice("Exemple isolé · Envoi désactivé");
    return true;
  }
  if (a === "reload") {
    S.scene = "";
    draw();
    return true;
  }
  if (a.startsWith("choice")) {
    S.choice = a.at(-1);
    modal(
      "Séance " + S.choice + " · Confirmer le lien ?",
      note(
        "Original 08 " +
          (S.updated ? "v2" : "v1") +
          ". Association unique au module existant. Les autres séances ne seront pas modifiées.",
      ) +
        actions(
          primary("confirm", "Confirmer en démo"),
          btn("dismiss", "Annuler"),
          btn("obsoleteChoice", "Simuler un changement de version"),
        ),
    );
    return true;
  }
  const res = {
    defer: "Rattachement reporté",
    abstain: "Sans décision",
    refuse: "Lien refusé",
    confirm: "Association simulée à " + S.choice,
  };
  if (res[a]) {
    if (
      a === "confirm" &&
      (!S.choice || S.resolution || S.paused || S.scene === "EXC-09")
    )
      notice("Lien suspendu · Vérifier le dossier");
    else {
      S.resolution = res[a];
      S.choice = null;
      go(28);
    }
    return true;
  }
  return false;
}
