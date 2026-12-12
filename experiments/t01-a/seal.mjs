import assert from "node:assert/strict";
import {
  readdir,
  readFile,
  writeFile,
  mkdir,
  copyFile,
} from "node:fs/promises";
import { join, dirname } from "node:path";
import { sha } from "./manifest.mjs";

const [, , dump, evidence] = process.argv;
const index = {};
for (const item of await readdir(dump, {
  recursive: true,
  withFileTypes: true,
})) {
  if (item.isDirectory()) continue;
  assert.ok(item.isFile());
  const path = join(item.parentPath, item.name);
  index[path.slice(dump.length + 1)] = sha(await readFile(path));
}
assert.ok(index["firebase-export-metadata.json"]);
const files = Object.keys(index);
const missing = files.find((p) => p.startsWith("storage_export/blobs/"));
assert.ok(missing, "Aucun objet exporté");
await writeFile(
  join(evidence, "dump.json"),
  JSON.stringify(index, null, 2) + "\n",
  { flag: "wx" },
);
async function verify(dir) {
  for (const [file, hash] of Object.entries(index)) {
    const bytes = await readFile(join(dir, file));
    assert.equal(sha(bytes), hash, "Empreinte invalide " + file);
  }
}
// Copy everything but one real blob. Never import this broken copy.
const partial = join(evidence, "incomplete");
for (const path of files) {
  if (path === missing) continue;
  await mkdir(dirname(join(partial, path)), { recursive: true });
  await copyFile(join(dump, path), join(partial, path));
}
await assert.rejects(verify(partial), {
  code: "ENOENT",
  path: join(partial, missing),
});
console.log("Copie incomplète refusée avant import (ENOENT, blob Storage)");
await verify(dump);
console.log(files.length, "fichiers du dump vérifiés");
