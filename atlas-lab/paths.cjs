const fs = require("fs"),
  pw = require("playwright"),
  assert = require("node:assert/strict");
const out = "../docs/ressources/refonte-v2/design/atlas/";
const base = "http://127.0.0.1:4367/";
const name = process.argv[2] || "chromium";
const report = { name, results: [], errors: [] };
(async () => {
  const b = await pw[name].launch(
    name === "chromium"
      ? { executablePath: process.env.CHROMIUM || "/usr/bin/chromium" }
      : {},
  );
  try {
    report.engine = b.version();
    const p = await b.newPage({
      viewport: { width: 390, height: 844 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(2200);
    p.on("pageerror", (e) => report.errors.push(String(e)));
    const start = async (s) => {
      await p.goto(base + "Ilm.html?" + (+s ? "sf=" : "state=") + s);
      await p.evaluate(() => document.fonts.ready);
    };
    async function play(chain) {
      for (const step of chain.split(" ")) {
        const root = (await p.locator("dialog[open]").count())
          ? "dialog"
          : "#app";
        if (step.startsWith("@")) {
          const [key, v] = step.slice(1).split("="),
            value = v.replaceAll("_", " ");
          const el = p.locator(root + ' [data-key="' + key + '"]');
          if ((await el.evaluate((e) => e.tagName)) === "SELECT")
            await el.selectOption({ label: value });
          else await el.fill(value);
        } else
          await p
            .locator(root + ' [data-act="' + step + '"]:visible')
            .first()
            .click();
      }
    }
    let prefix, n;
    for (const line of fs
      .readFileSync("cases.txt", "utf8")
      .trim()
      .split("\n")) {
      if (!line.includes("|")) {
        prefix = line;
        n = 0;
        continue;
      }
      const [scene, steps, check, scope] = line.split("|");
      const test = {
        id: prefix + "-" + String(++n).padStart(2, "0"),
        scene,
        steps,
        check,
        scope,
      };
      report.results.push(test);
      try {
        await start(scene);
        test.start = await p.evaluate(() => page);
        await play(steps);
        test.end = await p.evaluate(() => page);
        test.ok = await p.evaluate("!!(" + check + ")");
        if (!test.ok) throw Error(check);
      } catch (e) {
        test.ok = false;
        report.errors.push(test.id + " " + e.message.slice(0, 200));
        console.error(report.errors.at(-1));
      }
    }
    fs.writeFileSync(
      out + "tests/" + name + "-paths.json",
      JSON.stringify(report, null, 2) + "\n",
    );
    console.log(name, report.results.length, report.errors.length);
    assert.equal(report.results.length, 66);
    assert.deepEqual(report.errors, []);
  } finally {
    await b.close();
  }
})();
