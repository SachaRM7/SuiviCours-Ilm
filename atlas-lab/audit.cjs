// NODE_PATH points to an isolated install of playwright, never to the product.
const fs = require("node:fs"),
  path = require("node:path"),
  pw = require("playwright");
const assert = require("node:assert/strict");
const root = path.join(
  __dirname,
  "../docs/ressources/refonte-v2/design/atlas/tests",
);
const base = "http://127.0.0.1:4367/Ilm.html";
const engine = process.argv[2] || "chromium",
  capture = process.argv.includes("--capture");
(async () => {
  let browser = await pw[engine].launch(
    engine === "chromium"
      ? { executablePath: process.env.CHROMIUM || "/usr/bin/chromium" }
      : {},
  );
  try {
    let p = await browser.newPage({ reducedMotion: "reduce" });
    p.setDefaultTimeout(2800);
    let log = {
      engine,
      version: browser.version(),
      layouts: [],
      flows: [],
      errors: [],
    };
    p.on("pageerror", (e) => log.errors.push(String(e)));
    await p.route("**/*", (r) =>
      r.request().url().startsWith(base) ? r.continue() : r.abort(),
    );
    await p.goto(base);
    let index = await p.evaluate(() =>
      Object.fromEntries(
        Object.entries(scenarios).map(([k, v]) => [
          k,
          [
            +v[0],
            ref.states[k] || names[k] || v[1] || drills[+k.at(-1) - 1]?.[0],
          ],
        ]),
      ),
    );
    if (engine === "chromium")
      fs.writeFileSync(
        __dirname + "/index.js",
        "const index=" +
          JSON.stringify(
            { surfaces: await p.evaluate(() => ref.sf), variants: index },
            null,
            2,
          ) +
          "\n",
      );
    const start = async (n, id = "", look = "atlas") =>
      p.evaluate(
        async (a) => {
          if (lab.open) lab.close();
          toast.textContent = "";
          openScene(...a);
          await document.fonts.ready;
        },
        [n, id, look],
      );
    const snap = async (name) =>
      p.screenshot({
        path: path.join(root, "captures/" + name + ".jpg"),
        quality: 90,
      });
    const size = async (w) =>
      p.setViewportSize({
        width: w,
        height: w === 844 ? 390 : w < 900 ? 844 : 930,
      });
    if (engine === "chromium")
      fs.writeFileSync(
        root + "/variants.json",
        JSON.stringify(index, null, 2) + "\n",
      );
    for (let w of process.argv.includes("--flows")
      ? []
      : engine === "chromium"
        ? [320, 390, 430, 844, 1024, 1280, 1440]
        : [320, 390, 1440]) {
      await size(w);
      let views = Array.from({ length: 29 }, (_, i) => [i + 1, ""]);
      if ([320, 390, 1440].includes(w))
        views.push(...Object.entries(index).map(([k, [n]]) => [n, k]));
      for (let [n, id] of views) {
        await start(n, id);
        let code =
          "SF-" + String(n).padStart(2, "0") + (id ? "-" + id : "") + "-" + w;
        let layout = await p.evaluate(() => {
          const issues = [];
          if (!app.querySelector("main")?.innerText.trim())
            issues.push("missing");
          if (document.documentElement.scrollWidth > innerWidth)
            issues.push("overflow");
          for (const e of document.querySelectorAll(
            "button,input,textarea,select",
          )) {
            const r = e.getBoundingClientRect();
            if (!r.width) continue;
            if (r.width < 43.95 || r.height < 43.95)
              issues.push("target " + e.dataset.act);
            if (r.right > innerWidth + 0.5 || r.left < -0.5)
              issues.push("bounds " + e.dataset.act);
          }
          if (document.getAnimations().length) issues.push("motion");
          return issues;
        });
        if (layout.length) {
          log.errors.push([code, layout]);
          if (log.errors.length < 10) console.log(code, layout);
        }
        log.layouts.push(code);
        if (capture && [390, 1440].includes(w)) await snap(code);
      }
      console.log(w, views.length);
    }
    if (capture)
      for (let w of [390, 1440]) {
        await size(w);
        for (let [n, look] of [
          [1, "editorial"],
          [5, "night"],
          [5, "typography"],
        ]) {
          await start(n, "", look);
          await snap("SF-0" + n + "-" + look + "-" + w);
        }
      }
    const hit = async (a) =>
      p
        .locator(
          ((await p.locator("dialog[open]").count()) ? "dialog " : "#app ") +
            '[data-act="' +
            a +
            '"]',
        )
        .last()
        .click();
    const step = async (...as) => {
      for (let a of as) await hit(a);
    };
    const check = async (expr) => assert.ok(await p.evaluate(expr), expr);
    const run = async (name, f) => {
      await f();
      log.flows.push(name);
    };
    await size(390);
    await run("FT-01/03/04", async () => {
      await start(2);
      await step("module0", 4, "resume");
      await p.evaluate(() => scrollTo(0, 225));
      let y = await p.evaluate(() => scrollY);
      await step(8, "back");
      await check("page===5&&Math.abs(scrollY-" + y + ")<=1");
      await step("tab11", "tab2");
      await check("page===5&&Math.abs(scrollY-" + y + ")<=1");
      await step("tab1", "resume");
      await check("page===5&&Math.abs(scrollY-" + y + ")<=1");
    });
    await run("EX-03", async () => {
      await start(5);
      await step("type", "size30");
      await check("document.documentElement.scrollWidth===390 && S.size===30");
      await hit("write");
      await p.fill("textarea", "مِثَال · texte");
      await step("mark", "saveNote", "fav");
      await check('S.mark&&S.fav&&S.comment.endsWith("texte")');
    });
    await run("FT-05", async () => {
      await start(9);
      await p.fill("input", "taʿrīf");
      await step("search", "term1", "back");
      await check('page===9&&S.query==="taʿrīf"');
    });
    for (let i = 1; i <= 8; i++)
      await run("FE-0" + i, async () => {
        await start(16);
        await hit("fe" + i);
        await check('page===17&&!S.help&&!app.querySelector(".answer")');
        if (i === 1) {
          await hit("help");
          await check("S.help");
        }
        if (i === 5) {
          await p.selectOption('[data-key="match0"]', { index: 2 });
          await p.selectOption('[data-key="match1"]', { index: 1 });
        }
        if (i === 7) await p.fill("textarea", "Proposition");
        if (i === 6) {
          await p.selectOption('[data-key="relationA"]', { index: 1 });
          await p.selectOption('[data-key="relationB"]', { index: 2 });
        }
        await hit([4, 8].includes(i) ? "pick0" : "reveal");
        if (i === 8) await hit("checkCase");
        await check("page===18");
        if (i === 7) await step("assist", "opinion", "dismiss");
        await hit([4, 8].includes(i) ? "miss" : "right");
        await check("page===19&&S.log.length===1");
      });
    await run("FT-06", async () => {
      await start(13);
      await step("propose", "request");
      await check("!S.saved");
      await step("keepAI", "card", "drop");
      await check("!S.saved");
    });
    await run("FT-10/11", async () => {
      await start(22);
      await step("copy", "copyOk", "remove", "removeOk");
      await check("!S.copied");
      await start(7);
      await step("graph", "show", "mockExport", "dismiss", "back");
      await check("page===7");
    });
    await run("FT-12", async () => {
      await start(27);
      await step(28, 29, "choiceA", "dismiss");
      await check("!S.resolution");
      await step("choiceB", "confirm");
      await check('S.resolution.endsWith("B")');
      await start(29, "EXC-09");
      await check('!app.querySelector("[data-act=choiceA]")');
    });
    await run("FT-13", async () => {
      await start(1);
      await p.keyboard.press("Tab");
      await check('document.activeElement.matches("button:focus-visible")');
      await hit("gallery");
      await check("lab.open");
      await p.keyboard.press("Escape");
      await check("!lab.open");
    });
    await run("arrival", async () => {
      await start(5, "HC-12");
      await check("S.version===1");
      await step(6, "back");
      await check("S.version===1");
    });
    await run("collision", async () => {
      await start(23, "SU-06");
      await check('!app.querySelector("[data-act=sync]")');
      await step("compareNotes", "dismiss");
    });
    await run("EX-01/12", async () => {
      await start(1, "HC-02");
      await hit("summary");
      await check('S.kind==="Synthèse"');
      await start(4, "future");
      await check('!app.querySelector("[data-act=start]")');
    });
    await run("EX-04", async () => {
      await start(9, "example");
      await hit("term1");
      await check("page===8");
      await hit("back");
      await check('S.query==="التعريف"');
    });
    await run("EX-05", async () => {
      await start(17, "FE-04");
      await hit("pick0");
      await check(
        'document.querySelector("h1").innerText.includes("distinguer")',
      );
      await step("challenge", 20, 21);
      await check('S.log[0].includes("Contesté")');
    });
    await run("EX-06/17", async () => {
      await start(6);
      await step("old", "fav", "tab11", 12, "favorite");
      await check("page===5&&S.version===1");
    });
    await run("EX-07", async () => {
      await start(28);
      await hit("budget");
      await check('lab.innerText.includes("inconnu")');
      await step("dismiss", "pause", "togglePause");
      await check("S.paused");
    });
    await run("EX-08", async () => {
      for (const s of ["loading", "HC-08", "HC-11", "HC-10"]) {
        await start(1, s);
        await check('document.querySelector("main").innerText.length>15');
      }
    });
    await run("EX-09", async () => {
      await start(5);
      await step("type", "size30");
      await p.keyboard.press("Tab");
      await check('document.activeElement.dataset.act==="local"');
    });
    await run("EX-10", async () => {
      await start(2);
      await step("module2", "archive");
      await check('lab.innerText.includes("restauration")');
    });
    await run("EX-11", async () => {
      await start(4);
      await step(7, "alt", "dismiss", "back", 15, "block1", "fe1", "back");
      await check("page===15&&S.block===1");
    });
    await run("EX-13", async () => {
      await start(8);
      await step("keep", "card", "resume", "back");
      await check("S.saved&&page===11");
    });
    await run("EX-14", async () => {
      await start(16, "RV-01");
      await check(
        'document.querySelector("main").innerText.includes("Premier contact")',
      );
    });
    await run("EX-15/18", async () => {
      await start(4, "CPUB-09");
      await step("resume", 8);
      await check(
        'document.querySelector("main").innerText.includes("non précisée")',
      );
    });
    await run("EX-16", async () => {
      await start(29);
      await hit("abstain");
      await check('S.resolution==="Sans décision"');
    });
    await run("EX-19/20", async () => {
      await start(8, "CPUB-03");
      await check(
        'document.querySelector("main").innerText.includes("pas abouti")',
      );
      await start(4, "CPUB-10");
      await check('!app.querySelector("[data-act=sheet]")');
    });
    await run("EX-21", async () => {
      await start(22, "CP-07");
      await check('!app.querySelector("[data-act=resume]")');
      await start(22, "CP-03");
      await hit("resume");
      await check("S.version===2");
    });
    await run("EX-22", async () => {
      await start(23, "SU-02");
      await hit("sync");
      await check("S.sync");
    });
    await run("EX-23", async () => {
      await start(11);
      await step(25, "show", "mockExport");
      await check('lab.innerText.includes("Aucun fichier")');
      await start(24, "fail");
      await check('!app.querySelector("[data-act=mockExport]")');
    });
    await run("EX-24", async () => {
      await start(26);
      await hit("missing");
      await check('lab.innerText.includes("impossible")');
    });
    await run("lecture-ordinateur", async () => {
      await size(1440);
      await start(5);
      await hit(8);
      await check('document.querySelector(".split [inert]")!==null');
      await hit("back");
      await check("page===5");
    });
    console.log(
      engine,
      log.layouts.length,
      log.flows.length,
      log.errors.length,
    );
    if (log.layouts.length)
      fs.writeFileSync(
        root + "/" + engine + ".json",
        JSON.stringify(log, null, 2) + "\n",
      );
    assert.deepEqual(log.errors, []);
  } finally {
    await browser.close();
  }
})();
