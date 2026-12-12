// Isolated bridge for the signed Python client. No sockets or hosted writes.
import { createRequire } from "node:module";
import { DatabaseSync } from "node:sqlite";
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline";
import { randomBytes, createCipheriv, createHash } from "node:crypto";
import { strict as assert } from "node:assert";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import worker from "./dist/server/index.js";
const tmp = mkdtempSync(join(tmpdir(), "ilm-intake-")),
  file = join(tmp, "isolated.sqlite");
process.on("exit", () => rmSync(tmp, { force: true, recursive: true }));
let db = new DatabaseSync(file);
db.exec(readFileSync("drizzle/0000_library.sql", "utf8"));
const env = {
  ILM_OWNER: "local@invalid.test",
  ILM_KEY: randomBytes(32).toString("hex"),
  ILM_ORIGIN: "https://test.local.chatgpt.site",
  DB: {
    async batch(statements) {
      db.exec("BEGIN IMMEDIATE");
      try {
        const results = statements.map((x) => x.run());
        db.exec("COMMIT");
        return results;
      } catch (e) {
        db.exec("ROLLBACK");
        throw e;
      }
    },
    prepare(q) {
      return {
        bind(...args) {
          this.args = args;
          return this;
        },
        first() {
          return db.prepare(q).get(...(this.args ?? []));
        },
        all() {
          return { results: db.prepare(q).all(...(this.args ?? [])) };
        },
        run() {
          return { meta: db.prepare(q).run(...(this.args ?? [])) };
        },
      };
    },
  },
};
const auth = {
  "oai-authenticated-user-id": "reader",
  "oai-authenticated-user-email": env.ILM_OWNER,
  "X-Ilm": "2",
};
const call = (path, headers = {}, body, w = worker) =>
  w.fetch(
    new Request(env.ILM_ORIGIN + path, {
      headers,
      method: body ? "POST" : "GET",
      body,
    }),
    env,
  );
const session = (v, w) =>
  call(
    "/api/session",
    v ? { ...auth, "X-Ilm-Edition": v } : auth,
    undefined,
    w,
  );
const write = (version, edition = version, value = "test-note") =>
  call(
    "/api/record",
    {
      ...auth,
      Origin: env.ILM_ORIGIN,
      "Content-Type": "application/json",
      "X-Ilm-Edition": edition,
    },
    JSON.stringify({
      version,
      op: crypto.randomUUID(),
      base: 0,
      event: { kind: "note", at: "chapters:0", value },
    }),
  );
const seed = readFileSync(join(process.env.HOME, ".ilm-d061/upload.json"));
const root = (env.ILM_DIGEST = createHash("sha256").update(seed).digest("hex"));
const iv = randomBytes(12),
  cipher = createCipheriv("aes-256-gcm", Buffer.from(env.ILM_KEY, "hex"), iv);
cipher.setAAD(Buffer.from("book:" + root));
const body =
  iv.toString("base64") +
  "." +
  Buffer.concat([
    cipher.update(seed),
    cipher.final(),
    cipher.getAuthTag(),
  ]).toString("base64");
db.prepare("INSERT INTO library VALUES(1,?,?)").run(root, body);
assert.equal((await write(root)).status, 200);
const baseline = await (await session()).json();
db.exec(readFileSync("drizzle/0001_next.sql", "utf8"));
env.ILM_CATALOG = "1";
const original = execFileSync(
  "git",
  ["show", "5276be477a26cfe31ea8273af8546b17c64d3e36:v2/host/worker.mjs"],
  { encoding: "utf8" },
);
writeFileSync(
  join(tmp, "old.mjs"),
  original.replace(
    '"./shell.mjs"',
    JSON.stringify(pathToFileURL(join(process.cwd(), "shell.mjs")).href),
  ),
);
const old = (await import(join(tmp, "old.mjs"))).default;
const ownerRpc = async (method, params, headers = auth) =>
  call(
    "/mcp",
    { ...headers, "Content-Type": "application/json" },
    JSON.stringify({ id: 1, jsonrpc: "2.0", method, params }),
  );
assert.equal((await ownerRpc("tools/list", {}, {})).status, 403);
assert.equal(
  (
    await ownerRpc(
      "tools/list",
      {},
      { ...auth, "oai-authenticated-user-email": "foreign@test.invalid" },
    )
  ).status,
  403,
);
assert.equal(
  (
    await ownerRpc(
      "tools/list",
      {},
      { ...auth, Origin: "https://unknown.invalid" },
    )
  ).status,
  403,
);
assert.equal(
  (
    await (
      await ownerRpc("tools/call", { name: "ilm_ingest", arguments: {} })
    ).json()
  ).result.isError,
  true,
);
assert.equal(
  (await (await ownerRpc("server/discover", {})).json()).result
    .supportedVersions[0],
  "2026-07-28",
);
assert.equal(
  (await call("/task", { "Content-Type": "application/json" }, "{}")).status,
  403,
);
assert.equal((await session("a".repeat(64))).status, 403);
function reopen() {
  db.close();
  db = new DatabaseSync(file);
}
function preserved() {
  assert.equal(db.prepare("SELECT count(*) n FROM checked_copy").get().n, 1);
  for (const table of ["journal", "library", "recovery"]) {
    const common = db
      .prepare(
        "SELECT COUNT(*) AS n FROM (SELECT * FROM before_next_" +
          table +
          " EXCEPT SELECT * FROM " +
          table +
          ")",
      )
      .get();
    assert.equal(common.n, 0);
  }
}
for await (const line of createInterface({ input: process.stdin })) {
  const m = JSON.parse(line);
  if (m.init) {
    env.ILM_RUNNER = m.init;
    env.ILM_NEXT = JSON.stringify({ ...m.policy, parent: root });
    console.log("true");
  } else if (m.verify) {
    reopen();
    preserved();
    assert.deepEqual(
      (await (await session()).json()).entries,
      baseline.entries,
    );
    const legacy = await (await session(null, old)).json();
    assert.deepEqual(legacy.entries, baseline.entries);
    assert(JSON.stringify(legacy.book) === JSON.stringify(baseline.book));
    const catalog = (await (await session()).json()).catalog;
    assert.equal(catalog.length, 2);
    const rev = catalog[1].version;
    const doc = await (await session(rev)).json();
    assert.equal(doc.entries.length, 0);
    assert.equal(doc.book.result.practice.length, 1);
    assert.equal(doc.book.result.references.length, 0);
    assert.equal(doc.book.result.cards.length, 1);
    assert.equal((await write(root, rev)).status, 409);
    assert.equal((await write(rev, rev, "second-test-note")).status, 200);
    reopen();
    assert.equal(
      (await (await session(rev)).json()).entries[0].event.value,
      "second-test-note",
    );
    assert.equal(db.prepare("SELECT count(*) n FROM intake").get().n, 1);
    assert.equal(db.prepare("SELECT count(*) n FROM recovery").get().n, 2);
    assert(!readFileSync(file).includes("test-note"));
    preserved();
    const { JSDOM, VirtualConsole } = createRequire(import.meta.url)("jsdom");
    let errors = 0;
    const html = await (await call("/", auth)).text();
    const { window: w } = new JSDOM(html, {
      url: env.ILM_ORIGIN,
      runScripts: "outside-only",
      virtualConsole: new VirtualConsole().on("jsdomError", () => errors++),
    });
    Object.defineProperty(w.crypto, "subtle", { value: crypto.subtle });
    Object.assign(w, {
      TextEncoder,
      TextDecoder,
      matchMedia: () => ({ matches: true, addEventListener() {} }),
      scrollTo() {},
      fetch: (path, o) =>
        call(path, { ...auth, Origin: env.ILM_ORIGIN, ...o.headers }, o.body),
    });
    w.eval(w.document.querySelector("script").textContent);
    const click = async (id) => {
      for (let i = 0; i < 80; i++) {
        const el = w.document.getElementById(id);
        if (el) {
          el.click();
          await new Promise((r) => setTimeout(r, 70));
          return;
        }
        await new Promise((r) => setTimeout(r, 20));
      }
      throw Error("missing " + id);
    };
    await click("tab2");
    await click("edition-1");
    await click("chapters");
    await click("go-chapters-0");
    assert(w.document.body.textContent.includes("Une porte ouverte"));
    await click("tab11");
    assert(w.document.body.textContent.includes("second-test-note"));
    await click("tab2");
    await click("edition-0");
    await click("tab11");
    assert(!w.document.body.textContent.includes("second-test-note"));
    assert(w.document.body.textContent.includes("test-note"));
    assert.equal(errors, 0);
    w.close();
    const stop = await ownerRpc("tools/call", {
      name: "ilm_pause",
      arguments: {},
    });
    assert.equal(
      JSON.parse((await stop.json()).result.content[0].text).stopped,
      true,
    );
    console.log("true");
  } else if (m.delay) {
    db.exec("SAVEPOINT delay;UPDATE intake SET sent=sent-901000");
    console.log("true");
  } else if (m.undo) {
    assert.equal((await (await session()).json()).catalog.length, 1);
    db.exec("ROLLBACK TO delay;RELEASE delay");
    console.log("true");
  } else if (m.reopen) {
    reopen();
    preserved();
    assert.equal((await (await session()).json()).catalog.length, 1);
    console.log("true");
  } else {
    const res = await call("/task", m.headers, m.message);
    console.log(JSON.stringify({ code: res.status, json: await res.text() }));
  }
}
db.close();
