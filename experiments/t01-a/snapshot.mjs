import { checkFailures } from "./negatives.mjs";
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { initializeApp, deleteApp } from "firebase/app";
import {
  getAuth,
  connectAuthEmulator,
  signInWithEmailAndPassword,
} from "firebase/auth";
import {
  getFirestore,
  connectFirestoreEmulator,
  collection,
  getDocsFromServer,
  doc,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import {
  getStorage,
  connectStorageEmulator,
  ref,
  uploadBytes,
  getDownloadURL,
  listAll,
  getBytes,
  getMetadata,
} from "firebase/storage";
import { inventory, scope, sha, cid, course, user } from "./manifest.mjs";

const phase = process.argv[2];
assert.ok(["before", "after"].includes(phase));
assert.equal(process.env.FIRESTORE_EMULATOR_HOST, "127.0.0.1:18080");
const app = initializeApp({
  projectId: "demo-ilm-audit",
  apiKey: "audit-local",
  storageBucket: "demo-ilm-audit.appspot.com",
});
const auth = getAuth(app);
connectAuthEmulator(auth, "http://127.0.0.1:19099", { disableWarnings: true });
const db = getFirestore(app);
connectFirestoreEmulator(db, "127.0.0.1", 18080);
const storage = getStorage(app);
connectStorageEmulator(storage, "127.0.0.1", 19199);

async function completeFixture() {
  const put = (path, value) => setDoc(doc(db, path), value);
  await put("slugs/m-audit", { moduleId: "m-audit", professeurId: "p-audit" });
  await put("reviewMarks/course_" + cid, {
    kind: "course",
    itemId: cid,
    href: "/cours/" + cid,
    label: "Test",
    createdAt: "2026-12-10",
  });
  await put(user + "/aiJobs/demo-job", {
    courseId: cid,
    task: "synthese",
    status: "completed",
    text: "Test",
    createdAt: "2026-12-10",
  });
  await put(user + "/appState/treatment-" + cid, {
    value: { results: { synthese: "Test" } },
  });
  await put(user + "/appState/revision", {
    value: { mode: "tout", index: 1, flipped: false },
  });
  const audioParts = [];
  for (const id of ["part-1", "part-2"]) {
    const storagePath = course + "/audio/" + id + ".mp3";
    const file = ref(storage, storagePath);
    await uploadBytes(file, Buffer.from("test " + id), {
      contentType: "audio/mpeg",
    });
    audioParts.push({
      id,
      nom: id + ".mp3",
      taille: Buffer.byteLength("test " + id),
      storagePath,
      url: await getDownloadURL(file),
      ordre: audioParts.length + 1,
    });
  }
  await updateDoc(doc(db, course), {
    audioParts,
    audioUrl: audioParts[0].url,
    audioStoragePath: audioParts[0].storagePath,
  });
}

async function scan(folder, objects) {
  const { items, prefixes } = await listAll(folder);
  for (const file of items) {
    const bytes = Buffer.from(await getBytes(file));
    const { size, contentType } = await getMetadata(file);
    assert.equal(size, bytes.length);
    objects[file.fullPath] = { size, contentType, sha256: sha(bytes) };
  }
  for (const child of prefixes) await scan(child, objects);
}

try {
  const login = await signInWithEmailAndPassword(
    auth,
    "owner@example.invalid",
    "audit-fixture-local",
  );
  assert.equal(login.user.uid, "audit-owner");
  if (phase === "before") await completeFixture();
  const docs = {},
    objects = {};
  for (const path of Object.keys(scope)) {
    const result = await getDocsFromServer(collection(db, path));
    for (const item of result.docs) docs[item.ref.path] = item.data();
  }
  await scan(ref(storage), objects);
  const manifest = inventory(docs, objects);
  if (phase === "before") checkFailures(docs, objects, manifest);
  const file = "../evidence/" + phase + ".json";
  await writeFile(file, JSON.stringify(manifest, null, 2) + "\n", {
    flag: "wx",
  });
  console.log(
    phase,
    Object.keys(docs).length,
    "documents",
    Object.keys(objects).length,
    "objets",
    sha(JSON.stringify(manifest)),
  );
  if (phase === "after") {
    assert.deepEqual(
      manifest,
      JSON.parse(await readFile("../evidence/before.json")),
    );
    console.log("Restauration vérifiée après reconnexion, sans réinjection");
  }
} finally {
  await deleteApp(app);
}
