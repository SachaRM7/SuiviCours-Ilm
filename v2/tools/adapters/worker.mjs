import { parentPort } from "node:worker_threads";
import { evaluate } from "./authority.mjs";
parentPort.on("message", ({ id, input }) => {
  try {
    parentPort.postMessage({ id, output: evaluate(input) });
  } catch {
    parentPort.postMessage({ id, failed: true });
  }
});
