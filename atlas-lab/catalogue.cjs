// Export à partir des fonctions du laboratoire, sans copie des tracés.
const fs = require("node:fs"),
  vm = require("node:vm"),
  crypto = require("node:crypto");
const dir = "art/exports/";
fs.mkdirSync(dir, { recursive: true });
const assets = [];
function record(
  id,
  name,
  category,
  usage,
  source,
  svg,
  sem = "Décor redondant · masquer aux technologies d’assistance",
) {
  const file = dir + id + ".svg";
  svg = svg
    .replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ')
    .replace('aria-hidden="true"', "")
    .replace(/>\s+</g, "><")
    .replace(/(\.\d{3})\d+/g, "$1")
    .trim();
  fs.writeFileSync(file, svg);
  assets.push({
    id,
    name,
    category,
    usage,
    source,
    file,
    sem,
    size: svg.match(/viewBox="0 0 ([\d ]+)"/)[1].replace(" ", " × "),
    bytes: Buffer.byteLength(svg),
    sha256: crypto.createHash("sha256").update(svg).digest("hex"),
    origin:
      "Ilm · création vectorielle ATLAS " +
      (source === "engrave.js" ? "P06" : "ED2 / P06"),
    rights:
      "Projet Ilm · usage interne au projet, aucune licence tierce accordée. Marque provisoire.",
  });
}
function main() {
  record(
    "panorama",
    "Le col",
    "Paysages",
    "SF-01 · H2",
    "art/col.svg",
    fs
      .readFileSync("art/col.svg", "utf8")
      .replace(' xmlns="http://www.w3.org/2000/svg"', ""),
  );
  landscapeNames.forEach((s, i) =>
    record(
      "paysage-" + i,
      s,
      "Paysages",
      [
        "SF-27 · lock",
        "SF-09 · error, SF-24 · fail",
        "SF-11 · vide, SF-16 · RV-05",
        "SF-01 · loading, SF-04 · future",
        "SF-01 · HC-10",
        "SF-12 · obsolete",
      ][i],
      "engrave.js",
      landscape(i),
    ),
  );
  for (let i = 0; i < 8; i++) {
    record(
      "module-" + i,
      [
        "Portail",
        "Rosace",
        "Courants",
        "Équinoxe",
        "Carrés",
        "Rayonnement",
        "Ondes",
        "Cercles",
      ][i],
      "Couvertures",
      "SF-02/03/04 · module ou réserve",
      "icons.js",
      print(i),
    );
    record(
      "etude-" + i,
      stampNames[i],
      "Étude",
      "SF-16 · FE-0" + (i + 1),
      "engrave.js",
      stamp(i),
    );
  }
  record(
    "signe",
    "Rose des vents",
    "Repères",
    "En-tête · toutes surfaces",
    "icons.js",
    brand.replace("</svg>Ilm", "</svg>"),
  );
  record(
    "notion",
    "Notion et exemple",
    "Étude",
    "SF-07, SF-24 · schéma v2",
    "engrave.js",
    mapPlate(),
    diagramText +
      " Séance fictive 04, partie 2, v2. Conserver source, condition et alternative.",
  );
  for (const [key, d] of Object.entries(icons)) {
    const k = Object.keys(icons).indexOf(key);
    const group = "home book cards note lang find menu".split(" ").includes(key)
      ? "SF-01–29 · navigation"
      : {
          compare: "SF-06",
          branch: "SF-05 · CPUB-09",
          zoom: "SF-07",
          minus: "SF-07",
          tick: "SF-18",
          tuning: "SF-02/27",
          tree: "SF-04",
          lens: "SF-17",
          flag: "SF-28",
          cal: "SF-01",
          tag: "SF-05",
          list: "SF-05",
          pen: "SF-14",
          down: "SF-22/24",
          compass: "SF-08",
          play: "SF-15",
          pause: "SF-28",
          archive: "SF-03",
          safe: "SF-26",
          flip: "SF-17",
          expand: "SF-07",
          layers: "SF-06",
          origin: "SF-08",
        }[key] || "SF-01–29 · actions transversales";
    record(
      "outil-" + key,
      key,
      "Repères",
      group,
      k >= 29 ? "engrave.js" : "icons.js",
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' +
        d +
        '"/></svg>',
      "Repère · libellé obligatoire sur la commande, SVG masqué. 18–24 px, cible 44 px.",
    );
  }
}
vm.runInNewContext(
  ["icons", "engrave"]
    .map((f) => fs.readFileSync(f + ".js", "utf8"))
    .join("\n") +
    "\n(" +
    main.toString() +
    ")()",
  { fs, record },
);
fs.writeFileSync("art/manifest.json", JSON.stringify(assets, null, 2) + "\n");
