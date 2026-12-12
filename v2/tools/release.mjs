import { createHash } from "node:crypto";
import { isDeepStrictEqual as same } from "node:util";
import { check, exact, required, ref, kinds } from "../src/corpus.ts";
import { encode } from "../src/learning.ts";
import index from "../lab/chain/fixtures/manifest.json" with { type: "json" };
const hash = (text) => createHash("sha256").update(text).digest("hex");
export const fingerprint = (x) => hash(encode(x));
const mapping = { word: 1, area: 2, report: 3 };
const parents = {
  correction: null,
  course: "correction",
  knowledge: "course",
  summary: "knowledge",
  sheet: "knowledge",
  vocabulary: "knowledge",
  exercise: "knowledge",
  extension: "knowledge",
  graphic: "knowledge",
};
const intent = {
  correction: "faithful",
  course: "structure",
  knowledge: "identify",
  summary: "overview",
  sheet: "recall",
  vocabulary: "bilingual",
  exercise: "practice",
  extension: "illustrate",
  graphic: "relation",
};
// Rebuild each signed request, including the immutable grandparent and ordered edges.
// Product IDs and versions are local to the job namespace, never global keys.
export function unpackRelease(packet, account, epoch) {
  exact(packet, "account epoch meta original snapshot release");
  const { meta, original: o, snapshot: s, release } = packet;
  exact(o, "session revision item text hash resource owner");
  const short = o.resource === "planned",
    revision = o.revision;
  check(short || o.resource === "extra");
  check(
    packet.account === account &&
      packet.epoch === epoch &&
      o.owner === "worker" &&
      [1, 2].includes(revision) &&
      (short || revision === 1),
  );
  const expected =
    revision === 2
      ? "98619886465d828b835f0480986a8374490f70a60c55efabbc5732d492b04609"
      : index[o.resource].hash;
  check(
    o.hash === expected &&
      hash(o.text) === expected &&
      o.session === (short ? "M1" : "M3") &&
      same(meta, {
        event: short ? "E1" : "E2",
        module: "M",
        number: short ? 1 : 3,
        teacher: "T",
      }),
  );
  exact(
    s,
    "latest_revision source_coverage source_sha256 course item excluded_transport_lines states unresolved supports",
  );
  check(
    s.item === o.item &&
      s.course === o.session &&
      s.source_sha256 === o.hash &&
      s.latest_revision === 1 &&
      s.source_coverage === "partial" &&
      same(s.unresolved, ["gap"]) &&
      s.excluded_transport_lines === (short ? 0 : 1024) &&
      release === fingerprint(s),
  );
  const lines = o.text.split("\n"),
    segments = {},
    products = {},
    ids = new Set();
  for (const [u, i] of Object.entries({
    area: 0,
    word: lines.length - 3,
    report: lines.length - 2,
    gap: lines.length - 1,
  })) {
    const start =
      Array.from(lines.slice(0, i).join("\n")).length + Number(i > 0);
    segments[u] = {
      line: i,
      span: [start, start + Array.from(lines[i]).length],
      text: lines[i],
    };
  }
  for (const [k, f] of Object.entries(s.supports)) {
    check(Object.hasOwn(parents, k));
    for (const x of f.parts) {
      exact(x, "version attempt digest provenance result");
      const u = x.provenance.unit,
        key = u + "/" + k;
      check(
        Object.hasOwn(mapping, u) &&
          !products[key] &&
          !ids.has(x.attempt) &&
          Number.isSafeInteger(x.attempt) &&
          x.attempt > 0 &&
          x.version === 1 &&
          s.states[k][u] === "available",
      );
      check(
        u === "area"
          ? k !== "vocabulary"
          : u === "report"
            ? ["course", "correction"].includes(k)
            : [
                "course",
                "correction",
                "knowledge",
                "sheet",
                "vocabulary",
              ].includes(k),
      );
      products[key] = x;
      ids.add(x.attempt);
    }
  }
  for (const [key, x] of Object.entries(products)) {
    const [u, k] = key.split("/"),
      seg = segments[u],
      r = x.result;
    if (k === "graphic")
      check(
        same(r.body, {
          format: "relation",
          nodes: ["longueur", "largeur", "aire"],
          operation: "multiply",
          visible_condition:
            "Convertir les deux longueurs dans la même unité avant le calcul.",
          visible_result_unit: "unités carrées",
          label_ar: "مُسْتَطِيل",
          alt: "Aire du rectangle = longueur × largeur, après conversion dans la même unité de longueur. Résultat en unités carrées.",
        }),
      );
    if (k === "exercise")
      check(
        r.body.answer === "6 cm²" &&
          r.body.feedback === products["area/course"].result.body.body &&
          r.body.family === "application",
      );
    if (u === "area" && k === "course")
      check(
        r.body.body.includes(
          "seulement après avoir exprimé les deux dans la même unité de longueur.",
        ) && r.body.body.endsWith("unités carrées."),
      );
    const links = parents[k] ? [[u, parents[k]]] : [];
    if (k === "graphic") links.push(["word", "vocabulary"]);
    const dependencies = links.map(([unit, kind]) => {
      const t = products[unit + "/" + kind];
      check(t);
      return {
        unit,
        kind,
        id: t.attempt,
        version: t.version,
        digest: t.digest,
      };
    });
    const provenance = {
      unit: u,
      kind: k,
      session: o.session,
      source: o.hash,
      source_revision: revision,
      unit_revision: 1,
      draft: 0,
      span: seg.span,
      intent: intent[k],
      contract: k + "/v1",
      prompt: "fixture/" + k + "/v1",
      provider: "Claude API (simulated)",
      model: "fixture-only",
      dependencies,
    };
    check(same(provenance, x.provenance));
    const deps = dependencies.map((d) => ({
      ...d,
      body: products[d.unit + "/" + d.kind].result.body,
    }));
    const signature = fingerprint({
      ...provenance,
      dependencies: deps,
      parent_body: deps[0]?.body ?? null,
      excerpt: seg.text,
    });
    exact(r, "origin source_status contract input body");
    check(
      r.input === signature &&
        r.contract === provenance.contract &&
        fingerprint(r) === x.digest &&
        r.source_status ===
          (u === "report" ? "reported_unverified" : "teaching") &&
        r.origin ===
          ({
            exercise: "ai_application",
            extension: "ai_example",
            course: "teacher_edited",
            correction: "teacher_edited",
          }[k] ?? "derived_from_teaching"),
    );
  }
  return { products, segments };
}
export function edition(packet, account, epoch, blocked = []) {
  const { products, segments } = unpackRelease(packet, account, epoch);
  const o = packet.original;
  const e = {
    id: {
      professor: "T",
      module: "M",
      course: o.session,
      source: o.resource,
      revision: o.revision,
    },
    version: o.revision,
    current: o.revision,
    number: packet.meta.number,
    count: 4,
    title:
      o.session === "M1" ? "Mesurer un rectangle" : "Une aire, deux langues",
    date: "12 décembre 2026",
    revisions: Object.fromEntries(
      kinds.map((k) => [
        k,
        ["course", "original"].includes(k) ? o.revision : 1,
      ]),
    ),
    items: [],
  };
  const body = (k) => products[k]?.result.body;
  function add(kind, part, title, ...content) {
    const deps = required(e, kind, part);
    if (
      !blocked.includes(ref(e, kind, part)) &&
      deps.every((a) => e.items.some((r) => a === ref(e, r.kind, r.part)))
    )
      e.items.push({
        kind,
        part,
        title,
        body: content,
        revision: e.revisions[kind],
        parents: deps,
      });
  }
  for (const [unit, part] of Object.entries(mapping)) {
    const course = body(unit + "/course");
    if (!course) continue;
    add("original", part, course.title, segments[unit].text);
    add("course", part, course.title, course.body);
  }
  const voc = body("word/vocabulary"),
    summary = body("area/summary"),
    sheet = body("area/sheet"),
    q = body("area/exercise"),
    g = body("area/graphic");
  if (voc) add("term", 2, voc.ar, voc.fr, "mustaṭīl · " + voc.occurrence);
  if (summary) add("summary", 2, "Calcul de l’aire", summary.abstract);
  const word = body("word/sheet");
  if (word) add("sheet", 1, word.cue, word.recall);
  if (sheet) add("sheet", 2, sheet.cue, sheet.recall);
  if (q) add("recall", 2, q.question, q.answer, q.criteria.join(" · "));
  if (g)
    add(
      "image",
      2,
      "Des dimensions à l’aire",
      g.nodes.slice(0, 2).join(" et ") + " · " + g.label_ar,
      g.visible_condition,
      g.alt,
    );
  return e;
}
