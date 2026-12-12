import { DatabaseSync } from "node:sqlite";
import { readFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { randomBytes, createHash, createCipheriv } from "node:crypto";
import { strict as assert } from "node:assert";
import worker from "./dist/server/index.js";
const tmp = mkdtempSync(join(tmpdir(), "ilm-check-")),
  file = join(tmp, "check.db");
let db = new DatabaseSync(file);
db.exec(readFileSync("drizzle/0000_library.sql", "utf8"));
const base = "https://target.invalid";
const env = {
  ILM_OWNER: "owner@invalid.test",
  ILM_KEY: randomBytes(32).toString("hex"),
  ILM_ORIGIN: base,
  DB: {
    prepare(q) {
      return {
        bind(...values) {
          this.args = values;
          return this;
        },
        first() {
          return db.prepare(q).get(...(this.args ?? []));
        },
        run() {
          return db.prepare(q).run(...(this.args ?? []));
        },
        all() {
          return { results: db.prepare(q).all(...(this.args ?? [])) };
        },
      };
    },
  },
};
const call = (path, h = {}, body) =>
  worker.fetch(
    new Request(base + path, {
      headers: h,
      method: body ? "POST" : "GET",
      body,
    }),
    env,
  );
const auth = {
  "oai-authenticated-user-id": "local",
  "oai-authenticated-user-email": env.ILM_OWNER,
  "X-Ilm": "2",
};
for (const path of ["/", "/api/session", "/api/record", "/init", "/other"]) {
  for (const h of [
    {},
    { ...auth, "oai-authenticated-user-email": "other@invalid.test" },
  ])
    assert.equal((await call(path, h)).status, 403);
}
assert.equal(
  (
    await worker.fetch(
      new Request("https://other.invalid/", { headers: auth }),
      env,
    )
  ).status,
  403,
);
assert.equal((await call("/", auth)).status, 200);
assert.equal((await call("/api/session", auth)).status, 503);
if (process.argv[2]) {
  const source = readFileSync(process.argv[2]);
  const book = JSON.parse(source);
  env.ILM_DIGEST = createHash("sha256").update(source).digest("hex");
  const iv = randomBytes(12),
    cipher = createCipheriv("aes-256-gcm", Buffer.from(env.ILM_KEY, "hex"), iv);
  cipher.setAAD(Buffer.from("book:" + env.ILM_DIGEST));
  const payload =
    iv.toString("base64") +
    "." +
    Buffer.concat([
      cipher.update(source),
      cipher.final(),
      cipher.getAuthTag(),
    ]).toString("base64");
  db.prepare("INSERT INTO library(slot,edition,body) VALUES(1,?,?)").run(
    env.ILM_DIGEST,
    payload,
  );
  assert.equal((await call("/init", {}, payload)).status, 403);
  const nonce = randomBytes(16).toString("hex");
  const proof = createHash("sha256")
    .update(env.ILM_KEY + ":ready:" + nonce)
    .digest("hex");
  assert.equal(
    (await call("/ready", { "X-Ilm-Check": nonce + "." + proof }, "{}"))
      .status,
    204,
  );
  const post = (body, h = {}) =>
    call(
      "/api/record",
      { ...auth, Origin: base, "Content-Type": "application/json", ...h },
      JSON.stringify(body),
    );
  const write = (base, event) => ({
    op: crypto.randomUUID(),
    base,
    event,
    version: env.ILM_DIGEST,
  });
  const note = write(0, {
    kind: "note",
    at: "chapters:0",
    value: "test-confidentiel",
  });
  assert.equal(
    (
      await post(note, {
        origin: "https://other.invalid",
        Origin: "https://other.invalid",
      })
    ).status,
    403,
  );
  assert.equal((await post({ ...note, version: "old" })).status, 409);
  assert.equal((await post(note)).status, 200);
  assert.equal((await post(note)).status, 200);
  const make = () =>
    post(write(1, { kind: "star", at: "cards:1", value: "1" }));
  assert.deepEqual(
    (await Promise.all([make(), make()])).map((r) => r.status).sort(),
    [200, 409],
  );
  assert.equal(
    (
      await post(
        write(2, {
          kind: "attempt",
          at: "practice:0",
          value: JSON.stringify({ answer: "", rating: "seen" }),
        }),
      )
    ).status,
    200,
  );
  assert.equal(
    (await post(write(3, { kind: "position", at: "chapters:1", value: "" })))
      .status,
    200,
  );
  db.close();
  db = new DatabaseSync(file);
  const res = await call("/api/session", auth);
  assert.equal(res.headers.get("cache-control").includes("no-store"), true);
  const data = await res.json();
  assert.equal(data.entries.length, 4);
  assert.equal(data.entries[0].event.value, note.event.value);
  assert(
    data.book.release === book.release &&
      JSON.stringify(data.book) === JSON.stringify(book),
  );
  assert.equal(db.prepare("SELECT count(*) n FROM recovery").get().n, 4);
  assert(!readFileSync(file).includes("test-confidentiel"));
  env.ILM_LOCK = "1";
  assert.equal((await call("/api/session", auth)).status, 403);
}
db.close();
rmSync(tmp, { recursive: true });
console.log("Contrôles du Worker réussis");
