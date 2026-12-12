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
