// Isolated redirects with the real generated CSP. Never navigate to a live account.
const { webkit } = require("playwright"),
  assert = require("node:assert/strict"),
  { createHash } = require("node:crypto"),
  fs = require("node:fs");
(async () => {
  const {
    html,
    headers,
    cases = [],
    origin = "https://owner.invalid",
  } = JSON.parse(fs.readFileSync(0, "utf8"));
  const browser = await webkit.launch({ headless: true });
  try {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      serviceWorkers: "block",
    });
    const page = await context.newPage();
    const requests = [];
    await context.route("**/*", (route) => {
      const u = new URL(route.request().url());
      if (u.origin === "https://old.invalid")
        return route.fulfill({
          contentType: "text/html; charset=utf-8",
          headers,
          body: html,
        });
      if (u.origin === origin) {
        requests.push(route.request());
        return route.fulfill({ contentType: "text/html", body: "ok" });
      }
      return route.abort();
    });
    for (const [path, key, digest] of [
      ["/", ""],
      ["/cours/x/fiche", "/cours/x/fiche"],
      ["/images/a/b", "/images/a/b"],
      ["/modules/u/fiche", "/modules/u"],
      ["/revision", "/revision"],
      ["/vocabulaire", "/vocabulaire"],
      ...cases.map(([path, digest]) => [path, path, digest]),
    ]) {
      const expected =
        origin +
        "/" +
        (key
          ? "r/" + (digest || createHash("sha256").update(key).digest("hex"))
          : "");
      await page.goto(
        "https://old.invalid" + path + "?token=forbidden#private",
        { waitUntil: "commit" },
      );
      await page.waitForURL(expected, { timeout: 5000 });
      assert.equal(requests.at(-1).url(), expected);
      assert(!requests.at(-1).headers().referer);
    }
    assert.equal(requests.length, 6 + cases.length);
    console.log(
      "WebKit mobile, navigations without referrer, parameter or fragment",
      requests.length,
    );
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err.name, "navigation interrupted");
  process.exitCode = 1;
});
