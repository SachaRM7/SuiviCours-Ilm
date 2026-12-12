import { application } from "../src/delivered.ts";
import { byAnchor } from "../src/corpus.ts";
import { grade } from "../src/pedagogy.ts";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual as same } from "node:util";
import { check, ref, required, get } from "../src/corpus.ts";
import {
  ports,
  parts,
  geometry,
  ready,
  bind,
  practice,
  attemptRows,
} from "../src/learning.ts";
import diagrams from "../lab/t06/contract.cjs";
const script = fileURLToPath(new URL("../lab/t07/bridge.py", import.meta.url));
function oracle(input) {
  return JSON.parse(
    execFileSync(
      "python3",
      ["-B", "-E", script, ...(input ? [] : ["catalog"])],
      {
        input: JSON.stringify(input),
        stdio: ["pipe", "pipe", "ignore"],
        env: { PATH: process.env.PATH },
        timeout: 5000,
      },
    ),
  );
}
export const { items, sources, revised } = oracle();
export const edges = [
  ["Formes", "Disques"],
  ["Formes", "Polygones"],
  ["Polygones", "Triangles"],
];
export const titles = [
  "Reconnaître le rectangle",
  "Calculer une aire",
  "Le mot du cours",
  "Classer les formes",
];
export function edition() {
  const e = {
    id: {
      professor: "prof",
      module: "formes",
      course: "atelier",
      source: "fixture",
      revision: 1,
    },
    number: 1,
    version: 3,
    current: 3,
    count: 4,
    date: "12 décembre 2026",
    title: "Le rectangle et les formes",
    revisions: {
      course: 3,
      original: 1,
      term: 1,
      summary: 1,
      sheet: 1,
      image: 1,
      recall: 1,
    },
    items: [],
  };
  for (const [unit, part] of Object.entries(parts))
    for (const kind of ["original", "course"])
      e.items.push({
        kind,
        part,
        title: titles[part - 1],
        revision: e.revisions[kind],
        parents: required(e, kind, part),
        body: [sources[unit]],
      });
  return e;
}
export function enable(s, snap) {
  const c = snap.data;
  if (c.modules.length) {
    const e = edition();
    e.items = e.items.filter(
      (r) =>
        !s.blocked.includes(ref(e, r.kind, r.part)) &&
        !r.parents.some((p) => s.blocked.includes(p)),
    );
    if (!ready(e, "rectangle")) e.items = e.items.filter((r) => r.part !== 2);
    c.books.push(e);
    c.modules.push({
      id: "formes",
      professor: "prof",
      title: "Géométrie bilingue",
      description: "Atelier · 1 séance",
      state: 0,
      group: "Atelier",
      subject: "Géométrie",
      cover: 4,
    });
  }
  return c;
}
export function projection(s, c) {
  const e = geometry(c),
    blocked = new Set(
      s.entries
        .filter(
          (x) =>
            x.value.kind === "practice" && practice(x).cmd.action === "dispute",
        )
        .map((x) => practice(x).cmd.item),
    );
  const w = {
    ports,
    account: c.account,
    epoch: c.epoch,
    edition: e ? ref(e, "course", 1) : "",
    items: {},
    graphics: [],
    edges: [],
    suspended: 0,
    day: new Date().toISOString().slice(0, 10),
  };
  if (!e) return w;
  const canonical = edition();
  for (const r of e.items) check(same(r, get(canonical, r.kind, r.part)));
  if (ready(e, "rectangle")) {
    const { specs, authority } = diagrams.demo();
    w.graphics = specs.map((g) =>
      diagrams.project(JSON.stringify(g), authority),
    );
  }
  if (ready(e, "arbre")) w.edges = edges;
  for (const [id, x] of Object.entries(items)) {
    if (x.family === "FE-02" && !!s.revised !== (id === revised)) continue;
    if (!blocked.has(id) && x.dependencies.every((p) => ready(e, p.unit)))
      w.items[id] = x;
  }
  w.suspended = new Set(
    s.entries
      .filter(
        (x) =>
          x.value.kind === "practice" &&
          !x.value.anchor.startsWith('["T","M",') &&
          !w.items[practice(x).cmd.item],
      )
      .map((x) => practice(x).cmd.attempt),
  ).size;
  return w;
}
export function present(s, snap) {
  const c = enable(s, snap),
    lab = projection(s, c);
  const entries = s.entries.filter((x) =>
    x.value.kind === "practice"
      ? lab.items[practice(x).cmd.item]
      : snap.entries.includes(x) ||
        c.books.some(
          (e) =>
            e.id.course === "atelier" &&
            e.items.some((r) => ref(e, r.kind, r.part) === x.value.anchor),
        ),
  );
  return { data: c, entries, lab };
}
export function accept(s, c, a) {
  const b = bind(a, c),
    q = b.cmd;
  const w = projection(s, c);
  const hit = byAnchor(c, q.item);
  const app = hit && application(hit.e, c);
  if (app) {
    check(hit.e.current === hit.e.version);
    check(
      !s.entries.some(
        (x) =>
          x.value.kind === "practice" &&
          practice(x).cmd.item === q.item &&
          practice(x).cmd.action === "dispute",
      ),
    );
    w.items[q.item] = app;
  }
  check(
    b.epoch === c.epoch &&
      w.items[q.item] &&
      b.day <= w.day &&
      new Date(b.day).toISOString().slice(0, 10) === b.day,
  );
  const prior = attemptRows(s.entries, q.attempt);
  if (
    prior.length !== q.expected ||
    (prior.at(-1)?.cmd.operation ?? null) !== b.previous
  )
    return false;
  check(
    !prior.length ||
      (prior.at(-1).day <= b.day && prior.at(-1).order < b.order),
  );
  const outcome = oracle({
    prior: prior.map((x) => x.cmd),
    cmd: q,
    application: app,
  });
  if (q.action === "correct")
    check(
      same(
        outcome,
        grade(
          w.items[q.item],
          prior.find((x) => x.cmd.action === "submit").cmd.value,
        ),
      ),
    );
  return true;
}
export function authorize(s, c, body) {
  const lab = projection(s, c);
  const { account, epoch, edition, kind, id } = body;
  check(
    account === c.account &&
      epoch === c.epoch &&
      edition === lab.edition &&
      edition &&
      ((kind === "graphic" && lab.graphics.some((g) => g.id === id)) ||
        (kind === "exercise" &&
          typeof id === "string" &&
          Object.hasOwn(lab.items, id)) ||
        (kind === "unit" &&
          Object.hasOwn(parts, id) &&
          ready(geometry(c), id))),
  );
  return { status: "available", epoch };
}
