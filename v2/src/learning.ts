import {
  check,
  exact,
  get,
  byAnchor,
  ref,
  type Edition,
  type Projection,
  type Entry,
  type Change,
} from "./corpus.ts";
import deliveries from "./production.json" with { type: "json" };
import pins from "./pins.json" with { type: "json" };
export const ports = [
  "ilm.read/2",
  "ilm.command/1",
  "ilm.pu2/1",
  "ilm.graphic/1",
  "ilm.exercise/1",
  "ilm.practice/1",
  "ilm.observation/1",
  "ilm.plan/1",
  "ilm.workshop/1",
];
export const parts = { rectangle: 1, aire: 2, lexique: 3, arbre: 4 } as const;
export type Unit = keyof typeof parts;
export type Parent = {
  schema: string;
  synthetic: boolean;
  account: string;
  professor: string;
  module: string;
  course: string;
  source: string;
  revision: number;
  unit: Unit | "area";
  version: number;
  voice: string;
  reference: string;
  status: string;
  epoch: number;
};
export type Graphic = {
  schema: string;
  id: string;
  version: number;
  kind: string;
  title: string;
  parent: Parent;
  rows: { fr: string; ar: string; from: number; link: string }[];
};
export type Exercise<B extends string = Unit> = {
  schema: string;
  family: string;
  version: number;
  dependencies: Parent[];
  mode: string;
  knowledge: string;
  origin: string;
  block: B;
  prompt: string;
  hint: string;
  criteria: string[];
  variants: string[];
  explanation: string;
};
export type Lane = "free" | "guide" | "review";
export type Practice = {
  schema: "ilm.practice/1";
  operation: string;
  attempt: string;
  item: string;
  expected: number;
  lane: Lane;
  action: string;
  value: string | null;
};
export type Bound = {
  cmd: Practice;
  previous: string | null;
  day: string;
  epoch: number;
  order: number;
};
export type Workshop<B extends string = Unit> = {
  ports: string[];
  account: string;
  epoch: number;
  edition: string;
  items: Record<string, Exercise<B>>;
  graphics: Graphic[];
  edges: string[][];
  suspended: number;
  day: string;
};
export function geometry(c: Projection) {
  return c.books.find(
    (e) =>
      e.id.course === "atelier" &&
      e.id.module === "formes" &&
      e.id.source === "fixture" &&
      e.id.revision === 1 &&
      e.id.professor === "prof" &&
      e.version === 3,
  );
}
export function ready(e: Edition, u: Unit) {
  return (
    !!get(e, "course", parts[u]) &&
    (u !== "aire" || !!get(e, "course", parts.rectangle))
  );
}
export function compatible(c: Projection, w: Workshop) {
  const e = geometry(c);
  if (!e)
    return {
      ...w,
      edition: "",
      items: {},
      graphics: [],
      edges: [],
      suspended: 0,
    };
  return {
    ...w,
    items: Object.fromEntries(
      Object.entries(w.items).filter(([, i]) =>
        i.dependencies.every((p) => p.unit !== "area" && ready(e, p.unit)),
      ),
    ),
    graphics: ready(e, "rectangle") ? w.graphics : [],
    edges: ready(e, "arbre") ? w.edges : [],
  };
}
export const encode = (o: unknown) =>
  JSON.stringify(o, (_, v) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? Object.fromEntries(
          Object.entries(v).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
        )
      : v,
  );
export async function digest(o: unknown) {
  const buf = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(encode(o)),
  );
  return Array.from(new Uint8Array(buf), (n) =>
    n.toString(16).padStart(2, "0"),
  ).join("");
}
export async function verify(c: Projection, w: Workshop) {
  for (const candidate of c.books) {
    if (
      candidate.id.professor !== "T" &&
      candidate.id.module !== "M" &&
      !["planned", "extra"].includes(candidate.id.source)
    )
      continue;
    const { items, current, ...identity } = candidate;
    const allowed = (deliveries as Record<string, string[]>)[
      await digest(identity)
    ];
    check(allowed && current <= (candidate.id.course === "M1" ? 2 : 1));
    for (const resource of items)
      check(allowed.includes(await digest(resource)));
  }
  exact(w, "ports account epoch edition items graphics edges suspended day");
  check(
    encode(w.ports) === encode(ports) &&
      c.account === w.account &&
      c.epoch === w.epoch &&
      Number.isSafeInteger(w.suspended) &&
      w.suspended >= 0 &&
      /^\d{4}-\d\d-\d\d$/.test(w.day),
  );
  const e = geometry(c);
  check(
    w.edition === (e ? ref(e, "course", 1) : "") &&
      Array.isArray(w.graphics) &&
      Array.isArray(w.edges) &&
      w.items &&
      typeof w.items === "object" &&
      !Array.isArray(w.items),
  );
  if (e)
    for (const r of e.items) {
      check(
        ["course", "original"].includes(r.kind) &&
          (await digest(r)) ===
            pins.resources[(r.kind + r.part) as keyof typeof pins.resources],
      );
    }
  const ids = new Set<string>();
  for (const [id, x] of Object.entries(w.items)) {
    check(
      pins.items.includes(id) && id === (await digest(x)) && !ids.has(x.family),
    );
    ids.add(x.family);
    if (x.family === "FE-06") check(w.edges.length > 0);
  }
  if (w.edges.length) check((await digest(w.edges)) === pins.edges);
  for (const g of w.graphics) {
    check(pins.graphics.includes(await digest(g)) && !ids.has(g.id));
    ids.add(g.id);
  }
  check(encode(compatible(c, w)) === encode(w));
}
export function bind(a: Change, c: Projection) {
  const b = JSON.parse(a.value.text) as Bound;
  exact(b, "cmd previous day epoch order");
  const q = b.cmd;
  const hit = byAnchor(c, a.value.anchor);
  const made = hit?.e.id.professor === "T" && hit.r.kind === "recall";
  exact(q, "schema operation attempt item expected lane action value");
  check(
    q.schema === "ilm.practice/1" &&
      q.operation === a.op &&
      a.id === "pc-" + a.op &&
      !a.remove &&
      a.base === 0 &&
      a.parent === null &&
      (made ? q.item === a.value.anchor : pins.items.includes(q.item)) &&
      [q.operation, q.attempt].every(
        (x) => typeof x === "string" && /^[a-z0-9-]{1,48}$/.test(x),
      ) &&
      Number.isSafeInteger(q.expected) &&
      q.expected >= 0 &&
      ["free", "review", "guide"].includes(q.lane),
  );
  check(
    Number.isSafeInteger(b.order) &&
      b.order >= 0 &&
      Number.isSafeInteger(b.epoch) &&
      b.epoch > 0 &&
      b.epoch <= c.epoch &&
      typeof b.day === "string" &&
      /^\d{4}-\d\d-\d\d$/.test(b.day),
  );
  check(
    q.expected === 0
      ? b.previous === null
      : typeof b.previous === "string" && /^[a-z0-9-]{1,48}$/.test(b.previous),
  );
  const t = q.value;
  check(
    typeof q.action === "string" &&
      (([
        "start",
        "hint",
        "defer",
        "resume",
        "read",
        "correct",
        "dispute",
        "reveal",
      ].includes(q.action) &&
        t === null) ||
        (["draft", "submit"].includes(q.action) &&
          typeof t === "string" &&
          t.trim() &&
          [...t].length <= 1024) ||
        (q.action === "self" &&
          ["matched", "partial", "different", "uncertain"].includes(t ?? "")) ||
        (q.action === "difficulty" && t === "hard")),
  );
  if (made) {
    check(a.value.quote === hit.r.body[0]);
    return b;
  }
  const e = geometry(c);
  const u = pins.blocks[q.item as keyof typeof pins.blocks] as Unit;
  check(
    e &&
      ready(e, u) &&
      a.value.anchor === ref(e, "course", parts[u]) &&
      a.value.quote === get(e, "course", parts[u])!.body[0],
  );
  return b;
}
export function practice(e: Entry): Bound {
  return JSON.parse(e.value.text);
}
export function attemptRows(entries: Entry[], id: string) {
  return entries
    .filter((e) => e.value.kind === "practice")
    .map(practice)
    .filter((x) => x.cmd.attempt === id)
    .sort((a, b) => a.cmd.expected - b.cmd.expected);
}
