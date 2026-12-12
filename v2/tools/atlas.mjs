// Import only pinned, static resources. No runtime dependency on the design lab.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import postcss from "postcss";
process.chdir(fileURLToPath(new URL("../src/", import.meta.url)));
const rev = "3c9f171611b21706e54353bd81cdbc0fbe2d22f6";
mkdirSync("atlas", { recursive: true });
const manifest = {};
function read(path) {
  const b = execFileSync("git", ["show", rev + ":atlas-lab/" + path]);
  manifest[path] = createHash("sha256").update(b).digest("hex");
  return b;
}
const save = (name, data) => writeFileSync("atlas/" + name, data);
const svg = (k) => String(read("art/exports/" + k + ".svg"));
let css = "";
for (const f of ["dm-sans", "noto-naskh-arabic", "source-serif-4"]) {
  for (const ext of ["woff2", "txt"])
    save(f + "." + ext, read("fonts/" + f + "." + ext));
  css +=
    '@font-face{font-family:"' +
    f +
    '";src:url(./' +
    f +
    '.woff2) format("woff2");font-weight:100 900;font-display:swap}\n';
}
save("col.svg", read("art/col.svg"));
save("roles.css", read("roles.css"));
for (const f of ["style", "edition", "finition"]) {
  const rules = postcss.parse(String(read(f + ".css")));
  rules.walkRules((rule) => {
    const keep = rule.selectors.filter(
      (s) =>
        // Excluding an out-of-scope screen inside :not() still constrains the others.
        s.startsWith("main:not(") || !/(?:\.(?:editorial|night|typography|mapWindow|tree|plate|mapPlate|diagram|illustrated|switch|paper|itinerary|facets|arrival|marked|sf(?:7|11|12|14|15|2[0-9]))\b|#toast)/.test(
          s,
        ),
    );
    if (keep.length) rule.selectors = keep;
    else rule.remove();
  });
  rules.walkAtRules((r) => {
    if (!r.nodes?.length || r.name === "keyframes") r.remove();
  });
  css += String(rules) + "\n";
}
save("foundation.css", css.trimEnd() + "\n");
const glyphs = {};
for (const key of "book cards home note lang find menu tag cal page arr next tree time stack compass down back list pen close tick tuning flag alert lens".split(
  " ",
)) {
  const path = svg("outil-" + key).match(/<path d="([^"]+)"/);
  if (!path) throw Error(key);
  glyphs[key] = path[1];
}
save("glyphs.json", JSON.stringify(glyphs, null, 2) + "\n");
for (const id of [
  "signe",
  ...Array.from({ length: 7 }, (_, i) => "module-" + i),
])
  save(id + ".svg", svg(id));
const motion = JSON.parse(String(read("moves.json"))).items;
save(
  "moves.json",
  JSON.stringify(
    Object.fromEntries(
      motion
        .filter(
          ({ id }) =>
            !["M06", "M12", "M13", "M14", "M15", "M16", "M17", "M18"].includes(
              id,
            ),
        )
        .map(({ id, ms, curve, trajectory }) => [
          id,
          { ms, curve, trajectory },
        ]),
    ),
    null,
    2,
  ) + "\n",
);
save("sources.json", JSON.stringify({ rev, manifest }, null, 2) + "\n");
