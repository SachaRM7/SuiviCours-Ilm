// Stateless Sites MCP. The owner can inspect or stop the next intake but cannot
// impersonate the scoped, signed Cloud runner or submit a generated document.
const enc = new TextEncoder();
const hash = /^[a-f0-9]{64}$/;
function need(ok) {
  if (!ok) throw Error("refused");
}
const field = (type) => ({ type });
const actions = {
  status: {},
  checkpoint: {},
  pause: {},
  ingest: {
    source: field("string"),
    when: field("integer"),
    title: field("string"),
    sha: field("string"),
    raw: field("string"),
    bytes: field("integer"),
    pages: field("integer"),
    kind: field("string"),
  },
  claim: {
    sha: field("string"),
    op: field("string"),
    tokens: field("integer"),
  },
  finish: {
    sha: field("string"),
    op: field("string"),
    receipt: field("object"),
    book: field("object"),
  },
};
const fold = (s) =>
  s
    .normalize("NFKD")
    .replace(/[ʿʾ]/gu, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
const schema = (name) => ({
  name: "ilm_" + name,
  description: {
    checkpoint: "Contrôler le point de restauration",
    status: "État du prochain import et réserve en micro-unités",
    pause: "Suspendre définitivement cette autorisation",
    ingest: "Conserver le verbatim",
    claim: "Réserver un envoi unique",
    finish: "Déposer un résultat contrôlé",
  }[name],
  inputSchema: {
    type: "object",
    properties: actions[name],
    required: Object.keys(actions[name]),
    additionalProperties: false,
  },
});
async function signature(req, env, body) {
  const stamp = req.headers.get("X-Ilm-Time");
  need(/^\d{13}$/.test(stamp) && Math.abs(Date.now() - Number(stamp)) < 60000);
  const decode = (s) => Uint8Array.from(atob(s), (x) => x.charCodeAt(0));
  const key = await crypto.subtle.importKey(
    "raw",
    decode(env.ILM_RUNNER),
    "Ed25519",
    false,
    ["verify"],
  );
  need(
    await crypto.subtle.verify(
      "Ed25519",
      key,
      decode(req.headers.get("X-Ilm-Signature")),
      enc.encode(
        [req.url, JSON.parse(env.ILM_NEXT).grant, stamp, body].join("\n"),
      ),
    ),
  );
}
export async function mcp(req, env, owner, io) {
  const { reply, deny } = io;
  const runner = new URL(req.url).pathname === "/task";
  if (
    req.method !== "POST" ||
    req.headers.has("origin") ||
    !env.ILM_ORIGIN ||
    !env.ILM_DIGEST ||
    !req.headers.get("content-type")?.startsWith("application/json") ||
    (runner
      ? req.headers.has("oai-authenticated-user-id") ||
        req.headers.has("oai-authenticated-user-email")
      : !owner)
  )
    return deny();
  let id = null;
  try {
    const body = await req.text();
    need(body.length <= 1300000);
    if (runner) await signature(req, env, body);
    const m = JSON.parse(body);
    need(
      m.jsonrpc === "2.0" &&
        (Number.isSafeInteger(m.id) ||
          (typeof m.id === "string" && m.id.length < 64)),
    );
    id = m.id;
    const answer = (result) => reply({ jsonrpc: "2.0", id, result });
    const names = runner
      ? ["status", "checkpoint", "ingest", "claim", "finish"]
      : ["status", "pause"];
    if (m.method === "server/discover")
      return answer({
        supportedVersions: ["2026-07-28"],
        capabilities: { tools: {} },
        serverInfo: { name: "ilm", version: "1" },
      });
    if (m.method === "tools/list") return answer({ tools: names.map(schema) });
    need(m.method === "tools/call");
    const name = names.find((n) => "ilm_" + n === m.params.name);
    const a = m.params.arguments ?? {};
    need(name && Object.keys(a).length === Object.keys(actions[name]).length);
    for (const [k, { type }] of Object.entries(actions[name]))
      need(
        type === "integer"
          ? Number.isSafeInteger(a[k])
          : typeof a[k] === type && a[k] !== null,
      );
    const data = await action(env, io, name, a);
    return answer({ content: [{ type: "text", text: JSON.stringify(data) }] });
  } catch {
    return id === null
      ? deny()
      : reply({
          jsonrpc: "2.0",
          id,
          result: {
            isError: true,
            content: [
              { type: "text", text: "Opération refusée ou à vérifier" },
            ],
          },
        });
  }
}
async function action(env, io, name, a) {
  const { sha, seal, open, key, first } = io,
    db = env.DB;
  if ((!env.ILM_NEXT || env.ILM_CATALOG !== "1") && name === "status")
    return { state: "disabled" };
  const p = JSON.parse(env.ILM_NEXT);
  need(
    hash.test(p.grant) &&
      p.parent === env.ILM_DIGEST &&
      p.cap === 1200000 &&
      Number.isSafeInteger(p.start) &&
      Number.isSafeInteger(p.end) &&
      p.start < p.end &&
      p.end - p.start <= 86400000 &&
      typeof p.module === "string" &&
      fold(p.module).length >= 4,
  );
  const g = p.grant;
  const query = (sql, ...args) => db.prepare(sql).bind(...args);
  const active = "NOT EXISTS(SELECT 1 FROM suspended WHERE grant_id=?)";
  if (name === "pause")
    await query("INSERT OR IGNORE INTO suspended VALUES(?)", g).run();
  const row = await query(
    "SELECT grant_id,source_id,raw_id,state,held,sent,operation,estimate,actual FROM intake WHERE grant_id=?",
    g,
  ).first();
  const stopped = !!(await query(
    "SELECT 1 FROM suspended WHERE grant_id=?",
    g,
  ).first());
  async function checkpoint() {
    // One immutable, consistent copy before admission. A failed CHECK aborts
    // the whole D1 batch. No content or journal entries leave the database.
    const tables = ["library", "journal", "recovery"];
    const copies = tables.map((t) =>
      db.prepare(
        "INSERT OR IGNORE INTO before_next_" + t + " SELECT * FROM " + t,
      ),
    );
    const tests = tables.map(
      (t) =>
        "NOT EXISTS(SELECT * FROM " +
        t +
        " EXCEPT SELECT * FROM before_next_" +
        t +
        ")",
    );
    await db.batch([
      ...copies,
      query(
        "INSERT INTO checked_copy SELECT ?, (" +
          tests.join(" AND ") +
          ") WHERE true ON CONFLICT(grant_id) DO UPDATE SET valid=excluded.valid",
        g,
      ),
    ]);
  }
  if (name === "checkpoint") {
    need(!row && !stopped && Date.now() <= p.end + 86400000);
    const root = await first(db, key);
    need(
      root?.version === p.parent &&
        (await sha(root.book.blocks.map((b) => b.text).join(""))) ===
          root.book.sha,
    );
    await checkpoint();
    const { results } = await query(
      "SELECT * FROM before_next_journal WHERE edition=? ORDER BY account,seq",
      p.parent,
    ).all();
    const counters = new Map();
    for (const entry of results) {
      const { account, edition, seq, op, body } = entry;
      need((counters.get(account) ?? 0) + 1 === seq);
      counters.set(account, seq);
      const event = JSON.parse(
        await open(key, [account, edition, seq, op].join(":"), body),
      );
      need(event.event);
    }
    const test = await db
      .prepare(
        "SELECT COUNT(*) AS n FROM (SELECT * FROM before_next_journal EXCEPT SELECT * FROM before_next_recovery)",
      )
      .first();
    need(!test.n);
    return { state: "checked" };
  }
  const now = Date.now(),
    valid = now >= p.end && now < p.end + 86400000;
  if (name === "status" || name === "pause")
    return {
      state: row?.state ?? (now < p.end ? "scheduled" : "waiting"),
      stopped: stopped || now >= p.end + 86400000,
      held: row?.held ?? 0,
      estimate: row?.estimate ?? null,
      actual: row?.actual ?? null,
    };
  need(!stopped && valid && env.ILM_CATALOG === "1" && hash.test(a.sha));
  const root = await first(db, key);
  need(root?.version === p.parent && a.sha !== root.book.sha);
  const rawId = await sha(env.ILM_KEY + ":raw:" + a.sha);
  if (name === "ingest") {
    need(
      a.kind === "granola.verbatim" &&
        a.pages > 0 &&
        a.pages <= 64 &&
        a.bytes === enc.encode(a.raw).length &&
        a.bytes > 0 &&
        a.bytes < 200000 &&
        (await sha(a.raw)) === a.sha &&
        a.raw.trim() &&
        !a.raw.includes("\0") &&
        a.when >= p.start &&
        a.when <= p.end &&
        a.when <= now &&
        /^[\w-]{4,150}$/.test(a.source) &&
        a.title.length <= 300 &&
        [p.module, ...(p.aliases ?? [])].some(
          (label) =>
            fold(label).length >= 4 && fold(a.title).includes(fold(label)),
        ),
    );
    const source = await sha(env.ILM_KEY + ":granola:" + a.source);
    need(fold(root.book.blocks.map((b) => b.text).join("")) !== fold(a.raw));
    if (!row) await checkpoint();
    const original = await seal(key, "inbox:" + g, JSON.stringify(a));
    await query(
      "INSERT OR IGNORE INTO intake(grant_id,source_id,raw_id,original,state,created) SELECT ?,?,?,?,'queued',? WHERE " +
        active,
      g,
      source,
      rawId,
      original,
      now,
      g,
    ).run();
    const saved = await query(
      "SELECT state,original FROM intake WHERE grant_id=? AND source_id=? AND raw_id=?",
      g,
      source,
      rawId,
    ).first();
    need(
      saved &&
        JSON.parse(await open(key, "inbox:" + g, saved.original)).raw === a.raw,
    );
    return { state: saved.state, verified: true };
  }
  need(row?.raw_id === rawId && hash.test(a.op));
  if (name === "claim") {
    need(await query("SELECT 1 FROM checked_copy WHERE grant_id=?", g).first());
    need(a.tokens > 0 && a.tokens <= 80000 && row.state === "queued");
    const changed = await query(
      "UPDATE intake SET state='uncertain',held=?,sent=?,operation=?,estimate=? WHERE grant_id=? AND state='queued' AND " +
        active,
      p.cap,
      now,
      a.op,
      Math.ceil(a.tokens / 10 + 20000),
      g,
      g,
    ).run();
    need(changed.meta.changes === 1);
    return { state: "once", op: a.op };
  }
  need(name === "finish" && row.operation === a.op);
  const r = a.receipt;
  need(
    r.model === "claude-haiku-5-5" &&
      (r.estimate === null ||
        (Number.isSafeInteger(r.estimate) &&
          r.estimate > 0 &&
          r.estimate <= 600000)),
  );
  const evidence = await seal(key, "receipt:" + g, JSON.stringify(r));
  const late = now - row.sent > 900000;
  const release = !late && r.admitted === true;
  let version = null,
    body = null,
    label = null;
  if (release) {
    const b = a.book;
    need(
      hash.test(r.parent) &&
        hash.test(r.message) &&
        hash.test(r.request) &&
        r.estimate &&
        r.stop === "end_turn" &&
        b.parent === r.parent &&
        b.model === r.model &&
        b.sha === a.sha &&
        hash.test(b.release),
    );
    need(
      b.blocks.length > 0 &&
        (await sha(b.blocks.map((x) => x.text).join(""))) === a.sha &&
        b.result.passages.length === b.blocks.length,
    );
    need(
      ["chapters", "synthesis", "cards", "practice", "words", "graphics"].some(
        (k) => b.result[k].length,
      ),
    );
    for (const k of [
      "passages",
      "notes",
      "references",
      "synthesis",
      "chapters",
      "cards",
      "graphics",
      "words",
      "practice",
    ]) {
      need(
        Array.isArray(b.result[k]) &&
          b.origins[k].length === b.result[k].length,
      );
      for (const [i, t] of b.result[k].entries()) {
        if (k === "passages") {
          need(t.speaker === b.blocks[i].speaker);
          continue;
        }
        const n = t.source - 1;
        need(
          Number.isInteger(t.source) &&
            b.blocks[n]?.text.includes(t.proof ?? t.reading),
        );
        if (k !== "notes" && k !== "references")
          need(
            b.result.passages[n].status === "teaching" &&
              t.proof.trim().length >= 8,
          );
      }
    }
    b.title = root.book.title;
    b.subtitle =
      "Séance du " +
      new Date(
        JSON.parse(
          await open(
            key,
            "inbox:" + g,
            (
              await query(
                "SELECT original FROM intake WHERE grant_id=?",
                g,
              ).first()
            ).original,
          ),
        ).when,
      ).toLocaleDateString("fr-FR", { timeZone: p.zone });
    const text = JSON.stringify(b);
    version = await sha(text);
    need(version !== root.version);
    body = await seal(key, "book:" + version, text);
    label = await seal(key, "label:" + version, b.subtitle);
  }
  const state = late ? "late" : release ? "published" : "review";
  const result = await query(
    "UPDATE intake SET state=?,evidence=?,estimate=?,edition=?,body=?,label=? WHERE grant_id=? AND operation=? AND state='uncertain' AND " +
      active,
    state,
    evidence,
    r.estimate,
    version,
    body,
    label,
    g,
    a.op,
    g,
  ).run();
  if (result.meta.changes !== 1) {
    const existing = await query(
      "SELECT state,edition FROM intake WHERE grant_id=? AND operation=?",
      g,
      a.op,
    ).first();
    need(existing?.edition === version && existing.state === state);
  }
  return { state };
}
