import { present, enable, accept, authorize } from "../workshop.mjs";
import {
  attach,
  init,
  operate,
  publicStatus,
  tick,
  permit,
} from "../production.mjs";
import { opsPorts, operational } from "../../src/operations.ts";
import { ports } from "../../src/learning.ts";
import { execute, snapshot } from "../../src/authority.ts";
import { scenarios } from "../../src/scenarios.ts";
import { exact, check, byAnchor } from "../../src/corpus.ts";
export function negotiate(msg) {
  const joined = Object.hasOwn(msg, "ports");
  exact(msg, joined ? "type scenario body ports" : "type scenario body");
  const production = operational(msg.scenario);
  if (production) check(joined);
  if (joined)
    check(
      JSON.stringify(msg.ports) ===
        JSON.stringify(production ? opsPorts : ports),
    );
  check(Object.hasOwn(scenarios, msg.scenario));

  check(typeof msg.scenario === "string" && typeof msg.type === "string");
  return { joined, production };
}
export function evaluate({ state, msg, sources }) {
  if (!msg) {
    tick(state);
    return state;
  }
  const { joined, production } = negotiate(msg);
  const { type, scenario, body } = msg;
  let result;
  if (production) {
    if (!state.production) {
      check(type === "read");
      init(state, scenario, sources);
    }
    check(
      (state.production.scope ?? "both") === sources &&
        state.production.mode === scenario,
    );
  }
  const extended = () =>
    attach(state, {
      data: enable(state, snapshot(state, scenario)),
      entries: [],
    }).data;
  if (type === "read") check(body === null);
  else if (production && type === "operation") result = operate(state, body);
  else if (production && type === "status") {
    check(body === null);
    result = publicStatus(state);
  } else if (production && type === "permit")
    result = permit(state, extended(), body);
  else if (production && !["command", "qualify"].includes(type)) throw Error();
  else if (type === "command")
    result = joined
      ? execute(state, scenario, body, extended(), accept)
      : execute(state, scenario, body);
  else if (joined && type === "qualify") {
    exact(body, "account epoch edition kind id");
    result = authorize(state, enable(state, snapshot(state, scenario)), body);
  } else if (joined && type === "revise") {
    check(!state.revoked && body === null && !state.revised);
    state.revised = true;
    state.epoch++;
  } else if (type === "withdraw") {
    check(
      typeof body === "string" &&
        byAnchor(
          joined
            ? enable(state, snapshot(state, scenario))
            : snapshot(state, scenario).data,
          body,
        ),
    );
    state.blocked.push(body);
    state.epoch++;
  } else if (type === "revoke") {
    check(body === null);
    state.revoked = true;
    state.epoch++;
  } else if (type === "restore") {
    check(body === null);
    state.revoked = false;
    state.blocked = [];
    state.epoch++;
  } else throw Error();
  if (!result)
    result = {
      ...(joined
        ? attach(state, present(state, snapshot(state, scenario)))
        : snapshot(state, scenario)),
      revoked: state.revoked || scenario === "denied",
    };

  return { state, result };
}
