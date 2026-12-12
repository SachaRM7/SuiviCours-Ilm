// Only closed, in-process profiles. This is not a provider registry.
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { check, exact } from "../../src/corpus.ts";

export const lab = Object.freeze({
  identity: "session",
  storage: "sqlite",
  queue: "lease",
  authority: "D",
  sources: "both",
  generation: "fixture",
  execution: "worker",
});

export function profile(config) {
  exact(config, Object.keys(lab).join(" "));
  const selected = { ...config };
  for (const [key, value] of Object.entries(lab)) {
    check(
      selected[key] === value ||
        (key === "execution" && selected[key] === "inline") ||
        (key === "storage" && selected[key] === "volatile") ||
        (key === "sources" && selected[key] === "short"),
    );
  }
  return Object.freeze(selected);
}

// Paths are constants. No configurable host, credential, SDK or shell.
// The only required inherited setting is the local Python installation.
function python(script, input) {
  const stdout = execFileSync(
    "python3",
    [
      "-B",
      "-E",
      fileURLToPath(new URL("../../lab/" + script, import.meta.url)),
    ],
    {
      env: { PATH: process.env.PATH },
      input: JSON.stringify(input),
      timeout: 5000,
      maxBuffer: 4 * 1024 * 1024,
      stdio: ["pipe", "pipe", "pipe"],
    },
  );
  return JSON.parse(stdout);
}
export const catalog = Object.freeze({
  list(scope) {
    check(scope === "both" || scope === "short");
    return scope === "both" ? ["planned", "extra"] : ["planned"];
  },
  documentary() {
    return python("sources/proof.py", {});
  },
  transfer(input) {
    return python("chain/step.py", input);
  },
});
export const generation = Object.freeze({
  simulate(input) {
    return python("chain/step.py", input);
  },
});
export function transition(input) {
  return ["detected", "receiving", "stored", "chosen"].includes(input.job.phase)
    ? catalog.transfer(input)
    : generation.simulate(input);
}
