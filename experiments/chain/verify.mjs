// Adapted from T01-A (1ddd1d3), with an independent check of both passage and parent bindings.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
const sha = bytes => createHash("sha256").update(bytes).digest("hex");
const root = process.argv[2];
const index = JSON.parse(await readFile(new URL("fixtures/manifest.json",import.meta.url)));
for (const [resource, expected] of Object.entries(index)) {
  const bytes = await readFile(join(root, resource+".txt"));
  assert.equal(bytes.length, expected.bytes);
  assert.equal(sha(bytes),expected.hash);
  assert.deepEqual(bytes,await readFile(new URL("fixtures/"+resource+".txt",import.meta.url)));
  const snapshot = await readFile(join(root, resource+".json"));
  const doc = JSON.parse(snapshot);
  assert.equal(doc.source_sha256,expected.hash);
  const items = Object.values(doc.supports).flatMap(s => s.parts);
  assert.equal(items.length,15);
  for (const {provenance:p, result, digest} of items) {
    assert.equal(p.source,expected.hash);
    assert.equal(sha(JSON.stringify(result)),digest);
    for (const dep of p.dependencies) {
      const match = items.find(x => x.attempt===dep.id);
      assert.equal(match.digest,dep.digest);
      assert.equal(match.version,dep.version);
      assert.equal(match.provenance.kind,dep.kind);
    }
    if (p.kind==="correction") {
      const normalize = s => s.replace(/[.,«» ]/gu,"").toLowerCase();
      const raw = Array.from(bytes.toString()).slice(...p.span).join("");
      assert.equal(normalize(raw),normalize(result.body.text));
    }
  }
  console.log(JSON.stringify({resource,bytes:bytes.length,sha256:sha(bytes),release:sha(snapshot),items:items.length}));
}
