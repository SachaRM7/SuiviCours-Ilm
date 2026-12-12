import { build } from "vite";
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const { output } = await build({
  configFile: false,
  envDir: false,
  publicDir: false,
  build: {
    write: false,
    assetsInlineLimit: 1000000,
    cssCodeSplit: false,
    rollupOptions: {
      input: "src/Online.tsx",
      output: { format: "iife", inlineDynamicImports: true },
    },
  },
});
assert.equal(output.length, 2);
const code = output.find((x) => x.type === "chunk").code,
  css = output.find((x) => x.fileName.endsWith(".css")).source;
assert(!/<\/script/i.test(code) && !/<\/style/i.test(css));
assert(
  !/firebaseapp|\/offline\.js|\.firebaseio|anthropic\.com|Démo|Données fictives/.test(
    code,
  ),
);
const hash = createHash("sha256").update(code).digest("base64");
const html =
  '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#f7f6ef"><title>Ilm · Bibliothèque privée</title><style>' +
  css +
  '</style></head><body><div id="app"><main>Ouverture de la bibliothèque…</main></div><script>' +
  code +
  "</script></body></html>";
writeFileSync(
  "host/shell.mjs",
  "export default " + JSON.stringify({ html, hash }) + ";\n",
);
