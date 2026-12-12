const toast = document.querySelector("#toast");
const app = document.querySelector("#app"),
  lab = document.querySelector("#lab");
let S = {},
  page = 1,
  historyStack = [],
  tabs = {},
  space = 1,
  toastTimer,
  overlay;
const menu = [
  [2, "Cours", "book"],
  [16, "Révisions", "cards"],
  [1, "Accueil", "home"],
  [11, "Carnet", "note"],
  [10, "Vocabulaire", "lang"],
];
function topbar() {
  return (
    '<header><div class="top"><div class="identity"><button class="brand" data-act="tab1">' +
    brand +
    "</button>" +
    btn("gallery", "Démo", "", "demo") +
    entryButton() +
    '</div><nav aria-label="Espaces">' +
    menu
      .map(
        ([n, t, k]) =>
          '<button data-act="tab' +
          n +
          '" ' +
          (n === space ? 'aria-current="page"' : "") +
          ">" +
          icon(k) +
          t +
          "</button>",
      )
      .join("") +
    "</nav><div>" +
    square(9, "Recherche globale", "find") +
    square(27, "Menu général", "menu") +
    "</div></div></header>"
  );
}
function draw(y = 0, focus = null) {
  let fn =
    { 1: home, 4: session, 5: article, 8: detail }[page] || (() => more(page));
  let panel =
    !S.offlineRevoked &&
    page === 8 &&
    historyStack.at(-1)?.page === 5 &&
    innerWidth >= 1024;
  let msg = localStates.has(S.scene) ? "" : sceneMsg();
  if (blocked.includes(S.scene))
    fn = () => (S.scene === "lock" ? "" : back("Retour"));
  if ((S.scene === "GD-02" || S.scene === "GD-08") && S.block) S.scene = "";
  if (S.scene === "GD-02" || S.scene === "GD-08")
    fn = () => row("block1", "Premier bloc", "Seul bloc disponible", "book");
  if (S.scene === "GD-09")
    fn = () => row("old", "Lire le texte antérieur", "v1", "time");
  if (S.scene === "GD-06") fn = () => btn(19, "Bilan du parcours");
  if (S.scene === "mixed")
    msg =
      row(29, "Deux séances possibles", "Intervention · Autre module", "flag") +
      row("summary", "Nouvelle synthèse", "Disponible", "book");
  if (S.scene === "wide")
    fn = () =>
      catalogue() +
      group(
        "Archives de démonstration",
        Array.from({ length: 75 }, (_, i) =>
          row("archive", "Cahier " + (i + 1), "Fonds historique", i % 4),
        ).join(""),
      );
  fn = contextualView(fn);
  app.innerHTML =
    topbar() +
    '<main tabindex="-1" class="sf' +
    page +
    (panel ? " split" : "") +
    '">' +
    (panel ? "<div inert>" + article() + "</div>" : "") +
    "<div>" +
    msg +
    fn() +
    "</div></main>";
  if (S.scene === "lock") app.querySelector("header").inert = true;
  if (S.offlineRevoked)
    for (const el of app.querySelectorAll(
      "header button:not([data-act=gallery],[data-act='27'])",
    ))
      el.disabled = true;
  document.title = "Ilm · " + ref.sf[page - 1] + " | Données fictives";
  let target =
    focus &&
    [...app.querySelectorAll("button")].find(
      (x) => x.dataset.act === focus && x.offsetWidth && !x.closest("[inert]"),
    );
  (target || document.querySelector("main")).focus({ preventScroll: true });
  scrollTo(0, y);
  if (
    target &&
    !target.closest("header") &&
    (target.getBoundingClientRect().bottom > innerHeight - 72 ||
      target.getBoundingClientRect().top < 0)
  )
    target.scrollIntoView({ block: "center" });
}
function save() {
  return {
    page,
    space,
    y: scrollY,
    focus: document.activeElement?.dataset.act,
    ctx: Object.fromEntries(
      [
        "kind",
        "part",
        "version",
        "term",
        "scene",
        "mode",
        "module",
        "exercise",
        "folio",
        "block",
        "selection",
        "noteKey",
        "category",
        "picked",
      ].map((k) => [k, S[k]]),
    ),
  };
}
function restore(t) {
  space = t.space;
  Object.assign(S, t.ctx);
  page = t.page;
  draw(t.y, t.focus);
}
function go(n, ctx = {}) {
  rememberReading();
  pushPosition();

  historyStack.push(save());
  if (page === 1) {
    if ([2, 3, 4, 5, 7].includes(n)) space = 2;
    if (n === 17 || n === 16) space = 16;
  }
  page = n;
  Object.assign(S, { scene: "", folio: null, picked: "", mode: "" }, ctx);
  draw();
}
function pop() {
  rememberReading();
  if (historyStack.length) {
    pushPosition();
    restore(historyStack.pop());
  } else jump(1);
}
function jump(n, root = false) {
  if (space === n && !root && (n !== 1 || page === 1)) return;
  rememberReading();
  pushPosition();
  if (root) delete tabs[n];
  if (space !== n) {
    const transient = [9, 27].includes(page) && historyStack.length;
    tabs[space] = {
      last: transient ? historyStack.at(-1) : save(),
      stack: transient ? historyStack.slice(0, -1) : historyStack,
    };
  }
  space = n;
  if (tabs[n] && n !== 1) {
    const t = tabs[n];
    delete tabs[n];
    historyStack = t.stack;
    restore(t.last);
  } else {
    historyStack = [];
    page = n;
    Object.assign(S, {
      scene: "",
      folio: null,
      kind: null,
      version: null,
      part: null,
      mode: "",
    });
    draw();
  }
}
function notice(t) {
  clearTimeout(toastTimer);
  toast.textContent = t;
  toastTimer = setTimeout(() => (toast.textContent = ""), 3600);
}
function modal(title, html) {
  lab.innerHTML =
    '<div class="heading"><h2>' +
    title +
    "</h2>" +
    square("dismiss", "Fermer", "close") +
    "</div>" +
    html;
  lab.showModal();
  lab.scrollTop = 0;
}
function dispatch(a) {
  a = String(a);
  if (a === "dismiss") return lab.close();
  if (a === "gallery") return gallery();
  if (a === "apply") return applyLab();
  if (S.scene === "lock" && a !== "unlock")
    return notice("Session fermée · revenir en démo pour continuer");
  if (lab.open) lab.close();
  if (editionAction(a)) return;
  if (/^\d+$/.test(a)) {
    if (a === "24" || a === "25") {
      S.preview = false;
      S.include = "";
      S.format = "";
    }
    if (a === "8" && page !== 10) S.term = 1;
    if (a === "3") S.module = 0;
    if (a === "24" && page === 5)
      return go(24, {
        noteKey: [S.kind || "Cours complet", S.version || 2, S.part || 2].join(
          "|",
        ),
      });
    return go(+a);
  }
  if (a === "back") return pop();
  if (a.startsWith("tab")) return jump(+a.slice(3));
  if (a === "resume" && page === 1 && S.reading) {
    const { folio, part, kind, version } = S.reading;
    go(5, { folio, part, kind, version });
    scrollTo(0, S.reading.y);
    return;
  }
  if (["start", "resume", "summary", "sheet", "old"].includes(a))
    return go(5, {
      kind: { summary: "Synthèse", sheet: "Fiche" }[a] || "Cours complet",
      part: a === "start" ? 1 : 2,
      version: a === "old" ? 1 : 2,
      term: 1,
    });
  if (a === "toc")
    return modal(
      "Dans le cours",
      ["Organiser les connaissances", "Définir une notion", long]
        .map((t, i) => row("part" + (i + 1), t, "Partie " + (i + 1), "book"))
        .join("") + row(4, "Changer de support", "Sommaire de séance", "stack"),
    );
  if (a === "local")
    return modal(
      "Dans ce support",
      field("local", "Mot ou expression", S.local) +
        btn("lookup", "Rechercher", "find") +
        '<div id="hits"></div>',
    );
  if (a === "lookup") {
    let q = (S.local || "").trim().toLowerCase();
    let list = [...document.querySelectorAll(".prose p,.prose .ar")].filter(
      (el) => q && el.textContent.toLowerCase().includes(q),
    );
    return modal(
      "Dans cette partie",
      list
        .map((el) =>
          row(
            "match" +
              [...document.querySelectorAll(".prose p,.prose .ar")].indexOf(el),
            esc(el.textContent),
            "",
            "find",
          ),
        )
        .join("") ||
        note("Aucun passage correspondant dans la partie affichée.") +
          btn("local", "Modifier la recherche"),
    );
  }
  if (a.startsWith("match")) {
    let el = document.querySelectorAll(".prose p,.prose .ar")[+a.slice(5)];
    el.tabIndex = -1;
    el.focus();
    el.scrollIntoView({ block: "center" });
    return;
  }
  if (a === "type")
    return modal(
      "Taille de lecture",
      actions(...[18, 20, 24, 30].map((v) => btn("size" + v, v + " px"))),
    );
  if (a.startsWith("size")) {
    S.size = +a.slice(4);
    return draw(scrollY, "type");
  }
  if (a.startsWith("part")) {
    pushPosition();
    S.kind = "Cours complet";
    S.part = +a.slice(4);
    return draw();
  }
  if (a === "fav") {
    S.fav = !S.fav;
    if (S.fav)
      S.favorite = {
        kind: S.kind || "Cours complet",
        part: S.part || 2,
        version: S.version || 2,
        y: scrollY,
      };
    notice(
      S.fav ? "Passage dans vos favoris" : "Favori retiré · Original conservé",
    );
    return draw(scrollY, "fav");
  }
  if (a === "favorite") {
    const t = S.favorite || {
      kind: "Cours complet",
      part: 2,
      version: 2,
      y: 0,
    };
    go(5, t);
    scrollTo(0, t.y);
    return;
  }
  if (a === "write") {
    S.selection =
      String(getSelection()).trim() ||
      S.picked ||
      document.querySelector(".prose p")?.textContent ||
      definition;
    const noteKey = [
      S.kind || "Cours complet",
      S.version || 2,
      S.part || 2,
    ].join("|");
    S.notes[noteKey] ??= {};
    S.selection = S.notes[noteKey].selection || S.selection;
    S.notes[noteKey].selection = S.selection;
    S.picked = "";
    return go(14, { noteKey });
  }
  return handle(a);
}
document.addEventListener("selectionchange", () => {
  let sel = getSelection();
  if (
    sel?.toString().trim() &&
    document.querySelector(".prose")?.contains(sel.anchorNode)
  )
    S.picked = sel.toString();
});
document.addEventListener("click", (e) => {
  let b = e.target.closest("button[data-act]");
  if (b) {
    if (!b.closest("dialog")) b.focus({ preventScroll: true });
    act(b.dataset.act);
  }
});
document.addEventListener("input", (e) => {
  let k = e.target.dataset.key;
  if (k) S[k] = e.target.value;
  if (k === "format" || k === "include") {
    S.preview = false;
    draw(scrollY);
    document
      .querySelector('[data-key="' + k + '"]')
      .focus({ preventScroll: true });
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && S.scene === "lock") return;
  if (e.key === "Escape" && !lab.open) act("back");
  if (e.key === "Enter" && e.target.tagName === "INPUT") {
    e.preventDefault();
    if (e.target.dataset.key === "attempt") act("reveal");
    else if (e.target.dataset.key === "local") act("lookup");
    else if (e.target.dataset.key === "query") act("search");
  }
});
const args = new URLSearchParams(location.search);
function openScene(n, id = "", variant = "atlas") {
  n = +scenarios[id]?.[0] || n;
  if (!ref.sf[n - 1]) n = 1;
  page = n;
  historyStack = [];
  tabs = {};
  S = { scene: id };
  space =
    n === 1
      ? 1
      : [11, 12, 13, 14, 25].includes(n)
        ? 11
        : n === 10
          ? 10
          : n >= 16 && n <= 21
            ? 16
            : 2;
  document.body.className = variant;
  resetPositions();
  setup(id);
  initEdition(id);
  draw();
  const open = {
    folder: "filters",
    aside: 8,
    draft: "edit",
    local: "local",
    history: "events",
    agreement: "propose",
    access: "rights",
    sync: "compareNotes",
    approve: "choiceA",
    credential: "account",
    tools: "type",
    menu: "toc",
    compare: "compare",
    budget: "budget",
    rescue: "rescue",
    consent: "alerts",
    pause: "pause",
  };
  if (Object.hasOwn(open, id)) act(open[id]);
}
openScene(
  Number(args.get("sf")) || 1,
  args.get("state") || "",
  args.get("look") || "atlas",
);
