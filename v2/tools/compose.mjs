// Extract the original deterministic T06 composition, scoped to an inert host.
import { readFileSync, writeFileSync } from "node:fs";
const source = readFileSync(
  new URL("../lab/t06/render.cjs", import.meta.url),
  "utf8",
);
const composition = source
  .slice(
    source.indexOf("function compose"),
    source.indexOf("async function render"),
  )
  .replace("function compose(", "export function compose(host,")
  .replace("document.body.style.margin='0';", "")
  .replace("document.body.replaceChildren", "host.replaceChildren")
  .replace("DM Sans", "dm-sans")
  .replace("Source Serif 4", "source-serif-4")
  .replace("Noto Naskh Arabic", "noto-naskh-arabic")

  .replace("svg:new XMLSerializer().serializeToString(svg)", "svg");
writeFileSync(
  new URL("../lab/compose.js", import.meta.url),
  composition.trim().replace(/ +$/gm, "") + "\n",
);
