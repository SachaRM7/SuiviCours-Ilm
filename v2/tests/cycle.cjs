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
  const p = await context.newPage();
  p.setDefaultTimeout(4800);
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
  const lab = require("node:child_process").execFileSync(
    "git",
    ["show", "3c9f171611b21706e54353bd81cdbc0fbe2d22f6:atlas-lab/Ilm.html"],
    { maxBuffer: 2e6 },
  );
  const { opsPorts: ports } = await import("../src/operations.ts");
  async function remote(action, option) {
    return await p.evaluate(
      async ({ ports, action, option }) => {
        const send = (type, body = null) =>
          fetch("/local", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ type, ports, body, scenario: "production" }),
          }).then((r) => r.json());
        const { account, epoch, version } = await send("status");
        return (
          await send("operation", {
            schema: "ilm.operation/1",
            account,
            epoch,
            version,
            action,
            option,
            op: crypto.randomUUID(),
          })
        ).status;
      },
      { ports, action, option },
    );
  }
  p.setDefaultTimeout(12500);
  const wait = (id) => p.waitForSelector("#" + id);
  const nominal = async () => {
    await visit("?case=production");
    await p.getByText("2 sur 2 accessibles").waitFor();
  };
  const capture = async (name, sf) => {
    await p.evaluate(() => scrollTo(0, 0));
    await p.waitForTimeout(140);
    await snap(name);
    const overlap = await p.evaluate(() =>
      Array.from(document.querySelectorAll(".opening")).some((x) => {
        const a = x.querySelector("h1")?.getBoundingClientRect(),
          b = x.querySelector(".print")?.getBoundingClientRect();
        return (
          a &&
          b &&
          b.width > 0 &&
          a.right > b.left &&
          b.bottom > a.top &&
          b.top < a.bottom
        );
      }),
    );
    if (overlap) report.errors.push({ name, overlap });
    if (!sf || engine !== "chromium" || !process.env.P10_SHOTS) return;
    const a = await b.newPage({
      serviceWorkers: "block",
      viewport: p.viewportSize(),
      reducedMotion: "reduce",
    });
    await a.route("**/*", (route) =>
      route.fulfill({ body: lab, contentType: "text/html" }),
    );
    await a.goto(base + "/reference?sf=" + sf);
    await a.evaluate(() => document.fonts.ready);
    await a.screenshot({
      path:
        process.env.P10_SHOTS +
        "/" +
        p.viewportSize().width +
        "-" +
        name +
        "-atlas.png",
    });
    await a.close();
  };
  let commands = 0;
  context.on("request", (r) => {
    if (r.url() === base + "/local" && r.postDataJSON()?.type === "command")
      commands++;
  });
  try {
    await nominal();
    ok("M1 et M3 publiées sans décision", await has("Une aire, deux langues"));
    await click(
      "job-planned-1",
      "read-produced",
      "prepare-produced",
      "read-area",
    );
    ok("Lecture conditionnée", await has("même unité"));
    await click("session", "produced-word-sheet");
    ok("Fiche bilingue liée au passage 1", await has("مُسْتَطِيل"));
    await click("back", "produced-part3");
    ok("Auteur inconnu conservé", await has("auteur inconnu"));
    await click("session", "produced-summary");
    ok("Condition en synthèse", await has("même unité"));
    await click("session", "produced-graphic");
    await wait("visual-export");
    await capture("D-schema");
    await click("visual-export");
    await wait("pdf");
    await capture("D-export");
    await click("back", "visual-practice", "produced-begin");
    await p.fill("#produced-response", "6 cm²");
    await click("answer-product");
    await wait("results");
    ok("Correction FE-08 sur le produit", await has("Réponse conforme"));
    await capture("D-result");
    await click("results");
    ok("Historique provisoire", await has("En attente"));
    await click("search");
    await p.fill("#query", "مستطيل");
    ok(
      "Deux termes arabes",
      (await p.locator('[id^="hit-term"]').count()) === 2,
    );
    await click("hit-term0", "keep");
    await p.fill("#draft", "Repère du lexique fictif");
    await click("save", "tab11");
    ok("Carnet contextualisé", await has("Repère du lexique fictif"));
    if (engine === "chromium") {
      await p.evaluate(() => navigator.serviceWorker.ready.then(() => true));
      await context.setOffline(true);
      await wait("local-state");
      await p.reload();
    } else await click("menu", "downloads", "mode");
    await wait("local-state");
    await click("tab1", "review");
    ok(
      "Raccourci hors ligne vers la bonne séance",
      (await p.locator("#produced-begin").count()) === 1,
    );
    await click("results");
    ok(
      engine === "chromium"
        ? "Coupure réseau et rechargement"
        : "Mode volontaire WebKit",
      await has("Réponse conforme"),
    );
    if (engine === "chromium") await context.setOffline(false);
    await click("menu", "sync", "mode");
    await wait("brand");
    ok("Pas de commande implicite", commands === 0);
    await click("menu", "sync", "confirm");
    await p.getByText(/Accusés reçus/).waitFor();
    ok(
      "Journal C partagé, 4 écritures",
      commands === 4 && (await has("File vide · 4 éléments confirmés")),
    );
    await click("tab1", "new-M1", "results");
    ok("Bilan confirmé", await has("Confirmée localement"));
    for (const w of [320, 390, 430, 844, 1024, 1280, 1440]) {
      await p.setViewportSize({
        width: w,
        height: w === 844 ? 390 : w < 800 ? 844 : 920,
      });
      await nominal();
      await capture("D-centre", 28);
      await click("settings");
      await capture("D-acces", 27);
      await click("back", "protection");
      await capture("D-protection", 26);
      await click("back", "job-planned-1");
      await capture("D-travail");
      await click("read-produced");
      await capture("D-seance");
      await click("produced-term");
      await capture("D-mot");
    }
    await p.setViewportSize({ width: 390, height: 844 });
    await nominal();
    await click("job-planned-1", "read-produced", "produced-term", "keep");
    await p.fill("#draft", "Ébauche à isoler");
    await click("save");
    await click(
      "menu",
      "control",
      "job-planned-1",
      "read-produced",
      "produced-graphic",
      "visual-export",
    );
    await wait("pdf");
    await p.evaluate(() => {
      window.print = () => (window.printed = true);
    });
    ok(
      "Retrait du grand-parent pendant export",
      (await remote("withdrawWord", "planned-1")) === "accepted",
    );
    await p.evaluate(() => document.getElementById("pdf")?.click());
    await p.waitForSelector("#settings");
    ok("Impression finale bloquée", !(await p.evaluate(() => window.printed)));
    await click("job-planned-1", "read-produced");
    ok(
      "M1 · disparition image et terme, calcul intact",
      !(await p.locator("#produced-graphic,#produced-term").count()) &&
        (await p.locator("#read-area").count()),
    );
    await click("tab10");
    await p.fill("#query", "مستطيل");
    ok(
      "Index filtré, voisin accessible",
      (await p.locator('[id^="hit-term"]').count()) === 1 &&
        (await has("Une aire, deux langues")),
    );
    await click("tab11");
    ok(
      "Carnet filtré",
      !(await has("Repère du lexique")) && !(await has("Ébauche à isoler")),
    );
    await click("menu", "sync");
    ok(
      "Copie invalidée et saisie protégée",
      await p.evaluate(
        () =>
          !JSON.parse(localStorage.getItem("ilm.b.production")).cache.data.books
            .length &&
          Object.keys(localStorage).some(
            (k) =>
              k.includes(".op.") &&
              localStorage.getItem(k).includes("Ébauche à isoler"),
          ),
      ),
    );
    await visit("?case=incident");
    await p
      .getByText(/Schéma à reprendre/)
      .first()
      .waitFor();
    await click("job-planned-1");
    await capture("D-unknown");
    await click("reconcile-planned-1");
    await wait("read-produced");
    await click("back", "job-extra-1", "retry-extra-1");
    await wait("read-produced");
    ok("Rapprochement et reprise ciblée", await has("done"));
    await visit("?case=ambiguous");
    await p
      .getByText(/Rattachement à préciser/)
      .first()
      .waitFor();
    await click("exceptions");
    for (const width of [320, 390, 430, 844, 1024, 1280, 1440]) {
      await p.setViewportSize({
        width,
        height: width === 844 ? 390 : width < 800 ? 844 : 920,
      });
      await capture("D-dossier", 29);
    }
    await click("review-extra-1", "review-extra-1");
    await p.waitForSelector("#review-extra-1", { state: "detached" });
    await click("back");
    await p.getByText("2 sur 2 accessibles").waitFor();
    ok("Choix IM2 confirmé", true);
    await click("job-planned-1", "read-produced", "produced-begin");
    await p.fill("#produced-response", "Réponse à garder");
    await click(
      "menu",
      "control",
      "job-planned-1",
      "correct-planned-1",
      "correct-planned-1",
    );
    await click("back");
    await p.getByText("3 sur 3 accessibles").waitFor();
    await click("back");
    ok(
      "Révision pendant tentative, aucun verdict tardif",
      (await has("Version remplacée")) &&
        (await p.evaluate(() =>
          Object.keys(localStorage).some(
            (k) =>
              k.includes(".answer.") &&
              localStorage.getItem(k) === "Réponse à garder",
          ),
        )),
    );
    await click("tab1", "new-M1", "results");
    ok("Historique v2 sans transfert", await has("Aucune observation"));
    await visit("?case=manual");
    await click("exceptions", "fallback-audio", "fallback-audio", "back");
    await p.getByText("1 sur 1 accessibles").waitFor();
    await click("job-planned-1");
    ok(
      "Secours ordonné volontaire",
      (await has("audio")) && (await has("406 octets")),
    );
  } catch (e) {
    console.error(
      (
        await p
          .locator("main")
          .innerText({ timeout: 1000 })
          .catch(() => "")
      ).slice(0, 600),
    );
    throw e;
  } finally {
    await b.close();
    fs.writeFileSync(
      root + "/proofs/cycle-" + engine + ".json",
      JSON.stringify(report, null, 2) + "\n",
    );
    console.log(report.errors);
  }
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.external, []);
})();
