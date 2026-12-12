import test from "node:test";
import assert from "node:assert/strict";
import { fixture, localAdapter } from "../src/fixtures.ts";
import { canOpen, documentFor, key, record } from "../src/domain.ts";
const all = ["course", "summary", "sheet", "recall", "term"];
const attempt = (c) => ({
  id: 1,
  identity: key(c.lesson.id),
  version: c.lesson.version,
  help: true,
});
test("Identités composites sans collision de séparateurs, révision incluse", () => {
  const id = fixture("normal").lesson.id;
  assert.notEqual(
    key({ ...id, module: "a/b", course: "c" }),
    key({ ...id, module: "a", course: "b/c" }),
  );
  for (const field of Object.keys(id))
    assert.notEqual(key(id), key({ ...id, [field]: String(id[field]) + "1" }));
});
test("PU2 · passage autonome, fermeture des autres parties et absence totale", () => {
  for (const kind of all) {
    const c = fixture("partial");
    assert(canOpen(c, kind, 2));
    for (const p of [1, 3]) assert(!canOpen(c, kind, p));
    for (const s of ["empty", "suspended", "denied"])
      assert(!canOpen(fixture(s), kind, 2));
    assert.equal(
      canOpen(fixture("old"), kind, 2),
      ["course", "term"].includes(kind),
    );
  }
});
test("A-21/22 · refus par défaut et conservation de l’enseignement non référencé", () => {
  const c = fixture("normal");
  assert(canOpen(c, "course", 1));
  c.lesson.reference = "unverified";
  assert(canOpen(c, "term", 2));
  for (const invalidate of [
    (x) => (x.schema = "other"),
    (x) => (x.canRead = "yes"),
    (x) => (x.current = 1),
    (x) => (x.current = NaN),
    (x) => x.modules.push(x.modules[0]),
    (x) => (x.lesson.id.source = " "),
    (x) => (x.lesson.id.revision = 0),
    (x) => (x.lesson.reference = "exacte"),
    (x) => x.lesson.fragments.pop(),
    (x) => (x.lesson.fragments[0].paragraphs = [" "]),
    (x) => (x.lesson.fragments[1].part = 1),
    (x) => (x.lesson.documents[0].status = "done"),
    (x) => x.lesson.documents[0].parents.shift(),
    (x) => x.lesson.documents.push(x.lesson.documents[0]),
  ]) {
    const x = structuredClone(c);
    invalidate(x);
    for (const kind of all) assert(!canOpen(x, kind, 2), String(invalidate));
  }
});
test("Dépendances multiples · parent périmé, mauvais passage, voix, doublon et support différé", () => {
  const c = fixture("normal");
  const doc = documentFor(c, "sheet");
  const first = documentFor(c, "course").parents[0];
  assert(!canOpen(c, "sheet", 1));
  doc.parents.push(first);
  assert(canOpen(c, "sheet", 2));
  for (const change of [
    (d) => d.parents.push("foreign@1/1"),
    (d) => d.parents.push(first),
    (d) => (d.voice = "teacher"),
    (d) => (d.status = "missing"),
    (d) => (d.status = "deferred"),
    (d) => (d.revision = 1),
  ]) {
    const x = structuredClone(c);
    change(documentFor(x, "sheet"));
    assert(!canOpen(x, "sheet", 2));
    assert(canOpen(x, "summary", 2));
  }
  c.lesson.id.source = "replacement";
  assert(!canOpen(c, "sheet", 2));
});
test("Tentative · répétition, retrait de droit, version et rattachement après révélation", () => {
  const c = fixture("normal"),
    a = attempt(c),
    empty = [];
  const saved = record(c, a, empty, "En partie");
  assert.deepEqual(saved, [{ ...a, result: "En partie" }]);
  assert.equal(record(c, a, saved, "Retrouvé"), saved);
  for (const stale of [
    { version: 1 },
    { id: 0 },
    { identity: "other" },
    { result: "Retrouvé" },
  ])
    assert.equal(record(c, { ...a, ...stale }, empty, "Retrouvé"), empty);
  c.canRead = false;
  assert.equal(record(c, a, empty, "Retrouvé"), empty);
});
test("Port · annulation avant et pendant attente et erreur indépendante du vide", async () => {
  const ac = new AbortController(),
    pending = localAdapter("loading");
  const request = pending.load(ac.signal);
  ac.abort();
  await assert.rejects(request, { name: "AbortError" });
  await assert.rejects(pending.load(ac.signal), { name: "AbortError" });
  await assert.rejects(
    localAdapter("error").load(new AbortController().signal),
    /interrompue/,
  );
  assert.equal(
    (await localAdapter("empty").load(new AbortController().signal)).modules
      .length,
    0,
  );
});
