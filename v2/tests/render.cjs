const { chromium, webkit } = require("playwright");
const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const engine = process.argv[2] || "chromium";
const root =
  process.env.P10_PROOF_ROOT ||
  path.resolve(__dirname, "../../docs/ressources/refonte-v2/missions/p10-d");
const base = "http://127.0.0.1:4178";
const report = {
  engine,
  checks: [],
  views: [],
  errors: [],
  external: [],
  requests: {},
};
(async () => {
  const b = await (engine === "chromium"
    ? chromium.launch({
        executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
      })
    : webkit.launch());
  const context = await b.newContext({
    reducedMotion: "reduce",
    viewport: { width: 390, height: 844 },
    serviceWorkers: "block",
  });
  context.on("request", (r) => {
    const u = new URL(r.url());
    if (u.origin !== base) report.external.push(u.origin);
    report.requests[u.pathname] = (report.requests[u.pathname] || 0) + 1;
  });
  let p = await context.newPage();
  p.setDefaultTimeout(10000);
  p.on("pageerror", (e) => report.errors.push(e.message));
  const click = async (...ids) => {
    for (const id of ids) await p.locator("#" + id).click();
  };
  const visit = async (path = "") => {
    await p.goto(base + "/" + path);
    await p.locator("#brand").waitFor();
  };
  const ok = (name, value) => {
    assert(value, name);
    report.checks.push(name);
    console.log(engine, name);
  };
  const has = async (text) =>
    (await p.locator("main").innerText()).includes(text);
  const snap = async (key) => {
    await p.locator(".receipt").waitFor({ state: "hidden" });
    const w = p.viewportSize().width,
      id = w + "-" + key;
    await p.evaluate(() => document.fonts.ready);
    const issues = await p.evaluate(() => {
      const errors = [];
      if (document.documentElement.scrollWidth > innerWidth)
        errors.push("page");
      for (const el of document.querySelectorAll(
        "main button,main input,main select,main textarea,main summary,main label",
      )) {
        const box = el.getBoundingClientRect();
        if (box.width === 0 || el.closest("[inert]") || el.type === "checkbox")
          continue;
        if (
          box.left < -0.5 ||
          box.right > innerWidth + 0.5 ||
          box.height < 43.95 ||
          box.width < 43.95
        )
          errors.push(el.id || el.tagName);
      }
      return errors;
    });
    if (issues.length) report.errors.push({ id, issues });
    report.views.push(id);
    if (!process.env.P10_SHOTS || engine !== "chromium") return;
    await p.mouse.move(0, 0);
    await p.screenshot({ path: process.env.P10_SHOTS + "/" + id + ".png" });
  };
  const visible = async (id) => p.locator("#" + id).waitFor();
  const svg = async () => p.locator(".drawing svg").waitFor();
  const waitText = async (t) =>
    p.waitForFunction(
      (t) => document.querySelector("main")?.innerText.includes(t),
      t,
    );
  const cache = () =>
    p.evaluate(() => JSON.parse(localStorage["ilm.b.normal"]).cache);
  const open = async () => {
    await visit();
    await click("atelier");
  };
  const sizes = [320, 390, 430, 1024, 1280, 1440];
  const size = (width) =>
    p.setViewportSize({
      width,
      height: width === 320 ? 568 : width === 390 ? 844 : 930,
    });
  const sh = process.env.P10_SHOTS;
  const get = (rev, file) =>
    require("node:child_process").execFileSync(
      "git",
      ["show", rev + ":" + file],
      { maxBuffer: 3e6 },
    );
  const old = get(
    "5ed3848",
    "docs/ressources/refonte-v2/missions/t06-a/proofs/calcul-320-2.svg",
  ).toString();
  const lab = get("3c9f171", "atlas-lab/Ilm.html");
  const a = await context.newPage();
  const prompts = require("../lab/t07/items.json");
  let revoked = false,
    checked = 0;
  await context.route("**/*", async (r) => {
    const u = new URL(r.request().url());
    if (u.origin !== base) return r.abort();
    if (u.pathname === "/reference")
      return r.fulfill({ body: lab, contentType: "text/html" });
    if (u.pathname === "/local") {
      const msg = r.request().postDataJSON();
      if (revoked && msg.type === "qualify" && ++checked === 2) {
        const res = await context.request.post(base + "/local", {
          headers: { origin: base, "content-type": "application/json" },
          data: { ...msg, type: "withdraw", body: msg.body.edition },
        });
        assert(res.ok());
      }
    }
    await r.continue();
  });
  try {
    await open();
    await click("mix");
    for (const n of [1, 2, 4, 7]) {
      const id = "FE-0" + n;
      const item = prompts[n - 1];
      await click("exercise-" + id);
      await visible("show-answer");
      ok(
        id + " · même question",
        (await p.locator("main h1").textContent()) === item.prompt,
      );
      if (engine === "chromium" && sh) {
        await a.goto(base + "/reference?sf=17&state=" + id);
        await a.evaluate(
          ({ n, item }) => {
            drills[n - 1][1] = item.prompt;
            if (n === 4) drills[n - 1][4] = ["Disques", "Polygones"];
            draw();
          },
          { n, item },
        );
        assert.equal(
          await a.locator(".practice h1").textContent(),
          item.prompt,
        );
      }
      for (const w of sizes) {
        await size(w);
        await p.evaluate(() => scrollTo(0, 0));
        await snap(id);
        if (engine === "chromium" && sh) {
          await a.setViewportSize(p.viewportSize());
          await a.evaluate(() => document.fonts.ready);
          await a.screenshot({
            path: path.join(sh, w + "-" + id + "-atlas.png"),
          });
        }
      }
      await click("back");
    }
    await size(320);
    await open();
    report.metrics = [];
    for (const g of require("../lab/t06/catalog.json")) {
      await click("visual-" + g.id);
      await svg();
      await click("zoom200");
      const s = p.locator('.drawing svg[data-scale="2"]');
      await s.waitFor();
      const m = await s.evaluate((svg) => {
        const { width: w, height: h } = svg.viewBox.baseVal;
        const boxes = [...svg.querySelectorAll("text")].map((e) => e.getBBox());
        return {
          w,
          h,
          outside: boxes.filter(
            (b) =>
              b.x < 0 || b.y < 0 || b.x + b.width > w || b.y + b.height > h,
          ).length,
          overlap: boxes.filter((a, i) =>
            boxes
              .slice(i + 1)
              .some(
                (b) =>
                  a.x < b.x + b.width &&
                  b.x < a.x + a.width &&
                  a.y < b.y + b.height &&
                  b.y < a.y + a.height,
              ),
          ).length,
        };
      });
      report.metrics.push({ id: g.id, ...m });
      ok(g.id + " · 320 px à 200 %", m.w === 320 && !m.outside && !m.overlap);
      if (g.id === "calcul") {
        const same = await s.evaluate((svg, old) => {
          const before = new DOMParser().parseFromString(
            old,
            "image/svg+xml",
          ).documentElement;
          return (
            before.getAttribute("height") === "3578" &&
            before.querySelector("desc").textContent ===
              svg.querySelector("desc").textContent
          );
        }, old);
        ok("Témoin 3 578 px · description inchangée", same);
      }
      await click("back");
    }
    await size(390);
    await p.evaluate(() => (document.fonts.load = async () => []));
    await click("visual-calcul");
    await waitText("Police de remplacement");
    ok(
      "Repli typographique signalé",
      (await p.locator(".drawing svg").count()) === 1,
    );
    await click("back");
    await p.evaluate(() => {
      localStorage.removeItem("published");
      new MutationObserver(() => {
        if (document.querySelector(".drawing svg"))
          localStorage.setItem("published", "yes");
      }).observe(document.body, { subtree: true, childList: true });
    });
    revoked = true;
    await click("visual-calcul");
    await visible("atelier");
    ok(
      "Révocation entre mesure et insertion",
      checked >= 2 &&
        (await p.evaluate(
          () =>
            localStorage.getItem("published") === null &&
            !document.querySelector(".drawing svg,#pdf,#alternative"),
        )),
    );
    await open();
    ok(
      "Aucune réouverture après retrait",
      (await p.locator("#visual-calcul").count()) === 0,
    );
    revoked = false;
    await context.clearCookies();
    await open();
    await click("visual-calcul", "visual-export");
    await visible("pdf");
    await p.evaluate(() => {
      window.print = () => localStorage.setItem("printed", "yes");
    });
    checked = 1;
    revoked = true;
    await click("pdf");
    await visible("atelier");
    ok(
      "Retrait au dernier contrôle E2",
      checked === 2 &&
        (await p.evaluate(() => localStorage.getItem("printed") === null)),
    );
  } catch (e) {
    report.errors.push(String(e));
    throw e;
  } finally {
    console.log(report.errors);
    fs.writeFileSync(
      path.join(root, "proofs/render-" + engine + ".json"),
      JSON.stringify(report, null, 2) + "\n",
    );
    await b.close();
  }
  assert.deepEqual(report.external, []);
  assert.deepEqual(report.errors, []);
})();
