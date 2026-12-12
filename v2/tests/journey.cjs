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
    serviceWorkers: engine === "chromium" ? "allow" : "block",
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
  const pending = () =>
    p.evaluate(
      () => Object.keys(localStorage).filter((k) => k.includes(".op.")).length,
    );
  const sizes = [320, 390, 430, 1024, 1280, 1440];
  const size = (width) =>
    p.setViewportSize({
      width,
      height: width === 320 ? 568 : width === 390 ? 844 : 930,
    });
  try {
    await open();
    await click("prepare-all");
    await waitText("Atelier préparé");
    ok(
      "Copie O3 · quatre unités et huit familles",
      Object.keys((await cache()).lab.items).length === 8,
    );
    for (const key of ["notions", "lexique", "ordre", "angles", "calcul"]) {
      await click("visual-" + key);
      await svg();
      const spec = (await cache()).lab.graphics.find((x) => x.id === key);
      const desc = await p.locator(".drawing desc").textContent();
      ok(
        "T06 " + key + " · description bilingue et provenance",
        spec.rows.every((x) => desc.includes(x.fr) && desc.includes(x.ar)) &&
          (await p.locator(".drawing text[lang=ar][direction=rtl]").count()) >
            0,
      );
      if (key !== "calcul") await click("back");
    }
    await click("visual-origin");
    ok("Retour exact au passage", await has("Reconnaître le rectangle"));
    await click("back");
    await svg();
    report.heights = {};
    for (const width of sizes) {
      await size(width);
      await p.waitForTimeout(300);
      await click("zoom200");
      await p.locator('.drawing svg[data-scale="2"]').waitFor();
      report.heights[width] = await p
        .locator(".drawing svg")
        .evaluate((el) => ({
          width: el.getAttribute("width"),
          height: el.getAttribute("height"),
          painted: el.getBoundingClientRect().height,
        }));
      await p.locator("#way1").focus();
      await p.keyboard.press("Enter");
      await p.waitForTimeout(100);
      ok(
        "Repère clavier " + width,
        await p
          .locator(".drawing circle")
          .nth(1)
          .evaluate(
            (el) => Math.abs(el.getBoundingClientRect().top - 100) < 10,
          ),
      );
      await snap("diagram");
      await click("zoom100");
      await p.locator('.drawing svg[data-scale="1"]').waitFor();
    }
    await size(390);
    await click("alternative");
    await p.locator(".steps li").first().waitFor();
    ok("Alternative intégrale", (await p.locator(".steps li").count()) === 3);
    await snap("alternative");
    await click("visual-export");
    await svg();
    await visible("pdf");
    await p.evaluate(() => {
      window.print = () => (window.printed = true);
    });
    await click("pdf");
    await p.waitForFunction(() => window.printed);
    ok(
      "E2 · aperçu autorisé et alternative",
      (await p.locator(".steps li").count()) === 3,
    );
    if (engine === "chromium" && process.env.P10_SHOTS)
      await p.pdf({
        path: path.join(root, "Graphique.pdf"),
        format: "A4",
        printBackground: true,
        margin: { left: "15mm", right: "15mm", top: "15mm", bottom: "15mm" },
      });
    await click("back");
    await svg();
    await click("visual-practice", "consult");
    await waitText("Consultation enregistrée");
    await snap("guided");
    await click("exercise-FE-03");
    await click("submit");
    await waitText("Indiquez une réponse");
    await p.fill("#response", "cm²");
    await click("submit");
    await visible("finish");
    ok("Retour déterministe FE-03", await has("Réponse conforme"));
    await click("source-course");
    ok("Passage du calcul", await has("Calculer une aire"));
    await click("back", "finish", "mix");
    await visible("volume1");
    ok("Recommandation motivée", await has("Découverte"));
    await click("volume1");
    ok("Petit volume", (await p.locator("[id^=pick-]").count()) === 1);
    await click("log");
    ok(
      "Consultation et rappel distincts",
      (await has("Rappel écrit")) && (await has("Consultation")),
    );
    for (const n of [1, 4, 5, 6, 7, 8, 2]) {
      await click("mix", "exercise-FE-0" + n);
      await visible("show-answer");
      if (n === 1) {
        await click("show-answer", "self-partial");
        await waitText("déclaré");
        ok("FE-01 · appréciation sans note", await has("En partie"));
      } else {
        if (n === 4) await click("choice1");
        if (n === 5) await click("order-X", "order-Y", "order-P");
        if (n === 6) await p.fill("#response", "Polygones");
        if (n === 7)
          await p.fill(
            "#response",
            "Pour calculer, je convertis d’abord les longueurs.",
          );
        if (n === 8) await p.fill("#response", "3×2=6 cm²");
        if (n === 2) {
          await click("help");
          await p.locator("#help").waitFor({ state: "hidden" });
          await p.fill("#response", "مُسْتَطِيل");
          await snap("arabic");
          await click("pause");
          await visible("target");
          if (engine === "chromium")
            await p.evaluate(() =>
              navigator.serviceWorker.ready.then(() => true),
            );
          await p.close();
          p = await context.newPage();
          p.on("pageerror", (e) => report.errors.push(e.message));
          p.setDefaultTimeout(10000);
          await visit();
          if (engine === "chromium") {
            await context.setOffline(true);
            await visible("local-state");
            await p.reload();
          } else await click("menu", "downloads", "mode");
          await visible("local-state");
          await click("tab16", "atelier");
          await visible("resume-guide");
          await click("visual-calcul");
          await svg();
          ok(
            "Lecture du schéma préparé sans réseau",
            (await p.locator(".drawing desc").textContent()).includes(
              "Condition indispensable",
            ),
          );
          await click("back");
          await p.locator("[id^=continue-]").first().click();
          ok(
            "Reprise à froid · report et indice",
            (await p.inputValue("#response")) === "مُسْتَطِيل" &&
              (await has("Indice")),
          );
        }
        await click("submit");
        await visible("finish");
        ok(
          "FE-0" + n,
          n === 7
            ? (await has("Claude indisponible")) && (await has("sans note"))
            : await has("Réponse conforme"),
        );
      }
      await snap("feedback" + n);
      await click("finish");
    }
    await click("track");
    ok(
      "I2 · dénominateurs et évaluation bornée",
      (await has("6 sur 7")) && (await has("Réponses conformes · 1 sur 1")),
    );
    await snap("progress");
    await click("log");
    ok(
      "Neuf observations indépendantes",
      (await p.locator("[id^=observation]").count()) === 9 &&
        (await has("avec indice")) &&
        (await has("Reconnaissance")),
    );
    await snap("observations");
    const count = await pending();
    const before = report.requests["/local"];
    if (engine === "chromium") await context.setOffline(false);
    await p.waitForTimeout(200);
    ok(
      "Aucun rejeu à la reconnexion",
      count > 20 &&
        count === (await pending()) &&
        before === report.requests["/local"],
    );
    await click("menu", "sync", "mode");
    await visible("brand");
    await click("menu", "sync", "confirm");
    await waitText("Accusés reçus");
    ok(
      count + " opérations confirmées",
      (await pending()) === 0 && (await cache()).entries.length === count,
    );
    await click("withdraw-unit");
    await p.waitForFunction(
      () =>
        JSON.parse(localStorage["ilm.b.normal"]).cache.lab.graphics.length ===
        0,
    );
    const hidden = await cache();
    ok(
      "PU2 · retrait transitif dans la copie",
      hidden.lab.suspended === 6 && Object.keys(hidden.lab.items).length === 3,
    );
    await open();
    ok(
      "PU2 · supports retirés",
      (await p.locator("[id^=visual],#block-aire,#block-rectangle").count()) ===
        0,
    );
    await click("mix");
    ok(
      "PU2 · sélection réduite",
      (await p.locator("[id^=exercise-]").count()) === 3,
    );
    await click("log");
    ok(
      "Historique protégé",
      (await has("Historique partiel")) &&
        (await p.locator("[id^=observation]").count()) === 3,
    );
    await snap("withdrawn");
    await click("menu", "sync", "restore");
    await p.waitForFunction(
      (old) => JSON.parse(localStorage["ilm.b.normal"]).epoch > old,
      hidden.lab.epoch,
    );
    ok(
      "Réouverture sans recopie implicite",
      (await cache()).lab.graphics.length === 0,
    );
    await open();
    await click("prepare-all");
    await waitText("Atelier préparé");
    await click("log");
    ok(
      "Historique rétabli",
      (await p.locator("[id^=observation]").count()) === 9,
    );
    await click("menu", "sync", "revise");
    await p.waitForFunction(
      () => JSON.parse(localStorage["ilm.b.normal"]).cache.lab.suspended === 1,
    );
    await open();
    await click("track");
    ok(
      "Aucun crédit FE-02 v1 vers v2",
      (await p.locator("#knowledge-mot").innerText()).includes(
        "Aucune observation",
      ),
    );
    await click("mix", "exercise-FE-02");
    await p.fill("#response", "variante non répertoriée");
    await click("submit");
    await visible("finish");
    ok("Abstention", await has("sans verdict"));
    await click("dispute");
    await visible("target");
    ok(
      "Contestation locale suspensive",
      (await p.locator("#exercise-FE-02").count()) === 0,
    );
    await click("menu", "sync", "confirm");
    await waitText("Accusés reçus");
    ok(
      "Contestation confirmée et projection filtrée",
      (await pending()) === 0 &&
        !Object.values((await cache()).lab.items).some(
          (i) => i.family === "FE-02",
        ),
    );
    await visit();
    await context.clearCookies();
    await visit();
    await click("mixed", "volume3", "start-path");
    await waitText("Sélection · 1 sur 3");
    await click("show-answer", "continue-path");
    await waitText("Sélection · 2 sur 3");
    const question = await p.locator("main h1").innerText();
    await visit();
    await click("mixed");
    await click("continue-path");
    await waitText("Sélection · 2 sur 3");
    ok(
      "Sélection figée · reprise exacte à froid",
      (await p.locator("main h1").innerText()) === question &&
        (await has("2 sur 3")),
    );
    await click("pause");
    await visible("target");
    await click("continue-path");
    await waitText("Sélection · 3 sur 3");
    await click("show-answer", "continue-path");
    await waitText("Sélection · 2 sur 3");
    ok(
      "Report volontaire sans perte de la question",
      (await p.locator("main h1").innerText()) === question,
    );
    await click("show-answer", "finish");
    ok(
      "Fin effective de sélection",
      !(await p.locator("#continue-path").count()),
    );
    await click("track", "knowledge-calcul", "target-review");
    ok(
      "Ciblage par connaissance",
      (await p.inputValue("#target")) === "calcul",
    );
    await snap("targeted");
  } catch (e) {
    console.log(
      (
        await p
          .locator("main")
          .innerText({ timeout: 1500 })
          .catch(() => "")
      ).slice(0, 490),
    );
    report.errors.push(String(e));
    throw e;
  } finally {
    console.log(report.errors);
    fs.writeFileSync(
      path.join(root, "proofs/journey-" + engine + ".json"),
      JSON.stringify(report, null, 2) + "\n",
    );
    await b.close();
  }
  assert.deepEqual(report.external, []);
  assert.deepEqual(report.errors, []);
})();
