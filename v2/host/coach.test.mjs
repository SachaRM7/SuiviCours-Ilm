import { coaching } from "./coach.mjs";

// Exercise the private owner-side merge without a key, a browser or a network.
const pass = (v) => {
  if (!v) throw Error("request state");
};
const rows = [];
const db = {
  prepare(q) {
    return {
      bind(...values) {
        return {
          async first() {
            if (q.includes("WHERE op=?"))
              return rows.find((r) => r.op === values[0]);
            if (q.includes("ORDER BY seq DESC"))
              return rows
                .filter(
                  (r) => r.account === values[0] && r.edition === values[1],
                )
                .at(-1);
            throw Error("unexpected lookup");
          },
          async run() {
            pass(q.includes("INSERT OR IGNORE"));
            const [account, edition, seq, op, body] = values;
            if (
              rows.some(
                (r) =>
                  r.account === account &&
                  r.edition === edition &&
                  r.seq === seq,
              )
            )
              return { meta: { changes: 0 } };
            rows.push({ account, edition, seq, op, body });
            return { meta: { changes: 1 } };
          },
        };
      },
    };
  },
};
const wrap = (_, scope, value) => JSON.stringify([scope, value]);
const coach = coaching({
  db,
  seal: wrap,
  open: (_, scope, body) => {
    const [expected, value] = JSON.parse(body);
    pass(scope === expected);
    return value;
  },
  sha: (x) => x,
  deny: () => 403,
  reply: (_, code) => code ?? 200,
});
const op = "feedface-0000-4000-8000-000000000001";
const value = JSON.stringify({
  rating: "requested",
  consent: "opus-020",
  answer: "Présent",
});
const event = { kind: "attempt", at: "practice:0", value };
const now = Date.now();
rows.push({
  account: "owner",
  edition: "edition",
  seq: 1,
  op,
  body: wrap(
    null,
    "owner:edition:1:" + op,
    JSON.stringify({ event, time: now }),
  ),
});
async function state(time) {
  const [entry] = await coach.merge("owner", "edition", [
    { time, op, event: { ...event } },
  ]);
  return JSON.parse(entry.event.value).rating;
}
pass((await state(now)) === "requested");
pass((await state(now - 86401000)) === "expired");
pass((await coach.cancel("other", "edition", op)) === 403);
pass((await coach.cancel("owner", "other", op)) === 403);
pass((await coach.cancel("owner", "edition", op)) === 200);
pass((await coach.cancel("owner", "edition", op)) === 409);
pass((await state(now)) === "cancelled");
pass(rows.length === 2);
console.log("Owner-side state checks passed");
