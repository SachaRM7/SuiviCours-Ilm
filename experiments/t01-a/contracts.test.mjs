import test from "node:test";
import assert from "node:assert/strict";
import { inventory } from "./manifest.mjs";

test("A-17 — le ZIP de consultation ne fournit pas les documents requis", () => {
  assert.throws(() => inventory({ "module.json": {} }, {}), /Document absent/);
});

// Executable examples only. Each transition is synchronous and in memory.
// Replace the fake with a port backed by a test double in T02/T03.
function receive(queue, event) {
  const key = JSON.stringify([event.source, event.id, event.revision]);
  const existing = queue.get(key);
  if (existing) {
    if (existing.hash !== event.hash) throw Error("conflit de contenu");
    return existing;
  }
  const job = { key, hash: event.hash, state: "stored", calls: 0 };
  queue.set(key, job);
  return job;
}

function claim(job) {
  if (job.state !== "stored") return false;
  job.state = "running";
  job.calls++;
  return true;
}

test("A-23 / PE-06 — double livraison, coupure avant envoi et rejeu", () => {
  const queue = new Map();
  const event = { source: "demo", id: "s1", revision: 1, hash: "abc" };
  const first = receive(queue, event);
  const recovered = structuredClone(queue);
  const retry = receive(recovered, { ...event, title: "renommé" });
  assert.equal(first.key, retry.key);
  assert.equal(recovered.size, 1);
  assert.deepEqual(
    [claim(retry), claim(receive(recovered, event))],
    [true, false],
  );
  retry.state = "uncertain";
  assert.equal(claim(retry), false);
  retry.state = "completed";
  assert.equal(claim(retry), false);
  assert.equal(retry.calls, 1);
  assert.throws(() => receive(recovered, { ...event, hash: "def" }), /conflit/);
  assert.notEqual(receive(recovered, { ...event, revision: 2 }).key, retry.key);
});

function deliver(state, result) {
  if (state.receipts.has(result.job)) return "duplicate";
  if (result.job !== state.job) throw Error("job inconnu");
  const current = result.input === state.input && result.draft === state.draft;
  state.receipts.set(result.job, { ...result, current });
  if (current) state.text = result.text;
  return current ? "accepted" : "pending";
}

test("A-24 / PE-16 — résultat tardif conservé sans effacer le brouillon", () => {
  const result = { job: "j", input: 1, draft: 1, text: "résultat" };
  for (const [input, draft] of [
    [1, 2],
    [2, 1],
    [1, 1],
  ]) {
    const state = {
      job: "j",
      input,
      draft,
      text: "édition",
      receipts: new Map(),
    };
    const fresh = input === 1 && draft === 1;
    assert.throws(
      () => deliver(state, { ...result, job: "inconnu" }),
      /inconnu/,
    );
    assert.equal(deliver(state, result), fresh ? "accepted" : "pending");
    assert.equal(state.text, fresh ? "résultat" : "édition");
    assert.equal(state.receipts.get("j").text, "résultat");
    assert.equal(deliver(state, result), "duplicate");
  }
});

function revise(state, expected, choices, { fail = false, from = null } = {}) {
  if (expected !== state.history.length) throw Error("conflit de lot");
  const previous = state.history.at(-1).choices;
  if (from != null) choices = state.history[from - 1].choices;
  const stale = state.supports.filter((s) =>
    s.depends.some((k) => previous[k] !== choices[k]),
  );
  if (fail) throw Error("coupure");
  return {
    ...state,
    history: [...state.history, { choices: { ...choices }, from }],
    pending: [...new Set([...state.pending, ...stale.map((s) => s.id)])],
  };
}

test("A-25 / PE-16 — lot indivisible, correction et restauration non destructives", () => {
  const initial = {
    history: [{ choices: { a: 1, b: 2 } }],
    pending: [],
    supports: [
      { id: "fiche", depends: ["a"] },
      { id: "image", depends: ["b"] },
    ],
    attempts: [{ id: "t1", version: 1 }],
  };
  const before = structuredClone(initial);
  assert.throws(
    () => revise(initial, 1, { a: 3, b: 4 }, { fail: true }),
    /coupure/,
  );
  assert.deepEqual(initial, before);
  const changed = revise(initial, 1, { a: 3, b: 2 });
  assert.deepEqual(changed.pending, ["fiche"]);
  assert.throws(() => revise(changed, 1, { a: 1, b: 4 }), /conflit/);
  const restored = revise({ ...changed, pending: [] }, 2, null, { from: 1 });
  assert.deepEqual(restored.history, [
    { choices: { a: 1, b: 2 } },
    { choices: { a: 3, b: 2 }, from: null },
    { choices: { a: 1, b: 2 }, from: 1 },
  ]);
  assert.deepEqual(restored.pending, ["fiche"]);
  assert.deepEqual(restored.attempts, before.attempts);
});
