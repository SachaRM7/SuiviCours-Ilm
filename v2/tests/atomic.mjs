// Test-only preconditions against the demo emulator. Never import from the app.
import assert from "node:assert/strict";
assert.equal(process.env.FIRESTORE_EMULATOR_HOST, "127.0.0.1:18080");
const base = "projects/demo-ilm-audit/databases/(default)/documents";
const url = "http://127.0.0.1:18080/v1/" + base;
const headers = {
  "Content-Type": "application/json",
  Authorization: "Bearer owner",
};
const read = async (name) => {
  const r = await fetch(url + "/" + name, { headers, redirect: "error" });
  assert.equal(r.status, 200);
  return r.json();
};
const write = (name, value, currentDocument = { exists: false }) => ({
  update: {
    name: base + "/" + name,
    fields: { value: { stringValue: value } },
  },
  currentDocument,
});
const commit = async (...writes) => {
  const r = await fetch(url + ":commit", {
    method: "POST",
    headers,
    redirect: "error",
    body: JSON.stringify({ writes }),
  });
  const o = await r.json();
  if (!r.ok)
    assert(
      ["ALREADY_EXISTS", "FAILED_PRECONDITION", "ABORTED"].includes(
        o.error.status,
      ),
      JSON.stringify(o),
    );
  return r.ok;
};
const race = async (fn) => {
  const settled = await Promise.all(["a", "b"].map(fn));
  assert.equal(settled.filter(Boolean).length, 1);
  return settled[0] ? "a" : "b";
};
const id = "t08/course",
  head = id + "/docs/summary";
const first = await race((v) =>
  commit(write(id, v), write(head, v), write(head + "/versions/1", v)),
);
assert.equal((await read(id)).fields.value.stringValue, first);
const { updateTime } = await read(head);
const second = await race((v) =>
  commit(
    write(head, "new-" + v, { updateTime }),
    write(head + "/versions/2", "new-" + v),
  ),
);
assert.equal(
  (await read(head + "/versions/1")).fields.value.stringValue,
  first,
);
assert.equal(
  (await read(head + "/versions/2")).fields.value.stringValue,
  "new-" + second,
);
assert.equal(
  await commit(
    write(head, "bad", { updateTime }),
    write(head + "/versions/3", "bad"),
  ),
  false,
);
assert.equal((await read(head)).fields.value.stringValue, "new-" + second);
assert.equal(
  (
    await fetch(url + "/" + head + "/versions/3", {
      headers,
      redirect: "error",
    })
  ).status,
  404,
);
console.log(
  "T08 emulator: atomic create, concurrent update, old version, stale refusal and rollback OK",
);

// Shorter reference batches replace a versioned manifest, never the older records.
const manifest = id + "/docs/sources";
const batch = (revision, refs) => JSON.stringify({ revision, refs });
const pair = batch(1, ["a", "b"]);
assert(
  await commit(write(manifest, pair), write(manifest + "/versions/1", pair)),
);
const firstTime = (await read(manifest)).updateTime;
const short = batch(2, ["b"]);
assert(
  await commit(
    write(manifest, short, { updateTime: firstTime }),
    write(manifest + "/versions/2", short),
  ),
);
assert(
  !(await commit(
    write(manifest, pair, { updateTime: firstTime }),
    write(manifest + "/versions/3", pair),
  )),
);
const current = await read(manifest);
assert.deepEqual(JSON.parse(current.fields.value.stringValue).refs, ["b"]);
const restored = batch(
  3,
  JSON.parse((await read(manifest + "/versions/1")).fields.value.stringValue)
    .refs,
);
assert(
  await commit(
    write(manifest, restored, { updateTime: current.updateTime }),
    write(manifest + "/versions/3", restored),
  ),
);
assert.equal(
  (await read(manifest + "/versions/2")).fields.value.stringValue,
  short,
);
assert.equal((await read(manifest)).fields.value.stringValue, restored);
console.log(
  "T08 emulator: 2 → 1 references, obsolete restoration denied, version 3 restored without rewriting v2",
);

// Delay the completion handler until the user has replaced the pending draft.
// This exercises the real loopback emulator with a controlled interleaving.
assert.equal(process.env.FIREBASE_STORAGE_EMULATOR_HOST, "127.0.0.1:19199");
const objects = "http://127.0.0.1:19199/v0/b/demo-ilm-audit.appspot.com/o";
const intent = id + "/docs/attachment";
assert(await commit(write(intent, "pending")));
const earlier = await read(intent);
const resume = Promise.withResolvers();
const staged = Promise.withResolvers();
const put = async () => {
  const saved = await fetch(objects + "?name=t08-part-1", {
    method: "POST",
    headers: {
      Authorization: headers.Authorization,
      "Content-Type": "application/octet-stream",
    },
    redirect: "error",
    body: "synthetic",
  });
  assert(saved.ok, "Storage emulator did not accept synthetic bytes");
  await saved.arrayBuffer();
  staged.resolve();
  await resume.promise;
  return commit(write(intent, "attached", { updateTime: earlier.updateTime }));
};
const late = put().catch((e) => {
  staged.reject(e);
  return false;
});
await staged.promise;
assert(
  await commit(write(intent, "superseded", { updateTime: earlier.updateTime })),
);
resume.resolve();
assert.equal(await late, false);
assert.equal((await read(intent)).fields.value.stringValue, "superseded");
const object = objects + "/t08-part-1";
const storage = (method) =>
  fetch(object, { method, headers, redirect: "error" });
assert.equal((await storage("GET")).status, 200);
assert((await storage("DELETE")).ok);
assert.equal((await storage("GET")).status, 404);
console.log(
  "T08 emulator: delayed Storage completion, stale link rejected, residual synthetic object reconciled",
);
