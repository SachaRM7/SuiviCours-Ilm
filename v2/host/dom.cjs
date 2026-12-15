// React/DOM unit test, entirely in memory. Uses the Worker and a reopened, isolated SQLite file.
const { JSDOM, VirtualConsole } = require("jsdom"),
  fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os"),
  assert = require("node:assert/strict");
const { DatabaseSync } = require("node:sqlite"),
  { createHash, randomBytes, createCipheriv } = require("node:crypto");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "ilm-"));
const file = path.join(tmp, "storage");
let db = new DatabaseSync(file);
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
let step = "boot",
  bad = 0;
const pause = () => new Promise((r) => setTimeout(r, 120));
(async () => {
  const worker = (await import(process.env.ILM_TEST_WORKER ?? "./dist/server/index.js")).default;
  for (const file of fs.readdirSync("drizzle").sort()) db.exec(fs.readFileSync("drizzle/"+file, "utf8"));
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
  async function boot() {
    const d = new JSDOM(html, {
      url,
      runScripts: "outside-only",
      virtualConsole: new VirtualConsole().on("jsdomError", () => bad++),
    });
    const w = d.window;
    Object.defineProperty(w.crypto, "subtle", { value: crypto.subtle });
    Object.assign(w, {
      AbortController,
      AbortSignal,
      TextEncoder,
      TextDecoder,
      matchMedia: () => ({ matches: true, addEventListener() {} }),
      scrollTo() {},
      fetch: handle,
    });
    w.HTMLDialogElement.prototype.showModal = function () {
      this.open = true;
    };
    w.HTMLDialogElement.prototype.close = function () {
      this.open = false;
    };
    w.eval(w.document.querySelector("script").textContent);
    await pause();
    await pause();
    return w;
  }
  let w = await boot();
  const el = (id) => w.document.getElementById(id);
  async function click(id) {
    step = id;
    assert(el(id));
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
  function fill(txt) {
    const a = w.document.querySelector("textarea");
    Object.getOwnPropertyDescriptor(
      w.HTMLTextAreaElement.prototype,
      "value",
    ).set.call(a, txt);
    a.dispatchEvent(new w.Event("input", { bubbles: true }));
  }
  await click("tab2");
  await click("module");
  await click("chapters");
  await click("go-chapters-0");
  await click("star");
  await click("annotate");
  fill("test de reprise");
  await pause();
  await click("save");
  await click("read");
  await click("next");
  await click("source");
  await click("compare");
  await click("tab16");
  await click("train");
  fill("réponse");
  await pause();
  await click("reveal");
  assert(!el("partial") && !el("alone"));
  await click("continue");
  await click("tab10");
  assert(
    w.document.querySelectorAll(".row").length ===
      JSON.parse(source).result.words.length,
  );
  await click("tab1");
  await click("figures");
  await click("go-graphics-0");
  assert(w.document.querySelector("figure"));
  await click("tab1");
  await click("session");
  await click("cards");
  await click("go-cards-0");
  assert(w.document.querySelector(".practice"));
  w.close();
  db.close();
  db = new DatabaseSync(file);
  w = await boot();
  step = "resume";
  console.log(
    "events",
    (
      await (await handle("/api/session", { headers: { "X-Ilm": "2" } })).json()
    ).entries?.map((x) => x.event.kind),
    w.document.querySelector("progress").value,
  );
  assert(w.document.querySelector("progress").value === 1);
  await click("tab11");
  assert(w.document.body.textContent.includes("test de reprise"));
  assert(w.document.querySelectorAll(".row:not(#old-notes)").length === 2);
  await click("tab16");
  assert(w.document.body.textContent.includes("réponse"));
  assert(
    w.localStorage.length === 0 && w.sessionStorage.length === 0 && bad === 0,
  );
  w.close();
  console.log(
    "DOM ✓ cours, supports, annotation, favori, progression, rappel et fermeture/réouverture",
  );
})()
  .catch((e) => {
    console.error(
      "DOM refusé",
      step,
      e.name,
      e.stack.match(/dom.cjs:\d+/g),
      bad,
    );
    process.exitCode = 1;
  })
  .finally(() => {
    db.close();
    fs.rmSync(tmp, { recursive: true });
  });
