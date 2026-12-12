// Lire les pixels derrière les boîtes de texte, illustration et masque compris.
const pw = require("playwright"),
  fs = require("node:fs"),
  assert = require("node:assert/strict");
const engine = process.argv[2] || "chromium";
(async () => {
  const b = await pw[engine].launch(
    engine === "chromium"
      ? { executablePath: process.env.CHROMIUM || "/usr/bin/chromium" }
      : {},
  );
  try {
    const p = await b.newPage({ reducedMotion: "reduce" });
    const store = [],
      essai = process.argv.includes("--essai");
    for (const width of essai ? [1280] : [390, 1024, 1100, 1280, 1440])
      for (const state of ["", "panolong"]) {
        await p.setViewportSize({ width, height: width === 390 ? 844 : 930 });
        await p.goto("http://127.0.0.1:4367/Ilm.html?state=" + state);
        if (essai)
          await p.addStyleTag({
            content:
              ".atlas .sf1 .panorama{mask-image:linear-gradient(to right,transparent 9%,black 42%)}",
          });
        const boxes = await p.evaluate(async () => {
          await document.fonts.ready;
          const ranges = [];
          for (const selector of [".cap", "h1", "p", ".primary", ".link"]) {
            const el = document.querySelector(".hero " + selector);
            const tree = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
            while (tree.nextNode()) {
              const range = document.createRange();
              range.selectNodeContents(tree.currentNode);
              for (const {
                left,
                top,
                right,
                bottom,
              } of range.getClientRects()) {
                if (right > left)
                  ranges.push([
                    selector,
                    [left, top, right, bottom],
                    getComputedStyle(el).color.match(/\d+/g).map(Number),
                  ]);
              }
            }
          }
          return ranges;
        });
        const png = await p.screenshot({
          style: ".heroText *{-webkit-text-fill-color:transparent!important}",
        });
        const ratios = JSON.parse(
          require("node:child_process").execFileSync(
            process.env.PYTHON || "python3",
            [
              "-c",
              `
import json,sys,io,math
from PIL import Image
im=Image.open(io.BytesIO(sys.stdin.buffer.read())).convert("RGB")
def lum(rgb):
 return sum(w*(v/3294.6 if v<=10 else ((v/255+.055)/1.055)**2.4) for w,v in zip([.2126,.7152,.0722],rgb))
def ratio(x,y):
 return (max(x,y)+.05)/(min(x,y)+.05)
out={}
for key,(l,t,r,b),rgb in json.loads(sys.argv[1]):
 assert min(l,t)>=0 and r<=im.width and b<=im.height
 fg=lum(rgb)
 value=min(ratio(fg,lum(im.getpixel((x,y)))) for y in range(math.ceil(t),int(b)) for x in range(math.ceil(l),int(r)))
 out[key]=min(out.get(key,22),round(value,3))
print(json.dumps(out))
`,
              JSON.stringify(boxes),
            ],
            { input: png },
          ),
        );
        console.log(engine, width, state, ratios);
        store.push({ width, state, ratios });
      }
    if (!essai)
      assert.ok(
        store.every(
          (x) =>
            Object.keys(x.ratios).length === 5 &&
            Object.values(x.ratios).every((r) => r >= 4.5),
        ),
      );
    fs.writeFileSync(
      __dirname +
        "/../docs/ressources/refonte-v2/design/atlas/tests/" +
        engine +
        (essai ? "-essai.json" : "-fond.json"),
      JSON.stringify(store, null, 2) + "\n",
    );
  } finally {
    await b.close();
  }
})();
