import { useEffect, useRef, useState } from "react";
import { check } from "./corpus";
import { operational, type Action } from "./operations";
import { call, scenario, load, type Model } from "./store";
export type Costs = {
  actual: number;
  held: number;
  uncertain: number;
  unknown: number;
  effects: number;
  estimates: number;
};
export type Job = {
  source: string;
  revision: number;
  receipt: string;
  completed: boolean;
  publication: string;
  example?: string;
  provenance: {
    unit: string;
    contract: string;
    digest: string;
    parents: string[];
  }[];
  wordRemoved?: boolean;
  phase: string;
  reason: string;
  received: number;
  size?: number;
  pages: number;
  cost: Costs;
  via: string;
};
type Board = {
  schema: string;
  account: string;
  epoch: number;
  version: number;
  mode: string;
  signed: boolean;
  subject: boolean;
  token: boolean;
  paused: boolean;
  alerts: boolean;
  quiet: boolean;
  notice: number;
  cap: number;
  cost: Costs;
  jobs: Job[];
  audit: {
    at: string;
    version: number;
    action: string;
    actor: string;
    reason: string;
    phase: string;
    effects: number;
  }[];
  scans: number;
};
export function useControl(model: Model, update: (m: Model) => void) {
  const [board, set] = useState<Board>(),
    [message, show] = useState("");
  const serial = useRef(false),
    seen = useRef(0);
  useEffect(() => {
    if (!operational(scenario) || model.offline) return;
    let active = true;
    async function read() {
      if (serial.current || !active) return;
      serial.current = true;
      try {
        const b = (await call("status")) as Board;
        check(
          b.schema === "ilm.production/1" && b.account === model.data.account,
        );
        if (!active) return;
        if (seen.current !== b.version) {
          const next = await load();
          if (!active) return;
          seen.current = b.version;
          set(b);
          update(next);
        }
      } catch {
        if (active) show("État non actualisé · vérifiez le serveur local.");
      } finally {
        serial.current = false;
      }
    }
    void read();
    const timer = setInterval(() => void read(), 800);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [model.data.account, model.offline, update]);
  async function send(action: Action, option = "") {
    if (!board || model.offline) return;
    try {
      const r = await call("operation", {
        schema: "ilm.operation/1",
        account: board.account,
        epoch: board.epoch,
        version: board.version,
        op: crypto.randomUUID(),
        action,
        option,
      });
      check(r.status === "accepted");
      show("Action enregistrée · état actualisé.");
    } catch {
      show("Action non confirmée. Relisez le dossier avant de décider.");
    }
    seen.current = 0;
  }
  return { board, message, send };
}
export type Control = ReturnType<typeof useControl>;
