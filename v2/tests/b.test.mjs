import test from "node:test";
import assert from "node:assert/strict";
import { publish, fresh, execute, snapshot } from "../src/authority.ts";
import {
  asCatalog,
  bookId,
  decode,
  byAnchor,
  ref,
  get,
  subset,
  lookup,
} from "../src/corpus.ts";
import { canOpen } from "../src/domain.ts";
import { legacy } from "../src/links.ts";
import routes from "./routes.json" with { type: "json" };
const state = () => fresh("alice");
const read = (s = state()) => publish(s, "normal");
function note(s = state()) {
  const e = read(s).books[0];
  return {
    schema: "ilm.command/1",
    account: s.account,
    epoch: s.epoch,
    op: "op1",
    id: "n1",
    base: 0,
    parent: null,
    remove: false,
    value: {
      anchor: ref(e, "term"),
      quote: get(e, "term").body[0],
      text: "MARQUE-PERSONNELLE",
      kind: "knowledge",
    },
  };
}
test("Décodage strict · champs, révisions et liens de parenté", () => {
  const c = read();
  assert.equal(c.books.length, 14);
  assert.equal(c.modules.length, 7);
  assert.deepEqual(
    ["original", "course", "summary", "sheet", "recall"].map(
      (k) => get(c.books[0], k).revision,
    ),
    [1, 2, 5, 4, 3],
  );
  assert.throws(() => decode(c, "bob"));
  for (const mutate of [
    (x) => (x.secret = true),
    (x) => (x.schema = "ilm.read/1"),
    (x) => (x.expires = 1),
    (x) => (x.epoch = NaN),
    (x) => (x.books[0].id.module = "fake"),
    (x) => (x.books[0].id.professor = "other"),
    (x) => x.books[0].items.push(x.books[0].items[0]),
    (x) => x.books.push(x.books[0]),
    (x) => (get(x.books[0], "course").body = [null]),
    (x) => (get(x.books[0], "original").revision = 2),
    (x) => get(x.books[0], "sheet").parents.pop(),
    (x) => get(x.books[0], "sheet").parents.reverse(),
    (x) => (get(x.books[0], "term").parents = [ref(x.books[1], "course")]),
    (x) => (get(x.books[0], "recall").parents[1] = ref(x.books[0], "summary")),
    (x) => (get(x.books[0], "summary").kind = "unknown"),
    (x) => (x.modules[0].cover = 9),
    (x) => (x.modules[0].professor = "groupe-b"),
    (x) =>
      (x.books[0].items = x.books[0].items.filter((r) => r.kind !== "term")),
  ]) {
    const bad = structuredClone(c);
    mutate(bad);
    assert.throws(() => decode(bad, "alice"), String(mutate));
  }
});
test("PU2 · retrait transitif sans fuite lecture / recherche / lexique / carnet / cache / export / exercice", () => {
  const s = state(),
    before = read(s),
    b = before.books[0],
    a = note(s);
  assert.equal(execute(s, "normal", a).status, "confirmed");
  s.blocked = [ref(b, "course")];
  s.epoch++;
  const out = snapshot(s, "normal"),
    c = out.data,
    e = c.books[0];
  assert.equal(out.entries.length, 0);
  assert(!JSON.stringify(out).includes("MARQUE-PERSONNELLE"));
  assert(get(e, "course", 1));
  assert(get(e, "course", 3));
  for (const kind of [
    "course",
    "term",
    "summary",
    "sheet",
    "recall",
    "image",
  ]) {
    const id = ref(b, kind);
    assert(!byAnchor(c, id));
    assert(!canOpen(asCatalog(c, e), kind, 2));
    assert(
      !lookup(c, "", kind).some(
        (x) => bookId(x.e) === bookId(b) && x.r.part === 2,
      ),
    );
    assert.equal(subset(c, [id]).books.length, 0);
  }
  assert.equal(execute(s, "normal", a).status, "refused");
  assert.equal(
    execute(s, "normal", { ...a, epoch: s.epoch }).status,
    "refused",
  );
  s.blocked = [ref(b, "term")];
  const filtered = read(s).books[0];
  assert(
    get(filtered, "summary") &&
      !get(filtered, "image") &&
      !get(filtered, "sheet") &&
      !get(filtered, "recall"),
  );
  s.blocked = [ref(b, "original")];
  assert(!get(read(s).books[0], "course"));
  s.revoked = true;
  assert.deepEqual(snapshot(s, "normal").entries, []);
  assert.equal(read(s).books.length, 0);
});
test("PU2 · aucune partie différée, y compris dans l’original partiel et les versions", () => {
  const c = publish(state(), "partial");
  assert(
    c.books
      .slice(0, 2)
      .every((e) => e.items.length && e.items.every((r) => r.part === 2)),
  );
  assert(
    publish(state(), "suspended")
      .books.slice(0, 2)
      .every((e) => !e.items.length),
  );
  assert(!JSON.stringify(publish(state(), "denied")).includes("définition"));
});
test("O3 · fermeture exacte et distincte des dépendances sur l’exercice", () => {
  const c = read(),
    id = ref(c.books[0], "recall");
  const copy = subset(c, [id, id]);
  assert.deepEqual(
    copy.books.flatMap((e) => e.items.map((x) => x.kind)),
    ["original", "course", "term", "sheet", "recall"],
  );
  assert(canOpen(asCatalog(copy, copy.books[0]), "recall", 2));
});
test("Commandes · intercomptes, ancre, texte, statut, type et préconditions", () => {
  const s = state(),
    a = note();
  for (const input of [
    null,
    {},
    { ...a, account: "bob" },
    { ...a, base: -1 },
    { ...a, epoch: 2 },
    { ...a, extra: true },
    { ...a, remove: true },
    ...["quote", "kind", "anchor", "text"].map((k) => ({
      ...a,
      value: { ...a.value, [k]: k === "text" ? 4 : "FAUX" },
    })),
  ])
    assert.equal(execute(s, "normal", input).status, "refused");
  assert.equal(s.entries.length, 0);
  assert.equal(execute(s, "normal", a).status, "confirmed");
  assert.equal(execute(s, "normal", a).status, "replayed");
  assert.equal(
    execute(s, "normal", { ...a, value: { ...a.value, text: "autre" } }).status,
    "refused",
  );
  const update = {
    ...a,
    op: "op2",
    base: 1,
    parent: a.op,
    value: { ...a.value, text: "seconde" },
  };
  assert.equal(execute(s, "normal", update).rev, 2);
  assert.equal(
    execute(s, "normal", { ...update, op: "op3" }).status,
    "conflict",
  );
  assert.equal(
    execute(s, "normal", { ...update, op: "opx", base: 2, parent: "op3" })
      .status,
    "conflict",
  );
  assert.equal(s.entries.length, 1);
  assert.equal(s.entries[0].value.text, "seconde");
  assert.equal(
    execute(s, "normal", {
      ...a,
      op: "op4",
      base: 2,
      parent: update.op,
      remove: true,
    }).rev,
    3,
  );
  assert.equal(
    execute(s, "normal", { ...a, op: "op5", base: 3, parent: "op4" }).status,
    "refused",
  );
});
test("Liens V1 · résultat explicite pour les 21 formes dans leur ordre historique", () => {
  const c = read();
  const expected = [
    0, 1, 2, 3, 0, 3, 4, 4, 4, 0, 6, 5, 0, 0, 7, 0, 9, 16, 10, 0, 0,
  ];
  for (const [[path], i] of routes.map((row, i) => [row, i])) {
    const link =
      (path.startsWith("/") ? "" : "/") +
      path
        .replace(":moduleId", "module-0")
        .replace(":courseId", "module-0-4")
        .replace(":imageId", "schema-1")
        .replace(":type", "fiche")
        .replace(":rayon", "transcriptions");
    const result = legacy(link, c, "alice");
    assert.equal(result.page?.sf ?? 0, expected[i], link);
    if (!expected[i]) assert(result.error);
  }
});
test("Liens · ancien, alias, compte, parent, ancre, référence retirée, ambiguïté et échappement", () => {
  const c = read(),
    route = "/cours/module-0-4";
  const target = legacy(
    route +
      "/transcription_corrigee?version=1&module=module-0&professor=groupe-a&source=original-04&revision=1#part-3",
    c,
    "alice",
  );
  assert.equal(target.page.book, bookId(c.books[1]));
  assert.equal(target.page.part, 3);
  for (const link of [
    route + "?account=bob",
    "/cours/%2e%2e/cours/module-0-4",
    route + "?module=autre",
    route + "?professor=x",
    route + "?version=10",
    route + "?version=2&version=1",
    route + "#part-99",
    route + "/fiche?revision=2",
    route + "/fiche?version=1",
    "/cours/inconnu",
    "//example.org",
    "/a/../cours",
    "/cours/%2f",
    "https://example.org",
  ]) {
    assert(legacy(link, c, "alice").error, link);
  }
  const other = structuredClone(c.books[0]);
  other.id = { ...other.id, source: "second" };
  other.items = [get(other, "original")];
  c.books.push(other);
  assert.match(legacy(route, c, "alice").error, /ambigu/);
  assert(legacy(route + "?source=original-04", c, "alice").page);
});
test("Réserves hors lot · interdiction de dériver une activité ou un rendu sur un lot incomplet", () => {
  const s = state(),
    ok = read(s),
    b = ok.books[0];
  const needs = [
    ref(b, "summary"),
    ref(b, "sheet"),
    ref(b, "image"),
    ref(b, "recall"),
  ];
  // Consumer-side contract oracle only. No generator, scheduler or supervisor integrated.
  const allowed = (projection, account, ids) =>
    ids.length > 0 &&
    ids.every((id) => byAnchor(decode(projection, account), id));
  assert(allowed(ok, "alice", needs));
  assert(!allowed(ok, "alice", []));
  assert.throws(() => allowed(ok, "bob", needs));
  for (const kind of ["summary", "term", "course", "original"]) {
    s.blocked = [ref(b, kind)];
    s.epoch++;
    const changed = read(s);
    assert(!allowed(changed, "alice", needs));
    assert(!allowed(subset(changed, needs), "alice", needs));
  }
  for (const kind of ["generate", "publish", "restore", "score", "upload"]) {
    const a = note();
    assert.equal(
      execute(state(), "normal", { ...a, value: { ...a.value, kind } }).status,
      "refused",
    );
  }
});
