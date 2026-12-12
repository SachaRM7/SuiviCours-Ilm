// Run after a complete local capture pass and regeneration of the comparison book.
import { readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { strict as assert } from "node:assert";
import { fileURLToPath } from "node:url";
const root = new URL(
  "../../docs/ressources/refonte-v2/missions/p10-d/",
  import.meta.url,
);
const bytes = (f) => readFileSync(new URL(f, root));
const proof = (name) => JSON.parse(bytes("proofs/" + name + ".json"));
const assets = readdirSync(new URL("../dist/assets/", import.meta.url)).filter(
  (f) => /^index-.*\.(js|css)$/.test(f),
);
assert.equal(assets.length, 2);
for (const engine of ["chromium", "webkit"]) {
  let checks = 0,
    views = 0;
  for (const [prefix, count, expected] of [
    ["cycle-", 53, 25],
    ["", 159, engine === "chromium" ? 35 : 34],
    ["continuity-", 3, 38],
    ["journey-", 20, 47],
    ["render-", 24, 14],
  ]) {
    const r = proof(prefix + engine);
    assert.equal(r.engine, engine);
    assert.equal(r.views.length, count);
    assert.equal(r.checks.length, expected);
    assert(r.checks.every((v) => (typeof v === "string" ? v.length : v.ok)));
    assert.deepEqual(r.errors, []);
    assert.deepEqual(r.external ?? r.blocked, []);
    const paths = Array.isArray(r.requests)
      ? r.requests
      : Object.keys(r.requests);
    assert(assets.every((f) => paths.includes("/assets/" + f)));
    if (prefix === "render-") {
      assert.equal(r.metrics.length, 5);
      assert(r.metrics.every((m) => m.w === 320 && !m.outside && !m.overlap));
      assert.equal(
        r.metrics.find((m) => m.id === "calcul").h,
        proof("journey-" + engine).heights[320].painted,
      );
    }
    checks += r.checks.length;
    views += count;
  }
  console.log(
    engine,
    proof(engine).version,
    views,
    "vues",
    checks,
    "contrôles · aucun échec ou appel externe relevé ·",
    ...assets,
  );
}
const pairs = proof("comparison");
assert.equal(Object.keys(pairs).length, 192);
const sha = (buf) => createHash("sha256").update(buf).digest("hex");
for (const name of readdirSync(new URL("captures/", root))) {
  const key = name.replace(/(-atlas)?\.png$/, "");
  if (pairs[key])
    assert.equal(
      sha(bytes("captures/" + name)),
      pairs[key].sha256[name.endsWith("-atlas.png") ? 0 : 1],
    );
}
console.log(
  "192 paires dont 24 à énoncé commun et 28 de supervision · empreintes des paires publiées contrôlées",
);
for (const [f, n] of [
  ["Comparaisons.pdf", 20],
  ["Graphique.pdf", 2],
  ["Lecture.pdf", null],
]) {
  const path = fileURLToPath(new URL(f, root));
  const run = (cmd) =>
    execFileSync(cmd, cmd === "pdfinfo" ? [path] : [path, "-"], {
      encoding: "utf8",
    });
  const pages = Number(run("pdfinfo").match(/Pages:\s+(\d+)/)[1]);
  assert(pages > 0 && (!n || pages === n));
  if (f === "Graphique.pdf") {
    const [drawing, text] = run("pdftotext").split("\f");
    for (const s of [drawing, text])
      assert(
        /même unité/.test(s.replace(/\s+/gu, " ")) &&
          /[\u0600-\u06ff]/u.test(s),
      );
  }
  console.log(f, pages, "page(s)", sha(bytes(f)));
}
