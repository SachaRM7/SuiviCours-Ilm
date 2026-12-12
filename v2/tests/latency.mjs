// Run from v2/. Use D itself for the baseline, not a simulated sleep.
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { DatabaseSync } from "node:sqlite";
import { fresh } from "../src/authority.ts";
import { init, totals, pending } from "../tools/production.mjs";
import { openStorage } from "../tools/adapters/storage.mjs";
import { executor } from "../tools/adapters/bench.mjs";
import { lab } from "../tools/adapters/fixtures.mjs";

const parent = mkdtempSync(join(tmpdir(), "e0-time-"));
const rev = "cebdc4389e845a2f64eea36c8d2f8b2a947a15cc";
const output = {
  baseline: rev,
  node: process.version,
  samples: [],
  summary: {},
};
function round(n) {
  return +n.toFixed(2);
}
async function sample(mode, cycle, baseline) {
  const dir = mkdtempSync(join(parent, "run-"));
  const s = fresh("fixture");
  const d = init(s, "production");
  delete d.scope; // Exact historical payload.
  const store = openStorage(lab, dir);
  const key = "local.production";
  store.commit(
    { id: "local", key, minted: true },
    undefined,
    JSON.stringify(s),
  );
  const db = new DatabaseSync(join(dir, "p10b-fixtures.sqlite"));
  const read = db.prepare("SELECT payload FROM demo WHERE session=?");
  const save = db.prepare("UPDATE demo SET payload=? WHERE session=?");
  const runner = mode === "D" ? null : executor(mode);
  try {
    // Exclude catalog initialisation and start-up of the thread from all samples.
    await runner?.run({ state: {} });
    for (let i = 0; i < 50 && pending(JSON.parse(store.load(key))); i++) {
      const start = performance.now();
      const pulse = new Promise((resolve) =>
        setTimeout(() => resolve(performance.now() - start), 1),
      );
      let critical;
      if (mode === "D") {
        db.exec("BEGIN IMMEDIATE");
        const st = JSON.parse(read.get(key).payload);
        baseline.tick(st);
        save.run(JSON.stringify(st), key);
        db.exec("COMMIT");
        critical = performance.now() - start;
      } else {
        const ticket = store.queue.claim(key);
        const first = performance.now() - start;
        const candidate = await runner.run({ state: ticket.state });
        const begin = performance.now();
        assert.equal(store.queue.finish(ticket, candidate), "committed");
        critical = first + (performance.now() - begin);
      }
      const elapsed = performance.now() - start;
      const pulseMs = await pulse;
      const state = JSON.parse(store.load(key));
      output.samples.push({
        mode,
        cycle,
        step: i + 1,
        phase: state.production.audit.at(-1).phase,
        elapsed: round(elapsed),
        critical: round(critical),
        pulse: round(pulseMs),
      });
    }
    const final = JSON.parse(store.load(key)).production;
    assert.deepEqual(
      final.jobs.map((x) => x.phase),
      ["published", "published"],
    );
    assert.deepEqual([totals(final).effects, totals(final).actual], [30, 60]);
  } finally {
    await runner?.close();
    store.close();
    db.close();
  }
}
try {
  const archive = execFileSync("git", ["archive", rev, "."], {
    maxBuffer: 6e6,
  });
  execFileSync("tar", ["-xf", "-", "-C", parent], { input: archive });
  const previous = await import(
    pathToFileURL(join(parent, "tools/production.mjs"))
  );
  const modes = ["D", "inline", "worker"];
  for (let cycle = 0; cycle < 3; cycle++) {
    for (let i = 0; i < 3; i++)
      await sample(modes[(i + cycle) % 3], cycle + 1, previous);
  }
  for (const mode of modes) {
    const rows = output.samples.filter((r) => r.mode === mode);
    assert.deepEqual(
      rows.map((x) => x.phase),
      output.samples.filter((r) => r.mode === "D").map((x) => x.phase),
    );
    const result = (output.summary[mode] = { count: rows.length });
    for (const name of ["elapsed", "critical", "pulse"]) {
      const x = rows.map((r) => r[name]).sort((a, b) => a - b);
      result[name] = {
        median: x[Math.ceil(x.length / 2) - 1],
        p95: x[Math.ceil(x.length * 0.95) - 1],
        max: x.at(-1),
      };
    }
  }
  console.log(JSON.stringify(output, null, 2));
} finally {
  rmSync(parent, { recursive: true, force: true });
}
