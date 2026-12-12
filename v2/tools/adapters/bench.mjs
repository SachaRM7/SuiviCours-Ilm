import { Worker } from "node:worker_threads";
import { randomUUID } from "node:crypto";
import { fresh } from "../../src/authority.ts";
import { check } from "../../src/corpus.ts";
import { identity, openStorage } from "./storage.mjs";
import { evaluate, negotiate } from "./authority.mjs";
import { profile } from "./fixtures.mjs";

// Two bounded lanes: no provider I/O. Only a disposable fixture computation
// may run outside the transaction and be discarded on loss of authority.
export function executor(mode) {
  if (mode === "inline")
    return {
      run: async (input) => evaluate(structuredClone(input)),
      close: async () => {},
    };
  check(mode === "worker");
  const worker = new Worker(new URL("./worker.mjs", import.meta.url), {
    env: { PATH: process.env.PATH },
    execArgv: [],
  });
  const waiting = new Map();
  let serial = 0,
    closed = false;
  function fail() {
    closed = true;
    for (const entry of waiting.values())
      entry.reject(Error("Calcul local interrompu"));
    waiting.clear();
  }
  worker.on("error", fail).on("exit", fail);
  worker.on("message", ({ id, failed, output }) => {
    const entry = waiting.get(id);
    if (!entry) return;
    waiting.delete(id);
    if (failed) entry.reject(Error("Contrat local refusé"));
    else entry.resolve(output);
  });
  return {
    run(input) {
      check(!closed && waiting.size < 16);
      return new Promise((resolve, reject) => {
        const id = ++serial;
        worker.postMessage({ id, input });
        waiting.set(id, { resolve, reject });
      });
    },
    async close() {
      fail();
      await worker.terminate();
    },
  };
}

export function createBench(config, dir) {
  const settings = profile(config);
  const storage = openStorage(settings, dir);
  const commands = executor(settings.execution),
    production = executor(settings.execution);
  const queue = storage.queue;
  let busy = false;
  async function pump() {
    if (busy) return;
    busy = true;
    try {
      for (const key of queue.keys()) {
        const ticket = queue.claim(key);
        if (!ticket) continue;
        const candidate = await production.run({ state: ticket.state });
        queue.finish(ticket, candidate);
      }
    } finally {
      busy = false;
    }
  }
  async function request(cookie, msg) {
    const { production: operational } = negotiate(msg);
    const session = identity(storage, cookie, msg.scenario, msg.type);
    // Only re-evaluate pure local computations. Reuse the exact body, epoch,
    // revision and operation id. Never retry a provider submission.
    for (let i = 0; i < 4; i++) {
      const before = storage.load(session.key);
      const state =
        before === undefined ? fresh(randomUUID()) : JSON.parse(before);
      const input = { msg, state, sources: settings.sources };
      const readonly =
        before !== undefined &&
        ["status", "read", "qualify", "permit"].includes(msg.type);
      if (readonly) return { result: evaluate(input).result };
      const { state: after, result } = await commands.run(input);
      check(
        after.account === state.account && (!operational || after.production),
      );
      if (storage.commit(session, before, JSON.stringify(after))) {
        return {
          result,
          cookie: session.minted
            ? "ilm_lab=" +
              session.id +
              "; HttpOnly; SameSite=Strict; Max-Age=86400; Path=/"
            : undefined,
        };
      }
    }
    throw Error("Conflit local");
  }
  return {
    request,
    pump,
    async close() {
      await Promise.all([commands.close(), production.close()]);
      storage.close();
    },
  };
}
