const fs = require("fs"),
  pw = require("playwright"),
  assert = require("node:assert/strict");
const name = process.argv[2] || "chromium",
  out = "../docs/ressources/refonte-v2/design/atlas/";
const base = "http://127.0.0.1:4367/";
const report = { name, checks: [], errors: [] };
(async () => {
  const b = await pw[name].launch(
    name === "chromium"
      ? { executablePath: process.env.CHROMIUM || "/usr/bin/chromium" }
      : {},
  );
  try {
    report.version = b.version();
    const p = await b.newPage({
      viewport: { width: 390, height: 844 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(2800);
    p.on("pageerror", (e) => report.errors.push(String(e)));
    async function start(s) {
      await p.goto(base + "Ilm.html?" + (+s ? "sf=" : "state=") + s);
      await p.evaluate(() => document.fonts.ready);
    }
    async function check(what, fn) {
      const ok = !!(await p.evaluate(fn));
      report.checks.push({ what, ok });
      if (!ok) report.errors.push(what);
    }
    async function click(...list) {
      for (const a of list)
        await p
          .locator(
            ((await p.locator("dialog[open]").count()) ? "dialog" : "#app") +
              ' [data-act="' +
              a +
              '"]:visible',
          )
          .first()
          .click();
    }
    async function fill(k, v) {
      await p.locator('[data-key="' + k + '"]').fill(v);
    }
    async function snap(k) {
      if (name === "chromium")
        await p.screenshot({
          path: out + "captures/P09-" + k + ".jpg",
          quality: 94,
        });
    }
    await start("drift");
    await p.evaluate(() => {
      window.anchor = document.querySelector(".prose p");
      getSelection().selectAllChildren(anchor);
      window.y0 = anchor.getBoundingClientRect().y;
    });
    await click("simulateArrival");
    await check(
      "Arrivée sans changement de nœud, sélection, ancre ou version",
      () =>
        anchor.isConnected &&
        String(getSelection()) === anchor.textContent &&
        S.version === 1 &&
        anchor.getBoundingClientRect().y === y0,
    );
    await click("write");
    await fill("draft", "À rapprocher · مِثَال");
    await click("compareAnchor");
    await snap("ancre");
    await click("copyAnchor");
    await check(
      "Copie v2 sans écrasement",
      () =>
        S.version === 2 &&
        S.draft.endsWith("مِثَال") &&
        S.notes["Cours complet|1|2"].draft === S.draft,
    );
    await fill("draft", "Texte v2");
    await click("back", "compareAnchor");
    await check(
      "Aucun remplacement de brouillon",
      () =>
        !lab.querySelector("[data-act=copyAnchor]") &&
        S.draft.startsWith("À rapprocher"),
    );
    await start("collection");
    await click("memo6");
    await fill("memo", "Droite · يَمِين");
    await p.selectOption("[data-key=folderName]", { label: "Langue" });
    await click("recordMemo", "category1");
    await check(
      "Deux repères en langue",
      () => app.querySelectorAll("[data-act^=memo]").length === 2,
    );
    await snap("collection");
    await start(16);
    await click(
      "trip",
      "reveal",
      "some",
      "nextRound",
      "direction",
      "reveal",
      "right",
      "nextRound",
    );
    await fill("attempt", "Peut-être le même passage…");
    await click("tab11", "tab16", "reveal", "unclear");
    await check(
      "Trois séances, ambiguïté sans note",
      () =>
        S.log.length === 3 &&
        S.log[0].includes("sans évaluation") &&
        S.log[1].includes("v1") &&
        S.log[2].includes("v2"),
    );
    await snap("traversee");
    await click("endTrip");
    await p.goBack();
    await p.locator(".sf19").waitFor();
    await check(
      "Historique sans relance",
      () => !app.querySelector("[data-act=nextRound],[data-act=endTrip]"),
    );
    await start("CPUB-10");
    await click(6, "old");
    await check(
      "Archive suspendue sans diffusion",
      () => !app.querySelector('[data-act="24"],[data-act="part3"]'),
    );
    await click("tab16");
    await check(
      "Aucune proposition dépendante",
      () => !app.querySelector("[data-act^=fe]"),
    );
    await start("CPUB-09");
    await click("resume", "write");
    await fill("draft", "Commentaire non publié");
    await click("saveNote", 24, "show");
    await check(
      "Extrait propre sans texte privé",
      () =>
        !document
          .querySelector(".paper")
          .innerText.includes("Commentaire non publié"),
    );
    await start("IM-09");
    await click("checkpoint");
    await check("Double réception", () =>
      lab.innerText.includes("Aucune seconde génération"),
    );
    await start("CPUB-07");
    await click("checkpoint", "retryOne");
    await check(
      "Troncature sans publication",
      () => S.reviewed && app.innerText.includes("encore isolé"),
    );
    await start(2);
    await click("filters");
    await p.selectOption("[data-key=prof]", { label: "Groupe B" });
    await p.selectOption("[data-key=discipline]", { label: "Méthode" });
    await click("filterGo");
    await check("Intersection vide", () =>
      app.innerText.includes("Aucun module"),
    );
    await click("clearFilters");
    await check(
      "Réinitialisation de la liste",
      () => app.querySelectorAll(".module").length === 7,
    );
    await start(10);
    await click("term0", "keep", "card");
    await fill("editLabel", "Objet conservé");
    await click("rename", "back", "back", "term2", "keep", "stored0");
    await check(
      "Deux fiches K2 sans écrasement",
      () =>
        lab.open &&
        S.savedTerm === 0 &&
        S.label === "Objet conservé" &&
        S.retained[0].term === 2,
    );
    await start("CF-09");
    await click("arrival", "pastOpinion");
    await check("Avis ancien cloisonné", () =>
      lab.innerText.includes("Aucun transfert"),
    );
    for (const w of [320, 390, 844, 1280]) {
      await p.setViewportSize({ width: w, height: w === 844 ? 390 : 930 });
      await p.goto(
        name === "webkit"
          ? "file://" + process.cwd() + "/Atelier.html"
          : base + "Atelier.html",
      );
      for (let i = 0; i < 4; i++) {
        await p.evaluate((i) => show(i), i);
        await check(
          "Atelier local · " + w + " · " + i,
          () => document.documentElement.scrollWidth === innerWidth,
        );
        if (i === 2) {
          await p.selectOption("#part", "3");
          await p.frameLocator("iframe").locator(".sf5").waitFor();
          await p.click("#restart");
          await p.frameLocator("iframe").locator(".sf8").waitFor();
        }
      }
    }
    for (const [i, t] of require("./journeys.json").entries()) {
      await p.selectOption("#part", String(i));
      const frame = p.frameLocator("iframe");
      await frame.locator(".sf" + t.sf).waitFor();
      await frame.locator("body").evaluate(() => document.fonts.ready);
      if (i === 5) await snap("atelier");
    }
    report.journeysLoaded = 15;
  } finally {
    await b.close();
    fs.writeFileSync(
      out + "tests/" + name + "-depth.json",
      JSON.stringify(report, null, 2) + "\n",
    );
    console.log(name, report.checks.length, report.errors);
  }
  assert.deepEqual(report.errors, []);
})();
