import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { fresh, snapshot } from "../src/authority.ts";
import {
  init,
  tick,
  publicStatus,
  operate,
  attach,
  totals,
} from "../tools/production.mjs";
import { present } from "../tools/workshop.mjs";
import { verify } from "../src/learning.ts";
import { ref } from "../src/corpus.ts";
function lab(mode = "production") {
  const s = fresh("owner"),
    d = init(s, mode);
  function doTicks(n = 22) {
    for (let i = 0; i < n; i++) tick(s);
  }
  function action(action, option = "", version = d.version) {
    return operate(s, {
      schema: "ilm.operation/1",
      account: s.account,
      epoch: s.epoch,
      op: randomUUID(),
      action,
      option,
      version,
    });
  }
  const read = () => attach(s, present(s, snapshot(s, "normal")));
  return { s, d, doTicks, action, read };
}
const P = "planned-1",
  E = "extra-1";
test("PE-01/05–07 fenêtre fermée, secours compatibles, doublon, pause, abandon", () => {
  for (const option of ["audio", "collage", "support", "creation"]) {
    const { d, action, doTicks } = lab("manual");
    doTicks();
    assert.deepEqual([d.jobs.length, d.scans], [0, 0]);
    action("fallback", option);
    action("fallback", option);
    assert.equal(d.jobs.length, 1);
    action("pause");
    doTicks();
    assert.equal(d.jobs[0].phase, "detected");
    assert.throws(() => action("fallback", option));
    action("resume");
    doTicks(option === "creation" ? 2 : 20);
    if (option === "creation") {
      action("cancel", E);
      doTicks();
      assert.equal(d.jobs[0].phase, "cancelled");
    } else assert.equal(d.jobs[0].phase, "published");
  }
});
test("PE-08–15 contrôle condition, rapprochement ciblé, silence, consentement et regroupement", () => {
  const { s, d, action, doTicks, read } = lab("incident");
  doTicks();
  const [a, b] = d.jobs;
  assert.deepEqual([a.phase, b.phase], ["unknown", "invalid"]);
  assert.deepEqual(
    [a.cost.unknown, a.cost.held, a.cost.uncertain, a.cost.effects],
    [1, 3, 3, 1],
  );
  assert(!read().data.books.some((e) => e.id.module === "M"));
  assert.throws(() => action("retry", P));
  doTicks();
  assert.equal(totals(d).effects, 16);
  action("quiet");
  action("alerts");
  action("reconcile", P);
  doTicks();
  action("retry", E);
  doTicks();
  assert.deepEqual(
    [a.cost.effects, b.cost.effects, totals(d).actual, totals(d).held],
    [15, 16, 62, 0],
  );
  assert(!d.notice);
  action("quiet");
  doTicks();
  assert.equal(publicStatus(s).notice, 2);
  action("alerts");
  action("alerts");
  doTicks();
  assert.equal(d.audit.filter((x) => x.action === "NO2").length, 1);
  assert.equal(d.proof.religiousVerification, false);
  assert.deepEqual(d.proof.reasons, [
    "not_found",
    "timeout",
    "no_page",
    "text_only",
  ]);
  assert.equal(d.proof.opinion, "differs");
});
test("PE-14 dossier périmé, report, refus, choix explicite", () => {
  const { d, s, action, doTicks } = lab("ambiguous");
  doTicks();
  const b = d.jobs[1];
  assert.equal(b.phase, "decision");
  const n = d.version;
  action("defer", E);
  assert.throws(() => action("review", E, n));
  const before = structuredClone(s);
  action("refuse", E);
  doTicks();
  assert.equal(b.phase, "refused");
  assert.throws(() => action("review", E));
  operate(before, {
    schema: "ilm.operation/1",
    action: "review",
    option: E,
    op: "choice",
    account: before.account,
    epoch: before.epoch,
    version: before.production.version,
  });
  for (let i = 0; i < 9; i++) tick(before);
  assert.equal(before.production.jobs[1].phase, "published");
});
test("PE-15 plafond avant effet, non-envoi prouvé et reprise", () => {
  const { d, action, doTicks } = lab();
  d.cap = 2;
  doTicks();
  assert(d.jobs.every((j) => j.phase === "ceiling" && !j.cost.effects));
  d.cap = 40;
  d.jobs[0].fault = "429";
  action("retry", P);
  doTicks();
  assert.equal(d.jobs[0].phase, "not_sent");
  assert.equal(totals(d).held, 0);
  action("retry", P);
  doTicks();
  assert.equal(d.jobs[0].phase, "published");
  action("retry", E);
  doTicks();
  assert.equal(d.jobs[1].phase, "ceiling");
  assert(totals(d).actual + totals(d).held <= 40);
});
test("PE-16/17 révision indépendante, pins de copie et refus du contenu substitué", async () => {
  const { d, action, doTicks, read } = lab();
  doTicks();
  const { data, lab: w } = read();
  await verify(data, w);
  const e = data.books.find((e) => e.id.course === "M1");
  const sealed = JSON.stringify(d.jobs[0].packet);
  action("correct", P);
  doTicks();
  const next = read();
  await verify(next.data, next.lab);
  const [old, now] = next.data.books.filter((e) => e.id.course === "M1");
  assert.deepEqual([old.version, old.current, now.version], [1, 2, 2]);
  assert.equal(ref(old, "recall"), ref(e, "recall"));
  assert.notEqual(ref(old, "recall"), ref(now, "recall"));
  assert.equal(sealed, JSON.stringify(d.jobs[0].packet));
  assert.throws(() => action("correct", P));
  old.items.find((x) => x.kind === "image").body[1] = "faux";
  await assert.rejects(verify(next.data, next.lab));
});
test("PE-18–20 jeton révoqué après admission, retrait en vol, retour tardif et absence de renvoi", () => {
  const { s, d, action, doTicks, read } = lab();
  doTicks(3);
  assert.equal(d.jobs[0].receipt, "queued");
  action("token");
  assert.throws(() => action("fallback", "collage"));
  doTicks();
  assert.deepEqual(
    d.jobs.map((j) => j.phase),
    ["published", "detected"],
  );
  for (const n of [4, 5, 8]) {
    const x = lab();
    x.doTicks(n);
    const effects = totals(x.d).effects;
    x.action("subject");
    x.doTicks();
    assert.deepEqual(publicStatus(x.s).jobs, []);
    x.action("restoreSubject");
    x.doTicks();
    assert(!x.read().data.books.some((e) => e.id.module === "M"));
    assert.equal(totals(x.d).effects, effects);
    if (n === 4) {
      x.action("recheck", P);
      assert.equal(totals(x.d).held, 0);
      assert.equal(x.d.jobs[0].phase, "cancelled");
    }
    if (n === 5) {
      x.action("recheck", P);
      x.doTicks();
      assert.equal(x.d.jobs[0].phase, "late");
      assert.equal(totals(x.d).unknown, 1);
      assert.equal(totals(x.d).effects, 1);
    }
  }
  action("signout");
  assert(!publicStatus(s).jobs.length);
  assert.throws(() => action("alerts"));
  action("signin");
  doTicks();
  assert(!read().data.books.some((e) => e.id.module === "M"));
});
