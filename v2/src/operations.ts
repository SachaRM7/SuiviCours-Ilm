import { ports } from "./learning.ts";
import { exact, token, check } from "./corpus.ts";
export const operational = (scenario: string) =>
  ["production", "ambiguous", "manual", "incident"].includes(scenario);
export const opsPorts = [...ports, "ilm.production/1", "ilm.operation/1"];
export const actions = [
  "pause",
  "resume",
  "alerts",
  "quiet",
  "review",
  "defer",
  "refuse",
  "cancel",
  "retry",
  "reconcile",
  "token",
  "subject",
  "restoreSubject",
  "recheck",
  "correct",
  "withdrawWord",
  "signout",
  "signin",
  "fallback",
] as const;
export type Action = (typeof actions)[number];
export type Order = {
  schema: "ilm.operation/1";
  op: string;
  account: string;
  epoch: number;
  version: number;
  action: Action;
  option: string;
};
export function order(x: unknown) {
  exact(x, "schema op account epoch version action option");
  const a = x as Order;
  check(
    a.schema === "ilm.operation/1" &&
      token(a.account) &&
      token(a.op) &&
      actions.includes(a.action) &&
      [a.epoch, a.version].every((n) => Number.isSafeInteger(n) && n >= 1) &&
      typeof a.option === "string" &&
      a.option.length <= 40,
  );
  return a;
}
