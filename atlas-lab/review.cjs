const pw = require("playwright"),
  fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const root = path.join(__dirname, "../docs/ressources/refonte-v2/design/atlas/tests");
(async () => {
  let output = [];
  for (let name of ["chromium", "webkit"]) {
    let b = await pw[name].launch(
      name === "chromium"
        ? { executablePath: process.env.CHROMIUM || "/usr/bin/chromium" }
        : {},
    );
    try {
      let p = await b.newPage({ viewport: { width: 1440, height: 930 } });
      let errors = [];
      p.on("pageerror", (e) => errors.push(String(e)));
      await p.goto("http://127.0.0.1:4367/Galerie.html");
      let f = p.frameLocator("iframe");
      await f.locator("h1").first().waitFor();
      await p.selectOption("#sf", "17");
      await f.locator(".sf17 .practice").waitFor();
      await p.selectOption("#state", "FE-06");
      await f.locator(".diagram").waitFor();
      await p.selectOption("#device", { index: 6 });
      await p.waitForTimeout(300);
      await f.locator(".diagram").waitFor();
      assert.equal(
        await f.locator("body").evaluate((x) => x.offsetWidth),
        1440,
      );
      await p.selectOption("#sf", "5");
      await f.locator("article").waitFor();
      await f.locator("[data-act=gallery]").click();
      await f.locator("#surface").selectOption("29");
      await f.locator("#variant").selectOption("EXC-09");
      await f.locator("[data-act=apply]").click();
      await f.locator("[data-act=reload]").waitFor();
      assert.deepEqual(errors, []);
      let standalone = "HTTP";
      if (name === "webkit") {
        await p.goto("file://" + __dirname + "/Ilm.html");
        await p.locator("[data-act=resume]").first().click();
        await p.locator(".prose").waitFor();
        standalone = "HTTP + file://";
      }
      output.push([
        name,
        b.version(),
        standalone,
        "Galerie → FE-06 · 1440 → lecteur → Démo → EXC-09",
      ]);
    } finally {
      await b.close();
    }
  }
  console.log(output);
  fs.writeFileSync(
    root + "/gallery.json",
    JSON.stringify(output, null, 2) + "\n",
  );
})();
