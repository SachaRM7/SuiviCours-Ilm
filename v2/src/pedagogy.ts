// Deterministic local previews of T07, rechecked by the original Python transition on commit.
import {
  practice,
  type Bound,
  type Exercise,
  type Workshop,
} from "./learning.ts";
import { check, type Entry } from "./corpus.ts";
export function grade(i: Exercise<string>, value: string) {
  const v = value.normalize("NFC").trim();
  if (i.mode === "open") return ["comparison", "not_evaluated"];
  if (i.variants.includes(v)) return ["rule", "correct"];
  if (
    (i.mode === "recognition" && v === "A") ||
    (i.mode === "ordering" && Array.from(v).sort().join("") === "PXY") ||
    (i.mode === "application" && /^(3×2|2×3)=[1-9][0-9]* cm²$/.test(v))
  )
    return ["rule", "incorrect"];
  return ["abstain", "unlisted_or_ambiguous"];
}
export function groups(entries: Entry[], w: Workshop<string>) {
  const map = new Map<string, Bound[]>();
  const events = entries
    .filter((e) => e.value.kind === "practice")
    .map(practice)
    .sort((a, b) => a.order - b.order);
  const blocked = new Set(
    events.filter((x) => x.cmd.action === "dispute").map((x) => x.cmd.item),
  );
  for (const b of events) {
    const q = b.cmd;
    if (!w.items[q.item] || blocked.has(q.item)) continue;
    const list = map.get(q.attempt) ?? [];
    if (
      list.length !== q.expected ||
      (list.at(-1)?.cmd.operation ?? null) !== b.previous
    )
      continue;
    list.push(b);
    map.set(q.attempt, list);
  }
  return map;
}
export function observations(
  map: Map<string, Bound[]>,
  w: Workshop<string>,
  confirmed: Set<string>,
) {
  const events = [...map.values()].flat();
  return [...map.values()]
    .flatMap((list) => {
      const event = (k: string) => list.find((b) => b.cmd.action === k);
      const effort = event("submit") ?? event("read") ?? event("reveal");
      if (!effort) return [];
      const { cmd: q, day } = effort,
        i = w.items[q.item];
      const kind = event("read")
        ? "consultation"
        : event("reveal")
          ? "revealed"
          : i.mode;
      const [method, result] = event("correct")
        ? grade(i, q.value!)
        : [null, null];
      return [
        {
          schema: "ilm.observation/1",
          attempt: q.attempt,
          item: q.item,
          knowledge: i.knowledge,
          kind,
          day,
          method,
          result,
          selfReport: event("self")?.cmd.value ?? null,
          aided: !!event("hint"),
          hard: !!event("difficulty"),
          local: list.some((b) => !confirmed.has(b.cmd.operation)),
          repeat:
            q.action === "submit" &&
            events.some(
              (b) =>
                b.day === day &&
                b.cmd.attempt !== q.attempt &&
                w.items[b.cmd.item].knowledge === i.knowledge &&
                b.order < effort.order &&
                ["hint", "read", "correct", "reveal"].includes(b.cmd.action),
            ),
        },
      ];
    })
    .sort((a, b) => {
      const index = (id: string) =>
        map
          .get(id)!
          .find((b) => ["submit", "read", "reveal"].includes(b.cmd.action))!
          .order;
      return index(a.attempt) - index(b.attempt);
    });
}
export type Observation = ReturnType<typeof observations>[number];
export const complete = (l: Bound[]) =>
  l.some((b) => ["correct", "reveal", "read"].includes(b.cmd.action));
export function plan(
  w: Workshop<string>,
  rows: Observation[],
  waiting: string[] = [],
  capacity = 3,
  gap = 3,
  target = "",
  policy = "rotate",
) {
  check(
    Number.isSafeInteger(capacity) &&
      capacity > 0 &&
      Number.isSafeInteger(gap) &&
      gap > 0 &&
      ["rotate", "priority"].includes(policy),
  );
  const meaningful = (r: Observation) =>
    r.method === "rule" ||
    r.hard ||
    ["different", "partial", "matched"].includes(r.selfReport ?? "");
  const history = rows.filter(meaningful);
  const candidates = Object.entries(w.items)
    .sort((a, b) => a[1].family.localeCompare(b[1].family))
    .flatMap(([item, i]) => {
      const knowledge = i.knowledge;
      if (waiting.includes(item) || (target && knowledge !== target)) return [];
      const last = history.filter((r) => r.item === item).at(-1);
      let intention = "discovery",
        reason = "Aucune évaluation disponible";
      if (!last) {
        if (history.some((r) => r.knowledge === knowledge)) return [];
      } else {
        intention = "reinforce";
        if (last.hard) reason = "Difficulté signalée";
        else if (["different", "partial"].includes(last.selfReport ?? ""))
          reason = "Écart déclaré";
        else if (last.result === "incorrect") reason = "Réponse à reprendre";
        else if (last.aided || last.repeat)
          reason = "Indice ou exposition récente";
        else if (Date.parse(w.day) - Date.parse(last.day) >= gap * 86400000) {
          intention = "consolidate";
          reason = "Dernier essai il y a au moins " + gap + " jours";
        } else return [];
      }
      return [
        { item, knowledge, intention, reason, basis: last?.attempt ?? null },
      ];
    });
  const order = ["reinforce", "consolidate", "discovery"];
  if (policy === "rotate") {
    const active = order.filter((k) =>
      candidates.some((c) => c.intention === k),
    );
    const cursor = active.length ? history.length % active.length : 0;
    order.splice(0, 3, ...active.slice(cursor), ...active.slice(0, cursor));
  }
  const seen = new Set<string>(),
    picks: typeof candidates = [];
  const pools = order.map((k) =>
    candidates
      .filter((c) => c.intention === k)
      .sort((a, b) =>
        policy === "priority"
          ? 0
          : rows.findLastIndex((r) => r.item === a.item) -
            rows.findLastIndex((r) => r.item === b.item),
      ),
  );
  while (pools.some((p) => p.length))
    for (const pool of pools) {
      const x = pool.shift();
      if (x && !seen.has(x.knowledge)) {
        picks.push(x);
        seen.add(x.knowledge);
      }
      if (x && policy === "priority") break;
    }
  return {
    schema: "ilm.plan/1",
    day: w.day,
    status: picks.length
      ? "ready"
      : Object.keys(w.items).length
        ? "no_candidate"
        : "unavailable",
    capacity,
    scope: "local",
    partial: Object.keys(w.items).length < 8,
    gap,
    target: target || null,
    picks: picks.slice(0, capacity),
  };
}
