const main = document.querySelector("main"),
  dialog = document.querySelector("dialog");
const { assets, system, moves, journeys } = data;
const tabs = ["Patrimoine", "Système", "Mouvement", "Parcours"];
const pageHTML = new TextDecoder().decode(
  Uint8Array.from(atob(page64), (c) => c.charCodeAt(0)),
);
const artwork = (id) => assets.find((a) => a.id === id);
const options = (values) =>
  values.map((v, i) => '<option value="' + i + '">' + v + "</option>").join("");
function show(i) {
  document.querySelector("header").innerHTML =
    '<div class="bar"><div class="mark">' +
    artwork("signe").svg +
    "ATLAS <i>ILM &nbsp; / &nbsp; ATELIER</i></div><nav>" +
    tabs
      .map(
        (t, j) =>
          '<button aria-pressed="' +
          (i === j) +
          '" onclick="show(' +
          j +
          ')">' +
          t +
          "</button>",
      )
      .join("") +
    "</nav></div>";
  if (!i) art();
  else bench(i);
  scrollTo(0, 0);
}
const categories = ["Paysages", "Couvertures", "Étude", "Repères"];
function art() {
  main.innerHTML =
    '<div class="intro"><div><div class="eyebrow">01 &nbsp; / &nbsp; Collection vectorielle</div><h1>La lumière<br>du chemin</h1><p>Du paysage d’accueil aux signes de lecture, explorez les dessins originaux d’Ilm.</p><button onclick="inspect(0)">Le col &nbsp; →</button></div><img alt="" src="data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(assets[0].svg) +
    '"></div><div class="spread"><div class="switches">' +
    ["Tout", ...categories]
      .map((s, i) => '<button onclick="filter(' + i + ')">' + s + "</button>")
      .join("") +
    "</div><small>" +
    assets.length +
    ' dessins · SVG</small></div><div id="plates"></div>';
  filter(0);
}
function filter(i) {
  main
    .querySelectorAll(".switches button")
    .forEach((el, j) => el.setAttribute("aria-pressed", j === i));
  document.querySelector("#plates").innerHTML = categories
    .map((s, j) =>
      i && j !== i - 1
        ? ""
        : "<section><h2>" +
          s +
          '</h2><div class="grid ' +
          ["", "square", "square", "tools"][j] +
          '">' +
          assets
            .map((a, k) =>
              a.category !== s || (!k && !i)
                ? ""
                : '<button onclick="inspect(' +
                  k +
                  ')"><div class="art">' +
                  a.svg +
                  "</div><b>" +
                  a.name +
                  "</b><small>" +
                  a.id +
                  " · " +
                  a.bytes +
                  " o</small></button>",
            )
            .join("") +
          "</div></section>",
    )
    .join("");
}
function inspect(k) {
  const a = assets[k];
  dialog.innerHTML =
    '<div class="spread"><div class="eyebrow">' +
    a.id +
    '</div><button onclick="dialog.close()">Fermer ×</button></div><div data-type="' +
    a.category +
    '" class="display">' +
    a.svg +
    "</div><h2>" +
    a.name +
    "</h2><p>" +
    a.usage +
    "</p><p>" +
    a.sem +
    "</p><small>" +
    a.size +
    " · " +
    a.bytes +
    " octets · " +
    a.source +
    "<br>" +
    a.origin +
    " · " +
    a.rights +
    '</small><div class="spread"><button onclick="dialog.querySelector(\'.display\').classList.toggle(\'tiny\')">Taille</button><button onclick="dialog.querySelector(\'.display\').classList.toggle(\'negative\')">Fond</button><a class="action" download="' +
    a.id +
    '.svg" href="data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(a.svg) +
    '">Exporter SVG</a></div>';
  dialog.showModal();
}

let current, stage;
function bench(i) {
  const list = i === 1 ? system.components : i === 2 ? moves.items : journeys;
  main.innerHTML =
    '<div class="work"><aside><div class="eyebrow">0' +
    (i + 1) +
    " &nbsp; / &nbsp; " +
    tabs[i] +
    "</div><h1>" +
    ["", "Les composants", "Le mouvement", "La traversée"][i] +
    "</h1><label>" +
    ["", "Composant", "Interaction", "Trajet"][i] +
    '<select id="part">' +
    options(list.map((r) => r.id + " · " + r.label)) +
    '</select></label><div id="details"></div><label>Largeur du cadre<select id="width">' +
    options([
      "Adaptée",
      "320",
      "390",
      "430",
      "844 × 390",
      "1024",
      "1280",
      "1440",
    ]) +
    '</select></label><div class="spread"><button id="restart" class="action">' +
    (i === 2 ? "Rejouer" : "Revenir au départ") +
    '</button><button id="fit">Agrandir</button></div><p><small>Maquette locale · Toutes les opérations sont fictives.</small></p></aside><div class="stage"><iframe title="Exemple interactif Ilm"></iframe></div></div>' +
    (i === 1 ? palette() : "");
  stage = main.querySelector("iframe");
  const pick = (s) => main.querySelector("#" + s);
  function measure() {
    let size = [0, 320, 390, 430, 844, 1024, 1280, 1440][+pick("width").value];
    stage.style.width = size ? size + "px" : "100%";
    stage.style.height = size === 844 ? "390px" : "844px";
  }
  function render() {
    let r = current;
    let state = pick("state")?.value || "",
      look = pick("look")?.value || "atlas";
    const args = [
      r.sf || +r.id.slice(3),
      state || (!pick("state") ? r.variant : ""),
      look,
    ];
    stage.onload = () => {
      if (i === 2) stage.contentWindow.prepareMotion?.(current.id);
    };
    stage.srcdoc = pageHTML.replace(
      "const args = new URLSearchParams(location.search);",
      "const args = new URLSearchParams(" +
        JSON.stringify({ sf: args[0], state: args[1] || "", look }) +
        ");",
    );
  }
  function select() {
    let r = (current = list[+pick("part").value]);
    pick("details").innerHTML =
      i === 1
        ? '<label>État<select id="state"><option value="">Nominal</option>' +
          Object.entries(index.variants)
            .filter(([k, [sf]]) => +sf === +r.id.slice(3))
            .map(
              ([key, [, desc]]) =>
                '<option value="' +
                key +
                '" ' +
                (r.variant === key ? "selected" : "") +
                ">" +
                key +
                " · " +
                desc +
                "</option>",
            )
            .join("") +
          '</select></label><label>Composition<select id="look"><option value="atlas">Jour</option><option value="night">Essai de nuit</option><option value="typography">Lecteur Noto Sans</option><option value="editorial">Frontispice</option></select></label><h3>' +
          r.label +
          "</h3><p>" +
          r.anatomy +
          ".</p><p>" +
          r.use +
          ".</p><small>À éviter · " +
          r.avoid +
          ".</small><details><summary>Comportement</summary>" +
          r.layout +
          " · " +
          Object.values(system.base).join(" · ") +
          "</details>"
        : "<h3>" +
          r.label +
          "</h3><p>" +
          r.use +
          "</p><p>" +
          r.steps +
          "</p><small>" +
          r.detail +
          "</small>";
    for (const el of pick("details").querySelectorAll("select"))
      el.onchange = render;
    render();
  }
  pick("width").onchange = measure;
  pick("part").onchange = select;
  pick("restart").onclick = () => {
    if (i !== 2) return render();
    if (stage.getBoundingClientRect().top > innerHeight * 0.28)
      stage.scrollIntoView({ block: "start" });
    stage.contentWindow.runMotion?.(current.id);
  };
  pick("fit").onclick = () => {
    const full = main.classList.toggle("full");
    pick("fit").textContent = full ? "Réduire" : "Agrandir";
    if (full) stage.parentElement.scrollIntoView();
  };
  measure();
  select();
}
function palette() {
  return (
    '<section><h2>Rôles et couleurs</h2><div class="swatches">' +
    Object.entries(system.roles)
      .map(
        ([k, v]) =>
          '<div><i style="background:' +
          system.colors[v] +
          '"></i><b>' +
          k +
          "</b><small>" +
          v +
          " · " +
          system.colors[v] +
          "</small></div>",
      )
      .join("") +
    '</div></section><section><h2>Écritures</h2><div class="specimen"><div>Définir et distinguer les notions</div><bdi lang="ar" dir="rtl">التَّعْرِيفُ يُبَيِّنُ مَعْنَى الْمَفْهُومِ.</bdi></div><p>' +
    data.fonts.map((f) => f.name).join(" · ") +
    ' · SIL OFL 1.1</p><details><summary>Mesures du système</summary><div class="swatches">' +
    Object.entries(system.metrics)
      .map(([k, v]) => "<div><b>" + k + "</b><small>" + v + "</small></div>")
      .join("") +
    "</div></details></section>"
  );
}
show(0);
