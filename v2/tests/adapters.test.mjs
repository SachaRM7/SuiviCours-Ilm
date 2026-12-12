import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { createBench, executor } from "../tools/adapters/bench.mjs";
import { lab } from "../tools/adapters/fixtures.mjs";
import { openStorage } from "../tools/adapters/storage.mjs";
import { get, ref } from "../src/corpus.ts";
import { verify } from "../src/learning.ts";
import { opsPorts } from "../src/operations.ts";

const envelope = (type = "read", body = null, scenario = "production") => ({
  scenario,
  type,
  body,
  ports: opsPorts,
});
const order = ({ account, epoch, version }, action, option = "") => ({
  schema: "ilm.operation/1",
  account,
  epoch,
  version,
  action,
  option,
  op: action + version,
});
function note(c) {
  const e = c.books[0];
  return {
    schema: "ilm.command/1",
    account: c.account,
    epoch: c.epoch,
    base: 0,
    parent: null,
    id: "entry",
    op: "one",
    remove: false,
    value: {
      anchor: ref(e, "term"),
      kind: "knowledge",
      quote: get(e, "term").body[0],
      text: "Fictif",
    },
  };
}
function fixture(t, overrides = {}) {
  const dir = mkdtempSync(join(tmpdir(), "e0-"));
  const config = { ...lab, ...overrides };
  const b = createBench(config, dir);
  t.after(async () => {
    await b.close();
    rmSync(dir, { recursive: true, force: true });
  });
  return { dir, b, config };
}
test("Chaque adaptateur est obligatoire. Aucun sélecteur connecté ni paramètre supplémentaire", () => {
  assert.throws(() => createBench());
  for (const key of Object.keys(lab)) {
    const copy = { ...lab };
    delete copy[key];
    assert.throws(() => createBench(copy));
    assert.throws(() => createBench({ ...lab, [key]: "live" }));
  }
  assert.throws(() =>
    createBench({ ...lab, endpoint: "https://fixture.invalid" }),
  );
  assert.throws(() => executor("remote"));
});
test("Remplacement du catalogue et du calcul, même read/2 et refus sans négociation", async (t) => {
  for (const execution of ["inline", "worker"]) {
    const { b } = fixture(t, {
      execution,
      sources: "short",
      storage: "volatile",
    });
    const { cookie } = await b.request("", envelope());
    const send = (m) => b.request(cookie, m).then((x) => x.result);
    for (const ports of [
      undefined,
      [],
      ["ilm.read/1"],
      opsPorts.slice(1),
      [...opsPorts, "other"],
    ])
      await assert.rejects(send({ ...envelope(), ports }));
    for (const field of ["generation", "endpoint", "adapter"])
      await assert.rejects(send({ ...envelope(), [field]: "live" }));
    const state = await send(envelope("status"));
    await assert.rejects(
      send(envelope("operation", order(state, "fallback", "creation"))),
    );
    for (let i = 0; i < 10; i++) await b.pump();
    const snapshot = await send(envelope());
    await verify(snapshot.data, snapshot.lab);
    assert.deepEqual(
      snapshot.data.books
        .filter((e) => e.id.module === "M")
        .map((e) => e.id.course),
      ["M1"],
    );
    assert.equal((await send(envelope("status"))).cost.effects, 15);
  }
});
test("Deux autorités du banc, une seule validation et aucun écrasement du journal concurrent", async (t) => {
  const { b, dir, config } = fixture(t);
  const peer = createBench(config, dir);
  const store = openStorage(config, dir);
  const worker = executor("worker");
  try {
    const {
      cookie,
      result: { data },
    } = await b.request("", envelope());
    const other = await peer.request("", envelope());
    const change = note(data);
    assert.equal(
      (await peer.request(other.cookie, envelope("command", change))).result
        .status,
      "refused",
    );
    const key = cookie.split(";")[0].slice("ilm_lab=".length) + ".production";
    const ticket = store.queue.claim(key);
    assert(!store.queue.claim(key));
    const work = worker.run({ state: ticket.state });
    const edit = await Promise.all(
      [peer, b].map((x) => x.request(cookie, envelope("command", change))),
    );
    assert.deepEqual(edit.map((x) => x.result.status).sort(), [
      "confirmed",
      "replayed",
    ]);
    const computed = await work;
    assert.throws(() =>
      store.queue.finish(ticket, {
        ...computed,
        account: other.result.data.account,
      }),
    );
    assert.equal(store.queue.finish(ticket, computed), "committed");
    assert.equal(store.queue.finish(ticket, computed), "expired");
    const snapshot = (await b.request(cookie, envelope())).result;
    assert.equal(snapshot.entries.length, 1);
    assert.equal(snapshot.entries[0].value.text, "Fictif");
    const op = order(
      (await b.request(cookie, envelope("status"))).result,
      "pause",
    );
    const r = await Promise.all(
      [b, peer].map((x) => x.request(cookie, envelope("operation", op))),
    );
    assert.deepEqual(r.map((x) => x.result.status).sort(), [
      "accepted",
      "replayed",
    ]);
    assert(!store.queue.claim(key));
  } finally {
    await worker.close();
    store.close();
    await peer.close();
  }
});
test("Bail interrompu, échéance forcée, refus du prédécesseur puis retrait pendant le calcul", async (t) => {
  const { b, dir, config } = fixture(t);
  const { cookie } = await b.request("", envelope());
  const send = async (type, body) =>
    (await b.request(cookie, envelope(type, body))).result;
  for (let i = 0; i < 4; i++) await b.pump();
  const one = openStorage(config, dir);
  const [key] = one.queue.keys();
  const first = one.queue.claim(key);
  assert.equal(first.state.production.jobs[0].phase, "reserved");
  const worker = executor("worker");
  const old = await worker.run({ state: first.state });
  one.close();
  const two = openStorage(config, dir);
  try {
    assert(!two.queue.claim(key));
    // Advance only the private lease, not the machine clock.
    const db = new DatabaseSync(join(dir, "p10b-fixtures.sqlite"));
    db.prepare("UPDATE bench_lease SET deadline=0 WHERE session=?").run(key);
    db.close();
    const next = two.queue.claim(key);
    assert(next.fence > first.fence);
    assert.equal(two.queue.finish(first, old), "expired");
    assert.equal(
      two.queue.finish(next, await worker.run({ state: next.state })),
      "committed",
    );
    const unknown = await send("status");
    assert.deepEqual(
      [unknown.cost.effects, unknown.cost.held, unknown.cost.unknown],
      [1, 3, 1],
    );
    const flight = two.queue.claim(key);
    const late = worker.run({ state: flight.state });
    await send("operation", order(unknown, "subject"));
    assert.equal(two.queue.finish(flight, await late), "stale");
    assert(!two.queue.claim(key));
    const blocked = await send("status");
    assert.deepEqual(blocked.jobs, []);
    assert.equal(blocked.cost.unknown, 1);
    await send("operation", order(blocked, "restoreSubject"));
    assert(!(await send("read")).data.books.some((e) => e.id.module === "M"));
    const restored = await send("status");
    await send("operation", order(restored, "recheck", "planned-1"));
    assert.equal((await send("status")).jobs[0].phase, "late");
    assert.equal((await send("status")).cost.effects, 1);
  } finally {
    two.close();
    await worker.close();
  }
});
test("Ambiance hostile ignorée, incident et rapprochement unique sans doublon", async (t) => {
  const keys = [
    "ILM_LIVE",
    "ILM_ENDPOINT",
    "ANTHROPIC_API_KEY",
    "GOOGLE_APPLICATION_CREDENTIALS",
    "HTTPS_PROXY",
  ];
  // Node runs this test file in an isolated child process.
  for (const k of keys) process.env[k] = "DUMMY-E0-NO-CREDENTIAL";
  const { b } = fixture(t);
  const { cookie } = await b.request("", envelope("read", null, "incident"));
  const send = async (type, body) =>
    (await b.request(cookie, envelope(type, body, "incident"))).result;
  for (let i = 0; i < 18; i++) await b.pump();
  const status = await send("status");
  assert.deepEqual(
    status.jobs.map((j) => j.phase),
    ["unknown", "invalid"],
  );
  assert(!JSON.stringify(status).includes("DUMMY-E0"));
  const body = order(status, "reconcile", "planned-1");
  assert.equal((await send("operation", body)).status, "accepted");
  assert.equal((await send("operation", body)).status, "replayed");
  await assert.rejects(send("operation", { ...body, action: "retry" }));
  for (let i = 0; i < 5; i++) await b.pump();
  assert.equal((await send("status")).jobs[0].cost.effects, 15);
});
