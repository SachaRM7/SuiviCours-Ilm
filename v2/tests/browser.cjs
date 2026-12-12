const { chromium, webkit } = require("playwright");
const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const engine = process.argv[2] || "chromium";
const report = {
  engine,
  checks: [],
  views: [],
  errors: [],
  requests: new Set(),
  blocked: [],
};
const ref = "3c9f171611b21706e54353bd81cdbc0fbe2d22f6";
const root =
  process.env.P10_PROOF_ROOT ||
  path.resolve(__dirname, "../../docs/ressources/refonte-v2/missions/p10-d");
const snaps = process.env.P10_SHOTS;
const base = "http://127.0.0.1:4178";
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
  report.version = b.version();
  try {
    const lab = execFileSync("git", ["show", ref + ":atlas-lab/Ilm.html"], {
      maxBuffer: 2e6,
    });
    await context.route("**/*", (route) => {
      const u = new URL(route.request().url());
      if (u.origin !== base) {
        report.blocked.push(u.hostname);
        return route.abort();
      }
      if (u.pathname === "/reference")
        return route.fulfill({ body: lab, contentType: "text/html" });
      report.requests.add(u.pathname);
      return route.continue();
    });
    const p = await context.newPage();
    p.setDefaultTimeout(7000);
    const pageError = (e) => report.errors.push(String(e));
    p.on("pageerror", pageError);
    p.on("console", (msg) => {
      if (msg.type() === "error") pageError(msg.text());
    });
    p.on("websocket", () => pageError("Unexpected socket"));
    const click = async (...ids) => {
      for (const id of ids) await p.locator("#" + id).click();
    };
    const check = async (label, fn) => {
      const ok = await p.evaluate(fn);
      report.checks.push({ label, ok: !!ok });
      if (!ok) report.errors.push(label);
    };
    const start = async (scenario = "normal") => {
      await p.goto(base + "/?case=" + scenario);
      await p.locator("main").waitFor();
      await p.evaluate(() => document.fonts.ready);
    };
    const viz = async (key, sf, state = "") => {
      const w = p.viewportSize().width;
      const issues = await p.evaluate(() => {
        const errors = [];
        if (document.documentElement.scrollWidth > innerWidth)
          errors.push("overflow");
        for (let el of document.querySelectorAll("button,a,input,select")) {
          const r = el.getBoundingClientRect();
          if (!r.width || el.closest("[inert]") || el.type === "checkbox")
            continue;
          if (
            r.width < 43.95 ||
            r.height < 43.95 ||
            r.left < -0.5 ||
            r.right > innerWidth + 0.5
          )
            errors.push(el.id + ": " + [r.x, r.width, r.height].join(","));
        }
        if (document.getAnimations().length) errors.push("motion");
        if (
          document
            .querySelector("main.sf17, main.sf5:not(.split)")
            ?.getBoundingClientRect().width > 795.1
        )
          errors.push("ATLAS 795");
        const ids = [...document.querySelectorAll("[id]")].map((e) => e.id);
        if (new Set(ids).size !== ids.length) errors.push("duplicate id");
        return errors;
      });
      const id = w + "-" + key;
      if (issues.length) report.errors.push({ id, issues });
      report.views.push(id);
      if (!snaps || engine !== "chromium") return;
      await p.mouse.move(0, 0);
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({ path: snaps + "/" + id + ".png" });
      if (sf) {
        const a = await context.newPage();
        await a.setViewportSize(p.viewportSize());
        await a.goto(base + "/reference?sf=" + sf + "&state=" + state);
        await a.evaluate(() => document.fonts.ready);
        await a.screenshot({ path: snaps + "/" + id + "-atlas.png" });
        await a.close();
      }
    };
    for (const width of [320, 390, 430, 844, 1024, 1280, 1440]) {
      await p.setViewportSize({
        width,
        height:
          width === 320
            ? 568
            : width === 430
              ? 932
              : width === 844
                ? 390
                : width < 900
                  ? 844
                  : 930,
      });
      await start();
      await viz("home", 1);
      await click("tab2");
      await viz("list", 2);
      await click("module-0");
      await viz("module", 3);
      await click("session");
      await viz("session", 4);
      await click("resume");
      await viz("reader", 5);
      await click("term");
      await viz("detail", width >= 1024 ? 5 : 8, width >= 1024 ? "origin" : "");
      await click("back", "type", "size30");
      await viz("zoom");
      await click("tab16", "begin");
      await viz("recall", 17, "FE-01");
      await start();
      await click("graph");
      await viz("graphic", 7);
      await click("enlarge");
      await viz("enlarged");
      await click("back", "resume", "history");
      await viz("versions", 6);
      await click("back", "write");
      await viz("annotation", 14);
      await click("back", "keep");
      await viz("knowledge", 13);
      await click("back", "search");
      await viz("search", 9);
      await click("tab10");
      await viz("lexicon", 10);
      await click("tab11");
      await viz("book", 11);
      await click("favorites");
      await viz("favorites", 12);
      await click("menu", "downloads");
      await viz("copies", 22);
      await click("continuity");
      await viz("sync", 23);
      await start("partial");
      await viz("partial", 4, "CPUB-09");
      await start("old");
      await viz("old", 5, "HC-12");
      await start("long");
      await viz("long", 1, "panolong");
      console.log(engine, width, report.errors.length);
    }
    await p.setViewportSize({ width: 390, height: 844 });
    await p.evaluate(() =>
      Object.keys(localStorage)
        .filter((k) => k.endsWith(".position"))
        .forEach((k) => localStorage.removeItem(k)),
    );
    await start();
    await click("tab2", "filter");
    await p.selectOption("dialog select >> nth=0", { label: "Groupe A" });
    await p.selectOption("dialog select >> nth=1", { label: "Méthode" });
    await click("apply", "module-0", "session", "start", "next");
    await p.evaluate(() => document.fonts.ready);
    await check(
      "SF-05 · contexte et bidi",
      () =>
        document.querySelector(".sf5 .ar bdi").lang === "ar" &&
        getComputedStyle(document.querySelector(".ar bdi")).direction ===
          "rtl" &&
        getComputedStyle(document.querySelector(".ar bdi")).fontFamily.includes(
          "noto-naskh-arabic",
        ) &&
        [...document.fonts].some(
          (f) =>
            f.family.includes("noto-naskh-arabic") && f.status === "loaded",
        ),
    );
    await p.evaluate(() => scrollTo(0, 222));
    await p.locator("#term").focus();
    const y = await p.evaluate(() => scrollY);
    await p.keyboard.press("Enter");
    await check(
      "SF-08 · attribution",
      () =>
        document.querySelector(".detail") &&
        document.body.innerText.includes("non précisée"),
    );
    await p.goBack();
    await p.locator(".sf5").waitFor();
    const actual = await p.evaluate(() => [scrollY, document.activeElement.id]);
    report.checks.push({
      label: "NT2 · retour natif et focus",
      y,
      actual,
      ok: Math.abs(actual[0] - y) < 2 && actual[1] === "term",
    });
    await p.goForward();
    await p.locator(".sf8").waitFor();
    await click("back");
    const y2 = await p.evaluate(() => scrollY);
    await click("tab16", "begin", "hint", "tab11", "tab16");
    await check(
      "Interruption avec indice",
      () =>
        document.querySelector(".sf17") &&
        document.body.innerText.includes("Indice utilisé") &&
        !document.body.innerText.includes("Une définition précise"),
    );
    await click("reveal", "grade1", "return-study");
    await check(
      "FT-03 · retour indépendant",
      () => !!document.querySelector(".sf5"),
    );
    const y3 = await p.evaluate(() => scrollY);
    report.checks.push({
      label: "Ancre de lecture",
      y,
      y2,
      y3,
      ok: [y2, y3].every((n) => Math.abs(n - y) < 2),
    });
    await click("tab16");
    await check(
      "R3 · bilan sans score",
      () =>
        document.querySelector(".sf19") &&
        document.body.innerText.includes("En partie") &&
        !document.body.innerText.includes("%"),
    );
    await click("entry");
    await check(
      "Une seule tentative",
      () => document.querySelectorAll("[id^=attempt]").length === 1,
    );
    await click("tab2", "toc", "part3", "tab1", "resume");
    await check("H2 reprend la partie 3", () =>
      document.querySelector("article .cap").innerText.includes("03 / 03"),
    );
    await click("entry");
    await check(
      "Index et filtres",
      () =>
        [...document.querySelectorAll(".module")].map((x) => x.id).join(",") ===
        "module-0,module-5",
    );
    await click("tab10", "menu");
    await check("Supervision explicite", () =>
      document.querySelector("dialog").innerText.includes("indisponible"),
    );
    await p.keyboard.press("Escape");
    await p.locator("dialog").waitFor({ state: "detached" });
    await start();
    await click("session", "review", "tab2");
    await check(
      "Révision depuis S1 · deux piles",
      () => !!document.querySelector(".sf4"),
    );
    await click("review", "skip");
    await p.goBack();
    await p.locator("#result").waitFor();
    await check(
      "Retour sans double évaluation",
      () =>
        !document.querySelector("#skip,#grade1") &&
        document.body.innerText.includes("Non évalué"),
    );
    await click("result", "return-study", "summary");
    await check("Lecture dérivée", () =>
      document.body.innerText.includes("Support dérivé"),
    );
    await click("back", "sheet");
    await check("Fiche", () =>
      document.body.innerText.includes("Ce que l’on cherche"),
    );
    await start();
    await click(
      "tab2",
      "module-0",
      "session",
      "resume",
      "back",
      "back",
      "back",
    );
    await check(
      "FT-02 · pile et focus du module",
      () =>
        document.activeElement.id === "module-0" &&
        !!document.querySelector(".sf2"),
    );
    await click("tab1", "prepare");
    await check("Préparation · séance déplacée", () =>
      document.body.innerText.includes("déplacée du 14"),
    );
    await click("session", "source");
    await check("Provenance de la séance", () =>
      document.querySelector("dialog").innerText.includes("Original 04 v1"),
    );
    await click("dismiss", "resume", "type", "size30");
    await check(
      "Agrandissement du texte",
      () =>
        parseFloat(
          getComputedStyle(document.querySelector(".prose p")).fontSize,
        ) === 30,
    );
    if (engine === "chromium") {
      const cdp = await context.newCDPSession(p);
      await cdp.send("Emulation.setPageScaleFactor", { pageScaleFactor: 2 });
      await check(
        "Zoom visuel 200 %",
        () =>
          visualViewport.scale === 2 &&
          !!document.querySelector("article .ar bdi"),
      );
      await cdp.send("Emulation.setPageScaleFactor", { pageScaleFactor: 1 });
      await cdp.detach();
    }
    await start("partial");
    await click("read", "toc");
    await check(
      "PU2 · sommaire limité",
      () =>
        !!document.querySelector("#part2") &&
        !document.querySelector("#part1,#part3,#next"),
    );
    await click("dismiss", "find");
    await p.fill("input", "التعريف");
    await click("lookup", "match-0");
    await p.waitForFunction(() => document.activeElement.closest(".prose"));
    await check("Recherche locale FR/AR", () =>
      document.activeElement.innerText.includes("التَّعْرِيفُ"),
    );
    await start();
    await click(
      "resume",
      "tab16",
      "begin",
      "reveal",
      "read",
      "tab11",
      "tab16",
      "back",
    );
    await check(
      "FT-07 · consultation indépendante",
      () => !!document.querySelector(".sf18 #grade0"),
    );
    await click("tab2");
    await check(
      "Pile Cours inchangée",
      () => !!document.querySelector(".sf5 #term"),
    );
    await start("old");
    await click("versions", "dismiss");
    await check("Aucune bascule vers la v2", () =>
      document.querySelector("article .cap").textContent.includes("v1"),
    );
    for (const [scenario, needle] of [
      ["suspended", "suspendue"],
      ["error", "interrompue"],
      ["empty", "Aucun module"],
      ["loading", "En attente"],
      ["denied", "Accès refusé"],
    ]) {
      await start(scenario);
      // The first main can still be the loading view while HTTP is pending.
      await p.locator("main").filter({ hasText: needle }).waitFor();
      await viz(scenario);
      const text = await p.locator("main").innerText();
      report.checks.push({
        label: scenario,
        ok:
          text.includes(needle) &&
          !text.includes("Une définition précise") &&
          (await p.locator("#resume,#review,#read,#sheet").count()) === 0,
      });
    }
    await start();
    await click("resume", "term");
    for (const dx of [22, 110]) {
      const { x, y } = await p.locator("#back").boundingBox();
      await p.mouse.move(x + 18, y + 20);
      await p.mouse.down();
      await p.mouse.move(x + 18 + dx, y + 20, { steps: 5 });
      await p.mouse.up();
      const expected = dx === 22 ? ".sf8" : ".sf5";
      report.checks.push({
        label: "Poignée " + dx,
        ok: (await p.locator(expected).count()) === 1,
      });
    }
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await start();
    await click("resume");
    await check("M02 animée", () => document.getAnimations().length > 0);
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForFunction(() => document.getAnimations().length === 0);
    await check(
      "Arrêt dynamique du mouvement",
      () => !document.getAnimations().length,
    );
    await check("CSP connect-src", () =>
      document
        .querySelector("meta[http-equiv]")
        .content.includes("connect-src http://127.0.0.1:4178"),
    );
  } finally {
    await b.close();
    report.requests = [...report.requests].sort();
    const output = JSON.stringify(report, null, 2) + "\n";
    fs.writeFileSync(root + "/proofs/" + engine + ".json", output);
    const failed = report.checks.filter((t) => !t.ok);
    console.log(engine, report.views.length, failed, report.errors.slice(0, 5));
  }
  assert.deepEqual(report.blocked, []);
  assert.deepEqual(report.errors, []);
  assert(report.checks.every((t) => t.ok));
})();
