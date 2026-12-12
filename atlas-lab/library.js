const translit = ["mafhum", "tarif", "mithal"];
function normalize(x) {
  return x
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u064b-\u065fʿ’' -]/g, "")
    .replace(/^(al|at)/, "");
}
function moduleView() {
  let i = S.module || 0;
  if (i >= 3) return extraModule(i);
  if (i === 1)
    return (
      back("Cours") +
      head(
        "Lire un texte bilingue",
        "Première séance le 19 décembre · Pas encore de supports.",
        "Module à venir",
      )
    );
  if (i === 2)
    return (
      back("Cours") +
      head("Repères de lecture", "3 séances · Cycle terminé", "Archives") +
      row(
        "archive",
        "Consulter le fonds",
        "Séances 1 à 3 · ZIP de consultation",
        "down",
      )
    );
  return (
    back("Retour") +
    '<div class="opening"><div>' +
    cap("Module en cours") +
    "<h1>" +
    moduleName +
    "</h1>" +
    note("Méthode · Groupe A") +
    "</div>" +
    print(0) +
    "</div>" +
    pair(
      group(
        "Séances",
        row(4, title, "04 · 10 décembre · Supports disponibles", 0) +
          [3, 2, 1]
            .map((n, i) =>
              row(
                "leaf" + i,
                [
                  "Ordonner ses notes",
                  "Lire les exemples",
                  "Relever les termes",
                ][i],
                "0" + n + " · Texte disponible",
                n,
              ),
            )
            .join(""),
      ),
      group(
        "À venir",
        box(
          "Mardi 15 décembre à 18 h",
          note("Heure de Paris · Séance 05 déplacée du 14 décembre."),
          "cal",
        ) +
          row(
            "summary",
            "Préparer la séance",
            "Relire la synthèse de la séance 04",
            "book",
          ) +
          btn("archive", "Consulter les archives", "down"),
      ),
    )
  );
}
function versions() {
  return (
    back("Retour") +
    head("Original et versions", title, edition()) +
    (S.edit !== undefined
      ? row(
          "edit",
          "Brouillon de correction",
          "Copie de v" + (S.editBase || 2) + " · Reprendre",
          "pen",
        )
      : "") +
    cap("Original conservé · Extrait fictif") +
    '<p class="lead">une définition précise ce qui caractérise une notion et permet de la distinguer des notions voisines</p>' +
    actions(
      btn("compare", "Comparer", "compare"),
      btn("edit", "Corriger une copie", "pen"),
    ) +
    group(
      "Historique",
      row(
        "resume",
        "Version 2 · actuelle",
        "10 déc. à 19 h 18 · Ponctuation corrigée",
        "book",
      ) +
        row(
          "old",
          "Version 1",
          "10 déc. à 19 h 14 · Consulter sans remplacer",
          "time",
        ) +
        btn("restore", "Restaurer une copie de v1", "time"),
    )
  );
}
function graphic() {
  return (
    back("Retour") +
    head(
      "De la notion à l’exemple",
      "Relations du cours · Partie 2",
      "Schéma · v2",
    ) +
    (S.zoom?'<div class="mapWindow" tabindex="0" role="region" aria-label="Schéma agrandi, utilisez les flèches horizontales">':"")+
    '<figure class="tree ' +
    (S.zoom ? "large" : "") +
    '"><figcaption>Notion ' +
    Ar("المفهوم") +
    "</figcaption><div><span>Son sens est précisé par<b>La définition</b>" +
    Ar("التعريف") +
    "</span><span>Elle est illustrée par<b>Un exemple</b>" +
    Ar("المثال") +
    "</span></div></figure>" + (S.zoom?"</div>":"")+
    actions(
      btn("zoom", S.zoom ? "Réduire" : "Agrandir", S.zoom?"minus":"zoom"),
      S.zoom?btn("panLeft","Gauche","back"):"",
      S.zoom?btn("panRight","Droite","arr"):"",
      btn("alt", "Lire en texte", "list"),
      btn("graph", "Exporter le visuel", "down"),
    ) +
    row("resume", "Passage d’origine", edition(), "book")
  );
}
function searchPage() {
  let q = normalize(S.query || "");
  let hits = terms
    .map(([a, b, c], i) => [a, b, c, i])
    .filter(([a, b, c, i]) =>
      [a, b, c, translit[i]].some((w) => normalize(w).includes(q)),
    );
  let content =
    (!q
      ? ""
      : group(
          "Vocabulaire",
          hits
            .map(([a, b, c, i]) =>
              row(
                "term" + i,
                b + " · " + Ar(a),
                "Séance 04 · " + translit[i],
                "lang",
              ),
            )
            .join("") || note("Aucun terme correspondant."),
        )) +
    (!q || S.scope === "Vocabulaire"
      ? ""
      : group(
          "Cours",
          (hits.length || normalize(title).includes(q)
            ? row(
                "resume",
                title,
                S.partial
                  ? "Extrait autonome · Partie 2 · v2"
                  : "Partie 2 · v2",
                "book",
              )
            : "") + otherHits(q) || note("Aucun passage correspondant."),
        )) +
    (q === "sens"
      ? group(
          "Distinguer les sens",
          row("meaningText","Sens · signification","Ce que le terme veut dire","lang")+row(
            "meaning",
            "Sens · direction",
            "Lecture de droite à gauche",
            "lang",
          ),
        )
      : "");
  return (
    back("Retour") +
    head("Rechercher") +
    (S.partial ? restriction() : "") +
    field("query", "Mot, sujet ou terme arabe", S.query) +
    actions(
      btn("search", "Rechercher", "find"),
      btn("scope", S.scope || "Tout le corpus", "tuning"),
    ) +
    (q
      ? content
      : group(
          "Suggestions",
          row(
            "sample",
            "Définition · " + Ar("التعريف"),
            "Essayez aussi taʿrīf",
            "find",
          ),
        ))
  );
}
function lexical() {
  return (
    head("Vocabulaire", "Trois termes, plusieurs séances.", "Lexique global") +
    row(
      9,
      "Rechercher dans le corpus",
      "Arabe, français, translittération",
      "find",
    ) +
    terms
      .map(([a, b], i) =>
        row(
          "term" + i,
          Ar(a) + " · " + b,
          translit[i] + " · " + (i === 1 ? "3 séances" : "Séance 04"),
          "lang",
        ),
      )
      .join("") +
    actions(primary("fe2", "Réviser ces termes"), btn(20, "Suivi"))
  );
}
function libraryAction(a) {
  if (a === "filters") {
    modal(
      "Filtrer les modules",
      select("prof", "Professeur", ["Tous", "Groupe A", "Groupe B"]) +
        select("discipline", "Discipline", [
          "Toutes",
          "Méthode",
          "Langue",
          "Lecture",
        ]) +
        primary("filterGo", "Appliquer"),
    );
    return true;
  }
  if (["filterGo", "clearFilters"].includes(a)) {
    let d = ["Toutes", "Méthode", "Langue", "Lecture"].indexOf(S.discipline);
    S.filtered = a === "clearFilters" ? 0 : Math.max(d, 0);
    S.profFilter = a === "clearFilters" ? null : S.prof;
    if (a === "clearFilters") {
      S.prof = "Tous";
      S.discipline = "Toutes";
    }
    draw();
    return true;
  }
  if (a.startsWith("module")) {
    go(3, { module: +a.at(-1) });
    return true;
  }
  if (a === "scope") {
    modal(
      "Périmètre",
      btn("whole", "Tout le corpus") + btn("lex", "Vocabulaire"),
    );
    return true;
  }
  if (["whole", "lex", "sample", "search"].includes(a)) {
    if (a === "whole" || a === "lex")
      S.scope = a === "lex" ? "Vocabulaire" : "Tout le corpus";
    if (a === "sample") S.query = "Définition";
    draw(0, "search");
    return true;
  }
  if (a.startsWith("term")) {
    go(8, { term: +a.at(-1) });
    return true;
  }
  if (a === "graph") {
    S.preview = false;
    S.format = "";
    S.include = "";
    go(24, { mode: "graphic" });
    return true;
  }
  if (a === "zoom") {
    S.zoom = !S.zoom;
    draw(scrollY, "zoom");
    const viewport = app.querySelector(".mapWindow");
    if (viewport) viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
    return true;
  }
  if (a === "edit") {
    modal(
      "Copie de travail",
      field(
        "edit",
        "Texte Markdown · depuis v" + (S.editBase || 2),
        S.edit ?? (S.editBase === 1 ? raw : definition),
        true,
      ) +
        actions(
          btn("preview", "Aperçu"),
          btn("dismiss", "Garder le brouillon"),
        ),
    );
    return true;
  }
  if (a === "preview") {
    modal(
      "Aperçu · Brouillon",
      '<div class="paper">' +
        note(esc(S.edit ?? definition)) +
        "</div>" +
        note("Copie personnelle · les supports publiés restent inchangés.") +
        btn("edit", "Modifier", "pen"),
    );
    return true;
  }
  let texts = {
    meaning: [
      "Sens · Direction",
      "Dans une consigne de lecture, sens peut désigner la direction. Le sens d’une notion désigne sa signification.",
    ],
    alt: ["Relations · v2", diagramText],
    compare: [
      "Comparaison",
      "v1 · une définition précise ce qui caractérise une notion… / v2 · Une définition précise ce qui caractérise une notion…",
    ],
    restore: [
      "Copie de v1",
      "L’original et la v2 restent conservés. Une restauration nécessiterait de recontrôler les supports qui en dépendent.",
    ],
    archive: [
      "Fonds historique",
      "Séances, images et texte Markdown. L’archive de consultation exclut les historiques et ne permet pas une restauration complète.",
    ],
  };
  let info = texts[a.startsWith("archive") ? "archive" : a];
  if (info) {
    modal(
      info[0],
      note(info[1]) +
        actions(
          a === "restore" ? primary("edit", "Ouvrir en brouillon") : "",
          btn("dismiss", "Fermer"),
        ),
    );
    return true;
  }
  return false;
}
