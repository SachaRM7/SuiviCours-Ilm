import { networkCheck } from "./provider.mjs";
import publicKey from "./heritage-public.mjs";
import { tutorRequest, feedbackOf } from "./tutor.mjs";

export const prefix = "feedface-";
export const available = !!publicKey;
const ttl = 86400000;
const encoder = new TextEncoder();
const aad = (r) => [r.account, r.edition, r.seq, r.op].join(":");

// The owner's attempt is immutable. A distinct encrypted journal for each
// request serializes claim/cancellation at seq 1 and a single receipt at seq 2.
export function coaching({
  db,
  key,
  seal,
  open,
  sha,
  read,
  deny,
  reply,
  raw,
  env,
}) {
  const sql = (q, ...args) => db.prepare(q).bind(...args);
  const ledger = (r) =>
    sha("feedback-v1:" + r.account + ":" + r.edition + ":" + r.op);

  async function append(r, seq, data) {
    const row = {
      account: await ledger(r),
      edition: r.edition,
      seq,
      op: (seq === 1 ? "claim-" : "result-") + r.op,
    };
    const body = await seal(
      key,
      aad(row),
      JSON.stringify({ ...data, time: Date.now() }),
    );
    const result = await sql(
      "INSERT OR IGNORE INTO journal(account,edition,seq,op,body) VALUES(?,?,?,?,?)",
      row.account,
      row.edition,
      seq,
      row.op,
      body,
    ).run();
    return result.meta.changes === 1;
  }
  async function status(r) {
    const row = await sql(
      "SELECT * FROM journal WHERE account=? AND edition=? ORDER BY seq DESC LIMIT 1",
      await ledger(r),
      r.edition,
    ).first();
    return row ? JSON.parse(await open(key, aad(row), row.body)) : null;
  }
  async function merge(account, edition, entries) {
    for (const entry of entries) {
      if (entry.event.kind !== "attempt") continue;
      const v = JSON.parse(entry.event.value);
      const direct = v.rating === "processing";
      if (!direct && (v.rating !== "requested" || !entry.op.startsWith(prefix)))
        continue;
      const current = await status({ account, edition, op: entry.op });
      if (current?.feedback)
        Object.assign(v, {
          feedback: current.feedback,
          rating: current.feedback.niveau,
        });
      else if (
        (direct && !current && entry.time < Date.now() - 900000) ||
        (current?.state === "processing" && current.time < Date.now() - 900000)
      )
        v.rating = "unconfirmed";
      else
        v.rating =
          current?.state ??
          (direct ? "processing" : undefined) ??
          (entry.time < Date.now() - ttl ? "expired" : "requested");
      if (direct && v.rating === "unconfirmed") v.interrupted = true;
      entry.event.value = JSON.stringify(v);
    }
    return entries;
  }
  async function lookup(op) {
    if (typeof op !== "string" || !/^feedface-[a-f0-9-]{27}$/.test(op)) return;
    const r = await sql("SELECT * FROM journal WHERE op=? LIMIT 1", op).first();
    if (!r) return;
    const { event, time } = JSON.parse(await open(key, aad(r), r.body));
    if (event.kind !== "attempt") return;
    const v = JSON.parse(event.value);
    if (v.rating !== "requested" || v.consent !== "opus-020") return;
    return { r, time, v };
  }
  async function cancel(account, edition, op) {
    const task = await lookup(op);
    if (!task || task.r.account !== account || task.r.edition !== edition)
      return deny();
    return (await append(task.r, 1, { state: "cancelled" }))
      ? reply({ ok: true })
      : reply({}, 409);
  }
  async function relay(req) {
    const h = req.headers;
    if (
      !available ||
      !env.ILM_ORIGIN ||
      h.has("Origin") ||
      h.has("Sec-Fetch-Site") ||
      req.method !== "POST" ||
      h.get("X-Ilm") !== "2" ||
      h.get("Content-Type") !== "application/json"
    )
      return deny();
    const body = await req.text(),
      proof = h.get("X-Ilm-Proof") ?? "";
    if (body.length > 32000 || !/^[A-Za-z0-9+/]{86}==$/.test(proof))
      return deny();
    const pub = await crypto.subtle.importKey(
      "raw",
      raw(publicKey),
      "Ed25519",
      false,
      ["verify"],
    );
    if (
      !(await crypto.subtle.verify(
        "Ed25519",
        pub,
        raw(proof),
        encoder.encode("ILM-TUTOR-1\n" + env.ILM_ORIGIN + "\n" + body),
      ))
    )
      return deny();
    const a = JSON.parse(body),
      now = Date.now();
    if (
      !Number.isSafeInteger(a.until) ||
      a.until < now ||
      a.until > now + 120000
    )
      return deny();
    if (a.action === "network") return reply(await networkCheck());
    if (a.action === "list") {
      const rows = await db
        .prepare(
          "SELECT j.op FROM journal j WHERE j.op LIKE 'feedface-%' AND NOT EXISTS (SELECT 1 FROM journal c WHERE c.op='claim-'||j.op) ORDER BY j.rowid DESC LIMIT 100",
        )
        .all();
      const pending = [];
      for (const row of rows.results) {
        const task = await lookup(row.op);
        if (task && task.time > now - ttl) pending.push(row.op);
        if (pending.length >= 10) break;
      }
      return reply({ pending });
    }
    const task = await lookup(a.op);
    if (
      !task ||
      typeof a.ticket !== "string" ||
      !/^[a-f0-9]{48}$/.test(a.ticket)
    )
      return deny();
    const { r, time, v } = task;
    const book = await read(r.edition);
    const request = tutorRequest(book, v.index, v.answer);
    if ((await sha(JSON.stringify(request))) !== v.digest) return deny();
    if (a.action === "claim") {
      if (
        time <= Date.now() - ttl ||
        !(await append(r, 1, { state: "processing", ticket: a.ticket }))
      )
        return deny();
      return reply({ request });
    }
    const prior = await status(r);
    if (
      a.action !== "finish" ||
      prior?.state !== "processing" ||
      prior.ticket !== a.ticket ||
      prior.time < now - 900000
    )
      return deny();
    let data = { state: "unconfirmed" };
    if (a.result) {
      try {
        const feedback = feedbackOf(
          a.result,
          book.blocks[book.result.practice[v.index].source - 1].text,
        );
        data = { feedback, usage: a.result.usage };
      } catch {
        data = { state: "review" };
      }
    }
    if (!(await append(r, 2, data))) return deny();
    return reply({ state: data.state ?? "assessed" });
  }
  return { merge, relay, cancel, append };
}
