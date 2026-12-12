// ATLAS · compositions en aplats, coordonnées normalisées. Aucun texte dans le décor.
Object.assign(icons, {
  cloud: "M7 18H5a4 4 0 0 1-1-8 7 7 0 0 1 13-1 5 5 0 0 1 2 9h-3M8 14l3 3 6-7",
  branch:
    "M5 4v14M6 14c8 0 12-4 12-9M3 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0M3 20a2 2 0 1 0 4 0 2 2 0 1 0-4 0M16 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
  compare: "M10 4H3v16h7M14 4h7v16h-7M12 2v20M6 9h3M15 14h3",
  origin: "M5 19 18 6M10 6h8v8M4 13v7h7",
  zoom: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6M7 10h6M10 7v6",
  minus: "M4 12h16",
  pause: "M8 5v14M16 5v14",
  safe: "M4 10h16v11H4zM7 10V7a5 5 0 0 1 10 0v3M12 14v3",
  layers: "M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4",
  archive: "M2 4h20v5H2zM4 10v10h16V10M10 13h4",
  flip: "M3 7h17l-4-4M21 17H4l4 4",
  expand: "M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6",
});
const path = (fill, d) => '<path fill="' + fill + '" d="' + d + '"/>';
const ring = (x, y, r, f, s = "none", w = 1) =>
  '<circle cx="' +
  x +
  '" cy="' +
  y +
  '" r="' +
  r +
  '" fill="' +
  f +
  '" stroke="' +
  s +
  '" stroke-width="' +
  w +
  '"/>';
const line = (s, d, w = 1) =>
  '<path d="' +
  d +
  '" fill="none" stroke="' +
  s +
  '" stroke-width="' +
  w +
  '"/>';
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const silk = "#fff0c8",
  clay = "#d27244",
  dusk = "#193b51",
  lake = "#12606a",
  sage = "#8eb9ac",
  gold = "#f7c37c";
const star = (x, y, k, f = silk) =>
  '<g transform="translate(' +
  x +
  " " +
  y +
  ") scale(" +
  k +
  ')">' +
  path(f, "M-7 0 Q0 0 0 -12 Q0 0 7 0 Q0 0 0 12 Q0 0 -7 0") +
  "</g>";
const landscapeNames = [
  "Le passage",
  "Le pont",
  "La réserve",
  "Les terrasses",
  "La balise",
  "La reliure",
];
function landscape(i) {
  const bg = [sage, "#ecdaba", "#afccc2", "#233d55", "#eddab7", "#c2d6c6"][i];
  let sky =
    path(bg, "M0 0H420V180H0Z") +
    ring(247, 88, 67, "none", i === 3 ? sage : lake, 0.65) +
    ring(247, 88, 50, "none", silk, 0.85) +
    line(i === 3 ? sage : lake, "M22 103Q193 37 385 65M247 5V135", 0.55) +
    ring(247, 21, 3, i === 3 ? silk : lake) +
    star(131, 48, 0.85) +
    star(310, 36, 0.65, i === 3 ? gold : lake) +
    star(92, 75, 0.48, lake);
  let ground =
    path(
      i === 3 ? lake : "#638e87",
      "M0 112 86 69 192 113 294 83 389 46 420 43V180H0Z",
    ) +
    path(dusk, "M0 82L58 103 170 128 257 100 347 121 420 84V180H0Z") +
    path(lake, "M0 145L114 119 289 147 420 103V180H0Z") +
    times(14, (j) => line(sage, "M" + (j * 11 - 42) + " 180l63 -49", 0.58)) +
    path(clay, "M74 180L310 132 420 150V180Z") +
    path(dusk, "M196 180L420 123V180Z");
  const gate =
    path(clay, "M164 125V72a36 36 0 0 1 72 0v53h-16V72a20 20 0 0 0-40 0v53Z") +
    path(
      "#883f31",
      "M180 125V72q0-20 20-20q-11 7-11 22v51ZM236 125V72q0-22-12-27q23 10 23 32v48Z",
    ) +
    times(5, (j) =>
      line(
        gold,
        "M" +
          (166 + j * 3) +
          " 125V72a" +
          (34 - j * 3) +
          " " +
          (34 - j * 3) +
          " 0 0 1 " +
          (68 - j * 6) +
          " 0v53",
        0.85,
      ),
    );
  const pages =
    path(lake, "M80 74L209 91 332 68 315 131 212 158 93 141Z") +
    path(
      silk,
      "M97 56Q163 40 209 91Q257 46 319 51L300 116Q260 111 209 149Q158 115 110 126Z",
    ) +
    path(gold, "M209 91Q257 46 319 51L300 116Q260 111 209 149Z") +
    times(9, (j) =>
      line(
        j % 3 ? lake : clay,
        "M" +
          (105 + j) +
          " " +
          (65 + 6 * j) +
          "q52-11 " +
          (96 - j) +
          " 29M218 " +
          (94 + j * 6) +
          "q42-31 " +
          (91 - 2 * j) +
          " -34",
        0.8,
      ),
    );
  let main = [
    gate + path(gold, "M189 125H220L186 143H205L149 180H85L178 144H152Z"),
    path(
      clay,
      "M-5 80H425V113H379a30 30 0 0 0-60 0v24H285V113a30 30 0 0 0-60 0v34H195V113a30 30 0 0 0-60 0v27H100V113a30 30 0 0 0-60 0H-5Z",
    ) +
      line(silk, "M0 81H420", 4) +
      times(4, (j) =>
        line(gold, "M" + (36 + j * 93) + " 114a34 34 0 0 1 68 0", 1.8),
      ),
    pages + path(clay, "M262 84l10-4-8 57-5-7-8 11Z"),
    times(
      6,
      (j) =>
        path(
          [sage, lake, gold, clay, silk, dusk][j],
          "M" +
            (93 + 25 * j) +
            " " +
            (161 - 16 * j) +
            "l72 -28 48 13v12l-71 30-49-14Z",
        ) +
        line(silk, "M" + (93 + 25 * j) + " " + (161 - 16 * j) + "l49 13 71-28"),
    ),
    path("#436f71", "M0 180L166 107 235 125 302 81 420 150V180Z") +
      path(silk, "M191 62L176 135H222L210 62Z") +
      path(clay, "M210 62L222 135H245L222 62Z") +
      path(dusk, "M188 61h37V39l-18-14-19 14Z") +
      path(gold, "M193 43h10v13h-10ZM211 43h9v13h-9ZM192 95h9v12h-9Z") +
      path(dusk, "M0 156L213 119 332 152 420 135V180H0Z") +
      line(sage, "M12 171L203 131 385 171", 2) +
      star(166, 49, 0.8),
    path("#456d6c", "M134 156V94A76 76 0 0 1 286 94V156Z") +
      times(5, (j) =>
        line(
          sage,
          "M" +
            (138 + 4 * j) +
            " 155v-60a" +
            (72 - 4 * j) +
            " " +
            (72 - 4 * j) +
            " 0 0 1 " +
            (144 - 8 * j) +
            " 0v60",
        ),
      ) +
      times(
        7,
        (j) =>
          '<g transform="translate(' +
          (155 + j * 16) +
          " " +
          [88, 65, 84, 54, 94, 68, 72][j] +
          ')">' +
          path([clay, gold, dusk, silk, clay, dusk, gold][j], "M0 0h15v99H0Z") +
          line(j === 3 ? clay : silk, "M2 5h11M2 8h11M7 17v12", 1.2) +
          "</g>",
      ) +
      path(dusk, "M87 135H325L309 180H81Z") +
      line(gold, "M87 135H325", 3) +
      star(210, 154, 0.9),
  ][i];
  return (
    '<svg class="plate" viewBox="0 0 420 180" aria-hidden="true">' +
    sky +
    ring(248, 72, 32, i === 3 ? silk : clay) +
    ground +
    main +
    star(354, 142, 0.9) +
    line(silk, "M333 142h42M354 127v30", 0.8) +
    ring(354, 142, 13, "none", silk, 0.65) +
    "</svg>"
  );
}
const stampNames = [
  "Écho",
  "Miroir",
  "Césure",
  "Quadrant",
  "Accord",
  "Tracé",
  "Plis",
  "Facettes",
];
function stamp(i) {
  const bg = [lake, clay, dusk, "#4c654d"][i % 4];
  const pattern = [
    times(5, (j) => ring(30, 61, 11 + 10 * j, "none", silk, 2.4)) +
      ring(68, 31, 11, gold),
    path(silk, "M13 18a32 32 0 0 1 0 64ZM87 18a32 32 0 0 0 0 64Z") +
      star(50, 50, 1.6),
    times(5, (j) =>
      line(
        j === 2 ? clay : silk,
        "M16 " + (19 + j * 15) + "h" + (j === 2 ? 32 : 68),
        6,
      ),
    ) + ring(70, 49, 10, gold),
    path(silk, "M15 15h29v29H15ZM56 15h29v29H56ZM15 56h29v29H15Z") +
      ring(70, 70, 15, gold),
    times(4, (j) =>
      ring(32 + j * 12, 50, 24, "none", j % 2 ? gold : silk, 2.5),
    ),
    path(dusk, "M50 0L100 50 50 100 0 50Z") +
      times(3, (j) => line(silk, "M9 " + (65 + j * 10) + "l41 -40 41 40", 2)),
    times(6, (j) =>
      line(j % 2 ? sage : silk, "M17 " + (15 + j * 11) + "l32 18 34-18", 3),
    ),
    path(silk, "M10 61L39 15 88 30 59 83Z") +
      path(clay, "M39 15L59 83 88 30Z") +
      path(gold, "M10 61L59 83 39 15Z"),
  ][i];
  return (
    '<svg class="print" aria-hidden="true" viewBox="0 0 100 100">' +
    path(bg, "M0 0H100V100H0Z") +
    pattern +
    "</svg>"
  );
}
const diagramText =
  "La définition précise le sens de la notion. Un exemple illustre la notion sans suffire à la définir.";
function mapPlate() {
  return (
    '<svg role="img" aria-label="' +
    diagramText +
    ' Séance 04, partie 2, v2." class="mapPlate" viewBox="0 0 320 268">' +
    path("#f7f6ef", "M0 0H320V268H0Z") +
    line(lake, "M160 75v19M77 119v-15q0-10 10-10h146q10 0 10 10v15", 2) +
    ring(160, 94, 5, clay) +
    [
      [160, 47, "Notion"],
      [77, 184, "Définition"],
      [243, 184, "Exemple"],
    ]
      .map(
        ([x, y, t], i) =>
          '<rect x="' +
          (x - 69) +
          '" y="' +
          (y - 28) +
          '" width="138" height="55" rx="8" fill="' +
          (i ? silk : lake) +
          '"/><text x="' +
          x +
          '" y="' +
          (y + 6) +
          '" text-anchor="middle" fill="' +
          (i ? dusk : "white") +
          '" font-family="serif" font-size="21">' +
          t +
          "</text>",
      )
      .join("") +
    '<g font-family="sans-serif" font-size="13" text-anchor="middle" fill="' +
    dusk +
    '"><text x="77" y="139">Sens précisé par</text><text x="243" y="139">Illustrée par</text><text x="160" y="236">Un cas ne suffit pas à définir la notion.</text><text x="160" y="257">Séance 04 · Partie 2 · v2</text></g></svg>'
  );
}
