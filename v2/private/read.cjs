// Check the owner's actual copy without screenshots, server, trace or persistent browser state.
const { chromium, webkit } = require("playwright");
const fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os");
const dir = path.join(os.homedir(), ".ilm-d061");
const html = fs.readFileSync(path.join(dir, "Lecture.html"), "utf8");
const original = fs.readFileSync(path.join(dir, "source.txt"), "utf8");
const assert = require("node:assert/strict");
async function run(browser) {
  const engine = await browser.launch(
    browser === chromium
      ? { executablePath: process.env.CHROMIUM || "/usr/bin/chromium" }
      : {},
  );
  try {
    const page = await engine.newPage({
      viewport: { width: 390, height: 844 },
      serviceWorkers: "block",
    });
    page.setDefaultTimeout(5000);
    let requests = 0,
      errors = 0;
    page.on("pageerror", () => errors++);
    await page.route("**/*", (route) => {
      if (route.request().url() === "https://ilm.invalid/")
        return route.fulfill({
          contentType: "text/html; charset=utf-8",
          body: html,
        });
      requests++;
      return route.abort();
    });
    await page.goto("https://ilm.invalid/");
    await page.click("#read");
    await page.waitForSelector(".verbatim");
    const parts = await page.locator(".verbatim").allTextContents();
    assert(parts.join("") === original);
    assert((await page.locator("bdi[lang=ar][dir=rtl]").count()) > 0);
    for (const width of [320, 390, 430, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      await page.evaluate(() => document.fonts.ready);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    }
    await page.click("#bigger");
    const term = original.match(/[\u0621-\u064a]{3,}/u)[0];
    await page.fill("input", term);
    const hits = await page.locator(".verbatim").allTextContents();
    assert(hits.length > 0 && hits.length < parts.length);
    await page.fill("input", "");
    assert(
      (await page.locator(".verbatim").allTextContents()).join("") === original,
    );
    await page.click("#back");
    await page.click("#origin");
    assert(
      (await page.locator("code").textContent()) ===
        fs.readFileSync(path.join(dir, "source.sha256"), "utf8"),
    );
    await page.click("#close");
    assert((await page.locator("article").count()) === 0);
    assert(requests === 0 && errors === 0);
    console.log(
      browser.name(),
      "✓ texte identique, recherche arabe, retour, empreinte, largeurs, zéro sortie",
    );
  } finally {
    await engine.close();
  }
}
run(chromium)
  .then(() => run(webkit))
  .catch((err) => {
    console.error(
      "Lecture refusée",
      err.name,
      err.stack.match(/read\.cjs:\d+/g),
    );
    process.exitCode = 1;
  });
