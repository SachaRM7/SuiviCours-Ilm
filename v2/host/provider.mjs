import { tutorModel } from "./tutor.mjs";

// A fixed destination and no user-controlled URLs, redirects or reflected errors.
async function modelInfo(secret) {
  return fetch("https://api.anthropic.com/v1/models/" + tutorModel, {
    headers: {
      "anthropic-version": "2023-06-01",
      ...(secret ? { "x-api-key": secret } : {}),
    },
    redirect: "manual", // Workers support manual. Reject redirects via res.ok.
    signal: AbortSignal.timeout(15000),
  });
}

// For signed deployment checks only. No account data, key or prompt.
export async function networkCheck() {
  let legacyRedirect = true;
  try {
    new Request("https://api.anthropic.com/", { redirect: "error" });
  } catch {
    legacyRedirect = false;
  }
  try {
    const response = await modelInfo();
    const type = (await response.json().catch(() => null))?.error?.type;
    return {
      status: response.status,
      provider: type === "authentication_error",
      legacyRedirect,
    };
  } catch (e) {
    // This probe sends no credentials. Expose a bounded category only.
    const msg = String(e);
    const reason =
      [
        "AbortSignal",
        "redirect",
        "network",
        "blocked",
        "disallowed",
        "limit",
        "timeout",
        "fetch",
        "DNS",
        "connect",
        "internal",
        "TypeError",
      ].find((k) => msg.toLowerCase().includes(k.toLowerCase())) ?? "unknown";
    return { status: 0, provider: false, reason, legacyRedirect };
  }
}

export function connection({ db, key, account, seal, open, reply, deny }) {
  const scope = "provider:anthropic:v1:" + account;
  const query = (q, ...args) => db.prepare(q).bind(account, ...args);
  async function get() {
    const row = await query(
      "SELECT encrypted FROM provider_connection WHERE account=?",
    ).first();
    return row ? open(key, scope, row.encrypted) : undefined;
  }
  async function manage(req, origin) {
    const h = req.headers;
    if (
      req.method !== "POST" ||
      h.get("X-Ilm") !== "2" ||
      h.get("Origin") !== origin ||
      h.get("Content-Type") !== "application/json" ||
      (h.has("Sec-Fetch-Site") && h.get("Sec-Fetch-Site") !== "same-origin")
    )
      return deny();
    const body = await req.text();
    if (body.length > 800) return reply({}, 413);
    let input;
    try {
      input = JSON.parse(body);
    } catch {
      return reply({}, 400);
    }
    if (input?.action === "disconnect") {
      await query("DELETE FROM provider_connection WHERE account=?").run();
      return reply({ state: "disconnected" });
    }
    const value = input?.credential?.trim?.();
    if (
      input?.action !== "connect" ||
      typeof value !== "string" ||
      !/^sk-ant-[a-zA-Z0-9_-]{20,490}$/.test(value)
    )
      return reply({ state: "invalid" });
    try {
      const res = await modelInfo(value);
      if (!res.ok) {
        const type = (await res.json().catch(() => null))?.error?.type;
        return reply({
          state:
            type === "authentication_error"
              ? "key"
              : type === "permission_error" || res.status === 404
                ? "model"
                : res.status === 429
                  ? "rate"
                  : "offline",
        });
      }
      const m = await res.json();
      if (m.id !== tutorModel || !m.capabilities?.structured_outputs?.supported)
        return reply({ state: "model" });
    } catch {
      return reply({ state: "offline" });
    }
    const encrypted = await seal(key, scope, value);
    await query(
      "INSERT INTO provider_connection(account,encrypted) VALUES(?,?) ON CONFLICT(account) DO UPDATE SET encrypted=excluded.encrypted",
      encrypted,
    ).run();
    return reply({ state: "connected" });
  }
  return { get, manage };
}
