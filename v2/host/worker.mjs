import { connection } from "./provider.mjs";
import { coaching, available, prefix } from "./coach.mjs";
import { evaluate, tutorRequest } from "./tutor.mjs";
import { edited } from "./reading.mjs";
import { readingResult } from "./manual-content.mjs";
import { manual } from "./manual.mjs";
import legacy from "./legacy-index.mjs";
import { heritage } from "./heritage.mjs";
import { mcp } from "./intake.mjs";
// Only the Sites dispatch identity is trusted. No client-supplied account or cookie.
import shell from "./shell.mjs";
const enc = new TextEncoder();
const hex = (bytes) =>
  Array.from(new Uint8Array(bytes), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
const sha = async (data) =>
  hex(await crypto.subtle.digest("SHA-256", enc.encode(data)));
function bytes(v) {
  if (!/^[a-f0-9]{64}$/.test(v)) throw Error();
  return Uint8Array.from(v.match(/../g), (b) => parseInt(b, 16));
}
function b64(arr) {
  let s = "";
  for (let i = 0; i < arr.length; i += 4096)
    s += String.fromCharCode(...arr.subarray(i, i + 4096));
  return btoa(s);
}
const raw = (s) => {
  const a = atob(s),
    b = new Uint8Array(a.length);
  for (let i = 0; i < a.length; i++) b[i] = a.charCodeAt(i);
  return b;
};
async function seal(key, scope, data) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const buf = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv, additionalData: enc.encode(scope) },
    key,
    enc.encode(data),
  );
  return b64(iv) + "." + b64(new Uint8Array(buf));
}
async function open(key, scope, value) {
  const [iv, c] = value.split(".");
  return new TextDecoder("utf-8", { fatal: true }).decode(
    await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: raw(iv), additionalData: enc.encode(scope) },
      key,
      raw(c),
    ),
  );
}
const headers = {
  "Cache-Control": "private, no-store, max-age=0",
  "CDN-Cache-Control": "no-store",
  Vary: "Cookie",
  "X-Ilm-Build": "5",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy":
    "default-src 'none'; frame-ancestors 'none'; connect-src 'self'; style-src 'unsafe-inline'; font-src data:; img-src data: blob:; media-src blob:; form-action 'none'; base-uri 'none'",
};
function reply(obj = {}, status = 200) {
  return Response.json(obj, { status, headers });
}
const deny = () => reply({}, 403);
function owner(h, env) {
  const id = h.get("oai-authenticated-user-id");
  const mail = h.get("oai-authenticated-user-email");
  return id && mail && mail.toLowerCase() === env.ILM_OWNER && id.length < 256
    ? id
    : null;
}
async function documentOf(db, key, extra) {
  const row = extra
    ? await db
        .prepare(
          "SELECT edition,body FROM intake WHERE edition=? AND state='published'",
        )
        .bind(extra)
        .first()
    : await db.prepare("SELECT edition,body FROM library WHERE slot=1").first();
  if (!row) return null;
  const text = await open(key, "book:" + row.edition, row.body);
  if ((await sha(text)) !== row.edition) throw Error();
  return { book: JSON.parse(text), version: row.edition };
}
function validEvent(event, book) {
  if (!event || typeof event !== "object" || Array.isArray(event)) return false;
  const { kind, at, value } = event;
  if (
    typeof at !== "string" ||
    typeof value !== "string" ||
    Object.keys(event).length !== 3
  )
    return false;
  if (book === legacy) {
    if (!Object.hasOwn(legacy.anchors, at)) return false;
    if (at.includes("/word/"))
      return kind === "recall" && ["again", "partial", "alone"].includes(value);
    if (kind === "note") return !!value.trim() && value.length <= 3000;
    return ["read", "star"].includes(kind) && ["1", "0"].includes(value);
  }
  const m =
    /^(blocks|passages|synthesis|chapters|graphics|words|references|practice|cards):([0-9]{1,3})$/.exec(
      at,
    );
  if (
    !m ||
    Number(m[2]) >= (m[1] === "blocks" ? book.blocks : book.result[m[1]]).length
  )
    return false;
  if (kind === "note") return value.length <= 3000;
  if (kind === "star" || kind === "read") return ["0", "1"].includes(value);
  if (kind === "position") return value === "";
  if (kind === "attempt" && m[1] === "practice") {
    const v = JSON.parse(value);
    return (
      typeof v?.answer === "string" &&
      v.answer.length <= 3000 &&
      ["again", "partial", "alone", "seen", "written"].includes(v.rating) &&
      (v.rating === "seen" || v.answer.trim().length > 0) &&
      Object.keys(v).length === 2
    );
  }
  return false;
}
async function record(db, key, account, version, book, input, server = false) {
  const { base, op, event } = input;
  if (
    !Number.isSafeInteger(base) ||
    base < 0 ||
    typeof op !== "string" ||
    !/^[a-f0-9-]{36}$/.test(op) ||
    (!server && !validEvent(event, book))
  )
    return reply({}, 400);
  const aad = account + ":" + version + ":" + (base + 1) + ":" + op;
  const data = await seal(
    key,
    aad,
    JSON.stringify({ event, time: Date.now() }),
  );
  await db
    .prepare(
      "INSERT OR IGNORE INTO journal(account,edition,seq,op,body) SELECT ?,?,?,?,? WHERE (SELECT COALESCE(MAX(seq),0) FROM journal WHERE account=? AND edition=?)=?",
    )
    .bind(account, version, base + 1, op, data, account, version, base)
    .run();
  const row = await db
    .prepare(
      "SELECT seq,body FROM journal WHERE account=? AND edition=? AND op=?",
    )
    .bind(account, version, op)
    .first();
  if (!row || row.seq !== base + 1) return reply({}, 409);
  const item = JSON.parse(await open(key, aad, row.body));
  return JSON.stringify(item.event) === JSON.stringify(event)
    ? reply({ ...item, seq: row.seq, op })
    : reply({}, 409);
}
async function loadEntries(db, key, account, version) {
  const { results } = await db
    .prepare(
      "SELECT seq,op,body FROM journal WHERE account=? AND edition=? ORDER BY seq",
    )
    .bind(account, version)
    .all();
  const entries = await Promise.all(
    results.map(async ({ seq, op, body }, i) => {
      if (seq !== i + 1) throw Error();
      return {
        ...JSON.parse(
          await open(key, account + ":" + version + ":" + seq + ":" + op, body),
        ),
        seq,
        op,
      };
    }),
  );
  return entries;
}
async function route(req, env, ctx) {
  const u = new URL(req.url),
    path = u.pathname,
    h = req.headers;
  if (
    u.protocol !== "https:" ||
    u.search ||
    !env.ILM_OWNER ||
    !env.ILM_KEY ||
    env.ILM_LOCK === "1" ||
    (env.ILM_ORIGIN && u.origin !== env.ILM_ORIGIN)
  )
    return deny();
  const key = await crypto.subtle.importKey(
    "raw",
    bytes(env.ILM_KEY),
    "AES-GCM",
    false,
    ["encrypt", "decrypt"],
  );
  const db = env.DB;
  // Private service check: no visitor impersonation and no response body.
  if (
    path === "/ready" &&
    req.method === "POST" &&
    !h.has("Origin") &&
    env.ILM_ORIGIN &&
    env.ILM_DIGEST
  ) {
    const [nonce, proof] = (h.get("X-Ilm-Check") ?? "").split(".");
    if (
      !/^[a-f0-9]{32}$/.test(nonce) ||
      proof !== (await sha(env.ILM_KEY + ":ready:" + nonce))
    )
      return deny();
    const doc = await documentOf(db, key);
    if (
      !doc ||
      doc.version !== env.ILM_DIGEST ||
      !shell.html ||
      !doc.book.origins ||
      (await sha(doc.book.blocks.map((block) => block.text).join(""))) !==
        doc.book.sha
    )
      return reply({}, 503);
    return new Response(null, { status: 204, headers });
  }
  const read = async (version) => {
    const { book } = await documentOf(
      db,
      key,
      version === env.ILM_DIGEST ? null : version,
    );
    return edited(
      book.manual ? { ...book, result: readingResult(book.result) } : book,
      version,
      open,
    );
  };
  const coach = coaching({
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
  });
  if (path === "/api/tutor/relay") return coach.relay(req);
  const id = owner(h, env);
  if (path === "/api/heritage")
    return heritage(req, env, id, { deny, reply, seal, open, key, raw, sha });
  if (path === "/mcp" || path === "/task")
    return mcp(req, env, id, {
      reply,
      deny,
      sha,
      seal,
      open,
      key,
      first: documentOf,
    });
  if (!env.ILM_ORIGIN || (!id && path !== "/api/manual/relay")) return deny();
  const account = id ? await sha(env.ILM_KEY + ":user:" + id) : null;
  const provider = connection({ db, key, account, seal, open, reply, deny });
  if (path === "/api/provider") return provider.manage(req, env.ILM_ORIGIN);
  if (path === "/api/manual" || path === "/api/manual/relay")
    return manual(req, env, ctx, {
      provider,
      key,
      seal,
      open,
      sha,
      reply,
      deny,
      headers,
      documentOf,
      raw,
    });
  if (req.method === "GET" && /^\/r\/[a-f0-9]{64}$/.test(path)) {
    const target = legacy.targets[path.slice(3)] || "unknown";
    return new Response(null, {
      status: 302,
      headers: { ...headers, Location: u.origin + "/#v1/" + target },
    });
  }
  if (path === "/" && req.method === "GET") {
    return new Response(shell.html, {
      headers: {
        ...headers,
        "Content-Type": "text/html; charset=utf-8",
        "Content-Security-Policy":
          headers["Content-Security-Policy"] +
          "; script-src 'sha256-" +
          shell.hash +
          "'",
      },
    });
  }
  if (
    !["/api/session", "/api/record", "/api/study"].includes(path) ||
    h.get("X-Ilm") !== "2" ||
    (h.has("Sec-Fetch-Site") && h.get("Sec-Fetch-Site") !== "same-origin")
  )
    return deny();

  if (path === "/api/study") {
    const edition = legacy.edition;
    if (
      !edition ||
      (
        await db
          .prepare("SELECT digest FROM heritage_release WHERE id=1")
          .first()
      )?.digest !== edition
    )
      return reply({}, 409);
    if (req.method === "GET")
      return reply({
        version: edition,
        entries: await loadEntries(db, key, account, edition),
      });
    if (
      req.method !== "POST" ||
      h.get("Origin") !== u.origin ||
      h.get("Content-Type") !== "application/json"
    )
      return deny();
    const text = await req.text();
    if (text.length > 24000) return reply({}, 413);
    let input;
    try {
      input = JSON.parse(text);
    } catch {
      return reply({}, 400);
    }
    if (input?.version !== edition) return reply({}, 409);
    return record(db, key, account, edition, legacy, input);
  }
  const selected = h.get("X-Ilm-Edition") ?? env.ILM_DIGEST;
  const extra = selected !== env.ILM_DIGEST;
  if (extra && (env.ILM_CATALOG !== "1" || !/^[a-f0-9]{64}$/.test(selected)))
    return deny();
  const doc = await documentOf(db, key, extra ? selected : null);
  if (!doc || doc.version !== selected) return reply({}, extra ? 403 : 503);
  const { book, version } = doc;
  const secret =
    path === "/api/session" || path === "/api/record"
      ? (env.ILM_TUTOR === "1" && env.ANTHROPIC_API_KEY) ||
        (await provider.get())
      : null;
  const tutor = !!secret;
  if (path === "/api/session" && req.method === "GET") {
    const entries = await coach.merge(
      account,
      version,
      await loadEntries(db, key, account, version),
    );
    const catalog = [
      {
        version: env.ILM_DIGEST,
        subtitle: extra
          ? (await documentOf(db, key)).book.subtitle
          : book.subtitle,
      },
    ];
    if (env.ILM_CATALOG === "1") {
      const list = await db
        .prepare(
          "SELECT edition,label FROM intake WHERE state='published' ORDER BY created,grant_id",
        )
        .all();
      for (const v of list.results)
        catalog.push({
          version: v.edition,
          subtitle: await open(key, "label:" + v.edition, v.label),
        });
    }
    const view = await edited(
      book.manual ? { ...book, result: readingResult(book.result) } : book,
      version,
      open,
    );
    return reply({
      version,
      book: view,
      entries,
      catalog,
      tutor,
      assisted: available && !tutor,
    });
  }
  if (
    req.method !== "POST" ||
    path !== "/api/record" ||
    h.get("Origin") !== u.origin ||
    h.get("Content-Type") !== "application/json"
  )
    return deny();
  const body = await req.text();
  if (body.length > 24000) return reply({}, 413);
  const input = JSON.parse(body);
  if (input.version !== version) return reply({}, 409);
  if (input.cancel) return coach.cancel(account, version, input.cancel);
  if (input.consent === "opus-020") {
    const { op, event } = input;
    if (
      !available ||
      tutor ||
      !input.evaluate ||
      typeof op !== "string" ||
      !op.startsWith(prefix) ||
      !validEvent(event, book) ||
      event.kind !== "attempt"
    )
      return deny();
    const { rating, answer } = JSON.parse(event.value);
    if (rating !== "written") return deny();
    const index = Number(event.at.split(":")[1]);
    const request = tutorRequest(await read(version), index, answer);
    if (enc.encode(JSON.stringify(request)).length > 12000)
      return reply({}, 413);
    event.value = JSON.stringify({
      rating: "requested",
      index,
      answer,
      digest: await sha(JSON.stringify(request)),
      consent: "opus-020",
    });
    return record(db, key, account, version, book, input, true);
  }
  if (input.op?.startsWith?.(prefix)) return deny();
  if (input.evaluate === true) {
    const { base, op, event } = input;
    if (
      !tutor ||
      input.consent !== "opus-once" ||
      !Number.isSafeInteger(base) ||
      base < 0 ||
      typeof op !== "string" ||
      !/^[a-f0-9-]{36}$/.test(op) ||
      !validEvent(event, book) ||
      event.kind !== "attempt"
    )
      return deny();
    const { rating, answer } = JSON.parse(event.value);
    if (rating !== "written") return deny();
    // Commit the attempt first, so another tab or a disconnect cannot lose it.
    // The signed relay only handles "requested", never direct corrections.
    event.value = JSON.stringify({ rating: "processing", answer });
    const receipt = await record(db, key, account, version, book, input, true);
    if (!receipt.ok) return receipt;
    const entry = await receipt.json();
    const row = { account, edition: version, op };
    if (!(await coach.append(row, 1, { state: "processing" })))
      return reply({}, 409);
    async function correct() {
      let result;
      try {
        result = {
          feedback: await evaluate(
            await read(version),
            Number(event.at.split(":")[1]),
            answer,
            secret,
          ),
        };
      } catch {
        result = { state: "unconfirmed" };
      }
      if (!(await coach.append(row, 2, result))) throw Error();
      await coach.merge(account, version, [entry]);
      return reply(entry);
    }
    const job = correct();
    ctx?.waitUntil?.(job.then(() => {}));
    return job;
  }
  return record(db, key, account, version, book, input);
}
export default {
  async fetch(req, env, ctx) {
    try {
      return await route(req, env, ctx);
    } catch {
      return reply({}, 503);
    }
  },
};
