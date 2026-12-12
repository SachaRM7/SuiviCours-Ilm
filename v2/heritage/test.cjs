// React/DOM unit test, entirely in memory. Uses the Worker and a reopened, isolated SQLite file.
const { JSDOM, VirtualConsole } = require("jsdom"),
  fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os"),
  assert = require("node:assert/strict");
const { DatabaseSync } = require("node:sqlite"),
  { createHash, randomBytes, createCipheriv } = require("node:crypto");
const db = new DatabaseSync(":memory:");
const url = "https://owner.invalid",
  source = fs.readFileSync(path.join(os.homedir(), ".ilm-d061/upload.json"));
const env = {
  ILM_OWNER: "owner@invalid.test",
  ILM_KEY: randomBytes(32).toString("hex"),
  ILM_ORIGIN: url,
  ILM_DIGEST: createHash("sha256").update(source).digest("hex"),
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
const auth = {
  "oai-authenticated-user-id": "local",
  "oai-authenticated-user-email": env.ILM_OWNER,
};
let diag = [],
  step = "boot",
  bad = 0;
const pause = () => new Promise((r) => setTimeout(r, 45));
(async () => {
  const worker = (await import(process.env.ILM_TEST_WORKER)).default;
  for (const f of fs
    .readdirSync("host/drizzle")
    .filter((t) => t.endsWith(".sql"))
    .sort())
    db.exec(fs.readFileSync("host/drizzle/" + f, "utf8"));
  env.ILM_CATALOG = "1";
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
  db.prepare("INSERT INTO library VALUES(1,?,?)").run(env.ILM_DIGEST, payload);
  const handle = (p, opts = {}) =>
    worker.fetch(
      new Request(url + p, {
        ...opts,
        headers: { ...auth, Origin: url, ...opts.headers },
      }),
      env,
    );
  const shell = await handle("/"),
    html = await shell.text();
  assert(
    shell.headers.get("Content-Security-Policy").includes(
      createHash("sha256")
        .update(
          html.slice(html.indexOf("<script>") + 8, html.indexOf("</script>")),
        )
        .digest("base64"),
    ),
  );
  async function boot(deepLink = url) {
    const d = new JSDOM(html, {
      url: deepLink,
      runScripts: "outside-only",
      virtualConsole: new VirtualConsole().on("jsdomError", (e) => {
        bad++;
        diag.push([
          "ui",
          e.detail?.name,
          e.detail?.stack?.match(/<anonymous>:[0-9]+:[0-9]+/g)?.slice(0, 3),
        ]);
      }),
    });
    const w = d.window;
    Object.defineProperty(w.crypto, "subtle", { value: crypto.subtle });
    Object.assign(w, {
      TextEncoder,
      AbortController,
      AbortSignal,
      TextDecoder,
      matchMedia: () => ({ matches: true, addEventListener() {} }),
      scrollTo() {},
      fetch: async (...a) => {
        const r = await handle(...a);
        diag.push(r.status);
        return r;
      },
    });
    w.HTMLDialogElement.prototype.showModal = function () {
      this.open = true;
    };
    w.HTMLDialogElement.prototype.close = function () {
      this.open = false;
    };
    w.URL.createObjectURL = () => "blob:local";
    w.URL.revokeObjectURL = () => {};
    w.eval(w.document.querySelector("script").textContent);
    await pause();
    await pause();
    return w;
  }

  const endpoint = "/api/heritage";
  const service = (data, proof) =>
    worker.fetch(
      new Request(url + endpoint, {
        method: "POST",
        body: data,
        headers: { "X-Ilm-Proof": proof, "Content-Type": "application/json" },
      }),
      env,
    );
  const asset = (key) =>
    handle(endpoint, {
      headers: { "X-Ilm": "2", ...(key ? { "X-Ilm-Piece": key } : {}) },
    });
  assert.equal((await asset()).status, 404);
  assert.equal((await service("{}", "")).status, 403);
  const compiled = await worker.fetch(
    new Request(url + endpoint, { headers: { "X-Ilm": "2" } }),
    env,
  );
  assert.equal(compiled.status, 403);
  const say = (value) => process.stdout.write(JSON.stringify(value) + "\n");
  const input = require("node:readline").createInterface({
    input: process.stdin,
  });
  let test;
  for await (const line of input) {
    const packet = JSON.parse(line);
    if (packet.test) {
      test = packet;
      break;
    }
    const res = await service(packet.data, packet.proof);
    if (res.status !== 200) {
      say({ error: res.status });
      return;
    }
    say(await res.json());
  }
  assert.equal((await asset(test.source)).status, 403);
  step = "catalog";
  const bytes = async (f) => {
    const pieces = [];
    for (const k of f.parts)
      pieces.push(Buffer.from((await (await asset(k)).json()).base, "base64"));
    const b = Buffer.concat(pieces);
    assert.equal(createHash("sha256").update(b).digest("hex"), f.digest);
    return b;
  };
  const catalog = JSON.parse(await bytes(await (await asset()).json()));
  assert.deepEqual(catalog, test.catalog);
  let supports = 0,
    files = 0,
    versions = 0,
    refs = 0;
  for (const entry of catalog.courses) {
    const details = JSON.parse(await bytes(entry.file));
    for (const media of [...details.images, ...details.audio]) {
      await bytes(media);
      files++;
    }
    for (const item of details.items) versions += item.history.length;
    refs += details.refs.length;
    supports += details.items.length;
  }
  const words = JSON.parse(await bytes(catalog.lexicon)).length;
  step = "routes";
  const { default: legacy } = await import(
    path.join(
      path.dirname(process.env.ILM_TEST_WORKER),
      "../../legacy-index.mjs",
    )
  );
  for (const [alias, target] of Object.entries(legacy.targets)) {
    const r = await handle("/r/" + alias);
    assert.equal(r.status, 302);
    assert.equal(r.headers.get("Location"), url + "/#v1/" + target);
    const [key, assetKey, sub] = target.split("/");
    if (
      ["index", "words", "review"].includes(key) ||
      catalog.modules.some((m) => m.key === key)
    )
      continue;
    const c = catalog.courses.find((x) => x.key === key);
    assert(c);
    if (!assetKey || assetKey === "refs") continue;
    const data = JSON.parse(await bytes(c.file));
    if (assetKey === "images") assert(data.images[+sub]);
    else assert(data.items.find((x) => x.key === assetKey));
  }
  step = "study";
  const study = (data, origin = url) =>
    handle("/api/study", {
      headers: {
        "X-Ilm": "2",
        "Content-Type": "application/json",
        Origin: origin,
      },
      method: data ? "POST" : "GET",
      body: JSON.stringify(data),
    });
  assert.equal(
    (
      await worker.fetch(
        new Request(url + "/api/study", { headers: { "X-Ilm": "2" } }),
        env,
      )
    ).status,
    403,
  );
  const version = legacy.edition,
    at = catalog.courses[0].key;
  const post = {
    base: 0,
    version,
    op: crypto.randomUUID(),
    event: { kind: "note", at, value: "isolated" },
  };
  assert.equal((await study(post, "https://other.invalid")).status, 403);
  assert.equal(
    (await study({ ...post, event: { ...post.event, at: "bad" } })).status,
    400,
  );
  const concurrent = await Promise.all([
    study(post),
    study({ ...post, op: crypto.randomUUID() }),
  ]);
  assert.deepEqual(concurrent.map((r) => r.status).sort(), [200, 409]);
  const winner = (await (await study()).json()).entries[0];
  assert.equal((await study({ ...post, op: winner.op })).status, 200);
  assert.equal((await (await study()).json()).entries.length, 1);
  assert.equal(
    (await (await handle("/api/session", { headers: { "X-Ilm": "2" } })).json())
      .entries.length,
    0,
  );
  step = "dom";
  let w = await boot();
  const el = (id) => w.document.getElementById(id);
  async function click(id) {
    step = id;
    await until(() => el(id));
    for (
      let i = 0;
      i < 35 &&
      (el(id)?.disabled ||
        w.document.querySelector(".saved")?.textContent.includes("…"));
      i++
    )
      await pause();
    assert(!el(id).disabled);
    el(id).click();
    await pause();
  }
  async function until(fn) {
    for (let i = 0; i < 500; i++) {
      if (fn()) return;
      await pause();
    }
    diag.push([
      "timeout",
      !!el("again"),
      w.document.querySelectorAll("button").length,
    ]);
    throw Error("timeout");
  }
  await until(() => el("tab2"));
  await click("tab2");
  await until(() => el("v1-module-0"));
  const visited = new Set();
  let displayed = 0;
  for (const [j, m] of catalog.modules.entries()) {
    await click("v1-module-" + j);
    await until(() => w.location.hash.endsWith(m.key));
    const group = catalog.courses.filter((c) => c.module === m.key);
    for (const [k, c] of group.entries()) {
      await until(() => el("v1-course-" + k));
      await click("v1-course-" + k);
      await until(() => el("v1-words"));
      assert(w.location.hash.endsWith(c.key));
      visited.add(c.key);
      if (!c.supports)
        assert(
          w.document
            .querySelector(".heritage")
            .textContent.includes("Aucun support"),
        );
      for (let n = 0; n < c.supports; n++) {
        await click("v1-support-" + n);
        await until(() => el("v1-original"));
        await click("v1-original");
        assert(w.document.querySelector(".heritage .mine").textContent.length);
        displayed++;
        await click("back");
        await until(() => el("v1-words"));
      }
      for (const type of ["images", "audio"]) {
        for (let pos = 0; pos < c[type]; pos++) {
          await click(type + "-" + pos);
          await until(() =>
            w.document.querySelector(
              ".heritage " + (type === "audio" ? "audio" : "img"),
            ),
          );
          await click("back");
          await until(() => el("v1-words"));
        }
      }
      await click("back");
    }
    await click("back");
    await until(() => el("v1-module-0"));
  }
  step = "return";
  await click("tab1");
  assert.equal(w.location.hash, "");
  assert.equal(visited.size, catalog.courses.length);
  assert.equal(displayed, supports);
  let fresh = 0;
  for (const entry of catalog.courses) {
    w.close();
    w = await boot(url + "/#v1/" + entry.key);
    await until(() => el("v1-words"));
    assert(
      w.document.querySelector(".heritage h1").textContent.includes(entry.name),
    );
    fresh++;
  }
  w.close();
  const ref = catalog.courses.find((x) => x.supports);
  w = await boot(url + "/#v1/" + ref.key);
  await click("study-begin");
  await until(() => el("study-next"));
  await click("archive-star");
  await click("archive-read");
  await click("archive-note");
  const area = w.document.querySelector(".marks textarea");
  Object.getOwnPropertyDescriptor(
    w.HTMLTextAreaElement.prototype,
    "value",
  ).set.call(area, "test • العلم");
  area.dispatchEvent(new w.Event("input", { bubbles: true }));
  await click("archive-save");
  await until(() =>
    w.document.querySelector(".marks .mine")?.textContent.includes("العلم"),
  );
  w.close();
  w = await boot(url + "/#v1/review");
  await click("recall-reveal");
  await click("recall-alone");
  w.close();
  w = await boot(url + "/#v1/notebook");
  await until(() =>
    w.document.querySelector(".heritage")?.textContent.includes("العلم"),
  );
  const persisted = (await (await study()).json()).entries;
  assert.deepEqual(
    persisted.map((e) => e.event.kind),
    ["note", "star", "read", "note", "recall"],
  );
  assert.equal(db.prepare("select count(*) as n from recovery").get().n, 5);
  assert.equal(
    db.prepare("select * from journal except select * from recovery").all()
      .length,
    0,
  );
  assert.equal(bad, 0);
  say({
    ok: true,
    courses: visited.size,
    displayed,
    fresh,
    links: Object.keys(legacy.targets).length,
    study: persisted.length,
    versions,
    refs,
    files,
    words,
  });
  w.close();
  process.exit(0);
})().catch((err) => {
  console.log(
    JSON.stringify({
      diag: diag.slice(-7),
      ok: false,
      step,
      reason: err.name,
      at: err.stack?.match(/test.cjs:(\d+)/)?.[1],
    }),
  );
  process.exit(1);
});
