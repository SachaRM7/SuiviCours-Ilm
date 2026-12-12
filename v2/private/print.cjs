const { chromium } = require("playwright");
const fs = require("node:fs"),
  path = require("node:path");
const home = path.join(require("node:os").homedir(), ".ilm-d061");
(async () => {
  process.umask(0o077);
  const name = process.argv[2] || "Etude.html";
  if (!/^Etude(-[0-9]+|-Claude)?\.html$/.test(name)) throw Error();
  const html = require("node:child_process").execFileSync(
    "python3",
    ["-B", "private/book.py", name],
    { maxBuffer: 8e6, stdio: ["ignore", "pipe", "ignore"] },
  );
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
  });
  try {
    const p = await browser.newPage({ serviceWorkers: "block" });
    let count = 0;
    await p.route("**/*", (r) => {
      count++;
      return r.abort();
    });
    await p.emulateMedia({ media: "print" });
    await p.setContent(html.toString("utf8"));
    const metrics = await p.evaluate(async () => {
      await document.fonts.ready;
      let min = 22;
      for (const el of document.querySelectorAll("article")) {
        let scale = 21;
        while (el.offsetHeight > 639 && scale > 14) {
          scale -= 0.25;
          el.style.fontSize = scale + "px";
        }
        min = Math.min(min, scale);
        if (el.offsetHeight > 641 || el.scrollWidth > el.clientWidth + 1)
          throw Error("layout");
      }
      const a = [...document.querySelectorAll("a")];
      if (a.some((el) => !document.getElementById(el.hash.slice(1))))
        throw Error("link");
      return [document.querySelectorAll("section").length, a.length, min];
    });
    if (count) throw Error();
    const pdf = await p.pdf({
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
      outline: true,
    });
    console.log("Pages, liens, taille min.", metrics);
    fs.writeFileSync(path.join(home, name.replace(".html", ".pdf")), pdf, {
      flag: "wx",
      mode: 0o400,
    });
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(
    e.name,
    e.message.includes("layout") ? "layout" : "print",
    e.stack.match(/print\.cjs:\d+/g),
  );
  process.exitCode = 1;
});
