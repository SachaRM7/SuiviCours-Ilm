import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fresh, execute, snapshot } from "../src/authority.ts";
import { present, accept } from "../tools/workshop.mjs";
import { ref, decode, subset } from "../src/corpus.ts";
import { verify } from "../src/learning.ts";
import { order } from "../src/operations.ts";
import { diagram, application } from "../src/delivered.ts";
import { edition, unpackRelease, fingerprint } from "../tools/release.mjs";
import { plan, observations, groups } from "../src/pedagogy.ts";
const expected = JSON.parse(readFileSync("tests/expectations.json"));
const child = (file, input) =>
  JSON.parse(
    execFileSync("python3", ["-B", file], {
      input: JSON.stringify(input),
      timeout: 5000,
    }),
  );
const times = [];
for (const [account, source] of [
  ["alice", "planned"],
  ["bob", "extra"],
]) {
  const state = fresh(account);
  const packet = child("lab/chain/link.py", [account, 1, source]);
  const { products, segments } = unpackRelease(packet, account, 1);
  const ex = expected[source];
  assert.equal(Object.keys(products).length, expected.effects);
  assert.equal(Buffer.byteLength(packet.original.text), ex.bytes);
  assert.equal(packet.original.hash, ex.hash);
  assert.equal(packet.original.session, ex.course);
  assert.equal(packet.meta.event, ex.event);
  for (const u of ["area", "word", "report", "gap"]) {
    const spec = expected[u];
    assert.equal(
      segments[u].line,
      spec.segment ?? ex.lines - spec.segmentFromEnd,
    );
    assert.deepEqual(
      Object.keys(products)
        .filter((k) => k.startsWith(u + "/"))
        .map((k) => k.split("/")[1])
        .sort(),
      spec.descendants.toSorted(),
    );
    for (const t of spec.must ?? [])
      assert(products[u + "/course"].result.body.body.includes(t));
    if (spec.must)
      assert.equal(products[u + "/course"].result.source_status, spec.voice);
  }
  const e = edition(packet, account, 1);
  const { data: c, lab } = present(state, snapshot(state, "normal"));
  c.modules.push({ ...c.modules[0], id: "M", professor: "T" });
  c.books.push(e);
  decode(c, account);
  await verify(c, lab);
  assert.deepEqual(decode(JSON.parse(JSON.stringify(c)), account), c);
  assert.deepEqual(
    subset(c, [ref(e, "image")]).books[0].items.map((x) => x.kind),
    ["original", "course", "original", "course", "term", "image"],
  );
  const k = ref(e, "recall"),
    app = application(e, c);
  assert.equal(app.dependencies[0].unit, "area");
  assert.equal(diagram(e, c).parent.account, account);
  for (const f of expected.forbidden) assert(!JSON.stringify(e).includes(f));
  for (const change of [
    (x) => (x.original.text += " "),
    (x) => {
      const g = x.snapshot.supports.graphic.parts[0];
      g.result.body.visible_condition = "";
      g.digest = fingerprint(g.result);
    },
    (x) => (x.meta.teacher = "prof"),
    (x) => x.original.revision++,
    (x) =>
      x.snapshot.supports.graphic.parts[0].provenance.dependencies.reverse(),
    (x) =>
      (x.snapshot.supports.graphic.parts[0].provenance.dependencies[0].kind =
        "graphic"),
    (x) => x.snapshot.supports.correction.parts.pop(),
    (x) => (x.snapshot.supports.course.parts[0].result.body.body = "injection"),
    (x) => x.snapshot.supports.knowledge.parts[0].version++,
    (x) => x.snapshot.supports.sheet.parts[0].provenance.span[0]++,
    (x) => (x.snapshot.supports.exercise.parts[0].result.origin = "teacher"),
  ]) {
    const x = structuredClone(packet);
    change(x);
    x.release = fingerprint(x.snapshot);
    assert.throws(() => edition(x, account, 1));
  }
  assert.throws(() => edition(packet, "demo", 1));
  assert.throws(() => edition(packet, account, 2));
  let previous = null;
  for (const [i, action] of ["start", "submit", "correct"].entries()) {
    const op = "a" + i,
      b = {
        epoch: 1,
        order: i,
        day: lab.day,
        previous,
        cmd: {
          schema: "ilm.practice/1",
          operation: op,
          attempt: "t",
          item: k,
          action,
          lane: "review",
          expected: i,
          value: i === 1 ? "6 cm²" : null,
        },
      };
    const change = {
      schema: "ilm.command/1",
      op,
      id: "pc-" + op,
      account,
      epoch: 1,
      base: 0,
      parent: null,
      remove: false,
      value: {
        anchor: k,
        quote: "6 cm²",
        text: JSON.stringify(b),
        kind: "practice",
      },
    };
    assert.throws(() => order(change));
    if (!i) {
      const path = process.env.PATH;
      try {
        process.env.PATH = "/nonexistent";
        assert.equal(
          execute(state, "normal", change, c, accept).status,
          "refused",
        );
        assert.equal(state.entries.length, 0);
      } finally {
        process.env.PATH = path;
      }
    }
    const start = performance.now();
    assert.equal(
      execute(state, "normal", change, c, accept).status,
      "confirmed",
    );
    times.push(Math.round(performance.now() - start));
    assert.equal(
      execute(state, "normal", change, c, accept).status,
      "replayed",
    );
    previous = op;
  }
  const w = { ...lab, items: { [k]: app } };
  const obs = observations(
    groups(state.entries, w),
    w,
    new Set(state.entries.map((x) => x.op)),
  );
  assert.equal(obs.length, 1);
  assert.equal(obs[0].result, "correct");
  assert.equal(plan(w, obs).status, "no_candidate");
  console.log(
    source,
    ex.bytes,
    "octets",
    ex.course,
    "B → C read/2 → T06 + T07 → journal → I2/P2 OK · mutations refusées",
  );
}
const proof = child("lab/sources/proof.py", {});
assert.deepEqual(proof, {
  reasons: ["not_found", "timeout", "no_page", "text_only"],
  opinion: "differs",
  religiousVerification: false,
  admission: "teacher_only",
});
console.log("T05 aller-retour et réouverture sous nouvelle époque", proof);
console.log(
  "Pont Python T07 ms",
  times,
  "· exécutable absent refusé, zéro écriture",
);
