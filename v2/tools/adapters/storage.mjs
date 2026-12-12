import { DatabaseSync } from "node:sqlite";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import { check } from "../../src/corpus.ts";
import { pending } from "../production.mjs";

// The original D payload remains authoritative. Lease metadata is local to
// this bench and never becomes a second job or attempt log.
export function openStorage(profile, dir) {
  check(profile.storage === "volatile" || profile.storage === "sqlite");
  const db = new DatabaseSync(
    profile.storage === "volatile"
      ? ":memory:"
      : join(dir, "p10b-fixtures.sqlite"),
  );
  db.exec(`PRAGMA busy_timeout=2000;
    PRAGMA synchronous=FULL;
    CREATE TABLE IF NOT EXISTS demo(session TEXT PRIMARY KEY,payload TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS bench_lease(session TEXT PRIMARY KEY, fence INTEGER NOT NULL, deadline INTEGER NOT NULL);`);
  const read = db.prepare("SELECT payload FROM demo WHERE session=?");
  const save = db.prepare(
    "INSERT INTO demo VALUES (?,?) ON CONFLICT(session) DO UPDATE SET payload=excluded.payload",
  );
  function atomic(fn) {
    db.exec("BEGIN IMMEDIATE");
    try {
      const answer = fn();
      check(!answer?.then);
      db.exec("COMMIT");
      return answer;
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
  }
  const load = (key) => read.get(key)?.payload;
  function commit({ id, key, minted }, before, after) {
    return atomic(() => {
      if (load(key) !== before) return false;
      if (minted) {
        check(!load(id));
        save.run(id, "{}");
      } else check(load(id) === "{}");
      if (after !== before) save.run(key, after);
      return true;
    });
  }
  const list = db.prepare(
    "SELECT session FROM demo WHERE session LIKE '%.production' OR session LIKE '%.incident' OR session LIKE '%.ambiguous' OR session LIKE '%.manual'",
  );
  const current = db.prepare("SELECT * FROM bench_lease WHERE session=?");
  const record = db.prepare(
    "INSERT INTO bench_lease VALUES(?,?,?) ON CONFLICT(session) DO UPDATE SET fence=excluded.fence,deadline=excluded.deadline",
  );
  function claim(key) {
    return atomic(() => {
      const now = Date.now(),
        prev = current.get(key);
      if (prev?.deadline > now) return;
      const { account, epoch, revoked, production } = JSON.parse(load(key));
      const state = { account, epoch, revoked, production };
      if (!pending(state)) return;
      check((production.scope ?? "both") === profile.sources);
      const fence = (prev?.fence ?? 0) + 1;
      record.run(key, fence, now + 8000);
      return { key, fence, account, epoch, version: production.version, state };
    });
  }
  function finish(ticket, output) {
    return atomic(() => {
      const { key, fence, account, epoch, version } = ticket;
      const lease = current.get(key);
      if (!lease || lease.fence !== fence || lease.deadline <= Date.now())
        return "expired";
      const state = JSON.parse(load(key));
      record.run(key, fence, 0);
      if (
        state.account !== account ||
        state.epoch !== epoch ||
        state.revoked ||
        state.production.version !== version ||
        !pending(state)
      )
        return "stale";
      check(
        output.account === account &&
          output.epoch === epoch &&
          !output.revoked &&
          output.production.mode === state.production.mode &&
          output.production.scope === state.production.scope &&
          output.production.version > version,
      );
      // Preserve the latest personal journal, even if it changed during Python.
      state.production = output.production;
      save.run(key, JSON.stringify(state));
      return "committed";
    });
  }
  return {
    load,
    commit,
    close: () => db.close(),
    queue: { claim, finish, keys: () => list.all().map((r) => r.session) },
  };
}

// A cookie is only a reference to a server-issued local session.
// An unrecognised cookie can start a fresh read but cannot select an owner.
export function identity(storage, cookie, scenario, type) {
  const supplied = cookie?.match(/(?:^|; )ilm_lab=([0-9a-f-]{36})(?:;|$)/)?.[1];
  const minted = !supplied || storage.load(supplied) !== "{}";
  if (minted) check(type === "read");
  const id = minted ? randomUUID() : supplied;
  return { id, minted, key: id + "." + scenario };
}
