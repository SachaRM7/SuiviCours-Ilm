import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { get, ref, byAnchor, decode } from "../src/corpus.ts";

const dir = mkdtempSync(join(tmpdir(), "ilm-restart-"));
const base = "http://127.0.0.1:4178",
  logs = [];
let child;
async function start() {
  child = spawn(process.execPath, ["tools/local.mjs"], {
    env: { ...process.env, ILM_LAB_DIR: dir },
    stdio: ["ignore", "pipe", "inherit"],
  });
  child.stdout.on("data", (b) => logs.push(String(b)));
  await new Promise((resolve, reject) => {
    child.stdout.once("data", (b) =>
      String(b).includes("local uniquement")
        ? resolve()
        : reject(Error("Startup")),
    );
    child.once("exit", () =>
      reject(Error("Server stopped. Is port 4178 free?")),
    );
  });
}
async function stop() {
  if (child.exitCode !== null || child.signalCode) return;
  const exit = once(child, "exit");
  child.kill("SIGKILL");
  assert.deepEqual(await exit, [null, "SIGKILL"]);
}
const alice = {},
  bob = {};
import { legacy } from "../src/links.ts";
import { opsPorts } from "../src/operations.ts";
import { verify } from "../src/learning.ts";
import { randomUUID } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { readFileSync, rmSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
const expected = JSON.parse(readFileSync("tests/expectations.json"));
async function send(s, type = "read", body = null, ports = opsPorts) {
  const r = await fetch(base + "/local", {
    method: "POST",
    headers: {
      origin: base,
      "content-type": "application/json",
      cookie: s.cookie || "",
    },
    body: JSON.stringify({ type, body, scenario: "production", ports }),
  });
  if (r.status === 403) return "denied";
  assert.equal(r.status, 200);
  if (!s.cookie) s.cookie = r.headers.get("set-cookie").split(";")[0];
  return r.json();
}
const status = () => send(alice, "status");
const order = ({ account, epoch, version }, action, option = "") => ({
  schema: "ilm.operation/1",
  account,
  epoch,
  version,
  action,
  option,
  op: randomUUID(),
});
const op = (b) => send(alice, "operation", b);
async function until(f) {
  let x;
  for (let n = 0; n < 240; n++) {
    x = await status();
    if (f(x)) return x;
    await wait(55);
  }
  throw Error(x.jobs.map((j) => j.phase).join());
}
try {
  await start();
  assert.equal(await send(alice, "read", null, ["ilm.read/1"]), "denied");
  const initial = await send(alice);
  assert(!initial.data.books.some((e) => e.id.module === "M"));
  for (const phase of ["stored", "queued", "uncertain", "done"]) {
    const x = await until((b) => b.jobs[0]?.phase === phase);
    await stop();
    console.log("SIGKILL", x.audit.at(-1));
    const db = new DatabaseSync(join(dir, "p10b-fixtures.sqlite"), {
      readOnly: true,
    });
    const state = JSON.parse(
      db
        .prepare("SELECT payload FROM demo WHERE session LIKE '%.production'")
        .get().payload,
    );
    db.close();
    const [j] = state.production.jobs;
    assert.equal(j.phase, phase);
    assert.equal(j.hash, expected.planned.hash);
    if (phase === "uncertain")
      assert.deepEqual(
        [j.cost.effects, j.cost.held, j.cost.unknown],
        [1, 3, 1],
      );
    if (phase === "done") assert(j.completed && !j.packet);
    await start();
  }
  // No client drives the worker.
  await wait(3600);
  const final = await until((b) =>
    b.jobs.every((j) => j.phase === "published"),
  );
  assert.deepEqual(
    [
      final.jobs.length,
      final.scans,
      final.cost.effects,
      final.cost.actual,
      final.cost.held,
    ],
    [2, 1, 30, 60, 0],
  );
  for (const j of final.jobs) {
    const exp = expected[j.source];
    assert.equal(j.provenance.length, 15);
    assert.equal(j.example, "4 cm × 2 cm = 8 cm²");
    assert.deepEqual(
      j.provenance.find((x) => x.contract === "graphic/v1").parents,
      ["area/knowledge", "word/vocabulary"],
    );
    console.log(
      "Trace",
      j.source,
      final.audit
        .filter((a) => a.action === j.source)
        .map((a) => a.phase)
        .join(" → "),
    );
    assert.deepEqual(
      [j.receipt, j.completed, j.pages, j.received, j.size, j.cost.effects],
      ["queued", true, exp.pages, exp.lines, exp.bytes, 15],
    );
    assert.equal(
      final.audit.filter((a) => a.action === j.source && a.phase === "queued")
        .length,
      1,
    );
  }
  console.log(
    "Autonomous",
    final.jobs.map((j) => [j.source, j.size, j.pages]),
    final.cost,
  );
  const { data: c, lab } = await send(alice);
  decode(c, c.account);
  await verify(c, lab);
  const e = c.books.find((e) => e.id.course === "M1");
  const url =
    "/images/M1/schema-1?version=1&revision=1&module=M&source=planned";
  assert.equal(legacy(url, c, c.account).page.sf, 7);
  const request = {
    account: c.account,
    epoch: c.epoch,
    edition: ref(e, "course"),
    kind: "image",
    id: ref(e, "image"),
  };
  assert.equal((await send(alice, "permit", request)).status, "available");
  const other = await send(bob);
  assert.notEqual(c.account, other.data.account);
  assert.equal(await send(bob, "permit", request), "denied");
  const action = order(final, "alerts");
  const t = performance.now();
  const race = await Promise.all([op(action), op(action)]);
  assert.deepEqual(race.map((r) => r.status || r).sort(), [
    "accepted",
    "replayed",
  ]);
  assert.equal(await op({ ...action, action: "pause" }), "denied");
  console.log("HTTP race ms", Math.round(performance.now() - t));
  assert.equal(await send(bob, "operation", action), "denied");
  assert.equal(await op(order(final, "quiet")), "denied");
  assert.equal((await status()).notice, 2);
  const withdraw = order(await status(), "withdrawWord", "planned-1");
  assert.equal((await op(withdraw)).status, "accepted");
  assert.equal(await send(alice, "permit", request), "denied");
  const { data: after } = await send(alice);
  const one = after.books.find((b) => b.id.course === "M1"),
    two = after.books.find((b) => b.id.course === "M3");
  assert(get(two, "image") && get(one, "recall") && get(one, "course", 2));
  for (const id of [
    request.id,
    ref(e, "term"),
    ref(e, "sheet", 1),
    ref(e, "original", 1),
    ref(e, "course", 1),
  ])
    assert(!byAnchor(after, id));
  assert.equal((await status()).notice, 0);
  assert("error" in legacy(url, after, after.account));
  assert(get(one, "sheet", 2));
  assert(!(await status()).jobs[0].provenance.length);
  console.log(
    "Deep link SF07 closed, word sheet and provenance hidden. Area sheet preserved.",
  );
  await op(order(await status(), "subject"));
  assert.equal((await status()).jobs.length, 0);
  await op(order(await status(), "restoreSubject"));
  assert(!(await send(alice)).data.books.some((b) => b.id.module === "M"));
  await op(order(await status(), "recheck", "planned-1"));
  await until((b) => b.jobs[0].phase === "published");
  assert(
    !get(
      (await send(alice)).data.books.find((b) => b.id.course === "M1"),
      "term",
    ),
  );
  await stop();
  for (const line of logs.join("").trim().split("\n"))
    if (!line.includes("local uniquement"))
      assert.deepEqual(Object.keys(JSON.parse(line)), ["type", "status"]);
  console.log(
    "PE-06/13/18–20 isolation, withdrawal, neighbour, export denied, no implicit replay, logs OK",
  );
} finally {
  await stop();
  rmSync(dir, { recursive: true });
}
