import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { byAnchor, check, decode, exact, ref, get } from "../src/corpus.ts";
import { order } from "../src/operations.ts";
import { produced } from "../src/delivered.ts";
import { edition, fingerprint } from "./release.mjs";

function python(path, input) {
  return JSON.parse(
    execFileSync(
      "python3",
      ["-B", fileURLToPath(new URL("../lab/" + path, import.meta.url))],
      {
        input: JSON.stringify(input),
        timeout: 5000,
        maxBuffer: 4 * 1024 * 1024,
        stdio: ["pipe", "pipe", "pipe"],
      },
    ),
  );
}
const blank = () => ({
  actual: 0,
  held: 0,
  unknown: 0,
  uncertain: 0,
  overruns: 0,
  effects: 0,
  estimates: 0,
});
export function totals(d, except) {
  const sums = blank();
  for (const j of d.jobs)
    if (j !== except) for (const k in sums) sums[k] += j.cost[k];
  return sums;
}
function audit(d, action, phase, actor = "worker") {
  d.version++;
  const { effects, actual, held, unknown } = totals(d);
  d.audit.push({
    at: new Date().toISOString(),
    version: d.version,
    action,
    phase,
    reason: d.jobs.findLast((j) => j.source === action)?.reason ?? "",
    actor,
    effects,
    actual,
    held,
    unknown,
  });
}
export function init(state, mode) {
  const d = (state.production = {
    mode,
    version: 1,
    jobs: [],
    audit: [],
    receipts: [],
    paused: false,
    token: true,
    subject: true,
    signed: true,
    alerts: false,
    quiet: false,
    notice: 0,
    notified: [],
    cap: 120,
    window: mode !== "manual",
    scans: 0,
    proof: python("sources/proof.py", {}),
  });
  check(d.proof.religiousVerification === false);
  return d;
}
function detect(s, source, revision = 1, via = "dot") {
  const d = s.production;
  check(d.subject && d.token && !d.paused && d.signed && !s.revoked);
  const prior = d.jobs.find(
    (j) => j.source === source && j.revision === revision,
  );
  if (prior) return prior;
  const fault =
    d.mode === "incident" ? (source === "planned" ? "timeout" : "cut") : "";
  const j = {
    source,
    revision,
    via,
    fault,
    epoch: s.epoch,
    phase: "detected",
    cost: blank(),
    pages: 0,
    received: 0,
    reason: "",
    receipt: "",
    completed: false,
  };
  d.jobs.push(j);
  audit(d, source, "detected", via);
  return j;
}
const steps = [
  "detected",
  "receiving",
  "stored",
  "chosen",
  "queued",
  "reserved",
  "uncertain",
  "reconciling",
  "building",
  "done",
  "resume",
  "recheck",
];
function eligible(s, j) {
  const d = s.production;
  return (
    !s.revoked &&
    d.subject &&
    d.signed &&
    !d.paused &&
    j.epoch === s.epoch &&
    steps.includes(j.phase) &&
    (j.receipt === "queued" || d.token)
  );
}
function notify(s) {
  const d = s.production;
  const pending = d.jobs.filter(
    (j) =>
      j.phase === "published" &&
      !d.notified.includes(j.packet.release) &&
      !j.wordRemoved,
  );
  if (
    !s.revoked &&
    d.signed &&
    d.alerts &&
    !d.quiet &&
    d.subject &&
    pending.length &&
    !d.jobs.some((j) => eligible(s, j))
  ) {
    d.notice = pending.length;
    d.notified.push(...pending.map((j) => j.packet.release));
    audit(d, "NO2", "grouped");
  }
}
export function tick(s) {
  const d = s.production;
  if (!d || s.revoked || !d.subject || !d.signed || d.paused) return;
  if (d.window && d.token && d.scans === 0) {
    d.scans++;
    for (const source of ["planned", "extra"]) detect(s, source);
    return;
  }
  const j = d.jobs.find((j) => eligible(s, j));
  if (!j) {
    notify(s);
    return;
  }
  const b = totals(d, j);
  check(!b.overruns);
  const available = d.cap - b.actual - b.held;
  try {
    const { gate, job } = python("chain/step.py", {
      gate: { blob: d.blob, mode: d.mode },
      job: j,
      available,
      account: s.account,
      epoch: s.epoch,
    });
    check(
      job.source === j.source &&
        job.revision === j.revision &&
        job.epoch === s.epoch,
    );
    if (job.phase === "published") {
      const book = edition(job.packet, s.account, s.epoch);
      check(
        book.items.length && job.completed && job.packet.original.item === j.id,
      );
    }
    d.blob = gate;
    Object.assign(j, job);
  } catch {
    j.reason = "contrôle interrompu";
    j.phase = "failed";
  }
  audit(d, j.source, j.phase);
  notify(s);
}
function suspend(s) {
  const d = s.production;
  d.notice = 0;
  s.epoch++;
  for (const j of d.jobs) {
    if (j.phase === "cancelled" || j.phase === "refused") continue;
    if (j.phase !== "protected") j.previous = j.phase;
    j.phase = "protected";
  }
}
function abandon(s, j) {
  if (
    j.phase === "reserved" ||
    (j.phase === "protected" && j.previous === "reserved")
  ) {
    const d = s.production;
    const { gate, job } = python("chain/step.py", {
      gate: { blob: d.blob, mode: d.mode },
      job: { ...j, phase: "release" },
      available: d.cap,
      account: s.account,
      epoch: s.epoch,
    });
    check(job.phase === "cancelled" && !job.cost.held && !job.cost.effects);
    d.blob = gate;
    Object.assign(j, job);
    j.reason = "non-envoi confirmé";
  }
  j.phase = "cancelled";
}
function recheck(s, j) {
  check(j.phase === "protected" && j.previous);
  j.epoch = s.epoch;
  // Evidence of a possible effect never gives permission to resend.
  if (["uncertain", "unknown", "reconciling"].includes(j.previous)) {
    j.phase = "late";
    j.reason = "retour tardif isolé";
  } else if (j.previous === "published") {
    j.phase = "recheck";
    // Rechecking a course does not grant separate vocabulary rights.
  } else if (j.previous === "reserved") {
    abandon(s, j);
  } else j.phase = j.previous;
}
export function operate(s, body) {
  const d = s.production,
    a = order(body),
    { action, option } = a;
  check(
    a.account === s.account &&
      !s.revoked &&
      a.epoch === s.epoch &&
      (d.signed ? action !== "signin" : action === "signin"),
  );
  const prior = d.receipts.find((x) => x.op === a.op);
  const digest = fingerprint(a);
  if (prior) {
    check(prior.digest === digest);
    return { status: "replayed", version: prior.version };
  }
  check(a.version === d.version);
  const j = d.jobs.find((x) => x.source + "-" + x.revision === option);
  const targeted = [
    "review",
    "defer",
    "refuse",
    "cancel",
    "retry",
    "reconcile",
    "recheck",
    "withdrawWord",
    "correct",
  ];
  if (targeted.includes(action)) check(j && d.subject && !d.paused);
  else if (action !== "fallback") check(option === "");
  switch (action) {
    case "pause":
      check(!d.paused);
      d.paused = true;
      break;
    case "resume":
      check(d.paused);
      d.paused = false;
      break;
    case "alerts":
      d.alerts = !d.alerts;
      if (!d.alerts) d.notice = 0;
      break;
    case "quiet":
      d.quiet = !d.quiet;
      break;
    case "signout":
      d.signed = false;
      suspend(s);
      break;
    case "signin":
      d.signed = true;
      s.epoch++;
      break;
    case "token":
      check(d.token);
      d.token = false;
      break;
    case "subject":
      check(d.subject);
      d.subject = false;
      suspend(s);
      break;
    case "restoreSubject":
      check(!d.subject);
      d.subject = true;
      s.epoch++;
      break;
    case "recheck":
      recheck(s, j);
      break;
    case "withdrawWord":
      check(j.phase === "published" && !j.wordRemoved);
      j.wordRemoved = true;
      d.notice = 0;
      s.epoch++;
      for (const x of d.jobs) {
        if (x.phase === "published" && x.epoch === a.epoch) {
          x.epoch = s.epoch;
          x.packet.epoch = s.epoch;
        } else if (
          !["published", "cancelled", "protected", "refused"].includes(x.phase)
        ) {
          x.previous = x.phase;
          x.phase = "protected";
        }
      }
      break;
    case "correct":
      check(
        j.phase === "published" &&
          j.source === "planned" &&
          j.revision === 1 &&
          d.jobs.every((x) => x.revision === 1),
      );
      detect(s, "planned", 2, "revision");
      break;
    case "retry":
      check(["not_sent", "invalid", "ceiling"].includes(j.phase));
      j.phase = "resume";
      j.reason = "";
      break;
    case "reconcile":
      check(j.phase === "unknown");
      j.phase = "reconciling";
      break;
    case "review":
    case "defer":
    case "refuse":
      check(
        d.token &&
          j.epoch === s.epoch &&
          ["decision", "deferred"].includes(j.phase) &&
          j.reason === "ambiguous",
      );
      j.phase = { review: "chosen", defer: "deferred", refuse: "refused" }[
        action
      ];
      break;
    case "cancel":
      check(
        !["published", "cancelled", "protected", "refused"].includes(j.phase),
      );
      abandon(s, j);
      break;
    case "fallback": {
      check(["creation", "collage", "audio", "support"].includes(option));
      detect(s, option === "creation" ? "extra" : "planned", 1, option);
      break;
    }
    default:
      throw Error();
  }
  audit(d, action, j?.phase ?? "accepted", "owner");
  notify(s);
  d.receipts.push({ digest, op: a.op, version: d.version });
  return { status: "accepted", version: d.version };
}
export function publicStatus(s) {
  const d = s.production;
  const live = d.subject && d.signed && !s.revoked;
  const jobs = live
    ? d.jobs.map((j) => {
        const {
          source,
          revision,
          phase,
          reason,
          receipt,
          completed,
          pages,
          size,
          received,
          via,
          cost,
          wordRemoved,
        } = j;
        let example,
          provenance = [];
        if (phase === "published") {
          check(j.epoch === s.epoch);
          const full = edition(j.packet, s.account, s.epoch);
          const active = wordRemoved
            ? edition(j.packet, s.account, s.epoch, [ref(full, "original", 1)])
            : full;
          if (!wordRemoved) {
            const supports = j.packet.snapshot.supports;
            for (const [kind, family] of Object.entries(supports))
              for (const part of family.parts) {
                const { unit, dependencies, contract } = part.provenance;
                provenance.push({
                  unit,
                  contract,
                  digest: part.digest.slice(0, 12),
                  parents: dependencies.map((x) => x.unit + "/" + x.kind),
                });
              }
            if (get(active, "course"))
              example = supports.extension?.parts[0]?.result.body.example;
          }
        }
        const publication =
          phase === "published" && !wordRemoved
            ? j.packet.release.slice(0, 12)
            : "";
        return {
          source,
          revision,
          phase,
          reason,
          receipt,
          completed,
          pages,
          size,
          received,
          via,
          cost,
          wordRemoved,
          publication,
          provenance,
          example,
        };
      })
    : [];
  return {
    schema: "ilm.production/1",
    account: s.account,
    epoch: s.epoch,
    version: d.version,
    signed: d.signed,
    subject: d.subject,
    token: d.token,
    paused: d.paused,
    alerts: d.alerts,
    quiet: d.quiet,
    notice: live ? d.notice : 0,
    cap: d.cap,
    cost: totals(d),
    jobs,
    audit: live ? d.audit.slice(-50) : [],
    mode: d.mode,
    proof: live ? d.proof : null,
    scans: d.scans,
  };
}
export function attach(s, snap) {
  const d = s.production,
    c = snap.data;
  if (!d || s.revoked || !d.subject || !d.signed) return snap;
  const published = d.jobs.filter(
    (j) => j.phase === "published" && j.epoch === s.epoch,
  );
  if (!published.length) return snap;
  c.modules.push({
    id: "M",
    professor: "T",
    title: "Géométrie appliquée",
    group: "Production",
    description: "Mesures · Cours produits localement",
    state: 0,
    subject: "Géométrie",
    cover: 3,
  });
  for (const j of published) {
    let e = edition(j.packet, s.account, s.epoch);
    if (j.wordRemoved)
      e = edition(j.packet, s.account, s.epoch, [ref(e, "original", 1)]);
    e.current = Math.max(
      ...published.filter((x) => x.source === j.source).map((x) => x.revision),
    );
    c.books.push(e);
  }
  decode(c, s.account);
  for (const x of s.entries) {
    const h = byAnchor(c, x.value.anchor);
    if (h && produced(h.e) && !snap.entries.includes(x)) snap.entries.push(x);
  }
  return snap;
}
export function permit(s, c, b) {
  exact(b, "account epoch edition kind id");
  const h = byAnchor(c, b.id);
  check(
    b.account === s.account &&
      b.epoch === s.epoch &&
      h &&
      produced(h.e) &&
      ref(h.e, "course") === b.edition &&
      h.r.kind === b.kind &&
      (b.kind !== "recall" || h.e.version === h.e.current),
  );
  return { status: "available", epoch: s.epoch };
}
