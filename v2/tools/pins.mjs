import { items, edition, edges, projection } from "./workshop.mjs";
import { digest } from "../src/learning.ts";
import { writeFileSync } from "node:fs";
const e = edition(),
  graphics = projection({ entries: [] }, { books: [e] }).graphics;
const pins = {
  items: Object.keys(items),
  blocks: Object.fromEntries(
    Object.entries(items).map(([id, x]) => [id, x.block]),
  ),
  resources: {},
  edges: await digest(edges),
  graphics: await Promise.all(graphics.map(digest)),
};
for (const r of e.items) pins.resources[r.kind + r.part] = await digest(r);
writeFileSync(
  new URL("../src/pins.json", import.meta.url),
  JSON.stringify(pins, null, 2) + "\n",
);
