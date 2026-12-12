const { chromium, webkit } = require("playwright");
const fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os"),
  assert = require("node:assert/strict");
const root = path.join(os.homedir(), ".ilm-d061");
const file = path.join(root, process.argv[2] || "Etude.html");
assert(
  /^Etude(-[0-9]+|-Claude)?\.html$/.test(path.basename(file)) &&
    path.dirname(file) === root,
);
const original = fs.readFileSync(path.join(root, "source.txt"), "utf8");
const fromAPI = path.basename(file) === "Etude-Claude.html";
const revised = fromAPI && fs.existsSync(path.join(root, "revision.json"));
const result = revised
  ? JSON.parse(fs.readFileSync(path.join(root, "revision.json"), "utf8")).result
  : fromAPI
    ? JSON.parse(fs.readFileSync(path.join(root, "candidate.json"), "utf8"))
    : JSON.parse(fs.readFileSync(path.join(root, "editorial.json"), "utf8"))
        .result;
async function verify(engine) {
  const browser = await engine.launch(
    engine === chromium
      ? { executablePath: process.env.CHROMIUM || "/usr/bin/chromium" }
      : {},
  );
  try {
    const p = await browser.newPage({
      viewport: { width: 390, height: 844 },
      serviceWorkers: "block",
    });
    let outbound = 0,
      errors = 0;
    p.setDefaultTimeout(4000);
    p.on("pageerror", () => errors++);
    const local = require("node:url").pathToFileURL(file).href;
    await p.route("**/*", (r) => {
      if (engine === webkit && r.request().url() === local) return r.continue();
      if (engine === chromium && r.request().url() === "https://ilm.invalid/")
        return r.fulfill({
          contentType: "text/html; charset=utf-8",
          body: fs.readFileSync(file),
        });
      outbound++;
      return r.abort();
    });
    await p.goto(engine === webkit ? local : "https://ilm.invalid/");
    const click = (id) => p.click("#" + id);
    await p.waitForSelector("#read");
    if (fromAPI)
      assert(
        (await p.locator("main").textContent()).includes("préparé par Claude"),
      );
    for (const v of [
      "source",
      "passages",
      "words",
      "references",
      "graphics",
      "synthesis",
      "cards",
      "chapters",
      "practice",
    ]) {
      console.log(engine.name(), v);
      await click(v);
      await p.waitForSelector("#back");
      if (v === "source") {
        assert(
          (await p.locator(".verbatim").allTextContents()).join("") ===
            original,
        );
        await p.fill("input", original.match(/[\u0621-\u064a]{3,}/u)[0]);
        assert((await p.locator(".verbatim").count()) > 0);
      } else if (v === "passages") {
        const parts = await p.locator(".leaf > p:not(.meta)").allTextContents();
        assert(
          JSON.stringify(parts) ===
            JSON.stringify(result.passages.map((o) => o.text)),
        );
        assert(
          (await p.locator(".leaf aside").count()) === result.notes.length,
        );
        await click("raw-" + (result.passages.length - 1));
        assert(
          await p
            .locator("#part-" + result.passages.length + ".chosen")
            .count(),
        );
        await click("back");
      } else if (v === "practice") {
        await click("reveal");
        assert(!(await p.locator("#mark-1").count()));
        await click("mark-0");
        await click("retry");
        for (const q of result.practice) {
          assert(
            (await p
              .locator(".practice p:not(.meta)")
              .first()
              .textContent()) === q.question,
          );
          await p.fill("textarea", "…");
          await click("reveal");
          assert(
            (await p.locator(".practice").textContent()).includes(q.answer),
          );
          await click("mark-1");
        }
        await click("restart");
        await p.waitForSelector("textarea");
      } else {
        const proofs = await p.locator("blockquote").allTextContents();
        assert(
          JSON.stringify(proofs) ===
            JSON.stringify(result[v].map((o) => o.proof)),
        );
        await p
          .locator("details")
          .evaluateAll((ds) => ds.forEach((d) => (d.open = true)));
        if (v === "chapters") {
          await p.locator("details button").first().click();
          await p.waitForSelector(".chosen");
          await click("back");
          await click("train");
          await p.waitForSelector("textarea");
          await click("back");
        }
      }
      await click("bigger");
      for (const width of [320, 390, 430, 1024]) {
        await p.setViewportSize({ width, height: 844 });
        await p.evaluate(() => document.fonts.ready);
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
      }
      await click("smaller");
      await click("back");
    }
    await click("origin");
    await click("close");
    assert(!(await p.locator("article").count()));
    assert(!outbound && !errors);
    console.log("OK · local, FR/AR, contexte, rappel, largeurs, aucune sortie");
  } finally {
    await browser.close();
  }
}
verify(chromium)
  .then(() => verify(webkit))
  .catch((e) => {
    console.error(e.name, e.stack.match(/study\.cjs:\d+/g));
    process.exitCode = 1;
  });
