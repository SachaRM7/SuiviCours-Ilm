// The signing key never leaves the offline transfer client. One immutable publication.
import publicKey from "./heritage-public.mjs";
const enc = new TextEncoder();
const hash = /^[a-f0-9]{64}$/;
export async function heritage(
  req,
  env,
  identity,
  { deny, reply, seal, open, key, raw, sha },
) {
  const db = env.DB;
  const h = req.headers;
  const sql = (q, ...args) => db.prepare(q).bind(...args);
  const release = async () => {
    const row = await db
      .prepare("SELECT digest,body FROM heritage_release WHERE id=1")
      .first();
    if (!row) return null;
    const text = await open(key, "v1/catalog/" + row.digest, row.body);
    if ((await sha(text)) !== row.digest) throw Error();
    return { digest: row.digest, manifest: JSON.parse(text) };
  };
  async function piece(id, kind) {
    if (!hash.test(id)) throw Error();
    const row = await sql(
      "SELECT kind,body FROM heritage_piece WHERE digest=?",
      id,
    ).first();
    if (!row || row.kind !== kind) throw Error();
    const base = await open(key, "v1/" + kind + "/" + id, row.body);
    if ((await sha(base)) !== id) throw Error();
    return base;
  }
  if (req.method === "GET") {
    if (
      !identity ||
      h.get("X-Ilm") !== "2" ||
      (h.has("Sec-Fetch-Site") && h.get("Sec-Fetch-Site") !== "same-origin")
    )
      return deny();
    const live = await release();
    if (!live) return reply({}, 404);
    const id = h.get("X-Ilm-Piece");
    if (!id) return reply(live.manifest.index);
    const kind = live.manifest.packets[id];
    if (!hash.test(id) || !["media", "reader"].includes(kind)) return deny();
    return reply({ base: await piece(id, kind) });
  }
  if (
    req.method !== "POST" ||
    h.has("Origin") ||
    h.has("Sec-Fetch-Site") ||
    !publicKey ||
    !env.ILM_ORIGIN ||
    h.get("Content-Type") !== "application/json"
  )
    return deny();
  const signed = h.get("X-Ilm-Proof") || "";
  if (!/^[A-Za-z0-9+/]{86}==$/.test(signed)) return deny();
  const data = await req.text();
  if (data.length > 550000) return deny();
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
      raw(signed),
      enc.encode("ILM-D064\n" + env.ILM_ORIGIN + "\n" + data),
    ))
  )
    return deny();
  const { op, id, kind, payload, until } = JSON.parse(data);
  if (
    !Number.isSafeInteger(until) ||
    Date.now() > until ||
    until > Date.now() + 900000 ||
    !hash.test(id)
  )
    return deny();
  // Only authenticated service diagnostics may distinguish a missing schema.
  const live = await release().catch(() => undefined);
  if (live === undefined) return reply({}, 424);
  if (op === "check") {
    const edition = await db
      .prepare("SELECT edition,body FROM library WHERE slot=1")
      .first();
    if (
      edition.edition !== env.ILM_DIGEST ||
      (await sha(await open(key, "book:" + edition.edition, edition.body))) !==
        edition.edition
    )
      throw Error();
    const events = (
      await db
        .prepare(
          "SELECT account,edition,seq,op,body FROM journal ORDER BY account,edition,seq",
        )
        .all()
    ).results;
    const recovery = (
      await db
        .prepare(
          "SELECT account,edition,seq,op,body FROM recovery ORDER BY account,edition,seq",
        )
        .all()
    ).results;
    if (JSON.stringify(events) !== JSON.stringify(recovery)) throw Error();
    for (const ev of events)
      JSON.parse(
        await open(
          key,
          ev.account + ":" + ev.edition + ":" + ev.seq + ":" + ev.op,
          ev.body,
        ),
      );
    const baseline = await sha(JSON.stringify([edition, events]));
    return reply({
      id,
      baseline,
      events: events.length,
      published: live?.digest === id,
      occupied: !!live,
    });
  }
  if (op === "audit") {
    if (!live || live.digest !== id) return reply({}, 409);
    const requested = payload;
    if (!Array.isArray(requested) || requested.length > 5) return deny();
    for (const k of requested) await piece(k, live.manifest.packets[k]);
    return reply({ id, verified: requested.length });
  }
  if (live)
    return op === "publish" && live.digest === id
      ? reply({ id })
      : reply({}, 409);
  if (typeof payload !== "string" || (await sha(payload)) !== id) return deny();
  if (op === "stage") {
    if (!["reader", "source", "media"].includes(kind)) return deny();
    const body = await seal(key, "v1/" + kind + "/" + id, payload);
    await sql(
      "INSERT OR IGNORE INTO heritage_piece(digest,kind,body) SELECT ?,?,? WHERE NOT EXISTS(SELECT 1 FROM heritage_release)",
      id,
      kind,
      body,
    ).run();
    await piece(id, kind);
    return reply({ id });
  }
  if (op !== "publish") return deny();
  const m = JSON.parse(payload);
  const rows = (
    await db.prepare("SELECT digest,kind FROM heritage_piece").all()
  ).results;
  if (
    !rows.length ||
    rows.length !== Object.keys(m.packets).length ||
    rows.some((r) => m.packets[r.digest] !== r.kind) ||
    !m.index.parts.length ||
    !m.source.parts.length ||
    m.index.parts.some((k) => m.packets[k] !== "reader") ||
    m.source.parts.some((k) => m.packets[k] !== "source")
  )
    return reply({}, 409);
  const body = await seal(key, "v1/catalog/" + id, payload);
  await sql(
    "INSERT OR IGNORE INTO heritage_release(id,digest,body) VALUES(1,?,?)",
    id,
    body,
  ).run();
  return (await release())?.digest === id ? reply({ id }) : reply({}, 409);
}
