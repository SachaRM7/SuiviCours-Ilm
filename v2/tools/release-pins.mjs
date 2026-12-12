import { fresh } from "../src/authority.ts";
import { init, tick, operate } from "./production.mjs";
import { edition } from "./release.mjs";
import { digest } from "../src/learning.ts";
const s = fresh("calibration"),
  d = init(s, "production");
for (let i = 0; i < 20; i++) tick(s);
operate(s, {
  schema: "ilm.operation/1",
  op: "version",
  account: s.account,
  epoch: s.epoch,
  version: d.version,
  action: "correct",
  option: "planned-1",
});
for (let i = 0; i < 10; i++) tick(s);
const pins = {};
for (const j of d.jobs) {
  if (j.phase !== "published") throw Error(j.phase);
  const { items, current, ...identity } = edition(j.packet, s.account, s.epoch);
  pins[await digest(identity)] = await Promise.all(items.map(digest));
}
console.log(JSON.stringify(pins, null, 2));
