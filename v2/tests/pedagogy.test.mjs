import test from "node:test";
import assert from "node:assert/strict";
import { items, revised, edition, projection } from "../tools/workshop.mjs";
import { verify, compatible } from "../src/learning.ts";
import { grade, groups, observations, plan } from "../src/pedagogy.ts";
const c = { books: [edition()], account: "élève", epoch: 7 };
const w = { ...projection({ entries: [] }, c), day: "2026-12-12" };
const task = (n) =>
  Object.keys(w.items).find((k) => w.items[k].family === "FE-0" + n);
const row = (item, props = {}) => ({
  item,
  knowledge: w.items[item].knowledge,
  method: "rule",
  result: "correct",
  attempt: "a",
  day: w.day,
  ...props,
});
test("T06 / T07 · refus fermé des copies altérées, retrait d’un parent transitif", async () => {
  await verify(c, w);
  for (const mutate of [
    (x) => x.graphics[2].rows.splice(1, 1),
    (x) => (x.graphics[0].rows[0].fr = "<script/>"),
    (x) => x.items[task(3)].dependencies.pop(),
    (x) => x.edges[1].reverse(),
    (x) => (x.items[task(2)] = items[revised]),
    (x) => (x.items[task(7)].answer = "proposition"),
    (x) => (x.account = "autre"),
    (x) => x.epoch++,
  ]) {
    const copy = structuredClone(w);
    mutate(copy);
    await assert.rejects(verify(c, copy));
  }
  const bad = structuredClone(c);
  bad.books[0].items = bad.books[0].items.filter((r) => r.part !== 1);
  await assert.rejects(verify(bad, w));
  assert.equal(Object.keys(compatible(bad, w).items).length, 3);
});
test("R3 · variantes, faux positifs, retenue et condition", () => {
  for (const [id, i] of Object.entries(w.items)) {
    for (const v of i.variants)
      assert.deepEqual(
        grade(i, v.normalize("NFD")),
        id === task(7) ? ["comparison", "not_evaluated"] : ["rule", "correct"],
      );
  }
  for (const [n, v] of [
    [4, "A"],
    [5, "PXY"],
    [8, "3×2=7 cm²"],
  ])
    assert.equal(grade(w.items[task(n)], v)[1], "incorrect");
  for (const [n, v] of [
    [2, "Rectangle"],
    [5, "XYPX"],
    [6, "Triangles ou Polygones"],
    [8, "3×2=6"],
    [8, "3×2=6 cm"],
  ])
    assert.equal(grade(w.items[task(n)], v)[0], "abstain");
  assert.equal(grade(w.items[task(7)], "")[1], "not_evaluated");
});
test("I2 · un seul effort, exposition, aide et répétition, retrait de version", () => {
  const ledger = [];
  function add(attempt, actions) {
    let previous = null;
    actions.forEach((action, expected) => {
      const operation = "op" + ledger.length;
      const cmd = {
        operation,
        item: task(4),
        attempt,
        action,
        expected,
        value: action === "submit" ? "B" : null,
      };
      ledger.push({
        value: {
          kind: "practice",
          text: JSON.stringify({
            order: ledger.length,
            day: w.day,
            cmd,
            previous,
          }),
        },
      });
      previous = operation;
    });
  }
  add("a", ["start", "hint", "submit", "correct"]);
  add("b", ["start", "submit", "correct"]);
  ledger.push(ledger.at(-1));
  const rows = observations(
    groups(ledger, w),
    w,
    new Set(["op0", "op1", "op2", "op3"]),
  );
  assert.deepEqual(
    rows.map((x) => [x.kind, x.aided, x.repeat, x.local]),
    [
      ["recognition", true, false, false],
      ["recognition", false, true, true],
    ],
  );
  assert.equal(groups(ledger, { ...w, items: {} }).size, 0);
});
test("P2 · froid, périmètre, report, intervalle, arbitrage et refus", () => {
  const cold = plan(w, [], [], 10);
  assert.equal(new Set(cold.picks.map((x) => x.knowledge)).size, 7);
  assert(cold.picks.every((x) => x.intention === "discovery"));
  assert.equal(plan(w, [], [task(2)], 1, 3, "mot").status, "no_candidate");
  assert.equal(plan({ ...w, items: {} }, []).status, "unavailable");
  assert.throws(() => plan(w, [], [], 0));
  assert.throws(() => plan(w, [], [], 3, -1));
  const target = (props) =>
    plan(w, [row(task(2), props)], [], 3, 3, "mot").picks[0]?.intention;
  assert.equal(target({ day: "2026-12-09" }), "consolidate");
  assert.equal(target({ day: "2026-12-10" }), undefined);
  assert.equal(target({ method: "abstain", result: null }), "discovery");
  assert.equal(target({ aided: true }), "reinforce");
  assert.equal(target({ repeat: true }), "reinforce");
});
test("P2 · risque d’affamement à capacité unitaire", () => {
  for (const policy of ["priority", "rotate"]) {
    const rows = [row(task(4), { hard: true })],
      picks = [];
    for (let j = 0; j < 12; j++) {
      const x = plan(w, rows, [], 1, 3, "", policy).picks[0];
      picks.push([x.knowledge, x.intention]);
      const item = w.items[x.item];
      rows.push(
        row(x.item, {
          attempt: "t" + j,
          hard: x.item === task(4),
          ...(item.mode === "mental"
            ? { method: null, result: null, selfReport: "matched" }
            : {}),
        }),
      );
    }
    const discovery = picks.filter((x) => x[1] === "discovery").length;
    console.log(JSON.stringify({ policy, capacity: 1, discovery, picks }));
    assert.equal(discovery, policy === "priority" ? 0 : 6);
  }
});
