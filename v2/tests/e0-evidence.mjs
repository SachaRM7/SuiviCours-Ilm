import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
const base =
  process.env.P10_PROOF_ROOT || "../docs/ressources/refonte-v2/missions/p10-e0";
const index = readFileSync("dist/index.html", "utf8");
const bundles = index.match(/\/assets\/index-[\w-]+\.(?:css|js)/g);
assert.equal(bundles.length, 2);
for (const engine of ["chromium", "webkit"]) {
  let total = 0,
    views = 0;
  for (const [prefix, n, m] of [
    ["", 159, engine === "webkit" ? 34 : 35],
    ["continuity-", 3, 38],
    ["journey-", 20, 47],
    ["render-", 24, 14],
    ["cycle-", 53, 25],
  ]) {
    const r = JSON.parse(
      readFileSync(join(base, "proofs", prefix + engine + ".json")),
    );
    assert.equal(r.engine, engine);
    assert.equal(r.views.length, n);
    assert.equal(r.checks.length, m);
    assert.deepEqual(r.errors, []);
    assert.deepEqual(prefix ? r.external : r.blocked, []);
    for (const c of r.checks)
      assert(typeof c === "string" ? c.trim() : c.ok === true);
    for (const bundle of bundles)
      assert(
        Array.isArray(r.requests)
          ? r.requests.includes(bundle)
          : r.requests[bundle] > 0,
      );
    views += n;
    total += m;
  }
  console.log(engine, { views, checks: total, bundles });
}
