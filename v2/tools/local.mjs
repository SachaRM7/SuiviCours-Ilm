// Only the packaged local profile. No mode or service is selected from the environment.
import { createBench } from "./adapters/bench.mjs";
import { lab } from "./adapters/fixtures.mjs";
import { check } from "../src/corpus.ts";
import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { readFileSync, readdirSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
process.umask(0o077);
const dir =
  process.env.ILM_LAB_DIR || mkdtempSync(join(tmpdir(), "ilm-local-"));

const bench = createBench(lab, dir);
setInterval(
  () =>
    void bench
      .pump()
      .catch(() => console.error("Transition locale interrompue")),
  300,
).unref();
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

    const { result, cookie } = await bench.request(req.headers.cookie, msg);
    if (cookie) res.setHeader("Set-Cookie", cookie);
    const type = msg.type;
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
