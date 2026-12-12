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
async function send(session, type = "read", body = null, origin = base) {
  const r = await fetch(base + "/local", {
    method: "POST",
    headers: {
      origin,
      "Content-Type": "application/json",
      cookie: session.cookie || "",
    },
    body: JSON.stringify({ type, body, scenario: "normal", ports }),
  });
  if (origin !== base) {
    assert.equal(r.status, 403);
    return;
  }
  assert.equal(r.status, 200);
  if (!session.cookie)
    session.cookie = r.headers.get("set-cookie").split(";")[0];
  return r.json();
}
import { ports, verify, geometry, parts } from "../src/learning.ts";
import { readFileSync } from "node:fs";
import { projection } from "../tools/workshop.mjs";
const vectors = JSON.parse(readFileSync("tests/vectors.json"));
try {
  await start();
  const { data: c, lab: w } = await send(alice),
    other = await send(bob);
  const e = geometry(c);
  decode(c, c.account);
  await verify(c, w);
  assert.equal(w.graphics.length, 5);
  assert.equal(Object.keys(w.items).length, 8);
  assert.equal(e.version, 3);
  assert.equal(e.id.revision, 1);
  assert.equal(w.graphics[0].parent.version, 1);
  await assert.rejects(verify(other.data, w));
  const unknown = await fetch(base + "/local", {
    method: "POST",
    headers: { origin: base, "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "read",
      scenario: "normal",
      body: null,
      ports: ["ilm.read/1"],
    }),
  });
  assert.equal(unknown.status, 403);
  for (const [, patch, expected] of vectors) {
    const v = structuredClone(w);
    Object.assign(v.graphics[0].parent, patch);
    if (expected) await verify(c, v);
    else await assert.rejects(verify(c, v));
  }
  console.log(
    "OK · ports fermés, 17 vecteurs, deux comptes, 4 unités, cours v3, source et dérivés indépendants",
  );
  for (const mutate of [
    (x) => x.graphics[0].rows.pop(),
    (x) => (x.graphics[0].rows[2].fr = "Longueur × largeur"),
    (x) => (x.graphics[1].rows[0].ar = "https://invalid.example"),
    (x) => x.edges.pop(),
    (x) => (Object.values(x.items)[0].origin = "teacher"),
    (x) => (x.items.extra = {}),
  ]) {
    const v = structuredClone(w);
    mutate(v);
    await assert.rejects(verify(c, v));
  }
  const bad = structuredClone(c);
  get(geometry(bad), "course", 1).body[0] = "Aire = longueur × largeur";
  await assert.rejects(verify(bad, w));
  assert.throws(() => projection({ entries: [] }, bad));
  const item = Object.keys(w.items).find((k) => w.items[k].family === "FE-03");
  const request = (
    op,
    action = "start",
    expected = 0,
    value = null,
    previous = null,
  ) => {
    const cmd = {
      schema: "ilm.practice/1",
      operation: op,
      attempt: "one",
      lane: "guide",
      expected,
      action,
      value,
      item,
    };
    return {
      schema: "ilm.command/1",
      account: c.account,
      epoch: c.epoch,
      op,
      id: "pc-" + op,
      base: 0,
      parent: null,
      remove: false,
      value: {
        anchor: ref(e, "course", 2),
        kind: "practice",
        text: JSON.stringify({
          cmd,
          previous,
          day: w.day,
          epoch: c.epoch,
          order: expected,
        }),
        quote: get(e, "course", 2).body[0],
      },
    };
  };
  const first = request("a");
  const status = async (a, session = alice) =>
    (await send(session, "command", a)).status;
  assert.equal(await status(first, bob), "refused");
  assert.equal(
    await status({
      ...first,
      value: { ...first.value, anchor: ref(e, "course", 3) },
    }),
    "refused",
  );
  assert.equal(await status(request("x", "correct")), "refused");
  assert.equal(await status(first), "confirmed");
  const race = [
    request("b", "submit", 1, "cm²", "a"),
    request("c", "submit", 1, "cm", "a"),
  ];
  const begin = performance.now();
  const results = await Promise.all(race.map((a) => status(a)));
  console.log(
    "Concurrence HTTP · deux demandes avec transaction et pont bloquant",
    Math.round(performance.now() - begin),
    "ms",
    results,
  );
  assert.deepEqual([...results].sort(), ["confirmed", "conflict"]);
  const win = race[results.indexOf("confirmed")];
  await stop();
  await start();
  assert.equal(await status(win), "replayed");
  assert.equal(
    await status(request(win.op, "submit", 1, "autre", "a")),
    "refused",
  );
  assert.equal(
    await status(request("d", "correct", 2, null, win.op)),
    "confirmed",
  );
  assert.equal((await send(alice)).entries.length, 3);
  console.log(
    "OK · condition indivisible, injection, concurrence, SIGKILL, reprise, rejeu, correction T07",
  );
  const qualify = {
    account: c.account,
    epoch: c.epoch,
    edition: w.edition,
    kind: "graphic",
    id: "calcul",
  };
  assert.equal((await send(alice, "qualify", qualify)).status, "available");
  const after = await send(alice, "withdraw", ref(e, "original", 1));
  await verify(after.data, after.lab);
  assert(
    !after.lab.graphics.length &&
      after.lab.suspended === 1 &&
      !after.entries.length &&
      !byAnchor(after.data, ref(e, "course", 2)),
  );
  assert.deepEqual(
    Object.values(after.lab.items)
      .map((x) => x.family)
      .sort(),
    ["FE-02", "FE-04", "FE-06"],
  );
  assert.equal(await status(win), "refused");
  async function closed(body) {
    const r = await fetch(base + "/local", {
      method: "POST",
      headers: {
        origin: base,
        cookie: alice.cookie,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        type: "qualify",
        ports,
        scenario: "normal",
        body,
      }),
    });
    assert.equal(r.status, 403);
  }
  await closed(qualify);
  await stop();
  await start();
  const still = await send(alice);
  assert.equal(still.lab.graphics.length, 0);
  const restored = await send(alice, "restore");
  await closed(qualify);
  assert.equal(restored.entries.length, 3);
  const version = await send(alice, "revise");
  await verify(version.data, version.lab);
  const lex = (w) =>
    Object.entries(w.items).find(([, x]) => x.family === "FE-02");
  assert.notEqual(lex(w)[0], lex(version.lab)[0]);
  assert.equal(lex(version.lab)[1].version, 2);
  assert.equal((await send(bob)).entries.length, 0);
  console.log(
    "OK · retrait original → cours → aire → dérivés et historique filtrés, réouverture sans ancien droit, nouvelle version FE-02",
  );
} finally {
  await stop();
}
