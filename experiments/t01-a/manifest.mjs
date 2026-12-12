import assert from "node:assert/strict";
import { createHash } from "node:crypto";

export const sha = (bytes) => createHash("sha256").update(bytes).digest("hex");
export const professor = "professeurs/p-audit";
export const mod = professor + "/modules/m-audit";
export const cid = "m-audit-1";
export const course = mod + "/cours/" + cid;
export const user = "users/audit-owner";
export const types = [
  "synthese",
  "fiche",
  "transcription_brute",
  "transcription_corrigee",
  "prompt_image",
];

// Closed fixture scope, independent of which heads are still readable.
export const scope = {
  professeurs: ["p-audit"],
  [professor + "/modules"]: ["m-audit"],
  [mod + "/cours"]: [cid, "m-audit-2"],
  [course + "/artefacts"]: types,
  ...Object.fromEntries(
    types.map((type) => [
      course + "/artefacts/" + type + "/versions",
      ["v1", "v2"],
    ]),
  ),
  [course + "/images"]: ["image-1", "image-2"],
  [course + "/references"]: ["ref-01", "ref-02"],
  slugs: ["m-audit"],
  prompts: ["synthese"],
  vocabulaire: ["kitab"],
  reviewMarks: ["course_" + cid],
  [user + "/aiJobs"]: ["demo-job"],
  [user + "/appState"]: ["revision", "treatment-" + cid],
};
const paths = Object.entries(scope)
  .flatMap(([key, ids]) => ids.map((id) => key + "/" + id))
  .sort();
const media = [
  "audio/part-1.mp3",
  "audio/part-2.mp3",
  "images/audit-1.png",
  "images/audit-2.png",
].map((name) => course + "/" + name);

function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((k) => [k, canonical(value[k])]),
    );
  }
  return value;
}

export function inventory(docs, objects) {
  for (const path of paths) assert.ok(docs[path], "Document absent " + path);
  assert.deepEqual(Object.keys(docs).sort(), paths, "Documents inattendus");
  const c = docs[course];
  const slug = docs["slugs/m-audit"];
  assert.equal(slug.moduleId, c.moduleId);
  assert.equal(slug.professeurId, c.professeurId);
  assert.equal(docs[mod].slug, "m-audit");
  for (const id of scope[mod + "/cours"]) {
    const row = docs[mod + "/cours/" + id];
    assert.equal(
      "professeurs/" + row.professeurId + "/modules/" + row.moduleId,
      mod,
    );
    assert.equal(id, row.moduleId + "-" + row.numero);
    assert.ok(row.numero <= docs[mod].compteurCours, "Compteur en retrait");
  }
  for (const type of types) {
    const key = course + "/artefacts/" + type;
    const head = docs[key];
    assert.equal(head.version, 2);
    for (const version of [1, 2]) {
      const row = docs[key + "/versions/v" + version];
      assert.equal(row.version, version);
      assert.equal(row.type, type);
      if (row.restoredFromVersion != null) {
        const parent = row.restoredFromVersion;
        assert.ok(
          Number.isInteger(parent) &&
            parent > 0 &&
            parent < version &&
            docs[key + "/versions/v" + parent],
          "Parent invalide " + key,
        );
      }
    }
    assert.deepEqual(
      head,
      docs[key + "/versions/v" + head.version],
      "Tête divergente " + key,
    );
  }
  const mark = docs["reviewMarks/course_" + cid];
  assert.equal(mark.itemId, cid);
  assert.equal(mark.href, "/cours/" + cid);
  assert.equal(docs[user + "/aiJobs/demo-job"].courseId, cid);
  const term = docs["vocabulaire/kitab"];
  assert.equal(term.premiereApparition.coursId, cid);
  assert.equal(term.occurrences.length, 1);
  for (const occ of term.occurrences) {
    assert.equal(
      "professeurs/" +
        occ.professeurId +
        "/modules/" +
        occ.moduleId +
        "/cours/" +
        occ.coursId,
      course,
    );
    assert.equal(occ.coursNumero, c.numero);
  }
  assert.equal(c.audioStoragePath, c.audioParts[0].storagePath);
  assert.equal(c.audioUrl, c.audioParts[0].url);
  assert.deepEqual(
    c.audioParts.map((part) => part.id),
    ["part-1", "part-2"],
  );
  assert.deepEqual(
    c.audioParts.map((part) => part.ordre),
    [1, 2],
    "Ordre audio",
  );
  const links = [
    ...c.audioParts,
    ...scope[course + "/images"].map((id) => docs[course + "/images/" + id]),
  ];
  assert.deepEqual(
    links.map((item) => item.storagePath),
    media,
    "Références Storage incohérentes",
  );
  for (const { storagePath: path, url } of links) {
    assert.equal(
      decodeURIComponent(new URL(url).pathname),
      "/v0/b/demo-ilm-audit.appspot.com/o/" + path,
    );
    assert.ok(objects[path]?.size > 0, "Objet manquant ou vide " + path);
  }
  for (const path of Object.keys(objects))
    assert.ok(media.includes(path), "Orphelin " + path);
  return {
    format: "t01-a/demo-1",
    counts: Object.fromEntries(
      Object.entries(scope).map(([k, ids]) => [k, ids.length]),
    ),
    documents: Object.fromEntries(
      paths.map((path) => [path, sha(JSON.stringify(canonical(docs[path])))]),
    ),
    objects,
  };
}
