const extra = {
  drift:[5],panolong: [1],
  collection: [11],
  lock: [
    27,
    "Session fermée",
    "Aucune donnée de cours affichée.",
    "unlock",
    "Revenir dans la démo",
  ],
  future: [
    4,
    "Séance à venir",
    "Mardi 15 décembre à 18 h, heure de Paris. Aucun support disponible.",
    "summary",
    "Relire la synthèse précédente",
  ],
  loading: [
    1,
    "Ouverture de votre espace",
    "Chargement du corpus. Les autres espaces restent accessibles.",
  ],
  error: [
    9,
    "Recherche incomplète",
    "L’index distant ne répond pas. Aucun résultat fiable à afficher.",
    "9",
    "Réessayer",
  ],
  obsolete: [
    12,
    "Passage non disponible",
    "L’ancre v1 n’a pas été retrouvée. Aucun autre passage n’a été choisi automatiquement.",
    "6",
    "Examiner les versions",
  ],
  fail: [
    24,
    "Export interrompu",
    "Image absente. Aucun fichier complet généré.",
    "24",
    "Réessayer",
  ],
  long: [5],
  compare: [6],
  proposal: [13],
  highlight: [14],
  example: [9],
  empty: [9],
  active: [12],
  wide: [2],
  feedback: [18],
  graph: [24],
  guided: [15],
  card: [11],
  tools: [5],
  menu: [5],
  budget: [28],
  pause: [28],
  rescue: [29],
  consent: [27],
  origin: [8],
  mixed: [1],
  folder: [2],
  aside: [5],
  draft: [6],
  local: [5],
  history: [28],
  agreement: [13],
  mark: [14],
  access: [27],
  sync: [23],
  approve: [29],
  order: [17],
  credential: [27],
  custom: [24],
  exportnotes: [25],
  ...Object.fromEntries(drills.map((d, i) => ["FE-0" + (i + 1), [17]])),
};
const names = {
  collection: "Collection et notes",
  drift:"Arrivée pendant la lecture",panolong: "Panorama · titre long",
  long: "Titre long",
  compare: "Comparer les versions",
  proposal: "Proposition IA",
  highlight: "Note et surlignage",
  example: "Recherche bilingue",
  empty: "Aucun résultat",
  active: "Favori enregistré",
  wide: "Catalogue étendu",
  feedback: "Correction déterministe",
  graph: "Export graphique",
  guided: "Bloc ouvert",
  card: "Fiche personnelle",
  tools: "Taille du lecteur",
  menu: "Sommaire du texte",
  budget: "Coûts",
  pause: "Confirmation de pause",
  rescue: "Secours",
  consent: "Préférences",
  origin: "Détail latéral",
  mixed: "Nouveauté et décision",
  folder: "Filtrer le catalogue",
  aside: "Détail du terme",
  draft: "Édition de copie",
  local: "Recherche locale",
  history: "Journal",
  agreement: "Consentement K3",
  mark: "Extrait choisi",
  access: "Droits du Dot",
  sync: "Comparer les contributions",
  approve: "Confirmation du lien",
  order: "Association · alternative au geste",
  credential: "Compte",
  custom: "Aperçu personnalisé",
  exportnotes: "Aperçu du carnet",
};
const scenarios = { ...ref.data, ...extra };
const blocked = [
  "loading",
  "lock",
  "future",
  "error",
  "obsolete",
  "fail",
  "HC-10",
  "CP-02",
  "CP-05",
  "CP-07",
  "GD-10",
  "RV-05",
  "RV-07",
  "CPUB-10",
  "EXC-07",
  "EXC-10",
  "EXC-12",
  "CT-12",
];
function sceneMsg() {
  let entry = scenarios[S.scene];
  if (!entry?.[1]) return "";
  let [, t, s, a, l] = entry;
  if (blocked.includes(S.scene))
    return (
      '<div class="blank">' +
      landscape(({lock:0,future:3,loading:3,error:1,fail:1,obsolete:5,"HC-10":4,"CP-02":3,"GD-10":5,"RV-05":2,"RV-07":4,"EXC-12":1})[S.scene]??0) +
      head(t, s, ref.sf[page - 1].split(" :")[0]) +
      (a ? primary(a, l) : "") +
      "</div>"
    );
  if (
    [
      "HC-01",
      "CP-03",
      "SU-04",
      "PR-02",
      "PR-03",
      "IM-06",
      "CT-03",
      "CPUB-08",
      "GP-10",
      "EXC-04",
      "EXC-02",
      "CP-08",
    ].includes(S.scene)
  )
    return box(t, note(s) + (a ? btn(a, l, "arr") : ""), "tick");
  if (
    [
      "HC-03",
      "HC-04",
      "HC-05",
      "CP-01",
      "SU-01",
      "SU-02",
      "SU-03",
      "GD-01",
      "RV-01",
      "RV-02",
      "RV-03",
      "RV-04",
      "PR-06",
      "PR-10",
      "IM-01",
      "IM-02",
      "GP-01",
      "GP-02",
      "GP-04",
      "GP-05",
      "CT-02",
      "CT-04",
    ].includes(S.scene)
  )
    return box(t, note(s) + (a ? btn(a, l, "arr") : ""), "time");

  return (
    '<div class="warning">' +
    box(t, note(s) + (a ? btn(a, l, "arr") : ""), "flag") +
    "</div>"
  );
}
function setup(id) {
  if (/^FE-/.test(id)) S.fe = +id.at(-1);
  if (["CF-03", "feedback"].includes(id)) {
    S.fe = 4;
    S.pick = 0;
  }
  if (["CF-05", "CF-08", "CF-09"].includes(id)) {
    S.fe = 7;
    S.attempt = "Un exemple permet de comprendre.";
  }
  if (id === "CF-02") S.help = true;
  if (id === "PR-10")
    S.outcome = "Auto-évaluation · En partie · Indice utilisé";
  if (id === "CT-08") S.revoked = true;
  if (id === "CT-06") S.alerts = true;
  if (["CT-11", "CT-08"].includes(id)) S.paused = true;
  if (["CP-03", "CP-04"].includes(id)) S.copied = true;
  if (id === "SU-01" || id === "highlight")
    S.draft = "Revenir sur cette distinction.";
  if (id === "SU-04") S.sync = true;
  if (["GD-03", "GD-05", "guided"].includes(id)) S.block = 1;
  if (id === "HC-12") S.version = 1;
  if (id === "long") S.part = 3;
  if (id === "active") S.fav = true;
  if (id === "card") S.saved = true;
  if (id === "proposal") S.proposal = true;
  if (id === "highlight") S.mark = true;
  if (id === "example") S.query = "التعريف";
  if (id === "empty") S.query = "algèbre";
  if (id === "graph") S.mode = "graphic";
  if (id === "mark")
    S.selection = "La définition précise le sens de la notion.";
  if (id === "order") S.fe = 5;
  if (id === "custom" || id === "exportnotes") {
    S.comment = "Revoir les distinctions.";
    S.preview = true;
    S.saved = true;
    S.include =
      id === "custom" ? "Avec mes annotations" : "Avec favoris et notes";
  }
  if (id === "origin") {
    page = 5;
    historyStack.push(save());
    page = 8;
  }
}
function gallery() {
  let groups = ref.sf
    .map(
      (t, i) =>
        '<option value="' +
        (i + 1) +
        '" ' +
        (page === i + 1 ? "selected" : "") +
        ">SF-" +
        pad(i + 1) +
        " · " +
        t +
        "</option>",
    )
    .join("");
  modal(
    "Galerie ATLAS",
    note("Données fictives · Chaque ouverture réinitialise la simulation.") +
      '<label>Surface<select id="surface">' +
      groups +
      '</select></label><label>État<select id="variant"></select></label>' +
      '<label>Étude visuelle<select id="look"><option value="atlas">Panorama</option><option value="editorial">Frontispice · accueil</option><option value="typography">Noto Sans · lecteur</option><option value="night">Nuit · essai</option></select></label>' +
      primary("apply", "Ouvrir la maquette"),
  );
  const refresh = () =>
    (document.querySelector("#variant").innerHTML =
      '<option value="">Nominal</option>' +
      Object.entries(scenarios)
        .filter(([, v]) => +v[0] === +document.querySelector("#surface").value)
        .map(
          ([k, v]) =>
            '<option value="' +
            k +
            '">' +
            k +
            " · " +
            esc(
              names[k] || ref.states[k] || v[1] || drills[+k.at(-1) - 1]?.[0],
            ) +
            "</option>",
        )
        .join(""));
  document.querySelector("#surface").onchange = refresh;
  refresh();
}
function applyLab() {
  lab.close();
  openScene(
    +document.querySelector("#surface").value,
    document.querySelector("#variant").value,
    document.querySelector("#look").value,
  );
}
