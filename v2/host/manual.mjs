import publicKey from "./heritage-public.mjs";
import {
  admit,
  contextualize,
  model,
  split,
  size,
  budget,
  prompt,
  fold,
} from "./manual-content.mjs";
const enc = new TextEncoder();
const check = (ok) => {
  if (!ok) throw Error("control");
};
const tokenCount = (n) => Number.isSafeInteger(n) && n >= 0;
// Worker-only. Never forward cookies, user headers or an arbitrary destination.
async function anthropic(secret, route, body) {
  return fetch("https://api.anthropic.com/v1/" + route, {
    method: body ? "POST" : "GET",
    headers: {
      "anthropic-version": "2023-06-01",
      "x-api-key": secret,
      "content-type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
    redirect: "manual", // Workers support manual. Reject redirects via res.ok.
    signal: AbortSignal.timeout(route === "messages" ? 780000 : 35000),
  });
}
async function receive(res) {
  check(
    res.ok && res.headers.get("content-type")?.startsWith("text/event-stream"),
  );
  const stream = res.body.getReader(),
    dec = new TextDecoder();
  let buf = "",
    text = "",
    input,
    output,
    stop,
    started = false,
    ended = false,
    requestId = "",
    seen = 0;
  const process = (line) => {
    if (!line.startsWith("data:")) return;
    const e = JSON.parse(line.slice(5).trim());
    if (e.type === "ping") return;
    check(!ended && e.type !== "error");
    if (e.type === "message_start") {
      check(
        !started &&
          e.message.model === model &&
          e.message.role === "assistant" &&
          e.message.id,
      );
      started = true;
      requestId = e.message.id;
      input = e.message.usage.input_tokens;
      check(
        tokenCount(input) &&
          !e.message.usage.cache_creation_input_tokens &&
          !e.message.usage.cache_read_input_tokens,
      );
    } else if (
      e.type === "content_block_delta" &&
      e.delta.type === "text_delta"
    ) {
      check(started && typeof e.delta.text === "string");
      text += e.delta.text;
    } else if (e.type === "message_delta") {
      stop = e.delta.stop_reason;
      output = e.usage?.output_tokens;
    } else if (e.type === "message_stop") ended = true;
  };
  while (true) {
    const { done, value } = await stream.read();
    if (done) break;
    seen += value.length;
    check(seen < 2400000);
    buf += dec.decode(value, { stream: true });
    const lines = buf.split("\n");
    buf = lines.pop();
    for (const line of lines) process(line);
  }
  if (buf) process(buf);
  check(ended && started && tokenCount(output) && output > 0);
  return { input, output, text, stop, requestId };
}
// A tiny streamed heartbeat lets Safari keep the request open during a long generation.
function progress(work, headers, ctx) {
  let closed = false;
  const stream = new ReadableStream({
    start(controller) {
      const send = (s) => {
        if (!closed) controller.enqueue(enc.encode(s));
      };
      send(" ");
      const timer = setInterval(() => send(" "), 8000);
      const done = work()
        .catch(() => ({ state: "uncertain" }))
        .then((data) => {
          clearInterval(timer);
          send(JSON.stringify(data));
          if (!closed) controller.close();
        });
      ctx?.waitUntil?.(done);
    },
    cancel() {
      closed = true;
    },
  });
  return new Response(stream, {
    headers: {
      ...headers,
      "Content-Type": "application/json",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
export async function manual(
  req,
  env,
  ctx,
  { key, seal, open, sha, reply, deny, headers, documentOf, raw, provider },
) {
  const db = env.DB,
    h = req.headers;
  if (
    env.ILM_CATALOG !== "1" ||
    h.get("X-Ilm") !== "2" ||
    (h.has("Sec-Fetch-Site") && h.get("Sec-Fetch-Site") !== "same-origin")
  )
    return deny();
  const relay = new URL(req.url).pathname === "/api/manual/relay";
  const sql = (q, ...args) => db.prepare(q).bind(...args);
  const root = await documentOf(db, key);
  check(root.version === env.ILM_DIGEST);
  async function modules() {
    const options = [{ id: root.version, name: root.book.title }];
    const row = await db
      .prepare("SELECT digest,body FROM heritage_release WHERE id=1")
      .first();
    if (row) {
      const body = await open(key, "v1/catalog/" + row.digest, row.body);
      check((await sha(body)) === row.digest);
      const m = JSON.parse(body),
        data = new Uint8Array(m.index.size);
      let offset = 0;
      for (const digest of m.index.parts) {
        check(m.packets[digest] === "reader");
        const p = await sql(
          "SELECT kind,body FROM heritage_piece WHERE digest=?",
          digest,
        ).first();
        const part = await open(key, "v1/reader/" + digest, p.body);
        check(p.kind === "reader" && (await sha(part)) === digest);
        const b = raw(part);
        data.set(b, offset);
        offset += b.length;
      }
      const text = new TextDecoder("utf-8", { fatal: true }).decode(data);
      check(offset === data.length && (await sha(text)) === m.index.digest);
      for (const x of JSON.parse(text).modules)
        options.push({ id: x.key, name: x.name, teacher: x.teacher });
    }
    return options;
  }
  const label = async (row) =>
    JSON.parse(await open(key, "manual-label:" + row.grant_id, row.label));
  const byId = (id) =>
    sql(
      "SELECT grant_id,original,state,edition,actual,raw_id,sent,operation,held FROM intake WHERE grant_id=?",
      id,
    ).first();
  const now = Date.now(),
    yesterday = now - 86400000;
  const offered = (row) =>
    row.state === "queued" &&
    row.operation?.startsWith("offer:") &&
    row.sent > yesterday;
  if (!relay && req.method === "GET") {
    const drafts = (
      await db
        .prepare(
          "SELECT grant_id,state,label,actual,operation,sent FROM intake WHERE grant_id LIKE 'paste:%' AND state!='published' ORDER BY created DESC",
        )
        .all()
    ).results;
    return reply({
      modules: await modules(),
      connected: !!(env.ANTHROPIC_API_KEY || (await provider.get())),
      drafts: await Promise.all(
        drafts.map(async (row) => ({
          id: row.grant_id,
          ...(await label(row)),
          state: offered(row) ? "offered" : row.state,
          actual: row.actual,
        })),
      ),
    });
  }
  if (
    req.method !== "POST" ||
    (relay
      ? h.has("Origin") || h.has("Sec-Fetch-Site") || !publicKey
      : h.get("Origin") !== env.ILM_ORIGIN) ||
    h.get("Content-Type") !== "application/json"
  )
    return deny();
  const body = await req.text();
  if (size(body) > 430000) return reply({}, 413);
  let a;
  try {
    a = JSON.parse(body);
  } catch {
    return reply({}, 400);
  }
  if (relay) {
    const proof = h.get("X-Ilm-Proof") ?? "";
    if (
      !/^[A-Za-z0-9+/]{86}==$/.test(proof) ||
      !Number.isSafeInteger(a?.until) ||
      a.until < now ||
      a.until > now + 120000 ||
      !["pickup", "claim", "finish"].includes(a.op)
    )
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
        enc.encode("ILM-PASTE-1\n" + env.ILM_ORIGIN + "\n" + body),
      ))
    )
      return deny();
    if (a.op === "pickup") {
      const pending = await sql(
        "SELECT grant_id FROM intake WHERE grant_id LIKE 'paste:%' AND operation LIKE 'offer:%' AND sent>? AND state='queued'",
        yesterday,
      ).all();
      if (pending.results.length !== 1) return reply({ state: "empty" });
      a.id = pending.results[0].grant_id;
    }
  }
  if (a?.op === "store") {
    if (
      typeof a.raw !== "string" ||
      typeof a.title !== "string" ||
      !a.title.trim() ||
      a.title.length > 140 ||
      size(a.raw) > 199999 ||
      fold(a.raw).length < 20 ||
      a.complete !== true ||
      /[\u0000\p{Cs}]/u.test(a.raw)
    )
      return reply({ state: "invalid" }, 400);
    const module = (await modules()).find((x) => x.id === a.moduleId);
    if (!module) return deny();
    if (fold(a.raw) === fold(root.book.blocks.map((b) => b.text).join("")))
      return reply({ state: "duplicate", edition: root.version });
    const rawId = await sha(env.ILM_KEY + ":raw:" + (await sha(a.raw)));
    const sourceId = await sha(env.ILM_KEY + ":paste:" + fold(a.raw));
    const id = "paste:" + sourceId,
      meta = {
        moduleId: module.id,
        module: module.name,
        title: a.title.trim(),
      };
    const original = await seal(
      key,
      "inbox:" + id,
      JSON.stringify({ ...meta, raw: a.raw }),
    );
    const encrypted = await seal(
      key,
      "manual-label:" + id,
      JSON.stringify(meta),
    );
    const result = await sql(
      "INSERT OR IGNORE INTO intake(grant_id,source_id,raw_id,original,state,created,label) VALUES (?,?,?,?,'queued',?,?)",
      id,
      sourceId,
      rawId,
      original,
      Date.now(),
      encrypted,
    ).run();
    const saved = await sql(
      "SELECT grant_id,state,edition,original FROM intake WHERE source_id=? OR raw_id=?",
      sourceId,
      rawId,
    ).first();
    check(saved);
    if (result.meta.changes !== 1)
      return reply({
        state: "duplicate",
        id: saved.grant_id === id ? id : null,
        edition: saved.edition,
      });
    check(
      saved.grant_id === id &&
        JSON.parse(await open(key, "inbox:" + id, saved.original)).raw ===
          a.raw,
    );
    return reply({ id, state: "queued" });
  }
  if (!/^paste:[a-f0-9]{64}$/.test(a?.id)) return deny();
  const id = a.id,
    row = await byId(id);
  if (!row) return reply({}, 404);
  const source = JSON.parse(await open(key, "inbox:" + id, row.original));
  if (!relay && a.op === "withdraw") {
    await sql(
      "UPDATE intake SET operation=NULL,sent=NULL WHERE grant_id=? AND state='queued' AND operation LIKE 'offer:%'",
      id,
    ).run();
    return reply({ state: (await byId(id)).state });
  }
  if (a.op === "detail")
    return reply({
      id,
      state: offered(row) ? "offered" : row.state,
      edition: row.edition,
      actual: row.actual,
      ...source,
    });
  if (
    (!relay && !["generate", "offer"].includes(a.op)) ||
    a.cap !== 10000000 ||
    a.consent !== true ||
    a.model !== model
  )
    return deny();
  if (!relay && row.state !== "queued")
    return reply({ state: row.state, edition: row.edition });
  if (!relay && a.op === "offer") {
    const changed = await sql(
      "UPDATE intake SET operation=?,sent=? WHERE grant_id=? AND state='queued' AND NOT EXISTS(SELECT 1 FROM intake WHERE state='uncertain' OR (operation LIKE 'offer:%' AND sent>? AND grant_id!=?))",
      "offer:" + crypto.randomUUID(),
      now,
      id,
      yesterday,
      id,
    ).run();
    return reply({ state: changed.meta.changes === 1 ? "offered" : "busy" });
  }
  if (!relay && offered(row)) return reply({ state: "offered" });
  const secret =
    !relay && (env.ANTHROPIC_API_KEY || (await provider.get()) || a.credential);
  if (
    !relay &&
    (typeof secret !== "string" ||
      !/^sk-ant-[a-zA-Z0-9_-]{20,490}$/.test(secret))
  )
    return reply({ state: "key" });
  if (
    (await sha(env.ILM_KEY + ":raw:" + (await sha(source.raw)))) !== row.raw_id
  )
    return deny();
  const blocks = split(source.raw);
  if (blocks.length > 550) return reply({ state: "length" });
  const request = prompt(blocks);
  async function finishResult(r, plan, op, sent) {
    check(
      tokenCount(r.input) &&
        tokenCount(r.output) &&
        r.output > 0 &&
        typeof r.text === "string" &&
        typeof r.requestId === "string",
    );
    const actual = 4 * r.input + 20 * r.output;
    let state = "review",
      edition = null,
      book = null;
    const late = Date.now() - sent > 900000;
    if (late) state = "late";
    if (
      !late &&
      r.stop === "end_turn" &&
      r.input <= plan.input &&
      r.output <= plan.limit &&
      actual <= plan.held &&
      env.ILM_LOCK !== "1"
    ) {
      try {
        const admitted = await admit(
          source,
          blocks,
          contextualize(JSON.parse(r.text), blocks),
          sha,
        );
        const text = JSON.stringify(admitted);
        check(size(text) < 1050000);
        const version = await sha(text);
        book = await seal(key, "book:" + version, text);
        edition = version;
        state = "published";
      } catch {
        state = "review";
      }
    }
    const evidence = await seal(
      key,
      "receipt:" + id,
      JSON.stringify({ ...r, plan, model }),
    );
    const title = edition
      ? await seal(
          key,
          "label:" + edition,
          source.module + " · " + source.title,
        )
      : null;
    const finish = await sql(
      "UPDATE intake SET state=?,actual=?,held=0,evidence=?,edition=?,body=?,label=COALESCE(?,label) WHERE grant_id=? AND raw_id=? AND operation=? AND state='uncertain'",
      state,
      actual,
      evidence,
      edition,
      book,
      title,
      id,
      row.raw_id,
      op,
    ).run();
    check(finish.meta.changes === 1);
    return { state, edition, actual };
  }
  if (relay) {
    if (a.op === "finish") {
      // Recheck the sealed response only. No replacement content or second charge.
      if (
        row.state === "review" &&
        row.operation === a.ticket &&
        row.operation?.startsWith("relay:") &&
        a.recheck === true
      ) {
        const saved = await sql(
          "SELECT evidence FROM intake WHERE grant_id=?",
          id,
        ).first();
        const r = JSON.parse(await open(key, "receipt:" + id, saved.evidence));
        check(
          r.model === model &&
            r.stop === "end_turn" &&
            r.input <= r.plan.input &&
            r.output <= r.plan.limit &&
            row.actual === 4 * r.input + 20 * r.output &&
            row.actual <= r.plan.held &&
            r.plan.held <= 5000000,
        );
        const admitted = await admit(
          source,
          blocks,
          contextualize(JSON.parse(r.text), blocks),
          sha,
        );
        const text = JSON.stringify(admitted);
        check(size(text) < 1050000);
        const edition = await sha(text);
        const result = await sql(
          "UPDATE intake SET state='published',edition=?,body=?,label=? WHERE grant_id=? AND raw_id=? AND operation=? AND state='review' AND evidence=?",
          edition,
          await seal(key, "book:" + edition, text),
          await seal(
            key,
            "label:" + edition,
            source.module + " · " + source.title,
          ),
          id,
          row.raw_id,
          row.operation,
          saved.evidence,
        ).run();
        check(result.meta.changes === 1);
        return reply({
          state: "published",
          edition,
          actual: row.actual,
          withheld: admitted.withheld,
        });
      }
      if (
        row.state !== "uncertain" ||
        row.operation !== a.ticket ||
        !row.operation?.startsWith("relay:")
      )
        return deny();
      const plan = budget(request, a.count);
      check(plan && plan.held === row.held && a.result.model === model);
      return reply(await finishResult(a.result, plan, row.operation, row.sent));
    }
    if (!offered(row)) return deny();
    if (a.op === "pickup")
      return reply({ state: "offered", id, ticket: row.operation, request });
    if (row.operation !== a.ticket) return deny();
  }
  let plan;
  if (relay) {
    plan = budget(request, a.count);
    if (!plan) return reply({ state: "length" });
  } else
    try {
      const info = await anthropic(secret, "models/" + model);
      if (!info.ok)
        return reply({
          state: [401, 403].includes(info.status) ? "key" : "unavailable",
        });
      const m = await info.json();
      if (m.id !== model || !m.capabilities?.structured_outputs?.supported)
        return reply({ state: "unavailable" });
      const count = await anthropic(secret, "messages/count_tokens", request);
      if (!count.ok) return reply({ state: "count" });
      plan = budget(request, (await count.json()).input_tokens);
      if (
        !plan ||
        !(m.max_tokens >= plan.limit && m.max_input_tokens >= plan.input)
      )
        return reply({ state: "length" });
    } catch {
      return reply({ state: "unavailable" });
    }
  const op = (relay ? "relay:" : "direct:") + crypto.randomUUID(),
    sent = Date.now();
  const mark = await sql(
    "UPDATE intake SET state='uncertain',operation=?,held=?,sent=?,estimate=? WHERE grant_id=? AND raw_id=? AND operation IS ? AND state='queued' AND NOT EXISTS(SELECT 1 FROM intake WHERE state='uncertain')",
    op,
    plan.held,
    sent,
    plan.held,
    id,
    row.raw_id,
    row.operation ?? null,
  ).run();
  if (mark.meta.changes !== 1) return reply({ state: "busy" });
  if (relay)
    return reply({
      state: "once",
      ticket: op,
      limit: plan.limit,
      held: plan.held,
    });
  return progress(
    async () => {
      const current = await byId(id);
      check(
        current.state === "uncertain" &&
          current.raw_id === row.raw_id &&
          env.ILM_LOCK !== "1",
      );
      const res = await anthropic(secret, "messages", {
        ...request,
        max_tokens: plan.limit,
        stream: true,
      });
      if ([400, 401, 403, 404, 413, 429].includes(res.status)) {
        const reset = await sql(
          "UPDATE intake SET state='queued',held=0,operation=NULL,sent=NULL,estimate=NULL WHERE grant_id=? AND operation=? AND state='uncertain'",
          id,
          op,
        ).run();
        check(reset.meta.changes === 1);
        return { state: [401, 403].includes(res.status) ? "key" : "rejected" };
      }
      const r = await receive(res);
      return finishResult(r, plan, op, sent);
    },
    headers,
    ctx,
  );
}
