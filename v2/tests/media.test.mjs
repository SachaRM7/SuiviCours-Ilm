import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createHash } from "node:crypto";
// T08 contract oracle only. Neither an audio provider nor an application worker.
const hash = (s) => createHash("sha256").update(s).digest("hex");
test("A-27 · panne au segment 2, reprise des seuls manquants confirmés et refus d’un fragment substitué", () => {
  const dir = mkdtempSync(join(tmpdir(), "ilm-a27-"));
  const source = ["A · مقدمة", "B · définition", "A · مثال"];
  const effects = [];
  function run(fail) {
    const seen = [];
    for (const [index, text] of source.entries()) {
      const id = hash(
        JSON.stringify([
          hash(JSON.stringify(source)),
          index,
          hash(text),
          "stub-1",
        ]),
      );
      const path = join(dir, id);
      if (!existsSync(path)) {
        if (index === fail) throw Error("non-envoi certain");
        effects.push(index);
        writeFileSync(path, JSON.stringify({ id, index, text }), {
          flag: "wx",
        });
      }
      const piece = JSON.parse(readFileSync(path));
      assert.deepEqual(piece, { id, index, text });
      seen.push(piece);
    }
    return seen;
  }
  assert.throws(() => run(1), /certain/);
  assert.deepEqual(
    run().map((p) => p.text),
    source,
  );
  const first = run()[0];
  assert.deepEqual(effects, [0, 1, 2]);
  writeFileSync(
    join(dir, first.id),
    JSON.stringify({ ...first, text: "autre" }),
  );
  assert.throws(() => run(), assert.AssertionError);
  assert.deepEqual(effects, [0, 1, 2]);
});
