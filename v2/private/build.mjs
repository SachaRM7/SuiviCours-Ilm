// Static ATLAS shell, no source path, credential, service worker or network port.
import { build } from "vite";
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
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
      input: "src/Private.tsx",
      output: { format: "iife", inlineDynamicImports: true },
    },
  },
});
assert.equal(output.length, 2);
const code = output.find((e) => e.type === "chunk").code;
const css = output.find((e) => e.fileName.endsWith(".css")).source;
assert(!/<\/script/i.test(code) && !/<\/style/i.test(css));
const hash = createHash("sha256").update(code).digest("base64");
const shell =
  '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; connect-src \'none\'; script-src \'sha256-' +
  hash +
  "'; style-src 'unsafe-inline'; font-src data:; img-src data:; form-action 'none'; base-uri 'none'\"><title>Ilm · Lecture privée</title><style>" +
  css +
  '</style></head><body><template id="private"></template><div id="app"></div><script>' +
  code +
  "</script></body></html>";
mkdirSync("dist-private", { recursive: true });
writeFileSync("dist-private/Ilm.html", shell);
