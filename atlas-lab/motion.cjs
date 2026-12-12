const pw = require("playwright"),
  fs = require("fs"),
  assert = require("node:assert/strict");
const out = "../docs/ressources/refonte-v2/design/atlas/";
const base = "http://127.0.0.1:4367/";
(async () => {
  const name = process.argv[2] || "chromium";
  const b = await pw[name].launch(
    name === "chromium"
      ? { executablePath: process.env.CHROMIUM || "/usr/bin/chromium" }
      : {},
  );
  try {
    const p = await b.newPage({ viewport: { width: 390, height: 844 } });
    p.setDefaultTimeout(4000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(String(e)));
    await p.goto(base + "Ilm.html");
    const results = await p.evaluate(async () => {
      await document.fonts.ready;
      let list = [];
      for (const m of motionSpec.items) {
        prepareMotion(m.id);
        let el = (lab.open ? lab : app).querySelector(
          '[data-act="' + m.trigger + '"]',
        );
        if (!el?.offsetWidth) throw Error(m.id + " absent");
        let t = performance.now();
        el.click();
        const frames = [...activeMoves].map(
          (anim) => anim.effect.getTiming().duration,
        );
        list.push({
          id: m.id,
          msDispatch: +(performance.now() - t).toFixed(2),
          page,
          modal: lab.open,
          frames,
        });
      }
      return list;
    });
    assert(results.every((m) => m.frames.length));
    await p.evaluate(() => {
      if (lab.open) lab.close();
      openScene(5);
      act("tab16");
      act("tab11");
      act("tab2");
    });
    assert.equal(await p.evaluate(() => page), 5);
    await p.evaluate(() => act(8));
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForFunction(() => quiet.matches && activeMoves.size === 0);
    assert.equal(
      await p.evaluate(() => {
        for (let m of motionSpec.items) {
          prepareMotion(m.id);
          act(m.trigger);
          if (activeMoves.size) return m.id;
        }
        return true;
      }),
      true,
    );
    await p.goto(base + "Ilm.html?sf=5");
    await p.locator('[data-act="8"]').first().focus();
    await p.keyboard.press("Enter");
    const handle = p.locator(".detail .back");
    for (const dx of [24, 117]) {
      const { x, y } = await handle.boundingBox();
      await p.mouse.move(x + 18, y + 18);
      await p.mouse.down();
      await p.mouse.move(x + 18 + dx, y + 18, { steps: 5 });
      await p.mouse.up();
      assert.equal(await p.evaluate(() => page), dx === 24 ? 8 : 5);
    }
    await p.goBack();
    await handle.waitFor();
    await p.goForward();
    await p.locator(".sf5").waitFor();
    await p.locator("[data-act=type]").focus();
    await p.keyboard.press("Enter");
    await p.keyboard.press("Escape");
    await p.waitForFunction(() => !lab.open);
    assert.equal(
      await p.evaluate(() => document.activeElement.dataset.act),
      "type",
    );
    await p.evaluate(() => {
      openScene(7);
      act("zoom");
      act("panRight");
    });
    await p.waitForFunction(
      () => document.querySelector(".mapWindow").scrollLeft > 0,
    );
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await p.goto(base + "Atelier.html");
    await p.evaluate(() => show(2));
    await p.selectOption("#part", "3");
    await p.frameLocator("iframe").locator(".sf5").waitFor();
    await p.click("#restart");
    await p.frameLocator("iframe").locator(".sf8").waitFor();
    assert.deepEqual(errors, []);
    const trace = {
      name,
      engine: b.version(),
      results,
      checks: [
        "interruptions 3 espaces",
        "réduction dynamique et 20 actions",
        "Entrée",
        "glisser 24/117 px avec souris",
        "historique arrière/avant",
        "Échap + focus",
        "déplacement carte",
        "atelier M04",
      ],
      errors,
    };
    fs.writeFileSync(
      out + "tests/" + name + "-motion.json",
      JSON.stringify(trace, null, 2) + "\n",
    );
    console.log(name, results.length);
    if (process.argv.includes("--film")) {
      await p.goto(base + "Ilm.html");
      const dir = "/tmp/ilm-frames/";
      fs.mkdirSync(dir, { recursive: true });
      let seq = 0;
      const shot = async (n) => {
        const buf = await p.screenshot();
        for (let j = 0; j < n; j++)
          fs.writeFileSync(dir + String(seq++).padStart(4, "0") + ".png", buf);
      };
      for (const id of ["M02", "M04", "M07", "M13", "M10", "M14", "M15"]) {
        const ms = await p.evaluate(async (id) => {
          let m = prepareMotion(id);
          await document.fonts.ready;
          const button = (lab.open ? lab : app).querySelector(
            '[data-act="' + m.trigger + '"]',
          );
          button.scrollIntoView({ block: "center" });
          button.focus({ preventScroll: true });
          return m.ms;
        }, id);
        await shot(32);
        await p.evaluate((id) => {
          act(motionSpec.items.find((i) => i.id === id).trigger);
          for (let a of activeMoves) a.pause();
        }, id);
        for (let t = 0; t < ms; t += 1000 / 30) {
          await p.evaluate((t) => {
            for (let a of activeMoves) a.currentTime = t;
          }, t);
          await shot(1);
        }
        await p.evaluate(() => haltMoves());
        await shot(43);
      }
      console.log(seq, "images");
    }
  } finally {
    await b.close();
  }
})();
