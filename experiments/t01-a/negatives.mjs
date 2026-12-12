import assert from "node:assert/strict";
import { course, inventory, sha } from "./manifest.mjs";

// Fault injection on independent copies of SDK reads, no emulator mutation.
export function checkFailures(docs, objects, baseline) {
  function reject(label, mutate, reason) {
    const d = structuredClone(docs);
    const o = structuredClone(objects);
    mutate(d, o);
    assert.throws(() => {
      const current = inventory(d, o);
      assert.deepEqual(current, baseline, "Empreintes divergentes");
    }, reason);
    console.log("Refus confirmé :", label);
  }
  const key = course + "/artefacts/synthese";
  const audio = course + "/audio/part-1.mp3";
  reject(
    "compteur",
    (d) => {
      d["professeurs/p-audit/modules/m-audit"].compteurCours = 1;
    },
    /Compteur/,
  );
  reject(
    "version absente",
    (d) => {
      delete d[key + "/versions/v1"];
    },
    /Document absent/,
  );
  reject(
    "tête divergente",
    (d) => {
      d[key].contenu = "autre";
    },
    /Tête divergente/,
  );
  reject(
    "parent circulaire",
    (d) => {
      d[key + "/versions/v2"].restoredFromVersion = 2;
    },
    /Parent invalide/,
  );
  reject(
    "référence absente",
    (d) => {
      delete d[course + "/references/ref-02"];
    },
    /Document absent/,
  );
  reject(
    "décision altérée",
    (d) => {
      d[course + "/references/ref-01"].valide = false;
    },
    /Empreintes divergentes/,
  );
  reject(
    "objet manquant",
    (_, o) => {
      delete o[audio];
    },
    /Objet manquant/,
  );
  reject(
    "empreinte audio",
    (_, o) => {
      o[audio].sha256 = sha("autre");
    },
    /Empreintes divergentes/,
  );
  reject(
    "orphelin",
    (_, o) => {
      o[course + "/audio/seul.mp3"] = o[audio];
    },
    /Orphelin/,
  );
  reject(
    "ordre audio",
    (d) => {
      d[course].audioParts[0].ordre = 2;
    },
    /Ordre audio/,
  );
  reject(
    "mauvaise image",
    (d) => {
      d[course + "/images/image-1"].storagePath = audio;
    },
    /Références Storage/,
  );
}
