const pad = (i) => String(i).padStart(2, "0");
function quickStudy() {
  const suggestions = [
    ["fe1", "Réviser", "Distinctions", "cards"],
    [3, "Préparer", "15 déc. · 18 h", "cal"],
    ["summary", "Découvrir", "Synthèse", "page"],
  ];
  if (S.scene === "HC-02" || S.scene === "HC-06")
    suggestions[S.scene === "HC-02" ? 1 : 0] = [
      "resume",
      "Reprendre",
      "Séance 04",
      "tag",
    ];
  return (
    '<div class="quick">' +
    suggestions
      .map(([a, t, s, k]) =>
        btn(
          a,
          icon(k) + "<b>" + t + "</b><small>" + s + "</small>",
          "",
          "shortcut",
        ),
      )
      .join("") +
    "</div>"
  );
}

// Seuls les identifiants opaques sont transmis au navigateur.
const positions = new Map();
let serial = 0,
  position;
function resetPositions() {
  positions.clear();
  position = history.state ?? ++serial;
  if (history.state === null) history.replaceState(position, "");
  history.scrollRestoration = "manual";
}
function stash() {
  positions.set(position, {
    at: save(),
    trail: historyStack.slice(),
    tabs: { ...tabs },
  });
}
function pushPosition() {
  stash();
  position = ++serial;
  history.pushState(position, "");
}
window.addEventListener("popstate", (e) => {
  const slot = positions.get(e.state);
  if (!slot) return;
  if (lab.open) lab.close();
  stash();
  position = e.state;
  historyStack = slot.trail.slice();
  tabs = { ...slot.tabs };
  restore(slot.at);
  enterMotion("back");
});
function entryButton() {
  if (page === space) return "";
  const label = menu.find((x) => x[0] === space)[1];
  return (
    '<button class="entry" data-act="entry" aria-label="Index · Entrée de ' +
    label +
    '" title="Entrée de ' +
    label +
    '">Index<span> · ' +
    label +
    "</span></button>"
  );
}
function rememberReading() {
  if (page !== 5) return;
  const { folio, kind, part, version } = S;
  S.reading = {
    kind,
    part,
    version,
    folio,
    y: scrollY,
    label:
      folio?.name ||
      (kind === "Synthèse"
        ? "Organiser les connaissances"
        : kind === "Fiche"
          ? "Les termes de la définition"
          : null),
    subtitle: folio
      ? "Séance " + pad(folio.n) + " · v1"
      : kind && kind !== "Cours complet"
        ? kind + " · v" + (version || 2)
        : null,
  };
}
const localStates = new Set([
  "IM-05",
  "CT-06",
  "CPUB-10",
  "CPUB-09",
  "CPUB-12",
  "GP-10",
  "CT-10",
  "HC-12",
  "CT-07",
  "EXC-09",
  "EXC-11",
  "SU-06",
  "CF-09",
  "CP-04",
  "CP-05",
  "CP-07",
  "GP-08",
]);
function initEdition(id) {
  S.profile = id;
  if (id === "panolong") S.reading = { part: 3, version: 2, label: long };
  if (id === "drift") S.version = 1;
  if (id === "collection") {
    S.saved = true;
    S.comment = "Vérifier la formulation du cours.";
    S.shelf = [
      { id: 3, cat: 1, memo: "Revoir la graphie · التَّعْرِيفُ" },
      { id: 6, memo: "Comparer les consignes." },
      { id: 0, cat: 2, memo: "Classer par séance." },
    ];
  }
  S.partial = ["CPUB-09", "CPUB-12"].includes(id);
  S.limit = id === "CT-10";
  S.stale = ["CT-07", "EXC-09"].includes(id);
  S.offlineRevoked = id === "CP-07";
  S.copied ||= ["CP-05", "CP-07"].includes(id);
  S.noteKey = "Cours complet|2|2";
  S.notes = { [S.noteKey]: { comment: S.comment, draft: S.draft } };
  for (const k of ["draft", "comment"]) {
    Object.defineProperty(S, k, {
      get() {
        return this.notes[this.noteKey]?.[k];
      },
      set(v) {
        (this.notes[this.noteKey] ??= {})[k] = v;
      },
    });
  }
  S.exercise = {};
  for (const k of [
    "fe",
    "pick",
    "attempt",
    "match0",
    "match1",
    "help",
    "logged",
    "revealed",
    "reverse",
    "relationA",
    "relationB",
    "linear",
    "outcome",
    "reason",
  ]) {
    S.exercise[k] = S[k];
    Object.defineProperty(S, k, {
      get() {
        return this.exercise[k];
      },
      set(v) {
        this.exercise[k] = v;
      },
    });
  }
}
function readingInfo(v) {
  if (S.localSession)
    return box(
      "Copie de démonstration",
      note("Hors ligne · note locale jusqu’à l’accusé.") +
        btn("reconnect", "Simuler le retour du réseau"),
      "down",
    );
  if (S.profile === "drift" && v === 1)
    return (
      '<div class="arrival"><span role="status" data-arrival>' +
      (S.late ? "v2 disponible" : "Lecture v1") +
      "</span>" +
      btn("simulateArrival", S.late ? "Versions" : "Simuler la v2", "time") +
      "</div>"
    );
  return (
    (v === 1
      ? '<div class="marginNote">' +
        icon("time") +
        "<span><b>Lecture v1</b> · v2 disponible</span>" +
        btn(6, "Versions") +
        "</div>"
      : "") + (S.partial && v === 2 ? restriction() : "")
  );
}
function restriction() {
  return (
    '<div class="marginNote"><span><b>Extrait autonome · v2</b><br>Partie 2 uniquement</span>' +
    btn("scopeInfo", "Limites", "branch") +
    "</div>"
  );
}
function contextualView(fn) {
  if (
    S.profile === "CPUB-10" &&
    !S.folio &&
    [1, 5, 8, 10, 13, 16, 22].includes(page)
  ) {
    if (page === 5)
      return () =>
        back("Retour aux versions") +
        head(
          "Archive de consultation",
          "Contexte manquant · dérivés suspendus",
          edition(S.version || 2),
        ) +
        note(S.version === 1 ? raw : definition) +
        btn(6, "Original et versions", "time");
    return () =>
      head(
        ref.sf[page - 1],
        "Séance 04 · contexte indispensable manquant",
        "Accès limité",
      ) +
      unavailable(
        "Supports suspendus",
        "L’original reste disponible pour examen.",
      ) +
      row(6, "Original et versions", "Lecture seule", "time") +
      row(2, "Autres cours", "Consulter une séance indépendante", "book");
  }
  if (!S.folio && page === 4 && S.profile === "CPUB-10")
    return () =>
      back("Retour") +
      head(title, "Séance 04 · v2", "Publication suspendue") +
      unavailable(
        "Fiche indisponible",
        "Contexte indispensable manquant. Les dérivés restent suspendus.",
      ) +
      row(6, "Original et versions", "Consulter la source conservée", "time") +
      row(2, "Explorer les autres modules", "Lecture indépendante", "book");
  if (S.offlineRevoked && page === 27)
    return () =>
      back("Retour") +
      head(
        "Mes accès",
        "Nouvelle authentification nécessaire. Copie isolée sur cet appareil.",
        "Session locale",
      ) +
      btn("account", "Session de démonstration", "tag");
  if (S.offlineRevoked && ![22, 27].includes(page))
    return () =>
      head(
        "Accès local suspendu",
        "Les copies et les écritures restent isolées.",
        "Cet appareil",
      ) + btn(22, "Voir l’état des copies", "down");
  if (S.folio && [4, 5].includes(page)) return folioView;
  if (page === 22 && ["CP-04", "CP-05", "CP-07"].includes(S.profile))
    return localCopy;
  if (page === 23 && ["EXC-11", "SU-06"].includes(S.profile))
    return contributions;
  if (page === 29 && S.stale) return expired;
  if (page === 29 && S.resolution)
    return () =>
      back("Retour") +
      head("Décision enregistrée", S.resolution, "Original 08") +
      btn(28, "Suivre la séance");
  return fn;
}
function editionAction(a) {
  if (
    S.offlineRevoked &&
    !["22", "27", "account", "signout", "back", "gallery"].includes(a)
  ) {
    notice("Accès local suspendu");
    return true;
  }
  if (a === "entry") {
    jump(space, true);
    return true;
  }
  if (
    S.profile === "CPUB-10" &&
    (["sheet", "summary", "7", "15"].includes(a) || /^fe[1-8]$/.test(a))
  ) {
    notice("Dérivés suspendus · contexte manquant");
    return true;
  }
  if (
    S.profile === "CPUB-10" &&
    [
      "keep",
      "propose",
      "copy",
      "write",
      "fav",
      "24",
      "trip",
      "start",
      "edit",
      "restore",
    ].includes(a)
  ) {
    notice("Contexte insuffisant · action suspendue");
    return true;
  }
  if (S.partial) {
    if (a === "scopeInfo") {
      modal(
        "Ce que vous pouvez étudier",
        cap("Séance 04 · v2") +
          note(
            "La distinction entre définition et exemple est autonome. Son sens et ses limites restent intacts.",
          ) +
          note(
            "L’attribution du complément reste ambiguë. La partie 3 et les contenus qui en dépendent sont exclus de la recherche, des copies et des exports. La partie 1 est en relecture.",
          ) +
          btn("dismiss", "Retour"),
      );
      return true;
    }
    if (a === "toc" && S.version === 1) {
      modal(
        "Historique v1",
        note("Extrait de la partie 2 en consultation uniquement.") +
          btn(6, "Versions"),
      );
      return true;
    }
    if (a === "toc") {
      modal(
        "Extrait disponible",
        row("resume", "Définir une notion", "Partie 2 · v2") +
          btn("scopeInfo", "Limites"),
      );
      return true;
    }
    if (["start", "part1", "part3"].includes(a)) {
      notice("Seule la partie 2 est disponible.");
      return true;
    }
  }
  return (
    journeyAction(a) || corpusAction(a) || domainAction(a) || learningAction(a)
  );
}

const shelves = [
  [0, moduleName, "4 séances · Prochaine le 15 déc.", 1, "A"],
  [1, "Lire un texte bilingue", "19 déc. · Première séance", 2, "B"],
  [2, "Repères de lecture", "3 séances · Fonds historique", 3, "A"],
  [0, "Les mots du cours", "2 séances · Prochaine le 18 déc.", 2, "B"],
  [0, "Lire et annoter un passage", "2 séances · Prochaine le 20 déc.", 3, "A"],
  [1, "De l’écoute à l’écrit", "22 déc. · Première séance", 1, "A"],
  [2, "Le carnet bilingue", "2 séances · Textes conservés", 2, "B"],
];
const leaves = [
  [
    0,
    3,
    "Ordonner ses notes",
    "Distinguez le texte du cours de vos propres annotations. Pour chaque définition, conservez la séance et la version.",
    "اُكْتُبِ التَّعْرِيفَ.",
  ],
  [
    0,
    2,
    "Lire les exemples",
    "Relisez la phrase qui introduit le cas particulier avant de l’isoler.",
    "اِقْرَأِ الْمِثَالَ.",
  ],
  [
    0,
    1,
    "Relever les termes",
    "Notez chaque terme dans sa phrase. Revenez ensuite à la formulation du professeur.",
    "اُكْتُبِ الْكَلِمَةَ.",
  ],
  [
    3,
    2,
    "Une définition en contexte",
    "Dans ce passage, le terme désigne la formulation qui précise le sens. Sa graphie vocalisée aide à le lire.",
    "التَّعْرِيفُ يُبَيِّنُ الْمَعْنَى.",
  ],
  [
    3,
    1,
    "Lire les voyelles brèves",
    "La vocalisation aide la lecture à voix haute. Observez les signes au-dessus et au-dessous des lettres.",
    "كِتَابٌ، كَاتِبٌ، مَكْتَبٌ.",
  ],
  [
    4,
    2,
    "Retrouver une annotation",
    "Associez votre remarque au passage exact. Une nouvelle édition peut modifier les repères.",
    "أَيْنَ الْمُلَاحَظَةُ؟",
  ],
  [
    4,
    1,
    "Lire dans les deux sens",
    "Dans cette consigne, le sens désigne la direction de lecture. En arabe, on commence à droite.",
    "مِنَ الْيَمِينِ إِلَى الْيَسَارِ.",
  ],
  [
    6,
    2,
    "Relire les questions",
    "Séparez ce qui a été dit et ce qui reste à demander.",
    "مَا السُّؤَالُ؟",
  ],
  [
    6,
    1,
    "Dater une entrée",
    "Le jour de la séance permet de situer la note dans le temps.",
    "تَارِيخُ الدَّرْسِ",
  ],
].map(([m, n, name, text, arabic], id) => ({
  id,
  m,
  n,
  name,
  text,
  arabic,
  meta: shelves[m][1] + " · Séance " + pad(n) + " · v1",
}));
function catalogue() {
  const groups = ["En cours", "À venir", "Terminés"]
    .map((label, status) => {
      const items = shelves
        .map(([state, name, sub, d, g], i) =>
          state !== status ||
          (S.filtered && S.filtered !== d) ||
          (S.profFilter &&
            S.profFilter !== "Tous" &&
            S.profFilter !== "Groupe " + g)
            ? ""
            : btn(
                "module" + i,
                print([0, 4, 5, 3, 1, 2, 6][i]) +
                  "<span><b>" +
                  name +
                  "</b><small>" +
                  sub +
                  "</small></span>" +
                  icon("arr"),
                "",
                "row module",
              ),
        )
        .join("");
      return items ? group(label, items) : "";
    })
    .join("");
  return (
    head("Cours", "", "Bibliothèque") +
    actions(
      btn("filters", "Filtrer", "tuning"),
      btn(22, "Hors ligne", "down"),
    ) +
    (groups || note("Aucun module avec ces filtres.")) +
    (S.filtered || S.profFilter
      ? btn("clearFilters", "Effacer les filtres", "close")
      : "")
  );
}
function extraModule(m) {
  const [state, name, info, , g] = shelves[m];
  return (
    back("Cours") +
    head(name, info, "Groupe " + g) +
    (state === 1
      ? note("Aucun support avant la première séance.")
      : group(
          "Séances",
          leaves
            .filter((l) => l.m === m)
            .map((l) =>
              row(
                "leaf" + l.id,
                l.name,
                "Séance " + pad(l.n) + " · Texte v1",
                m % 4,
              ),
            )
            .join(""),
        ))
  );
}
function folioView() {
  const f = S.folio;
  if (page === 4)
    return (
      back("Retour") +
      head(f.name, f.meta, "Séance") +
      row("openLeaf", "Texte structuré", "Lecture · v1", f.m % 4) +
      btn("module" + f.m, "Retrouver le module", "book")
    );
  return (
    back("Retour") +
    '<article style="--size:' +
    (S.size || 20) +
    'px">' +
    cap(f.meta) +
    "<h1>" +
    f.name +
    '</h1><div class="prose"><p>' +
    f.text +
    '</p><div class="ar">' +
    Ar(f.arabic) +
    "</div></div>" +
    note("Enseignement du professeur · Extrait fictif") +
    actions(
      btn("type", "Aa", ""),
      btn("leaf" + f.id, "La séance", "book"),
      btn("collectLeaf", "Garder dans le carnet", "tag"),
    ) +
    "</article>"
  );
}
function otherHits(q) {
  return leaves
    .filter(
      (l) =>
        normalize([l.name, l.text, l.arabic].join(" ")).includes(q) ||
        ([0, 3].includes(l.id) && ["tarif", "تعريف"].includes(q)),
    )
    .map((l) => row("readLeaf" + l.id, l.name, l.meta, l.m % 4))
    .join("");
}
function occurrences() {
  return group(
    "Autres occurrences",
    note(Ar("التَّعْرِيفُ") + " · at-taʿrīf · Même sens, autre graphie.") +
      [3, 0]
        .map((i) => row("readLeaf" + i, leaves[i].name, leaves[i].meta, i))
        .join(""),
  );
}
const raw = definition.toLowerCase().slice(0, -1);
function notebookShelf() {
  return (S.shelf || [])
    .map(({ id, memo }) =>
      row(
        "memo" + id,
        leaves[id].name,
        bilingual(memo) || leaves[id].meta,
        "note",
      ),
    )
    .join("");
}
function corpusAction(a) {
  if (a.startsWith("annotation")) {
    const noteKey = Object.keys(S.notes)[+a.slice(10)];
    let [kind, v, p] = noteKey.split("|");
    go(14, {
      noteKey,
      version: +v,
      part: +p,
      kind,
      selection: S.notes[noteKey].selection,
    });
    return true;
  }
  if (a === "lastSession") {
    go(4, { folio: S.reading.folio });
    return true;
  }
  if (/^(readLeaf|leaf)\d+$/.test(a) || a === "openLeaf") {
    go(a.startsWith("leaf") ? 4 : 5, {
      folio: a === "openLeaf" ? S.folio : leaves[+a.at(-1)],
      version: 1,
      kind: "Extrait",
    });
    return true;
  }
  if (a === "compare") {
    modal(
      "Comparer les textes",
      cap("v1 · 19 h 14") +
        note("<del>u</del>" + raw.slice(1)) +
        cap("v2 · 19 h 18") +
        note("<ins>U</ins>" + raw.slice(1) + "<ins>.</ins>") +
        note("Majuscule initiale et point final. L’original est conservé.") +
        actions(btn("old", "Lire v1"), btn("resume", "Lire v2")),
    );
    return true;
  }
  if (a === "restore") {
    modal(
      "Travailler depuis la v1",
      note(
        "L’original et la v2 restent conservés. Une publication demanderait un nouvel examen des supports liés.",
      ) +
        (S.edit !== undefined
          ? note(
              "Brouillon déjà présent. Reprenez-le avant de changer de base.",
            ) + btn("edit", "Reprendre")
          : primary("copyOld", "Créer un brouillon")),
    );
    return true;
  }
  if (a === "copyOld") {
    S.editBase = 1;
    S.edit = raw;
    act("edit");
    return true;
  }
  if (a.startsWith("memo")) {
    S.memoId = +a.at(-1);
    const l = leaves[S.memoId];
    const item = S.shelf.find((x) => x.id === l.id);
    S.memo = item.memo;
    S.folderName = ["", "Langue", "Méthode", "Sans collection"][item.cat || 3];
    modal(
      l.name,
      cap("Note personnelle") +
        field("memo", "Mon repère", S.memo, true) +
        select("folderName", "Collection", [
          "Langue",
          "Méthode",
          "Sans collection",
        ]) +
        row("readLeaf" + l.id, "Origine", l.meta) +
        actions(primary("recordMemo", "Conserver"), btn("dismiss", "Annuler")),
    );
    return true;
  }
  if (a === "recordMemo") {
    const item = S.shelf.find((x) => x.id === S.memoId);
    item.memo = S.memo;
    item.cat = ["", "Langue", "Méthode", "Sans collection"].indexOf(
      S.folderName,
    );
    if (S.category) S.category = item.cat;
    draw(scrollY, "memo" + S.memoId);
    return true;
  }
  return false;
}

const bilingual = (t) =>
  esc(t).replace(/[\u0600-\u06ff]+(?: [\u0600-\u06ff]+)*/g, Ar);
function unavailable(name, reason) {
  return (
    '<div class="deferred">' +
    icon("time") +
    "<div><b>" +
    name +
    "</b>" +
    note(reason) +
    "</div></div>"
  );
}
function sessionText() {
  if (S.partial)
    return (
      row(
        "resume",
        "Texte structuré · Extrait",
        "Partie 2 sur 3 · v2 · Lire la distinction",
        "book",
      ) +
      unavailable(
        "Deux parties différées",
        "1 · Relecture en cours. 3 · Attribution ambiguë.",
      ) +
      btn("scopeInfo", "Détail de publication", "list")
    );
  return (
    row("start", "Texte structuré", "Cours intégral · v2", "book") +
    (S.profile === "GP-10"
      ? unavailable(
          "Complément différé",
          "Contrôle indépendant · le texte v2 reste lisible.",
        )
      : "")
  );
}
function localCopy() {
  const old = S.profile === "CP-05" && !S.updatedCopy;
  return (
    back("Retour") +
    head("Sur cet appareil", "Séance 04 · Droits simulés", "Téléchargements") +
    (S.offlineRevoked
      ? unavailable(
          "Copie v2 · Accès retiré",
          "Lecture locale suspendue. La note non transmise reste isolée, sans effacement.",
        ) + row(27, "Mes accès", "Vérifier la session", "tag")
      : row(
          old ? "old" : "resume",
          "Ouvrir le texte · " + (old ? "v1" : "v2"),
          "Copie de lecture disponible",
          "book",
        ) +
        (old
          ? row(
              "updateCopy",
              "Mise à jour v2",
              "Conserver la v1 et ses repères",
              "down",
            )
          : unavailable(
              "Schéma absent",
              "Ce visuel n’est pas enregistré sur cet appareil.",
            )) +
        btn("denyLocal", "Simuler un retrait d’accès", "flag"))
  );
}
function contributions() {
  return (
    back("Retour") +
    head(
      "Une note, deux versions",
      "Deux contributions conservées sur cet appareil. Aucun envoi.",
      "Continuité · Séance 04",
    ) +
    '<div class="proofs">' +
    [
      ["iPhone", "v1", "Revoir la distinction."],
      ["Ordinateur", "v2", "Ajouter un exemple."],
    ]
      .map(
        ([device, v, m]) =>
          "<section>" +
          cap(device + " · " + v) +
          '<p class="lead">' +
          m +
          "</p>" +
          btn(v === "v1" ? "old" : "resume", "Passage " + v, "book") +
          "</section>",
      )
      .join("") +
    "</div>" +
    (S.third
      ? group(
          "Copie personnelle",
          note(bilingual(S.third)) +
            note("Brouillon indépendant · aucun remplacement"),
        )
      : "") +
    actions(
      primary(
        "compareNotes",
        S.third ? "Revoir ma copie" : "Comparer et annoter",
      ),
      btn(21, "Historique", "time"),
    )
  );
}
function expired() {
  return (
    back("Retour") +
    head(
      "Le dossier a changé",
      "Planning modifié depuis votre choix. Aucun rattachement effectué.",
      "Original 08 · v1 périmée",
    ) +
    unavailable(
      "Confirmation suspendue",
      "Comparez le planning et les droits avant toute nouvelle décision.",
    ) +
    actions(
      primary("reload", "Actualiser le dossier"),
      btn(28, "Revenir au contrôle"),
    )
  );
}
function domainAction(a) {
  if (a === "denyLocal") {
    S.offlineRevoked = true;
    draw();
    return true;
  }
  if (a === "updateCopy") {
    modal(
      "Préparer la v2",
      note(
        "Les repères v1 restent attachés à leur texte. Aucun téléchargement réel.",
      ) +
        actions(
          primary("copyNew", "Simuler la mise à jour"),
          btn("dismiss", "Annuler"),
        ),
    );
    return true;
  }
  if (a === "copyNew") {
    S.updatedCopy = true;
    draw();
    return true;
  }
  if (a === "compareNotes") {
    modal(
      "Comparer sans remplacer",
      cap("v1 · iPhone") +
        note("Revoir la distinction.") +
        cap("v2 · Ordinateur") +
        note("Ajouter un exemple.") +
        field(
          "combined",
          "Nouvelle note indépendante",
          S.combined ?? S.third,
          true,
        ) +
        actions(
          primary("separate", "Garder les trois"),
          btn("dismiss", "Reporter"),
        ),
    );
    return true;
  }
  if (a === "separate") {
    if (!S.combined?.trim()) {
      act("compareNotes");
      lab.querySelector("textarea").focus();
      notice("Saisissez votre note.");
    } else {
      S.third = S.combined;
      draw();
    }
    return true;
  }
  if (a === "obsoleteChoice") {
    S.choice = null;
    S.stale = true;
    draw();
    return true;
  }
  if (a === "reload" && S.stale) {
    S.updated = true;
    S.stale = false;
    S.scene = "";
    S.choice = null;
    draw();
    return true;
  }
  if (a === "confirm" && (S.stale || S.resolution)) {
    notice("Dossier modifié · aucun effet");
    return true;
  }
  if (a === "events" && S.profile === "GP-08") {
    modal(
      "Traitement 07",
      cap("v1 · 14 h 06") +
        note(
          "Retour reçu après correction. Résultat isolé, sans publication ni nouvel envoi.",
        ) +
        cap("v2 · 14 h 08") +
        row(4, "Séance 04", "Supports conservés", "book"),
    );
    return true;
  }
  if (a === "completeSource") {
    modal(
      "Source 09 · Résumé seul",
      note(
        "Fin et verbatim inconnus. Le résumé ne peut pas servir de transcription intégrale.",
      ) +
        actions(
          primary("askFull", "Simuler une demande du texte intégral"),
          btn("dismiss", "Retour"),
        ),
    );
    return true;
  }
  if (a === "askFull") {
    S.waiting = true;
    draw();
    return true;
  }
  if (a === "jobs" && S.limit) {
    modal(
      "Source 09 · En attente",
      unavailable(
        "Plafond atteint",
        "Nouvelle autorisation nécessaire pour reprendre.",
      ) + row(4, "Séance 04", "Texte v2 toujours disponible", "book"),
    );
    return true;
  }
  if (a === "mockFile") {
    modal(
      "Vérifier l’exemple",
      cap("Source 08 · Démo") +
        note(
          "Une source similaire existe. Rattachement à confirmer, import automatique suspendu.",
        ) +
        row(29, "Examiner le dossier", "Comparer les créneaux", "flag") +
        btn("dismiss", "Abandonner"),
    );
    return true;
  }
  if (a === "testBackup") {
    modal(
      "Contrôle de restauration",
      cap("1 · Inventaire") +
        note("Textes v1 et v2 repérés. Notes à rapprocher.") +
        cap("2 · Intégrité") +
        unavailable(
          "Audio 2 · empreinte absente",
          "Restauration impossible. Conserver la sauvegarde précédente.",
        ) +
        cap("3 · Environnement isolé") +
        note("Aucun essai lancé. Une archive de lecture ne suffit pas.") +
        btn("missing", "Examiner l’objet manquant", "list"),
    );
    return true;
  }
  return false;
}

const verbs = ["Choisir", "illustre", "définit"];
function relations() {
  return (
    '<div class="diagram ' +
    (S.linear ? "linear" : "") +
    '">' +
    select("relationA", "L’exemple", verbs) +
    select("relationB", "La définition", verbs) +
    "<strong>la notion</strong></div>" +
    btn("linear", S.linear ? "Vue en schéma" : "Vue en texte", "list")
  );
}
function relationResults() {
  return group(
    "Vos liens",
    ["L’exemple", "La définition"]
      .map((k, i) => {
        const v = i ? S.relationB : S.relationA;
        return box(
          k + " " + v + " la notion",
          note(
            v === verbs[i + 1]
              ? "Lien exact"
              : "À revoir · " + k + " " + verbs[i + 1] + " la notion.",
          ),
          v === verbs[i + 1] ? "tick" : "flag",
        );
      })
      .join(""),
  );
}
function delayed() {
  return group(
    "Tentative 07 · v2",
    unavailable(
      S.arrived ? "Avis v1 reçu tardivement" : "Avis non reçu",
      S.arrived
        ? "L’avis concerne la tentative 06. Votre texte v2 est conservé sans évaluation."
        : "Coût inconnu. Aucune relance.",
    ) +
      (S.arrived
        ? btn("pastOpinion", "Voir l’avis v1", "time")
        : btn("arrival", "Simuler un retour v1", "time")),
  );
}
function learningAction(a) {
  if (S.fe === 8 && page === 17 && /^pick[01]$/.test(a)) {
    S.pick = +a.at(-1);
    draw(scrollY, a);
    return true;
  }
  if (a === "checkCase") {
    S.revealed = true;
    go(18);
    return true;
  }
  if (a === "linear") {
    S.linear = !S.linear;
    draw(scrollY, "linear");
    return true;
  }
  if (a === "arrival") {
    S.arrived = true;
    draw(scrollY, "pastOpinion");
    return true;
  }
  if (a === "pastOpinion") {
    modal(
      "Tentative 06 · v1",
      note(
        "Avis IA fictif · La distinction avec une définition reste à expliquer. Aucun transfert vers la v2.",
      ) + btn("dismiss", "Retour"),
    );
    return true;
  }
  if (a === "deferBlock") {
    S.pausedBlock = S.block;
    S.block = null;
    draw();
    notice("Bloc reporté · aucune tentative créée");
    return true;
  }
  return false;
}

function allNotes() {
  return (
    Object.entries(S.notes)
      .map(([key, v], i) => {
        const [kind, version, part] = key.split("|");
        return v.comment || v.draft
          ? row(
              "annotation" + i,
              bilingual(v.draft || v.comment),
              (v.draft && v.draft !== v.comment ? "Brouillon · " : "") +
                kind +
                " · Partie " +
                part +
                " · v" +
                version,
              "pen",
            )
          : "";
      })
      .join("") || note("Aucune note personnelle pour le moment.")
  );
}

function blockSteps() {
  return (
    '<div class="steps" aria-label="Parcours">' +
    ["Préciser", "Distinguer"]
      .map(
        (t, i) =>
          '<button data-act="block' +
          (i + 1) +
          '" ' +
          (i + 1 === S.block ? 'aria-current="step"' : "") +
          ">" +
          pad(i + 1) +
          " · " +
          t +
          "</button>",
      )
      .join("") +
    "</div>"
  );
}

function caseStudy(choices) {
  return (
    choices
      .map(
        (v, i) =>
          '<button data-act="pick' +
          i +
          '" class="option" aria-pressed="' +
          (S.pick === i) +
          '"><i>' +
          (i ? "B" : "A") +
          "</i>" +
          v +
          "</button>",
      )
      .join("") +
    (S.pick == null
      ? note("Choisissez le rôle du carré dans cet exemple.")
      : field("reason", "Pourquoi ce choix ? (facultatif)", S.reason, true) +
        primary("checkCase", "Comparer au cours"))
  );
}
