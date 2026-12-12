import { mkdirSync, cpSync } from "node:fs";
import { build } from "esbuild";
mkdirSync("dist/server", { recursive: true });
cpSync(".openai", "dist/.openai", { recursive: true });
cpSync("drizzle", "dist/drizzle", { recursive: true });
await build({
  entryPoints: ["worker.mjs"],
  outfile: "dist/server/index.js",
  format: "esm",
  platform: "browser",
  target: "es2022",
  bundle: true,
});
