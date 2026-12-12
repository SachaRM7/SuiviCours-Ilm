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
  try {
    await p.goto(
      base +
        "/?auth=required&legacy=" +
        encodeURIComponent(
          "/cours/module-0-4/transcription_corrigee?version=1#part-2",
        ),
    );
    ok(
      "Auth avant lecture",
      (await p.locator("#login").count()) === 1 && !report.requests["/local"],
    );
    await click("login");
    await p.locator("#versions").waitFor();
    ok("Lien froid v1", await has("Lecture v1"));
    await click("history", "version2");
    ok("Version choisie explicitement", await has("Cours complet · v2"));
    await p.goBack();
    await p.locator(".sf6").waitFor();
    ok(
      "Historique navigateur et original",
      await has("Transcription originale"),
    );
    await visit();
    await click("tab2", "module-0", "previous-1", "resume");
    ok(
      "Autre séance",
      (await has("Ordonner ses notes")) && (await has("Une note s’organise")),
    );
    await click("search");
    await p.fill("#query", "taʿrīf");
    await click("hit-term0", "back");
    ok(
      "Translittération et retour",
      (await p.inputValue("#query")) === "taʿrīf",
    );
    await p.fill("#query", "التَّعْرِيفُ");
    await click("hit-term0", "keep");
    await p.fill("#draft", "Mes repères · خاص");
    await click("save", "tab11");
    ok(
      "K2 sans génération",
      (await has("Mes repères")) && !(await has("Favori ·")),
    );
    await visit();
    await click("tab2", "module-0", "session", "resume", "fav");
    const select = async () => {
      await p
        .locator(".prose p")
        .first()
        .evaluate((el) => {
          const r = document.createRange(),
            node = el.firstChild;
          r.setStart(node, 0);
          r.setEnd(node, 14);
          const s = getSelection();
          s.removeAllRanges();
          s.addRange(r);
        });
      await click("write");
    };
    await select();
    ok(
      "N3 sélection précise",
      (await p.locator("blockquote.origin").innerText()) === "Une définition",
    );
    await p.fill("#draft", "Mon observation fictive");
    await click("highlight", "flag", "back");
    await visit();
    await click("resume");
    await p
      .locator(".prose mark")
      .first()
      .evaluate((el) => {
        const r = document.createRange();
        r.selectNodeContents(el);
        getSelection().removeAllRanges();
        getSelection().addRange(r);
      });
    await click("write");
    ok(
      "Brouillon retrouvé",
      (await p.inputValue("#draft")) === "Mon observation fictive",
    );
    await click("save");
    ok(
      "Surlignage dans le texte",
      (await p.locator(".prose mark").count()) === 1,
    );
    await click("print");
    ok(
      "E2 propre par défaut",
      !(await p.locator("article").innerText()).includes("Mon observation"),
    );
    await click("note", "highlight", "complete");
    ok(
      "Export de trois parties",
      (await p.locator(".proof section").count()) === 5,
    );
    await snap("export");
    ok(
      "E2 marques sur option",
      (await p
        .locator(".proof")
        .getByText("Mon observation fictive")
        .count()) === 1,
    );
    if (engine === "chromium" && process.env.P10_SHOTS)
      await p.pdf({
        path: process.env.P10_SHOTS + "/lecture.pdf",
        format: "A4",
      });
    await click("tab11", "favorites");
    ok(
      "Favoris distincts",
      (await has("Favori")) && !(await has("Mon observation")),
    );
    await click("knowledge");
    await snap("notebook-filled");
    await click("export-book");
    ok(
      "Carnet propre",
      (await has("Mes repères")) && !(await has("Mon observation")),
    );
    await click("note", "favorite");
    ok("Carnet enrichi", await has("Mon observation"));
    await snap("notebook-export");
    await click("menu", "downloads", "whole", "pin");
    ok("Copie O3", await has("Sélection enregistrée"));
    await p.close();
    const t = await context.newPage();
    t.setDefaultTimeout(5000);
    t.on("pageerror", (e) => report.errors.push(e.message));
    await t.goto(base);
    await t.waitForSelector("#resume");
    ok(
      "Reprise à froid K2",
      await t.evaluate(
        () =>
          Object.keys(localStorage).filter((k) => k.includes(".op.")).length ===
          5,
      ),
    );
    if (engine === "chromium") {
      await t.evaluate(() => navigator.serviceWorker.ready.then(() => true));
      await context.setOffline(true);
      await t.waitForSelector("#local-state");
      await t.reload();
    } else {
      await t.click("#menu");
      await t.click("#downloads");
      await t.click("#mode");
    }
    await t.waitForSelector("#local-state");
    await t.click("#resume");
    console.log("Lecture", await t.locator("article h1").innerText());
    ok(
      "Consultation hors ligne",
      (await t.locator("article h1").innerText()) === "Définir une notion",
    );
    await t.click("#write");
    await t.fill("#draft", "Écriture hors connexion");
    await t.click("#save");
    await t.click("#tab16");
    await t.click("#begin");
    await t.click("#reveal");
    await t.click("#grade1");
    await t.reload();
    await t.click("#tab16");
    ok("Tentative durable", (await t.locator("[id^=attempt]").count()) === 1);
    ok(
      "N3 hors connexion persistant",
      await t.evaluate(() =>
        Object.keys(localStorage).some(
          (k) =>
            k.includes(".op.") &&
            localStorage[k].includes("Écriture hors connexion"),
        ),
      ),
    );
    const count = report.requests["/local"];
    if (engine === "chromium") await context.setOffline(false);
    await t.waitForTimeout(100);
    ok("Aucun envoi à la reconnexion", count === report.requests["/local"]);
    await t.click("#menu");
    await t.click("#sync");
    await t.click("#mode");
    await t.waitForSelector("#brand");
    await t.click("#menu");
    await t.click("#sync");
    await t.click("#confirm");
    await t.getByText(/Accusés reçus/).waitFor();
    ok(
      "Sept confirmations et file vide",
      (await t.locator("main").innerText()).includes(
        "File vide · 7 éléments confirmés",
      ),
    );
    await t.click("#tab11");
    await t.locator("[id^=edit-]").first().click();
    await t.fill("#draft", "Ajout local");
    await t.click("#save");
    // A competing edit through the same HTTP port, before user-driven reconciliation.
    ok(
      "Écriture concurrente",
      await t.evaluate(async () => {
        const k = Object.keys(localStorage).find((x) => x.includes(".op."));
        const { a } = JSON.parse(localStorage[k]);
        a.op = crypto.randomUUID();
        a.value.text = "Ajout confirmé";
        const r = await fetch("/local", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "command",
            scenario: "normal",
            body: a,
          }),
        });
        return (await r.json()).status === "confirmed";
      }),
    );
    await t.click("#menu");
    await t.click("#sync");
    await t.click("#confirm");
    await t.getByText(/Conflit ·/).waitFor();
    const conflict = await t.locator("main").innerText();
    ok(
      "Comparaison des deux écritures",
      conflict.includes("Ajout local") && conflict.includes("Ajout confirmé"),
    );
    await t.click("#both0");
    await t.click("#confirm");
    await t.getByText(/File vide · 8/).waitFor();
    await t.click("#back");
    await t.click("#export-book");
    const exported = await t.locator(".proof").innerText();
    ok(
      "Deux fiches distinctes après résolution",
      exported.includes("Ajout local") && exported.includes("Ajout confirmé"),
    );
    await t.click("#back");
    await t.locator("[id^=edit-]").first().click();
    await t.fill("#draft", "En attente avant retrait");
    await t.click("#save");
    await t.click("#menu");
    await t.click("#sync");
    await t.click("#withdraw");
    await t.waitForSelector("#resume");
    await t.click("#tab11");
    ok(
      "Retrait PU2 sur Carnet",
      !/Mes repères|Ajout local|Ajout confirmé|En attente avant retrait/.test(
        await t.locator("main").innerText(),
      ),
    );
    await t.click("#export-book");
    ok(
      "Retrait PU2 sur export",
      !/Ajout|En attente avant/.test(await t.locator(".proof").innerText()),
    );
    await t.click("#search");
    await t.fill("#query", "Ajout confirmé");
    ok(
      "Retrait PU2 sur recherche",
      (await t.locator("[id^=hit-]").count()) === 0,
    );
    await t.click("#tab10");
    ok(
      "Lexique sans entrée retirée",
      (await t.locator("[id^=hit-term]").count()) === 12,
    );
    ok(
      "Dépendances et marques retirées de la copie",
      await t.evaluate(() => {
        const { cache } = JSON.parse(localStorage.getItem("ilm.b.normal"));
        const book = cache.data.books.find(
          (e) => e.number === 4 && e.version === 2,
        );
        return (
          book &&
          !book.items.some((r) =>
            ["term", "recall", "image", "sheet"].includes(r.kind),
          ) &&
          !JSON.stringify(cache).includes("Ajout confirmé")
        );
      }),
    );
    await t.click("#tab16");
    ok("Retrait PU2 sur rappel", (await t.locator("#begin").count()) === 0);
    await t.click("#menu");
    await t.click("#sync");
    ok(
      "Écriture en attente isolée après retrait",
      (await t.locator("main").innerText()).includes("Écriture protégée"),
    );
    await t.click("#revoke");
    await t.getByText("Accès refusé", { exact: true }).first().waitFor();
    ok(
      "Révocation et cache vidé",
      await t.evaluate(
        () =>
          JSON.parse(localStorage.getItem("ilm.b.normal")).cache.data.books
            .length === 0,
      ),
    );
    await t.click("#restore");
    await t.waitForSelector("#brand");
    ok(
      "Écriture conservée après révocation",
      await t.evaluate(() =>
        Object.keys(localStorage).some(
          (k) =>
            k.includes(".op.") &&
            localStorage[k].includes("En attente avant retrait"),
        ),
      ),
    );
    await t.click("#graph");
    await t.click("#print");
    ok(
      "Export du graphique avec alternative",
      (await t.locator(".proof .tree").count()) === 1 &&
        (await t.locator(".proof").innerText()).includes(
          "La notion est illustrée",
        ),
    );
    await t.click("#menu");
    await t.click("#downloads");
    await t.click("#whole");
    await t.click("#pin");
    // All versions are now selected, including the resources that returned. Remove them.
    await t.click("#whole");
    await t.click("#pin");
    ok(
      "Retrait O3 sans effacer la file",
      await t.evaluate(
        () =>
          JSON.parse(localStorage.getItem("ilm.b.normal")).cache.data.books
            .length === 0 &&
          Object.keys(localStorage).some((k) => k.includes(".op.")),
      ),
    );
    await t.click("#mode");
    await t.getByText(/Aucun support préparé/).waitFor();
    ok(
      "Absence de copie explicite",
      (await t.locator("#resume").count()) === 0,
    );
    await t.close();
  } finally {
    await b.close();
    fs.writeFileSync(
      root + "/proofs/continuity-" + engine + ".json",
      JSON.stringify(report, null, 2) + "\n",
    );
    console.log(report.errors);
  }
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.external, []);
})();
