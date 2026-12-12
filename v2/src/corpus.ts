import { bind } from "./learning.ts";
import { key } from "./domain.ts";
import type { Identity, Catalog, Module, DocumentKind } from "./domain.ts";
export const kinds = [
  "original",
  "course",
  "summary",
  "sheet",
  "term",
  "recall",
  "image",
] as const;
export type Family = (typeof kinds)[number];
export const names: Record<Family, string> = {
  original: "Original",
  course: "Texte structuré",
  summary: "Synthèse",
  sheet: "Fiche",
  term: "Vocabulaire",
  recall: "Rappel libre",
  image: "Schéma",
};
export type Resource = {
  kind: Family;
  part: number;
  revision: number;
  parents: string[];
  title: string;
  body: string[];
};
export type Edition = {
  id: Identity;
  version: number;
  current: number;
  title: string;
  date: string;
  number: number;
  count: number;
  revisions: Record<Family, number>;
  items: Resource[];
};
export type Projection = {
  schema: "ilm.read/2";
  account: string;
  epoch: number;
  expires: number;
  modules: (Module & { professor: string })[];
  books: Edition[];
};
export type Mark = {
  kind:
    | "knowledge"
    | "favorite"
    | "note"
    | "highlight"
    | "flag"
    | "attempt"
    | "practice";
  anchor: string;
  quote: string;
  text: string;
};
export type Change = {
  schema: "ilm.command/1";
  account: string;
  epoch: number;
  op: string;
  id: string;
  base: number;
  parent: string | null;
  remove: boolean;
  value: Mark;
};
export type Entry = {
  id: string;
  op: string;
  parent: string | null;
  rev: number;
  value: Mark;
  removed: boolean;
};
export function check(v: unknown): asserts v {
  if (!v) throw Error("Contrat local refusé");
}
export function exact(x: unknown, keys: string) {
  check(
    x &&
      typeof x === "object" &&
      !Array.isArray(x) &&
      Object.keys(x).sort().join(" ") === keys.split(" ").sort().join(" "),
  );
}
export const token = (v: unknown) =>
  typeof v === "string" && /^[a-zA-Z0-9_-]{1,100}$/.test(v);
const integer = (v: unknown) => Number.isSafeInteger(v) && Number(v) > 0;
const text = (v: unknown) =>
  typeof v === "string" && v.trim().length > 0 && v.length <= 20000;
export function bookId(e: Edition) {
  return key(e.id) + "@" + e.version;
}
export const ref = (e: Edition, k: Family, p = 2) =>
  bookId(e) + "/" + k + "/" + e.revisions[k] + "/" + p;
export const get = (e: Edition, k: Family, p = 2) =>
  e.items.find((r) => r.kind === k && r.part === p);
export function required(e: Edition, k: Family, p: number) {
  const course = ref(e, "course", p);
  if (e.id.professor === "T" && e.id.module === "M") {
    if (k === "term") return [ref(e, "course", 1)];
    if (k === "image") return [course, ref(e, "term")];
    if (k === "sheet" || k === "recall") return [course];
  }
  switch (k) {
    case "original":
      return [];
    case "course":
      return [ref(e, "original", p)];
    case "recall":
      return [course, ref(e, "sheet", p)];
    case "sheet":
      return [course, ref(e, "term", p)];
    case "image":
      return [course, ref(e, "term", p), ref(e, "summary", p)];
    default:
      return [course];
  }
}
export function byAnchor(c: Projection, id: string) {
  for (const e of c.books)
    for (const r of e.items) if (ref(e, r.kind, r.part) === id) return { e, r };
}
export function decode(
  x: unknown,
  account: string,
  now = Date.now(),
): Projection {
  exact(x, "schema account epoch expires modules books");
  const c = x as Projection;
  check(
    c.schema === "ilm.read/2" &&
      c.account === account &&
      token(account) &&
      integer(c.epoch) &&
      integer(c.expires) &&
      c.expires > now,
  );
  check(Array.isArray(c.modules) && Array.isArray(c.books));
  const modules = new Set<string>(),
    ids = new Set<string>(),
    heads = new Map<string, number>();
  for (const m of c.modules) {
    exact(m, "id professor title description state group subject cover");
    check(
      token(m.id) &&
        token(m.professor) &&
        !modules.has(m.id) &&
        [m.title, m.description, m.group, m.subject].every(text) &&
        [0, 1, 2].includes(m.state) &&
        Number.isInteger(m.cover) &&
        m.cover >= 0 &&
        m.cover <= 6,
    );
    modules.add(m.id);
  }
  for (const e of c.books) {
    exact(e, "id version current title date number count revisions items");
    exact(e.id, "professor module course source revision");
    exact(e.revisions, kinds.join(" "));
    const id = e.id;
    check(
      [id.professor, id.module, id.course, id.source].every(token) &&
        c.modules.some(
          (m) => m.id === id.module && m.professor === id.professor,
        ) &&
        !ids.has(bookId(e)),
    );
    check(
      [
        id.revision,
        e.version,
        e.current,
        e.number,
        e.count,
        ...Object.values(e.revisions),
      ].every(integer) &&
        e.count <= 1000 &&
        e.version <= e.current &&
        e.revisions.course === e.version &&
        e.revisions.original === id.revision &&
        text(e.date) &&
        text(e.title) &&
        Array.isArray(e.items),
    );
    ids.add(bookId(e));
    const path = key(id);
    check(!heads.has(path) || heads.get(path) === e.current);
    heads.set(path, e.current);
    const seen = new Set<string>();
    for (const r of e.items) {
      exact(r, "kind part revision parents title body");
      check(
        kinds.includes(r.kind) &&
          integer(r.part) &&
          r.part <= e.count &&
          (["original", "course"].includes(r.kind) ||
            r.part === 2 ||
            (e.id.professor === "T" && r.kind === "sheet" && r.part === 1)) &&
          e.revisions[r.kind] === r.revision,
      );
      check(
        text(r.title) &&
          Array.isArray(r.body) &&
          r.body.length > 0 &&
          r.body.every(text),
      );
      if (r.kind === "recall" || r.kind === "term") check(r.body.length === 2);
      if (r.kind === "image") check(r.body.length >= 3);
      const anchor = ref(e, r.kind, r.part);
      check(!seen.has(anchor));
      seen.add(anchor);
      check(
        Array.isArray(r.parents) &&
          JSON.stringify(required(e, r.kind, r.part)) ===
            JSON.stringify(r.parents),
      );
    }
    for (const r of e.items) check(r.parents.every((p) => seen.has(p)));
  }
  return c;
}
// Keep the exact transitive closure. At publication, discard descendants of a withdrawn parent.
export function subset(c: Projection, selected: string[]) {
  const keep = new Set(selected);
  function add(id: string) {
    const hit = byAnchor(c, id);
    if (hit)
      for (const p of hit.r.parents)
        if (!keep.has(p)) {
          keep.add(p);
          add(p);
        }
  }
  selected.forEach(add);
  const books = c.books
    .map((e) => ({
      ...e,
      items: e.items.filter((r) => keep.has(ref(e, r.kind, r.part))),
    }))
    .filter((e) => e.items.length);
  return decode({ ...c, books }, c.account);
}
export function validChange(x: unknown, c: Projection): Change {
  exact(x, "schema account epoch op id base parent remove value");
  const a = x as Change;
  check(
    a.schema === "ilm.command/1" &&
      a.account === c.account &&
      a.epoch === c.epoch &&
      token(a.id) &&
      token(a.op) &&
      Number.isSafeInteger(a.base) &&
      a.base >= 0 &&
      (a.base === 0
        ? a.parent === null
        : token(a.parent) && a.parent !== a.op) &&
      typeof a.remove === "boolean",
  );
  exact(a.value, "kind anchor quote text");
  const m = a.value,
    hit = byAnchor(c, m.anchor);
  check(
    hit &&
      [
        "knowledge",
        "favorite",
        "note",
        "highlight",
        "flag",
        "attempt",
        "practice",
      ].includes(m.kind) &&
      typeof m.text === "string" &&
      m.text.length <= (m.kind === "practice" ? 8192 : 3000) &&
      text(m.quote) &&
      hit.r.body.some((b) => b.includes(m.quote)),
  );
  if (hit.e.id.professor === "T")
    check(
      (hit.r.kind === "recall") === (m.kind === "practice") &&
        m.kind !== "attempt",
    );
  else check((hit.r.kind === "recall") === (m.kind === "attempt"));
  if (m.kind === "practice") {
    bind(a, c);
    return a;
  }
  check(!a.id.startsWith("pc-"));
  if (m.kind !== "attempt")
    check(["course", "term", "summary", "sheet"].includes(hit.r.kind));
  if (["flag", "highlight", "favorite"].includes(m.kind)) check(m.text === "");
  if (m.kind === "note") check(text(m.text));
  if (m.kind === "attempt") {
    const t = JSON.parse(m.text);
    exact(t, "id identity version help result");
    check(
      !a.remove &&
        a.base === 0 &&
        integer(t.id) &&
        a.id === "try-" + t.id &&
        t.identity === key(hit.e.id) &&
        t.version === hit.e.version &&
        typeof t.help === "boolean" &&
        ["Retrouvé", "En partie", "À revoir", "Non évalué"].includes(t.result),
    );
  }
  return a;
}
export function asCatalog(c: Projection, e: Edition): Catalog {
  const term = get(e, "term"),
    recall = get(e, "recall");
  const fragments = e.items
    .filter((r) => r.kind === "course")
    .map((r) => ({
      part: r.part,
      title: r.title,
      paragraphs: r.body.filter((b) => !b.startsWith("التَّ")),
      arabic: r.body.find((b) => b.startsWith("التَّ")),
    }));
  const documents = (
    ["course", "summary", "term", "sheet", "recall"] as DocumentKind[]
  ).flatMap((kind) => {
    const parts = e.items.filter((r) => r.kind === kind);
    return parts.length
      ? [
          {
            kind,
            revision: e.version,
            parents: parts.map(
              (r) =>
                key(e.id) +
                "@" +
                e.version +
                "/" +
                (kind === "term" && e.id.professor === "T" ? 1 : r.part),
            ),
            voice:
              kind === "term" || kind === "course"
                ? ("teacher" as const)
                : ("derived" as const),
            status: "available" as const,
          },
        ]
      : [];
  });
  return {
    schema: "ilm.read/1",
    canRead: true,
    modules: c.modules,
    current: e.current,
    partial: fragments.length < e.count,
    lesson: {
      id: e.id,
      number: e.number,
      title: e.title,
      version: e.version,
      partCount: e.count,
      reference: "unspecified",
      fragments,
      documents,
      term: term?.title ?? "",
      definition: term?.body[0] ?? get(e, "course")?.body[0] ?? "",
      question: recall?.title ?? "",
      hint: recall?.body[1] ?? "",
    },
  };
}
export function normalize(q: string) {
  return q
    .normalize("NFD")
    .toLowerCase()
    .replace(/[\p{M}ʿ’'ـ\s-]/gu, "");
}
export function lookup(c: Projection, q: string, kind?: Family) {
  const term = normalize(q);
  return c.books.flatMap((e) =>
    e.items
      .filter(
        (r) =>
          (kind ? r.kind === kind : r.kind !== "recall") &&
          (!term ||
            [e.title, r.title, ...r.body].some((x) =>
              normalize(x).includes(term),
            )),
      )
      .map((r) => ({ e, r })),
  );
}
