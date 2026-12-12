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
    body: JSON.stringify({ type, body, scenario: "normal" }),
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
try {
  await start();
  await send(alice, "read", null, "null");
  const { data: c } = await send(alice),
    other = await send(bob);
  assert.notEqual(c.account, other.data.account);
  const e = c.books[0],
    anchor = ref(e, "term");
  const edits = ["premier", "second"].map((op) => ({
    schema: "ilm.command/1",
    account: c.account,
    epoch: c.epoch,
    base: 0,
    parent: null,
    id: "fiche",
    op,
    remove: false,
    value: {
      anchor,
      kind: "knowledge",
      quote: get(e, "term").body[0],
      text: "CANARI-" + op,
    },
  }));
  assert.equal((await send(bob, "command", edits[0])).status, "refused");
  console.log("OK · Origine refusée et deux identités cloisonnées");
  const result = await Promise.all(edits.map((x) => send(alice, "command", x)));
  assert.deepEqual(result.map((r) => r.status).sort(), [
    "confirmed",
    "conflict",
  ]);
  const winner = edits[result.findIndex((r) => r.status === "confirmed")];
  const next = {
    ...winner,
    base: 1,
    parent: winner.op,
    op: "suite",
    value: { ...winner.value, text: "CANARI-suite" },
  };
  // Commit made observable in the server log. Discard the response without parsing it.
  const ack = await fetch(base + "/local", {
    method: "POST",
    headers: {
      origin: base,
      "Content-Type": "application/json",
      cookie: alice.cookie,
    },
    body: JSON.stringify({ type: "command", scenario: "normal", body: next }),
  });
  await ack.body.cancel();
  await stop();
  await start();
  const read = await send(alice);
  assert.equal(read.entries.length, 1);
  assert.equal(read.entries[0].rev, 2);
  assert.deepEqual(read.entries[0].value, next.value);
  assert.equal((await send(bob)).entries.length, 0);
  assert.deepEqual(await send(alice, "command", next), {
    status: "replayed",
    rev: 2,
  });
  assert.equal(
    (await send(alice, "command", { ...next, value: winner.value })).status,
    "refused",
  );
  console.log(
    "OK · Deux écritures concurrentes, un seul succès à base 0. Révision 2 sans accusé consommé, SIGKILL, redémarrage, rejeu unique et collision refusée",
  );
  const after = await send(alice, "withdraw", anchor);
  decode(after.data, c.account);
  for (const k of ["term", "image", "recall", "sheet"])
    assert(!byAnchor(after.data, ref(e, k)));
  assert(!JSON.stringify(after).includes("CANARI"));
  assert.equal(after.entries.length, 0);
  assert.equal((await send(alice, "command", next)).status, "refused");
  const blocked = await send(alice, "revoke");
  assert(blocked.revoked && !blocked.data.books.length);
  await stop();
  await start();
  assert((await send(alice)).revoked);
  const restored = await send(alice, "restore");
  assert(restored.data.epoch > after.data.epoch);
  assert.equal(restored.entries.length, 1);
  assert.equal((await send(alice, "command", next)).status, "refused");
  console.log(
    "OK · Retrait transitif, révocation persistante au second SIGKILL, restauration sans réutilisation de l’ancienne autorisation",
  );
  for (const forbidden of [
    alice.cookie.slice(8),
    bob.cookie.slice(8),
    c.account,
    anchor,
    "CANARI",
    next.value.quote,
  ])
    assert(!logs.join("").includes(forbidden));
  console.log(
    "OK · Aucun cookie, compte, chemin de ressource, texte ni marque témoin dans stdout",
  );
} finally {
  await stop();
}
