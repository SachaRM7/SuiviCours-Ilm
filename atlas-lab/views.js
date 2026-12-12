const moduleName = "Méthodologie d’étude",
  title = "Définir et distinguer les notions",
  long = "Organiser les connaissances et distinguer les exemples";
const esc = (v) =>
  String(v || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const Ar = (s) => '<bdi lang="ar" dir="rtl">' + s + "</bdi>";
const btn = (a, t, k = "", cls = "link") =>
  '<button type="button" class="' +
  cls +
  '" data-act="' +
  a +
  '">' +
  icon(k) +
  t +
  "</button>";
const square = (a, t, k) =>
  '<button class="square" title="' +
  t +
  '" aria-label="' +
  t +
  '" data-act="' +
  a +
  '">' +
  icon(k) +
  "</button>";
const primary = (a, t) => btn(a, t + icon("arr"), "", "primary");
const row = (a, t, s = "", k = "page") =>
  btn(
    a,
    (typeof k === "number" ? (/^fe[1-8]$/.test(a)?stamp(k):print(k)) : k ? "<i>" + icon(k) + "</i>" : "") +
      "<span><b>" +
      t +
      "</b>" +
      (s ? "<small>" + s + "</small>" : "") +
      "</span>" +
      icon("next"),
    "",
    "row",
  );
const cap = (t, k = "") => '<div class="cap">' + icon(k) + t + "</div>";
const head = (t, s = "", e = "") =>
  '<div class="title">' +
  (e ? cap(e) : "") +
  "<h1>" +
  t +
  "</h1>" +
  (s ? "<p>" + s + "</p>" : "") +
  "</div>";
const box = (t, s = "", k = "book") =>
  '<div class="call">' + icon(k) + "<div><b>" + t + "</b>" + s + "</div></div>";
const group = (t, h, r = "") =>
  '<section><div class="heading"><h2>' +
  t +
  "</h2>" +
  r +
  "</div>" +
  h +
  "</section>";
const pair = (a, b) =>
  '<div class="pair"><div>' + a + "</div><aside>" + b + "</aside></div>";
const back = (t) => btn("back", t, "back", "back");
const note = (s) => '<p class="meta">' + s + "</p>";
const field = (key, label, value = "", area = false) =>
  "<label>" +
  label +
  (area
    ? '<textarea rows="4" data-key="' +
      key +
      '" dir="auto">' +
      esc(value) +
      "</textarea>"
    : '<input type="text" data-key="' +
      key +
      '" dir="auto" value="' +
      esc(value) +
      '">') +
  "</label>";
const select = (key, label, list) =>
  "<label>" +
  label +
  '<select data-key="' +
  key +
  '">' +
  list
    .map(
      (x) =>
        "<option " + (x === S[key] ? "selected" : "") + ">" + x + "</option>",
    )
    .join("") +
  "</select></label>";
const edition = (n = 2) => "Séance 04 · v" + n;
const actions = (...a) => '<div class="actions">' + a.join("") + "</div>";
function home() {
  const hero = (label, t, sub, a, txt, side = "") =>
    '<section class="hero"><div class="panorama"></div><div class="heroText">' +
    cap(label, "tag") +
    "<h1>" +
    t +
    "</h1><p>" +
    sub +
    "</p>" +
    actions(primary(a, txt), side) +
    "</div></section>";
  const date =
    '<div class="date">' +
    icon("cal") +
    '<span>Samedi 12 décembre 2026</span><time datetime="2026-12-12">12 déc. 2026</time></div>';
  const intro = '<div class="day"><h1>Aujourd’hui</h1>' + date + "</div>";
  if (S.scene === "HC-08")
    return (
      intro +
      hero(
        "Bienvenue",
        "Votre espace d’étude",
        "Vos supports apparaîtront ici après le premier cours disponible.",
        "2",
        "Découvrir les cours",
      )
    );
  if (S.scene === "HC-07")
    return (
      intro +
      hero(
        "Explorer",
        "Un moment pour lire",
        "Aucune activité en attente. Choisissez un module selon votre envie.",
        "2",
        "Explorer les cours",
      ) +
      row("11", "Carnet", "", "note") +
      row("10", "Vocabulaire", "", "lang")
    );
  let main = hero(
    "Reprendre · " +
      (S.reading?.folio ? shelves[S.reading.folio.m][1] : moduleName),
    S.reading?.label || (S.scene === "panolong" ? long : title),
    S.reading?.subtitle ||
      (S.partial ? "Extrait · " : "") +
        "Séance 04 · Partie " +
        (S.reading?.part || 2) +
        " · v" +
        (S.reading?.version || 2),
    "resume",
    "<span>Reprendre<span> la lecture</span></span>",
    btn(S.reading?.folio ? "lastSession" : 4, "La séance", "book"),
  );
  if (S.scene === "HC-02")
    main = hero(
      "Avant la séance · 15 décembre",
      "Préparer la prochaine séance",
      "Relire la dernière synthèse du module.",
      "summary",
      "Ouvrir la synthèse",
      btn(3, "Le module"),
    );
  if (S.scene === "HC-06")
    main = hero(
      "Révisions",
      "Revoir les distinctions",
      "Vous avez utilisé un indice lors du dernier rappel.",
      "fe1",
      "Réviser maintenant",
      btn(16, "Choisir"),
    );
  return (
    intro +
    main +
    quickStudy() +
    pair(
      group(
        "Derniers supports",
        row(
          "summary",
          "Organiser les connaissances",
          "Synthèse · Méthodologie d’étude",
          1,
        ) +
          (S.profile === "GP-10"
            ? ""
            : row(7, "De la notion à l’exemple", "Schéma · Séance 04", 0)) +
          row("sheet", "Les termes de la définition", "Fiche · Séance 04", 2),
        btn(2, "Tous les cours " + icon("arr")),
      ),
      group(
        "À votre rythme",
        '<div class="invites">' +
          row(
            "fe1",
            "Réviser maintenant",
            "Distinctions revues avec un indice",
            "cards",
          ) +
          row(3, "Préparer la séance", "Mardi 15 déc. · 18 h, Paris", "cal") +
          "</div>",
      ),
    )
  );
}
function session() {
  return (
    back("Retour") +
    '<div class="opening"><div>' +
    cap("Séance 04 · 10 décembre 2026") +
    "<h1>" +
    title +
    "</h1>" +
    btn(3, moduleName + " " + icon("next")) +
    "</div>" +
    print(0) +
    "</div>" +
    pair(
      group(
        "Supports",
        sessionText() +
          row("summary", "Synthèse", "Les idées essentielles · v2", "page") +
          row(
            "sheet",
            "Fiche de révision",
            "Définitions et distinctions",
            "cards",
          ) +
          (S.profile === "GP-10"
            ? unavailable("Schéma · v2", "Illustration en attente de contrôle")
            : row(7, "Schéma", "Trois notions reliées · v2", "tree")) +
          row(6, "Original et versions", "Transcription et historique", "time"),
      ),
      group(
        "Étudier",
        (S.partial
          ? btn("scopeInfo", "Comprendre les limites", "list")
          : row("resume", "Reprendre la lecture", "Partie 2 · v2", "tag")) +
          row(15, "Étude guidée", "Deux blocs, au choix", "compass") +
          row(22, "Accès hors ligne", "Gérer la copie", "down") +
          (S.partial
            ? row(24, "Exporter l’extrait", "Partie 2 · v2", "down")
            : note(
                "Les supports disponibles peuvent être étudiés indépendamment.",
              )),
      ),
    )
  );
}
const definition =
  "Une définition précise ce qui caractérise une notion et permet de la distinguer des notions voisines.";
const terms = [
  ["المفهوم", "Notion", "Ce que l’on cherche à comprendre."],
  ["التعريف", "Définition", definition],
  ["المثال", "Exemple", "Un cas particulier qui illustre une notion."],
];
function article() {
  let kind = S.kind || "Cours complet",
    v = S.version || 2;
  let part = S.part || 2;
  let ar = Ar("التَّعْرِيفُ يُبَيِّنُ مَعْنَى الْمَفْهُومِ، وَالْمِثَالُ يُوَضِّحُهُ.");
  let paras = [
    "<p>Pour organiser ses connaissances, on peut partir du terme, préciser son sens dans le cours, puis retrouver les exemples donnés.</p><h2>Trois repères</h2><p>La notion, sa définition et son illustration ont chacune une fonction. Les distinguer permet de retrouver le fil d’une explication.</p>",
    '<p>Une définition précise ce qui caractérise une notion et permet de la distinguer des notions voisines.</p><div class="ar">' +
      ar +
      "</div><p>La définition " +
      Ar("التعريف") +
      " précise le sens de la notion " +
      Ar("المفهوم") +
      ". L’exemple " +
      Ar("المثال") +
      " vient ensuite l’illustrer.</p>" +
      row(
        8,
        "La définition " + Ar("التعريف"),
        "Approfondir le terme et son origine",
        "compass",
      ) +
      "<h2>Du général au particulier</h2><p>Un cas concret aide à comprendre une idée. Il ne suffit pas à lui seul pour en donner une définition. En relisant, on distingue les deux rôles et on conserve les limites données dans le cours.</p><p>Pour retrouver une distinction, on note d’abord le mot employé, puis la fonction du passage. On peut alors revenir à la formulation retenue dans le cours.</p>",
    "<p>On peut relier un terme à une courte définition puis conserver un exemple à proximité. Les deux éléments restent distincts lorsqu’on revient à ses notes.</p>" +
      (S.profile === "GP-10"
        ? ""
        : row(7, "Schéma des relations", "Avec alternative textuelle", "tree")),
  ];
  let local = kind === "Cours complet";
  let body = local
    ? paras[part - 1]
    : kind === "Synthèse"
      ? "<p>" +
        definition +
        " Un exemple en illustre un cas particulier.</p>" +
        row(8, "Approfondir", "Retour au passage possible", "compass")
      : terms
          .map(
            ([a, b, c]) => "<h2>" + b + " · " + Ar(a) + "</h2><p>" + c + "</p>",
          )
          .join("");
  if (v === 1)
    body = body.replace(
      definition,
      "une définition précise ce qui caractérise une notion et permet de la distinguer des notions voisines",
    );
  return (
    '<div class="tools">' +
    square("back", "Retour", "back") +
    "<span>" +
    (S.partial && local ? "Extrait" : kind) +
    " · v" +
    v +
    "</span>" +
    square("toc", "Sommaire et supports", "list") +
    btn("type", "Aa", "", "square") +
    square("local", "Chercher ici", "find") +
    square(
      "fav",
      S.fav ? "Retirer le favori" : "Ajouter aux favoris",
      S.fav ? "tick" : "tag",
    ) +
    square("write", "Annoter", "pen") +
    '</div><article style="--size:' +
    (S.size || 20) +
    'px">' +
    readingInfo(v) +
    cap(local ? "Partie 0" + part + " / 03 · Séance 04 · v" + v : edition(v)) +
    "<h1>" +
    (local
      ? ["Organiser les connaissances", "Définir une notion", long][part - 1]
      : kind === "Synthèse"
        ? "Organiser les connaissances"
        : title) +
    '</h1><div class="prose ' +
    (S.mark &&
    (!S.markContext || S.markContext.join() === [kind, v, part].join())
      ? "marked"
      : "") +
    '">' +
    body +
    "</div>" +
    note(
      "Enseignement du professeur · " +
        (local ? "Texte structuré" : "Support dérivé") +
        " · " +
        edition(v),
    ) +
    actions(
      btn(6, "Original et versions", "time"),
      S.partial && v === 1
        ? note("Archive v1 · Consultation uniquement")
        : btn(24, "Exporter", "down"),
    ) +
    (local && !S.partial
      ? actions(
          part > 1 ? btn("part" + (part - 1), "Précédent", "back") : "",
          part < 3
            ? primary("part" + (part + 1), "Partie suivante")
            : primary(4, "Sommaire de séance"),
        )
      : "") +
    "</article>"
  );
}
function detail() {
  let [a, b, c] = terms[S.term ?? 1];
  return (
    '<div class="detail">' +
    back("Retour au contexte") +
    cap("Vocabulaire · " + edition()) +
    '<div class="word">' +
    Ar(a) +
    "</div><h1>" +
    b +
    '</h1><p class="lead">' +
    c +
    "</p>" +
    note("Sens dans cette séance · Enseignement du professeur") +
    ((S.term ?? 1) === 1 ? occurrences() : "") +
    group(
      "Origine",
      row("resume", title, "Texte structuré · Partie 2", "book") +
        note(
          "Référence externe non précisée. Cela ne remet pas en cause la restitution du cours.",
        ),
    ) +
    group(
      "Aller plus loin",
      (S.profile === "GP-10"
        ? ""
        : row(7, "Voir la relation", "Notion, définition et exemple", "tree")) +
        row(10, "Explorer le vocabulaire", "Occurrences et variantes", "lang"),
    ) +
    actions(
      btn("fav", S.fav ? "Retirer le favori" : "En favori", "tag"),
      btn("keep", "Conserver le terme", "note"),
      btn(13, "Créer une fiche", "plus"),
    ) +
    "</div>"
  );
}
