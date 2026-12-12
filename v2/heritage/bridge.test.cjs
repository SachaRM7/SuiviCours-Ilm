const { readFileSync } = require("node:fs"),
  vm = require("node:vm"),
  assert = require("node:assert/strict"),
  { createHash } = require("node:crypto");
const code = readFileSync("heritage/bridge.js", "utf8").replace(
  "__PRIVATE_SITE__",
  "https://owner.invalid",
);
(async () => {
  for (const [pathname, expected] of [
    ["/", ""],
    ["/index.html", ""],
    ["/cours/x/fiche/", "/cours/x/fiche"],
    ["/modules/z/a-terminer", "/modules/z"],
    ["/images/a/b", "/images/a/b"],
    ["/cours/%D8%A7", "/cours/ا"],
    ["/cours/%zz", ""],
    ["/cours/%2f", ""],
  ]) {
    let dest;
    await vm.runInNewContext(code, {
      crypto,
      TextEncoder,
      location: {
        pathname,
        search: "?token=forbidden",
        hash: "#forbidden",
        replace: (v) => (dest = v),
      },
    });
    assert.equal(
      dest,
      "https://owner.invalid/" +
        (expected
          ? "r/" + createHash("sha256").update(expected).digest("hex")
          : ""),
    );
  }
  console.log("Bridge: 8/8");
})();
