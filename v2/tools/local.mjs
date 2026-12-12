// One loopback process for the compiled app and the fictional authority. Node 24.
import { present, enable, accept, authorize } from "./workshop.mjs";
import {
  attach,
  init,
  operate,
  publicStatus,
  tick,
  permit,
} from "./production.mjs";
import { opsPorts, operational } from "../src/operations.ts";
import { ports } from "../src/learning.ts";
import { createServer } from "node:http";
import { readFileSync, readdirSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { randomUUID, createHash } from "node:crypto";
import { fresh, execute, snapshot } from "../src/authority.ts";
import { scenarios } from "../src/scenarios.ts";
import { exact, check, byAnchor } from "../src/corpus.ts";
process.umask(0o077);
const dir =
  process.env.ILM_LAB_DIR || mkdtempSync(join(tmpdir(), "ilm-local-"));
const db = new DatabaseSync(join(dir, "p10b-fixtures.sqlite"));
db.exec("PRAGMA busy_timeout=10000; PRAGMA synchronous=FULL");
db.exec(
  "CREATE TABLE IF NOT EXISTS demo (session TEXT PRIMARY KEY, payload TEXT NOT NULL)",
);
const read = db.prepare("SELECT payload FROM demo WHERE session=?");
const save = db.prepare(
  "INSERT INTO demo VALUES (?,?) ON CONFLICT(session) DO UPDATE SET payload=excluded.payload",
);
const work = db.prepare(
  "SELECT session FROM demo WHERE session LIKE '%.production' OR session LIKE '%.incident' OR session LIKE '%.ambiguous' OR session LIKE '%.manual'",
);
setInterval(() => {
  for (const { session } of work.all()) {
    db.exec("BEGIN IMMEDIATE");
    try {
      const s = JSON.parse(read.get(session).payload);
      const version = s.production?.version;
      tick(s);
      if (s.production?.version !== version)
        save.run(session, JSON.stringify(s));
      db.exec("COMMIT");
    } catch {
      db.exec("ROLLBACK");
      console.error("Transition locale interrompue");
    }
  }
}, 300).unref();
const host = "127.0.0.1:4178";
const files = new Map(
  ["/", ...readdirSync("dist/assets").map((x) => "/assets/" + x)].map((k) => [
    k,
    readFileSync("dist" + (k === "/" ? "/index.html" : k)),
  ]),
);
const key =
  "ilm-static-" +
  createHash("sha256").update(files.get("/")).digest("hex").slice(0, 12);
const sw = `const version=${JSON.stringify(key)},paths=${JSON.stringify([...files.keys()])}
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(paths)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 const u=new URL(e.request.url)
 if(u.origin!==self.location.origin){e.respondWith(Response.error());return}
 if(e.request.method==="GET"&&paths.includes(u.pathname))
 e.respondWith(caches.open(version).then(c=>c.match(u.pathname)).then(r=>r||fetch(e.request)))
}`;
files.set("/offline.js", Buffer.from(sw));
const mime = {
  js: "text/javascript",
  svg: "image/svg+xml",
  css: "text/css",
  woff2: "font/woff2",
};
createServer(async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Content-Security-Policy", "frame-ancestors 'none'");
  const refuse = () => {
    res.writeHead(403);
    res.end();
  };
  try {
    check(req.headers.host === host);
    const path = req.url.split("?")[0];
    if (req.method === "GET" && files.has(path)) {
      res.setHeader(
        "Content-Type",
        path === "/" ? "text/html; charset=utf-8" : mime[path.split(".").pop()],
      );
      return res.end(files.get(path));
    }
    check(
      path === "/local" &&
        req.method === "POST" &&
        req.headers.origin === "http://" + host &&
        req.headers["content-type"] === "application/json",
    );
    let raw = "";
    req.setEncoding("utf8");
    for await (const s of req) {
      raw += s;
      check(raw.length < 64000);
    }
    const msg = JSON.parse(raw);
    const joined = Object.hasOwn(msg, "ports");
    exact(msg, joined ? "type scenario body ports" : "type scenario body");
    const production = operational(msg.scenario);
    if (production) check(joined);
    if (joined)
      check(
        JSON.stringify(msg.ports) ===
          JSON.stringify(production ? opsPorts : ports),
      );
    check(Object.hasOwn(scenarios, msg.scenario));
    const { type, scenario, body } = msg;
    let sid = req.headers.cookie?.match(
      /(?:^|; )ilm_lab=([0-9a-f-]{36})(?:;|$)/,
    )?.[1];
    db.exec("BEGIN IMMEDIATE");
    let result;
    try {
      if (!sid || !read.get(sid)) {
        check(type === "read");
        sid = randomUUID();
        save.run(sid, "{}");
        res.setHeader(
          "Set-Cookie",
          "ilm_lab=" +
            sid +
            "; HttpOnly; SameSite=Strict; Max-Age=86400; Path=/",
        );
      }
      const scope = sid + "." + scenario;
      const row = read.get(scope);
      const state = row ? JSON.parse(row.payload) : fresh(randomUUID());
      if (production && !state.production) init(state, scenario);
      const extended = () =>
        attach(state, {
          data: enable(state, snapshot(state, scenario)),
          entries: [],
        }).data;
      if (type === "read") check(body === null);
      else if (production && type === "operation")
        result = operate(state, body);
      else if (production && type === "status") {
        check(body === null);
        result = publicStatus(state);
      } else if (production && type === "permit")
        result = permit(state, extended(), body);
      else if (production && !["command", "qualify"].includes(type))
        throw Error();
      else if (type === "command")
        result = joined
          ? execute(state, scenario, body, extended(), accept)
          : execute(state, scenario, body);
      else if (joined && type === "qualify") {
        exact(body, "account epoch edition kind id");
        result = authorize(
          state,
          enable(state, snapshot(state, scenario)),
          body,
        );
      } else if (joined && type === "revise") {
        check(!state.revoked && body === null && !state.revised);
        state.revised = true;
        state.epoch++;
      } else if (type === "withdraw") {
        check(
          typeof body === "string" &&
            byAnchor(
              joined
                ? enable(state, snapshot(state, scenario))
                : snapshot(state, scenario).data,
              body,
            ),
        );
        state.blocked.push(body);
        state.epoch++;
      } else if (type === "revoke") {
        check(body === null);
        state.revoked = true;
        state.epoch++;
      } else if (type === "restore") {
        check(body === null);
        state.revoked = false;
        state.blocked = [];
        state.epoch++;
      } else throw Error();
      save.run(scope, JSON.stringify(state));
      if (!result)
        result = {
          ...(joined
            ? attach(state, present(state, snapshot(state, scenario)))
            : snapshot(state, scenario)),
          revoked: state.revoked || scenario === "denied",
        };
      db.exec("COMMIT");
    } catch {
      db.exec("ROLLBACK");
      throw Error();
    }
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(result));
    console.log(
      JSON.stringify({ type, status: result.status ?? "projection" }),
    );
  } catch {
    refuse();
  }
}).listen(4178, "127.0.0.1", () =>
  console.log("App Ilm · http://" + host + " · local uniquement"),
);
