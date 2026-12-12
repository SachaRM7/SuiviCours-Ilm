import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const root = new URL("../../", import.meta.url);
const git = (...args) => execFileSync("git", args, { cwd: root });
const read = (f) => readFileSync(new URL(f, root), "utf8");
const baseline = "f6c64a5eed01613fa9378f866cc7cc4872dcc7fa";
test("V1 · table des 21 chemins, index, garde et repli", () => {
  const routes = JSON.parse(read("v2/tests/routes.json"));
  const app = read("src/app/App.tsx");
  assert.deepEqual(
    [...app.matchAll(/<Route\s+path="([^"]+)"/g)].map((m) => m[1]),
    routes.map(([path]) => path),
  );
  assert.match(app, /<AuthGate>\s*<AppShell \/>/);
  assert.match(app, /<Route index element=\{<HomePage \/>/);
  assert.match(app, /<Navigate to="\/" replace/);
});
test("V1 · absence de changement de code, règles, livraison et dépendances", () => {
  git(
    "diff",
    "--exit-code",
    baseline,
    "--",
    "src",
    "functions",
    "public",
    ".github",
    "*.rules",
    "firebase.json",
    ".firebaserc",
    "index.html",
    "package.json",
    "package-lock.json",
    "vite.config.ts",
    "tsconfig*.json",
    "eslint.config.js",
  );
});
test("ATLAS · empreintes des sources, polices locales et gravures identiques", () => {
  const { rev, manifest } = JSON.parse(read("v2/src/atlas/sources.json"));
  assert.equal(rev, "3c9f171611b21706e54353bd81cdbc0fbe2d22f6");
  for (const [path, sum] of Object.entries(manifest)) {
    const bytes = git("show", rev + ":atlas-lab/" + path);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), sum, path);
    if (/\.(woff2|txt)$|\/(module-\d|col|signe|paysage-2)\.svg$/.test(path))
      assert.deepEqual(
        bytes,
        readFileSync(new URL("v2/src/atlas/" + path.split("/").pop(), root)),
      );
  }
});
test("Isolation · entrée locale uniquement et CSP restrictive", () => {
  const html = read("v2/index.html");
  assert.match(html, /connect-src http:\/\/127\.0\.0\.1:4178;/);
  assert.doesNotMatch(html, /https:|iframe|\.env|firebase/i);
  assert.match(read("v2/vite.config.ts"), /envDir: false/);
});
