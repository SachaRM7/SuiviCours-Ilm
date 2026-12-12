import { operational, opsPorts } from "./operations.ts";
import {
  ports,
  compatible,
  verify,
  practice,
  type Workshop,
} from "./learning.ts";
import { scenarios } from "./scenarios";
import {
  byAnchor,
  check,
  exact,
  decode,
  subset,
  validChange,
  token,
  ref,
  type Change,
  type Projection,
  type Entry,
  type Mark,
} from "./corpus.ts";
export type Model = {
  data: Projection;
  lab: Workshop;
  entries: Entry[];
  revoked: boolean;
  offline: boolean;
};
type Disk = {
  pins: string[];
  auto: boolean;
  cache?: Model;
  account: string;
  epoch: number;
};
type Pending = {
  a: Change;
  status: "pending" | "conflict" | "refused" | "held";
};
const prefix = "ilm.b.";
const requested = new URLSearchParams(location.search).get("case") ?? "normal";
export const scenario = Object.hasOwn(scenarios, requested)
  ? requested
  : "normal";
const name = prefix + scenario;
export const forced = () => localStorage.getItem(name + ".offline") === "1";
export const offline = () => forced() || !navigator.onLine;
export const storageKey = (c: Projection) => name + "." + c.account;
export function disk(): Disk | undefined {
  const raw = localStorage.getItem(name);
  if (raw) return JSON.parse(raw);
}
const write = (k: string, v: unknown) =>
  localStorage.setItem(k, JSON.stringify(v));
export async function call(type: string, body: unknown = null) {
  check(!offline());
  const r = await fetch("/local", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type,
      body,
      scenario,
      ports: operational(scenario) ? opsPorts : ports,
    }),
    redirect: "error",
    cache: "no-store",
  });
  check(r.ok);
  return r.json();
}
export function unpack(raw: unknown, offlineMode = false): Model {
  exact(raw, "data entries revoked lab");
  const m = raw as Model;
  const data = decode(m.data, m.data.account);
  check(
    Array.isArray(m.entries) &&
      typeof m.revoked === "boolean" &&
      (!m.revoked || (!data.books.length && !data.modules.length)),
  );
  const ids = new Set<string>();
  for (const item of m.entries) {
    exact(item, "id rev op parent value removed");
    check(!ids.has(item.id) && Number.isSafeInteger(item.rev) && item.rev > 0);
    ids.add(item.id);
    validChange(
      {
        schema: "ilm.command/1",
        account: data.account,
        epoch: data.epoch,
        op: item.op,
        parent: item.parent,
        id: item.id,
        base: item.rev - 1,
        remove: item.removed,
        value: item.value,
      },
      data,
    );
  }
  return { ...m, offline: offlineMode };
}
export function pin(m: Model, pins: string[], auto = false) {
  const c = m.data;
  check(!m.offline && c.expires > Date.now());
  const chosen = [...new Set(pins.filter((id) => byAnchor(c, id)))];
  if (auto)
    for (const e of c.books.filter(
      (x) => x.number === 4 && x.version === x.current,
    ))
      for (const r of e.items)
        if (r.kind === "recall") chosen.push(ref(e, r.kind));
  for (const id of chosen.slice()) {
    const hit = byAnchor(c, id);
    if (hit?.e.id.course === "atelier" && hit.r.part === 2)
      chosen.push(ref(hit.e, "course", 1));
  }
  const data = subset(c, chosen);
  const lab = compatible(data, m.lab);
  const entries = m.entries.filter(
    (e) =>
      byAnchor(data, e.value.anchor) &&
      (e.value.kind !== "practice" ||
        lab.items[practice(e).cmd.item] ||
        byAnchor(data, e.value.anchor)?.e.id.professor === "T"),
  );
  write(name, {
    pins: [...new Set(pins.filter((id) => byAnchor(c, id)))],
    auto,
    account: c.account,
    epoch: c.epoch,
    cache: { data, lab, entries, revoked: m.revoked },
  });
}
export function cache() {
  const d = disk();
  check(d?.cache);
  const m = unpack(d.cache, true);
  check(m.data.account === d.account && m.data.epoch === d.epoch);
  return m;
}
export async function load(type = "read", body: unknown = null) {
  if (offline()) {
    const m = cache();
    await verify(m.data, m.lab);
    return m;
  }
  const m = unpack(await call(type, body));
  await verify(m.data, m.lab);
  const d = disk();
  const same = m.data.account === d?.account;
  if (same) check(m.data.epoch >= d.epoch);
  // Invalidate before doing any potentially quota-limited writes.
  if (d && (!same || d.epoch !== m.data.epoch)) localStorage.removeItem(name);
  const qualified =
    same && (!operational(scenario) || d.epoch === m.data.epoch);
  pin(m, qualified ? d.pins : [], qualified && d.auto && !m.revoked);
  return m;
}
const queueKey = (a: Change) => name + "." + a.account + ".op." + a.op;
export function queue(c: Projection) {
  return Object.keys(localStorage)
    .filter((k) => k.startsWith(storageKey(c) + ".op."))
    .map((k) => {
      try {
        const p = JSON.parse(localStorage.getItem(k)!) as Pending;
        exact(p, "status a");
        check(["pending", "conflict", "refused"].includes(p.status));
        check(p.a.account === c.account && queueKey(p.a) === k);
        validChange(p.a, c);
        return p;
      } catch {
        return { status: "held" as const, a: undefined };
      }
    })
    .sort((a, b) => (a.a?.base ?? 0) - (b.a?.base ?? 0));
}
export function visible(m: Model) {
  const out = new Map(m.entries.map((e) => [e.id, e]));
  for (const row of queue(m.data)) {
    const a = row.a;
    if (!a || row.status !== "pending") continue;
    if (
      (out.get(a.id)?.rev ?? 0) === a.base &&
      (out.get(a.id)?.op ?? null) === a.parent
    )
      out.set(a.id, {
        id: a.id,
        op: a.op,
        parent: a.parent,
        rev: a.base + 1,
        value: a.value,
        removed: a.remove,
      });
  }
  return [...out.values()].filter((e) => !e.removed);
}
export function enqueue(
  m: Model,
  value: Mark,
  entry?: Entry,
  remove = false,
  id = crypto.randomUUID() as string,
  op = crypto.randomUUID() as string,
) {
  const c = m.data,
    d = disk();
  check(
    c.expires > Date.now() && d?.account === c.account && d.epoch === c.epoch,
  );
  const a = validChange(
    {
      schema: "ilm.command/1",
      op,
      id: entry?.id ?? id,
      base: entry?.rev ?? 0,
      parent: entry?.op ?? null,
      remove,
      value,
      account: c.account,
      epoch: c.epoch,
    },
    c,
  );
  write(queueKey(a), { status: "pending", a });
  return a;
}
function order(a: Change) {
  return a.value.kind === "practice" ? JSON.parse(a.value.text).order : 0;
}
export async function sync(m: Model) {
  const batch = queue(m.data)
    .filter((p) => p.a && p.status === "pending")
    .map((p) => p.a!)
    .sort((a, b) => a.base - b.base || order(a) - order(b));
  const done: Change[] = [];
  for (const a of batch) {
    const r = await call("command", a);
    exact(
      r,
      ["confirmed", "replayed"].includes(r.status) ? "status rev" : "status",
    );
    if (["confirmed", "replayed"].includes(r.status) && r.rev === a.base + 1)
      done.push(a);
    else if (["refused", "conflict"].includes(r.status))
      write(queueKey(a), { status: r.status, a });
    else throw Error();
  }
  const next = await load();
  check(next.data.account === m.data.account);
  for (const a of done)
    if (
      a.value.kind === "practice" ||
      next.entries.some((e) => e.id === a.id && e.rev >= a.base + 1)
    )
      localStorage.removeItem(queueKey(a));
  return next;
}
export function keepBoth(m: Model, a: Change) {
  check(!["attempt", "practice"].includes(a.value.kind) && !a.remove);
  enqueue(m, a.value, undefined, false, "copy-" + a.op);
  localStorage.removeItem(queueKey(a));
}
export function setMode(value: boolean) {
  localStorage.setItem(name + ".offline", value ? "1" : "0");
}
export function current(c: Projection) {
  const d = disk();
  return (
    d?.epoch === c.epoch && d.account === c.account && c.expires > Date.now()
  );
}
export function draftKey(c: Projection, anchor: string) {
  check(token(c.account) && byAnchor(c, anchor));
  return storageKey(c) + ".draft." + c.epoch + "." + anchor;
}
