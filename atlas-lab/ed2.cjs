const pw = require("playwright"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
const out = __dirname + "/../docs/ressources/refonte-v2/design/atlas/tests/";
const base = "http://127.0.0.1:4367/Ilm.html";
async function test(engine) {
  const b = await pw[engine].launch(
    engine === "chromium"
      ? { executablePath: process.env.CHROMIUM || "/usr/bin/chromium" }
      : {},
  );
  const log = {
    engine,
    version: b.version(),
    panoramas: [],
    checks: [],
    contrasts: [],
    errors: [],
  };
  try {
    const p = await b.newPage({ reducedMotion: "reduce", hasTouch: true });
    p.setDefaultTimeout(3500);
    p.on("pageerror", (e) => {
      console.error(e);
      log.errors.push(String(e));
    });
    await p.route("**/*", (r) =>
      r.request().url() === base ? r.continue() : r.abort(),
    );
    await p.goto(base);
    const open = async (n, id = "", width = 390, height = 844) => {
      await p.setViewportSize({ width, height });
      await p.evaluate(
        async ([n, id]) => {
          if (lab.open) lab.close();
          toast.textContent = "";
          openScene(n, id);
          await document.fonts.ready;
        },
        [n, id],
      );
    };
    const proof = async (name) => {
      if (engine === "chromium")
        await p.screenshot({
          path: out + "captures/" + name + ".jpg",
          quality: 94,
        });
    };
    const check = async (label, expr) => {
      assert.ok(await p.evaluate(expr), label + " " + expr);
      log.checks.push(label);
    };
    const button = (a) => p.locator('[data-act="' + a + '"]:visible').last();
    const click = async (...as) => {
      for (const a of as) await button(a).click();
    };
    const fill = (k, s) => p.fill('[data-key="' + k + '"]', s);
    const verifyContrast = async (selector) => {
      const sample = await p
        .locator(selector)
        .first()
        .evaluate((el) => {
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
          let bg = el;
          while (getComputedStyle(bg).backgroundColor === "rgba(0, 0, 0, 0)")
            bg = bg.parentElement;
          const colors = [
            getComputedStyle(el).color,
            getComputedStyle(bg).backgroundColor,
          ];
          const [l, h] = colors.map((c) => lum(rgb(c))).sort((a, b) => a - b);
          return { colors, ratio: (h + 0.05) / (l + 0.05) };
        });
      assert.ok(sample.ratio >= 4.5, selector);
      log.contrasts.push({ selector, ...sample });
    };
    for (const [w, h] of [
      [320, 568],
      [320, 640],
      [390, 844],
      [430, 932],
    ]) {
      for (const state of ["", "panolong"]) {
        await open(1, state, w, h);
        const v = await p.evaluate(() => {
          const navTop = document
            .querySelector("nav")
            .getBoundingClientRect().top;
          const commands = Array.from(
            document.querySelectorAll(".hero .primary,.shortcut"),
            (x) => {
              const r = x.getBoundingClientRect();
              return {
                action: x.dataset.act,
                bottom: r.bottom,
                visible:
                  r.width >= 44 &&
                  r.height >= 44 &&
                  r.top > 0 &&
                  r.bottom <= navTop &&
                  x.contains(
                    document.elementFromPoint(
                      r.x + r.width / 2,
                      r.y + r.height / 2,
                    ),
                  ),
              };
            },
          );
          return { navTop, commands };
        });
        log.panoramas.push({ w, h, state, ...v });
        assert.ok(
          v.commands.length === 4 && v.commands.every((c) => c.visible),
          JSON.stringify(log.panoramas.at(-1)),
        );
        if (w === 320 && h === 568 && state) await proof("SF-01-panolong-320");
        if (w === 430 && state) await proof("SF-01-panolong-430");
        if (w === 390 && !state) await proof("SF-01-390");
      }
    }
    await open(1);
    for (const s of [
      ".hero .cap",
      ".hero h1",
      ".hero p",
      ".hero .primary",
      ".shortcut small",
      "nav [aria-current]",
    ])
      await verifyContrast(s);
    await button("resume").tap();
    await check("H2 · toucher → lecteur", "page===5");
    await open(2, "", 1440, 930);
    await proof("SF-02-1440");
    await click("filters");
    await p.selectOption('[data-key="prof"]', "Groupe B");
    await click("filterGo");
    await check(
      "Filtre du groupe B",
      "app.querySelectorAll('.module').length===3",
    );
    await click("module3", "leaf3", "openLeaf", "tab1", "resume");
    await check(
      "Reprise d’une autre séance",
      "page===5 && app.innerText.includes('Une définition en contexte')",
    );
    await open(9);
    await fill("query", "التَّعْرِيفُ");
    await p.keyboard.press("Enter");
    await check(
      "Recherche vocalisée, 3 séances",
      "app.querySelectorAll('[data-act^=readLeaf]').length===2 && !!app.querySelector('[data-act=resume]')",
    );
    await click("term1", "readLeaf3");
    await p.goBack();
    await p.waitForSelector(".sf8");
    await check(
      "Retour natif à l’occurrence",
      "document.activeElement.dataset.act==='readLeaf3'",
    );
    await p.goBack();
    await p.waitForSelector(".sf9");
    await check(
      "Retour natif au terme",
      "S.query==='التَّعْرِيفُ'&&document.activeElement.dataset.act==='term1'",
    );
    await p.goForward();
    await p.waitForSelector(".sf8");
    await check("Avance native", "S.term===1");
    await open(4, "CPUB-09");
    await proof("SF-04-CPUB-09-390");
    await verifyContrast(".deferred b");
    await verifyContrast(".deferred p");
    await check(
      "PU2 · séance",
      "!app.innerText.includes('Cours complet')&&!app.querySelector('[data-act=start]')",
    );
    await click("resume", "toc");
    await check(
      "Sommaire borné",
      "!lab.querySelector('[data-act=part3]') && lab.innerText.includes('Partie 2')",
    );
    await click("dismiss", 9);
    await fill("query", "attribution");
    await click("search");
    await check(
      "Passage différé absent des résultats",
      "!app.querySelector('[data-act=resume]')&&app.innerText.includes('Aucun passage')",
    );
    await fill("query", "définition");
    await click("search", "resume", 24, "show");
    await check(
      "Seul extrait v2 exportable",
      "document.querySelector('.paper').innerText.includes('Extrait 2')&&!app.innerText.includes('Cours complet')",
    );
    await open(4, "GP-10");
    await proof("SF-04-GP-10-390");
    await check(
      "Schéma absent, cours disponible",
      "!!app.querySelector('[data-act=start]')&&!app.querySelector('[data-act=\"7\"]')",
    );
    await open(28, "CT-10");
    await proof("SF-28-CT-10-390");
    await click("jobs");
    await check(
      "Limite ciblée",
      "lab.innerText.includes('Plafond')&&!lab.querySelector('[data-act=confirm]')",
    );
    await click(4, "start");
    await check("Lecture indépendante du plafond", "page===5");
    await open(5, "HC-12");
    await proof("SF-05-HC-12-390");
    await click(6, "compare", "resume");
    await check("Ouverture volontaire v2", "S.version===2");
    await click("back", "back");
    await check("v1 préservée", "S.version===1");
    await click(6, "restore", "copyOld");
    await fill("edit", "Notes v1 · مِثَال");
    await click("preview", "dismiss", "back", 6, "edit");
    await check(
      "Correction sur copie",
      "lab.querySelector('textarea').value.endsWith('مِثَال')&&S.editBase===1",
    );
    await open(22, "CP-05");
    await click("old", "back", "updateCopy", "dismiss", "old");
    await check("Copie v1 après annulation", "S.version===1");
    await click("back", "denyLocal");
    await p.goBack();
    await p.waitForSelector(".sf5");
    await check(
      "Retrait local même au retour natif",
      "!app.querySelector('article')&&app.innerText.includes('suspendu')",
    );
    await open(28, "IM-05");
    await click("completeSource", "askFull");
    await check(
      "Résumé insuffisant · aucun lancement",
      "S.waiting && app.innerText.includes('Production bloquée')&&!app.querySelector('[data-act=completeSource]')",
    );
    await open(27, "CT-06");
    await click("alerts", "toggleAlerts");
    await check(
      "Bilan désactivé",
      "!S.alerts&&!app.innerText.includes('Bilan différé')",
    );
    await open(29);
    await click("choiceA", "obsoleteChoice");
    await check(
      "Choix périmé",
      "!S.resolution&&!app.querySelector('[data-act=choiceA]')",
    );
    await click("reload", "choiceB", "confirm");
    await check(
      "Nouvelle décision v2",
      "S.updated&&S.resolution.endsWith('B')",
    );
    await open(18, "CF-09");
    await click("arrival", "pastOpinion");
    await check(
      "Avis tardif isolé",
      "S.attempt==='Un exemple permet de comprendre.'&&!S.log&&lab.innerText.includes('06')",
    );
    await open(23, "EXC-11");
    await proof("SF-23-EXC-11-390");
    await click("compareNotes");
    await fill("combined", "Formulation à relire");
    await click("separate");
    await check(
      "Conflit · trois contributions",
      "['Formulation à relire','Ajouter un exemple','Revoir la distinction'].every(x=>app.innerText.includes(x))",
    );
    await open(26);
    await click("testBackup", "missing");
    await check(
      "Restauration bloquée",
      "lab.innerText.includes('impossible')&&!lab.querySelector('[data-act=confirm]')",
    );
    await open(15);
    await click("block2", "pauseGuide", "block2", "fe8", "pick1");
    await fill("reason", "Le carré est un cas particulier.");
    await click("checkCase");
    await check(
      "Application · choix et justification distincts",
      "app.innerText.includes('Seul le choix')",
    );
    await click("right", "nextBlock");
    await check(
      "Guidage · reprise puis application",
      "S.block===1&&S.log.length===1&&page===15",
    );
    await open(17, "FE-06");
    await proof("SF-17-FE-06-390");
    await click("linear");
    await p.focus("[data-key=relationA]");
    await p.keyboard.press("ArrowDown");
    await p.keyboard.press("Tab");
    await check(
      "Clavier · deuxième lien",
      "document.activeElement.dataset.key==='relationB'",
    );
    await p.keyboard.press("ArrowDown");
    await click("reveal");
    await check(
      "Retour par relation",
      "app.innerText.includes('Lien exact')&&app.innerText.includes('À revoir')",
    );
    await open(16);
    await click("fe7");
    await fill("attempt", "Ma réponse");
    await click(27, 28, "back", "back", "tab11", "tab16", "tab16");
    await check(
      "NT2 · tentative et retap",
      "page===17&&app.querySelector('textarea').value==='Ma réponse'",
    );
    await click("entry", "fe3");
    await fill("attempt", "autre");
    await p.goBack();
    await p.waitForSelector(".sf16");
    await p.goBack();
    await p.waitForSelector(".sf17");
    await check(
      "Index puis retour · tentative isolée",
      "S.fe===7&&S.attempt==='Ma réponse'",
    );
    await open(5);
    await p.evaluate(() => scrollTo(0, 240));
    const y = await p.evaluate(() => scrollY);
    await click(8);
    await p.goBack();
    await p.waitForSelector(".sf5");
    await check(
      "Ancre et focus du passage",
      "Math.abs(scrollY-" + y + ")<2&&document.activeElement.dataset.act==='8'",
    );
    await click("write");
    await fill("draft", "À relire · مِثَال");
    await click("tab11", "tab2");
    await check("Brouillon retrouvé", "page===14&&S.draft.endsWith('مِثَال')");
    await click("back", 6, "old", "write");
    await check("Aucun mélange avec v1", "!S.draft");
    await click("tab11", "annotation0");
    await check(
      "Brouillon v2 depuis le carnet",
      "S.version===2&&S.draft.startsWith('À relire')",
    );
    await open(11, "collection");
    await click("memo3");
    await fill("memo", "Graphie à revoir");
    await click("recordMemo");
    await check("Note éditée", "app.innerText.includes('Graphie à revoir')");
    await open(5, "", 320, 568);
    await click("type", "size30");
    await p.keyboard.press("Tab");
    await check(
      "Focus de lecture visible",
      "document.activeElement.matches('button:focus-visible')&&document.activeElement.getBoundingClientRect().top>=0",
    );
    await check(
      "Reflow · 30 px, arabe RTL",
      "document.documentElement.scrollWidth===320&&getComputedStyle(app.querySelector('.ar bdi')).direction==='rtl'&&document.fonts.check('30px noto-naskh-arabic')",
    );
    await verifyContrast(".ar bdi");
    await p
      .locator(".ar")
      .evaluate((e) => e.scrollIntoView({ block: "center" }));
    await proof("SF-05-30px-320");
    await check(
      "Contour visible après défilement",
      `(()=>{
 const el=document.activeElement,s=getComputedStyle(el),r=el.getBoundingClientRect(),edge=parseFloat(s.outlineOffset)+parseFloat(s.outlineWidth);
 return el.dataset.act==="local" && r.top>=edge && r.bottom+edge<innerHeight && s.outlineStyle!=="none"
 })()`,
    );
    await open(1, "panolong", 640, 1136);
    await p.addStyleTag({ content: "body {zoom:2}" });
    await check(
      "Zoom CSS 200 % · titre long",
      "document.documentElement.scrollWidth<=640 && app.querySelector('h1').scrollWidth<=app.querySelector('h1').offsetWidth+1",
    );
    assert.deepEqual(log.errors, []);
    fs.writeFileSync(
      out + engine + "-ed2.json",
      JSON.stringify(log, null, 2) + "\n",
    );
    console.log(
      engine,
      log.checks.length,
      log.panoramas.length,
      log.contrasts.length,
    );
  } finally {
    await b.close();
  }
}
test(process.argv[2] || "chromium");
