const { DatabaseSync } = require("node:sqlite");
const { readFileSync, readdirSync } = require("node:fs"),
  { createHash, randomBytes, createCipheriv } = require("node:crypto"),
  assert = require("node:assert/strict");
const hash = (s) => createHash("sha256").update(s).digest("hex");
const db = new DatabaseSync(":memory:");
for (const f of readdirSync("host/drizzle")
  .filter((t) => t.endsWith(".sql"))
  .sort())
  db.exec(readFileSync("host/drizzle/" + f, "utf8"));
const base = "https://owner.invalid",
  key = randomBytes(32);
const env = {
  ILM_OWNER: "owner@invalid.test",
  ILM_KEY: key.toString("hex"),
  ILM_ORIGIN: base,
  ILM_CATALOG: "1",
  DB: {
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
  "oai-authenticated-user-id": "test",
  "oai-authenticated-user-email": env.ILM_OWNER,
};
function seal(scope, text) {
  const iv = randomBytes(12),
    c = createCipheriv("aes-256-gcm", key, iv);
  c.setAAD(Buffer.from(scope));
  return (
    iv.toString("base64") +
    "." +
    Buffer.concat([c.update(text), c.final(), c.getAuthTag()]).toString(
      "base64",
    )
  );
}
const source = "Étudier les mots du cours avec attention. العلم";
function candidate(blocks) {
  const link = { source: 1, proof: blocks[0].text };
  return {
    passages: blocks.map((b) => ({
      speaker: b.speaker,
      text: b.text,
      status: "teaching",
      constraints: [],
    })),
    notes: [],
    references: [],
    synthesis: [{ ...link, point: "Les mots du cours" }],
    chapters: [
      {
        ...link,
        title: "Retenir les mots",
        body: "Étudier les mots du cours avec attention.",
      },
    ],
    words: [
      { ...link, ar: "العلم", fr: "Le savoir", use: "Le vocabulaire du cours" },
    ],
    practice: [
      {
        ...link,
        question: "Que doit-on étudier ?",
        answer: "Les mots du cours.",
        criteria: "Les mots",
        explanation: "Le vocabulaire du cours.",
      },
    ],
    cards: [
      { ...link, concept: "Le cours", explanation: "Étudier avec attention" },
    ],
    graphics: [
      {
        ...link,
        title: "Étudier les mots",
        left: "Le cours",
        relation: "contient",
        right: "des mots",
        context: "Étudier le vocabulaire du cours",
      },
    ],
  };
}
let mode = "ok",
  sent = 0,
  calls = 0;
(async () => {
  const worker = (await import(process.env.ILM_TEST_WORKER)).default;
  const { model, split, admit, budget } = await import("./manual-content.mjs");
  const { contextualize, readingResult } = await import("./manual-content.mjs");
  const blocks = split(source),
    plain = candidate(blocks);
  plain.passages[0].constraints = ["العلم"];
  const old = contextualize(structuredClone(plain), blocks);
  const sealed = JSON.stringify(old);
  assert.deepEqual(readingResult(old), plain);
  assert.equal(JSON.stringify(old), sealed);
  const future = await admit({ raw: source }, blocks, old, hash);
  assert.deepEqual(future.result, plain);
  assert.deepEqual(readingResult(future.result), plain);
  const unrelated = structuredClone(plain);
  unrelated.synthesis[0].point += "\nContexte original · citation volontaire";
  assert.deepEqual(readingResult(unrelated), unrelated);
  const original = await admit(
    { raw: source, module: "Module initial", title: "Introduction" },
    split(source),
    candidate(split(source)),
    hash,
  );
  const book = JSON.stringify(original);
  env.ILM_DIGEST = hash(book);
  db.prepare("INSERT INTO library VALUES(1,?,?)").run(
    env.ILM_DIGEST,
    seal("book:" + env.ILM_DIGEST, book),
  );
  const catalog = JSON.stringify({
      modules: [{ key: "archive", name: "Langue arabe" }],
      courses: [],
      marks: [],
    }),
    part = Buffer.from(catalog).toString("base64"),
    d = hash(part),
    manifest = JSON.stringify({
      index: {
        parts: [d],
        size: Buffer.byteLength(catalog),
        digest: hash(catalog),
      },
      packets: { [d]: "reader" },
    });
  db.prepare("INSERT INTO heritage_piece VALUES(?,?,?)").run(
    d,
    "reader",
    seal("v1/reader/" + d, part),
  );
  db.prepare("INSERT INTO heritage_release VALUES(1,?,?)").run(
    hash(manifest),
    seal("v1/catalog/" + hash(manifest), manifest),
  );
  const call = (path, body, h = {}) =>
    worker.fetch(
      new Request(base + path, {
        method: body ? "POST" : "GET",
        headers: {
          ...auth,
          Origin: base,
          "X-Ilm": "2",
          "Content-Type": "application/json",
          ...h,
        },
        body: body ? JSON.stringify(body) : undefined,
      }),
      env,
    );
  const manual = async (body) => (await call("/api/manual", body)).json();
  const credential = "sk-ant-" + randomBytes(35).toString("hex");
  global.fetch = async (url, options) => {
    calls++;
    assert.equal(options.redirect, "manual");
    if (mode === "redirect")
      return new Response(null, {
        status: 307,
        headers: { Location: "https://other.invalid/" },
      });
    if (mode === "refused")
      return Response.json(
        { error: { type: "authentication_error" } },
        { status: 401 },
      );
    assert.equal(options.headers["x-api-key"], credential);
    assert.equal(new URL(url).origin, "https://api.anthropic.com");
    if (url.endsWith("/models/" + model))
      return Response.json({
        id: model,
        capabilities: { structured_outputs: { supported: true } },
        max_input_tokens: 1000000,
        max_tokens: 64000,
      });
    if (url.endsWith("/count_tokens"))
      return Response.json({ input_tokens: mode === "length" ? 80001 : 4500 });
    assert(url.endsWith("/messages"));
    if (JSON.parse(options.body).max_tokens === 1200) {
      return Response.json({
        role: "assistant",
        model,
        stop_reason: "end_turn",
        content: [
          {
            type: "text",
            text: JSON.stringify({
              niveau: "partiel",
              acquis: "Les mots",
              precision: "La méthode manque.",
              relance: "Comment ?",
              preuve: source,
            }),
          },
        ],
      });
    }
    sent++;
    if (mode === "uncertain") throw Error("interrupted");
    const req = JSON.parse(options.body),
      blocks = JSON.parse(req.messages[0].content);
    assert(
      req.stream &&
        req.model === model &&
        req.max_tokens * 20 + 4500 * 4 <= 5000000,
    );
    const data = candidate(blocks);
    if (mode === "badproof") data.chapters[0].proof = "Absent du texte";
    const events = [
      {
        type: "message_start",
        message: {
          id: "local",
          model,
          role: "assistant",
          usage: { input_tokens: 4500 },
        },
      },
      {
        type: "content_block_delta",
        delta: { type: "text_delta", text: JSON.stringify(data) },
      },
      {
        type: "message_delta",
        delta: {
          stop_reason: mode === "truncated" ? "max_tokens" : "end_turn",
        },
        usage: { output_tokens: 800 },
      },
      { type: "message_stop" },
    ];
    return new Response(
      events.map((e) => "data: " + JSON.stringify(e) + "\n\n").join(""),
      { headers: { "content-type": "text/event-stream" } },
    );
  };
  const args = {
    op: "store",
    title: "Essai",
    raw: source + " de la deuxième séance.",
    moduleId: "archive",
    complete: true,
  };
  const send = (id) => ({
    id,
    op: "generate",
    cap: 10000000,
    model,
    credential,
    consent: true,
  });
  assert.equal(
    (await call("/api/manual", args, { Origin: "https://other.invalid" }))
      .status,
    403,
  );
  assert.equal(
    (await call("/api/manual", null, { "oai-authenticated-user-id": "" }))
      .status,
    403,
  );
  assert.equal((await manual()).modules.length, 2);
  assert.equal((await manual({ ...args, raw: source })).state, "duplicate");
  assert.equal((await manual({ ...args, complete: false })).state, "invalid");
  assert.equal(
    (await manual({ ...args, raw: "A".repeat(200000) })).state,
    "invalid",
  );
  assert.equal(
    (await call("/api/manual", { ...args, moduleId: "other" })).status,
    403,
  );
  assert.equal(calls, 0);
  const browser = await require("playwright").webkit.launch({ headless: true });
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      serviceWorkers: "block",
    });
    page.setDefaultTimeout(5000);
    page.on("pageerror", (err) => console.error(err.name));
    await page.route("**/*", async (route) => {
      const req = route.request(),
        u = new URL(req.url());
      if (u.origin !== base) return route.abort();
      const res = await worker.fetch(
        new Request(req.url(), {
          method: req.method(),
          headers: { ...req.headers(), ...auth, origin: base },
          body: req.postData() ?? undefined,
        }),
        env,
      );
      await route.fulfill({
        status: res.status,
        headers: Object.fromEntries(res.headers),
        body: await res.text(),
      });
    });
    const connect = { action: "connect", credential };
    for (const h of [
      { Origin: "https://other.invalid" },
      { "oai-authenticated-user-id": "" },
      { "Sec-Fetch-Site": "cross-site" },
    ]) {
      assert.equal((await call("/api/provider", connect, h)).status, 403);
    }
    assert.equal(calls, 0);
    page.on("response", async (r) => {
      if (r.url().includes("/api/"))
        assert(!(await r.text()).includes(credential));
    });
    await page.goto(base + "/#opus");
    await page.waitForSelector("#provider-key");
    if (process.env.ILM_TUTOR_SCREEN)
      await page.screenshot({
        path: process.env.ILM_TUTOR_SCREEN + ".start.png",
        fullPage: true,
      });
    await page.fill("#provider-key", credential);
    await page.click("#provider-connect");
    await page.waitForSelector("#provider-remove");
    assert.equal(calls, 1);
    assert(!db.serialize().includes(Buffer.from(credential)));
    assert.equal((await manual()).connected, true);
    assert.equal(
      (
        await (
          await call("/api/manual", null, {
            "oai-authenticated-user-id": "other",
          })
        ).json()
      ).connected,
      false,
    );
    mode = "redirect";
    assert.equal(
      (await (await call("/api/provider", connect)).json()).state,
      "offline",
    );
    mode = "refused";
    assert.equal(
      (await (await call("/api/provider", connect)).json()).state,
      "key",
    );
    mode = "ok";
    await page.reload();
    await page.waitForSelector("#provider-remove");
    assert.equal(await page.locator("#provider-key").count(), 0);
    assert(
      await page.evaluate(
        () => localStorage.length === 0 && sessionStorage.length === 0,
      ),
    );
    await page.goto(base + "/");
    await page.click("#tab2");
    await page.click("#add-course");
    await page.waitForSelector("#manual-module");
    await page.selectOption("#manual-module", "archive");
    await page.fill("#manual-title", "Séance de lecture");
    await page.fill("#manual-source", args.raw);
    await page.check("#manual-complete");
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    if (process.env.ILM_SCREEN)
      await page.screenshot({ path: process.env.ILM_SCREEN, fullPage: true });
    await page.click("#manual-create");
    await page.waitForSelector("#chapters");
    assert.equal(sent, 1);
    assert.equal(await page.textContent("main h1"), "Langue arabe");
    await page.reload();
    await page.click("#tab2");
    await page.click("#edition-1");
    await page.waitForSelector("#chapters");
    await page.click("#tab16");
    await page.click("#train");
    await page.fill("textarea", "Les mots");
    await page.waitForSelector("#ask-opus");
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    if (process.env.ILM_TUTOR_SCREEN)
      await page.screenshot({
        path: process.env.ILM_TUTOR_SCREEN,
        fullPage: true,
      });
    await page.click("#ask-opus");
    await page.getByText("La méthode manque.").waitFor();
    await page.click("#menu");
    await page.click("#provider-settings");
    await page.click("#provider-remove");
    await page.click("#provider-confirm");
    await page.waitForSelector("#provider-key");
    assert.equal((await manual()).connected, false);
    await page.goto(base + "/#add");
    await page.fill("#manual-title", "Brouillon");
    await page.fill("#manual-source", args.raw + " brouillon sans traitement");
    await page.check("#manual-complete");
    await page.click("#manual-store");
    await page.waitForSelector("#manual-status");
    await page.reload();
    await page.click("#manual-draft-0");
    await page.waitForSelector("#provider-key");
    await page.fill("#provider-key", credential);
    await page.click("#provider-connect");
    await page.waitForSelector("#manual-generate");
    assert.equal(await page.locator("#provider-key").count(), 0);
    await call("/api/provider", { action: "disconnect" });
    assert.equal(sent, 1);
  } finally {
    await browser.close();
  }
  assert.equal((await manual(args)).state, "duplicate");
  const list = (await (await call("/api/session")).json()).catalog;
  const published = await (
    await call("/api/session", null, { "X-Ilm-Edition": list[1].version })
  ).json();
  assert.equal(published.book.blocks.map((b) => b.text).join(""), args.raw);
  assert.equal(published.book.result.graphics.length, 1);
  assert.equal(published.book.model, model);
  assert(
    published.entries.some(
      (e) =>
        e.event.kind === "attempt" &&
        JSON.parse(e.event.value).feedback?.niveau === "partiel",
    ),
  );
  assert(
    !JSON.stringify(db.prepare("SELECT * FROM intake").all()).includes(
      credential,
    ),
  );
  assert(!db.serialize().includes(Buffer.from(args.raw)));
  const create = async (n) =>
    (await manual({ ...args, raw: args.raw + " Suite " + n })).id;
  const offered = await create(6);
  assert.equal(
    (await manual({ ...send(offered), op: "offer" })).state,
    "offered",
  );
  assert.equal((await manual(send(offered))).state, "offered");
  assert.equal((await call("/api/manual/relay", { op: "pickup" })).status, 403);
  const child = require("node:child_process").spawn(
    "python3",
    ["-B", "heritage/test_manual_relay.py"],
    { stdio: ["pipe", "pipe", "inherit"] },
  );
  const done = new Promise((resolve) => child.on("exit", resolve));
  child.stdin.write(
    JSON.stringify(candidate(split(args.raw + " Suite 6"))) + "\n",
  );
  const lines = require("node:readline").createInterface({
    input: child.stdout,
  });
  let steps = [];
  for await (const line of lines) {
    const packet = JSON.parse(line);
    const signed = () =>
      worker.fetch(
        new Request(base + "/api/manual/relay", {
          method: "POST",
          headers: {
            "X-Ilm": "2",
            "X-Ilm-Proof": packet.proof,
            "content-type": "application/json",
          },
          body: packet.data,
        }),
        env,
      );
    const res = await signed();
    assert.equal(res.status, 200);
    const response = await res.json();
    steps.push(response.state);
    if (response.state === "once") assert.equal((await signed()).status, 403);
    child.stdin.write(JSON.stringify(response) + "\n");
  }
  assert.equal(await done, 0);
  assert.deepEqual(steps, ["offered", "once", "published", "empty"]);
  const id = await create(1);
  mode = "length";
  assert.equal((await manual(send(id))).state, "length");
  assert.equal(sent, 1);
  mode = "ok";
  await Promise.all([manual(send(id)), manual(send(id))]);
  assert.equal(sent, 2);
  assert.equal((await manual(send(id))).state, "published");
  assert.equal(sent, 2);
  mode = "truncated";
  assert.equal((await manual(send(await create(2)))).state, "review");
  mode = "badproof";
  assert.equal((await manual(send(await create(3)))).state, "review");
  mode = "uncertain";
  const pending = await create(4);
  assert.equal((await manual(send(pending))).state, "uncertain");
  assert.equal((await manual(send(pending))).state, "uncertain");
  assert.equal(sent, 5);
  assert.equal((await manual(send(await create(5)))).state, "busy");
  assert.equal(sent, 5);
  assert.equal(
    db.prepare("SELECT count(*) n FROM intake WHERE state='published'").get().n,
    3,
  );
  assert.equal(budget({}, 80000), null);
  for (const n of [100, 15000, 20000, 24125, 49000]) {
    const p = budget({}, n);
    assert(p.held <= 5000000 && p.held === p.input * 4 + p.limit * 20);
  }
  const attempt = {
    version: env.ILM_DIGEST,
    op: crypto.randomUUID(),
    base: 0,
    evaluate: true,
    consent: "opus-once",
    event: {
      at: "practice:0",
      kind: "attempt",
      value: JSON.stringify({ answer: "les mots", rating: "written" }),
    },
  };
  assert.equal((await call("/api/record", attempt)).status, 403);
  env.ILM_TUTOR = "1";
  env.ANTHROPIC_API_KEY = credential;
  let graded = 0;
  global.fetch = async (url, options) => {
    assert.equal(options.redirect, "manual");
    if (url.endsWith("count_tokens"))
      return Response.json({ input_tokens: 800 });
    assert.equal(url, "https://api.anthropic.com/v1/messages");
    graded++;
    return Response.json({
      model,
      role: "assistant",
      stop_reason: "end_turn",
      content: [
        {
          type: "text",
          text: JSON.stringify({
            niveau: "partiel",
            acquis: "Les mots",
            precision: "La méthode manque.",
            relance: "Comment ?",
            preuve: graded === 1 ? source : "citation inventée",
          }),
        },
      ],
    });
  };
  const submit = async (a) =>
    JSON.parse((await (await call("/api/record", a)).json()).event.value);
  assert.equal((await submit(attempt)).rating, "partiel");
  assert.equal((await call("/api/record", attempt)).status, 409);
  assert.equal(
    (await submit({ ...attempt, op: crypto.randomUUID(), base: 1 }))
      .interrupted,
    true,
  );
  assert.equal(graded, 2);
  delete env.ANTHROPIC_API_KEY;
  const propose = (base) => ({
    ...attempt,
    op: "feedface-" + crypto.randomUUID().slice(9),
    base,
    consent: "opus-020",
  });
  const withdrawn = propose(2),
    asked = propose(3);
  assert.equal((await submit(withdrawn)).rating, "requested");
  const cancel = (op) =>
    call("/api/record", { cancel: op, version: env.ILM_DIGEST });
  assert.equal((await cancel(withdrawn.op)).status, 200);
  assert.equal((await submit(asked)).rating, "requested");
  assert.equal(
    (await call("/api/tutor/relay", { action: "list" })).status,
    403,
  );
  const tutor = require("node:child_process").spawn(
    "python3",
    ["-B", "heritage/test_manual_relay.py", "tutor"],
    { stdio: ["pipe", "pipe", "inherit"] },
  );
  const exit = new Promise((resolve) => tutor.on("exit", resolve));
  tutor.stdin.write(
    JSON.stringify({
      niveau: "partiel",
      acquis: "Les mots",
      precision: "La méthode manque.",
      relance: "Comment ?",
      preuve: source,
    }) + "\n",
  );
  for await (const line of require("node:readline").createInterface({
    input: tutor.stdout,
  })) {
    const packet = JSON.parse(line);
    const forward = () =>
      worker.fetch(
        new Request(base + "/api/tutor/relay", {
          method: "POST",
          headers: {
            "X-Ilm": "2",
            "X-Ilm-Proof": packet.proof,
            "content-type": "application/json",
          },
          body: packet.data,
        }),
        env,
      );
    const res = await forward();
    assert.equal(res.status, 200);
    const data = await res.json();
    if (data.request || data.state) assert.equal((await forward()).status, 403);
    tutor.stdin.write(JSON.stringify(data) + "\n");
  }
  assert.equal(await exit, 0);
  assert.equal((await cancel(asked.op)).status, 409);
  const history = (await (await call("/api/session")).json()).entries.map((e) =>
    JSON.parse(e.event.value),
  );
  assert.equal(history[2].rating, "cancelled");
  assert.equal(history[3].feedback.preuve, source);
  console.log(
    "OK WebKit 390 · connect/isolate/reload/revoke/draft/signed relay/Opus mock/publication/direct feedback/read · isolation, budgets, duplicates, concurrent, truncation, proof, uncertainty",
  );
})().catch((err) => {
  console.error(
    err.name,
    err.message.slice(0, 320),
    err.stack?.match(/manual.test.cjs:\d+/g),
  );
  process.exitCode = 1;
});
