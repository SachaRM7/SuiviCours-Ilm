import { defineConfig } from "vite";
const local = { host: "127.0.0.1", port: 4178, strictPort: true, cors: false };
export default defineConfig({
  envDir: false,
  publicDir: false,
  server: {
    ...local,
    hmr: false,
    fs: { strict: true, allow: [".", "../node_modules"] },
  },
  preview: local,
  build: { outDir: "dist" },
  plugins: [
    {
      name: "ilm-local",
      generateBundle() {
        for (const path of this.getModuleIds()) {
          if (
            /(?:firebase|firebase-admin|@google-cloud|\/\.env\b|\/atlas-lab\/|\/experiments\/)/i.test(
              path,
            )
          )
            this.error("Forbidden dependency: " + path);
        }
      },
    },
  ],
});
