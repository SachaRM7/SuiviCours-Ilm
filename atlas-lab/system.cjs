const pw = require("playwright"),
  fs = require("fs"),
  assert = require("node:assert/strict");
const out = "../docs/ressources/refonte-v2/design/atlas/";
(async () => {
  const name = process.argv[2] || "chromium",
    b = await pw[name].launch(
      name === "chromium"
        ? { executablePath: process.env.CHROMIUM || "/usr/bin/chromium" }
        : {},
    );
  try {
    const p = await b.newPage({
      viewport: { width: 1280, height: 940 },
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(String(e)));
    await p.goto("http://127.0.0.1:4367/Atelier.html");
    const snap = async (id) => {
      if (name === "chromium")
        await p.screenshot({
          path: out + "captures/" + id + ".jpg",
          quality: 94,
        });
    };
    await p.evaluate(() => show(1));
    const components = require("./system.json").components;
    for (let [n, r] of components.entries()) {
      await p.selectOption("#part", String(n));
      const frame = p.frameLocator("iframe");
      await frame
        .locator(".sf" + Number(r.id.slice(3)))
        .waitFor({ timeout: 3000 });
      await frame.locator("body").evaluate(() => document.fonts.ready);
      if (n === 4) await snap("P07-outils");
    }
    await p.setViewportSize({ width: 390, height: 844 });
    await p.goto("http://127.0.0.1:4367/Ilm.html");
    let samples = await p.evaluate(async () => {
      const combos = {},
        fail = [],
        skip = [];
      const rgb = (s) => s.match(/[\d.]+/g).map(Number);
      const lum = (c) =>
        c
          .slice(0, 3)
          .reduce(
            (a, v, i) =>
              a +
              [0.2126, 0.7152, 0.0722][i] *
                (v <= 10 ? v / 3294.6 : ((v / 255 + 0.055) / 1.055) ** 2.4),
            0,
          );
      for (const look of ["atlas", "night"]) {
        for (let [state, num] of [
          ...ref.sf.map((_, n) => ["", n + 1]),
          ...Object.entries(scenarios).map(([k, v]) => [k, v[0]]),
        ]) {
          if (lab.open) lab.close();
          openScene(+num, state, look);
          await document.fonts.ready;
          for (let e of document.querySelectorAll("body *:not(svg *)")) {
            if (
              !e.offsetWidth ||
              ![...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim())
            )
              continue;
            let el = e;
            while (
              el &&
              getComputedStyle(el).backgroundColor === "rgba(0, 0, 0, 0)"
            )
              el = el.parentElement;
            if (!el) {
              skip.push(state || num);
              continue;
            }
            const fg = getComputedStyle(e).color,
              bg = getComputedStyle(el).backgroundColor;
            const key = fg + " / " + bg;
            if (!combos[key]) {
              const [lo, hi] = [fg, bg]
                .map(rgb)
                .map(lum)
                .sort((a, b) => a - b);
              const ratio = +((hi + 0.05) / (lo + 0.05)).toFixed(3);
              combos[key] = {
                ratio,
                look,
                num,
                state,
                tag: e.tagName,
                text: e.innerText.slice(0, 46),
              };
              if (ratio < 4.5) fail.push({ key, ...combos[key] });
            }
          }
        }
      }
      return { combos, fail, skip: [...new Set(skip)] };
    });
    console.log(
      name,
      components.length,
      Object.keys(samples.combos).length,
      samples.fail,
      errors.slice(0, 4),
    );
    fs.writeFileSync(
      out + "tests/" + name + "-system.json",
      JSON.stringify(
        {
          name,
          version: b.version(),
          components: components.map((c) => c.label),
          ...samples,
          errors,
        },
        null,
        2,
      ) + "\n",
    );
    assert.deepEqual(errors, []);
    assert.deepEqual(samples.fail, []);
    assert.deepEqual(samples.skip, []);
  } finally {
    await b.close();
  }
})();
