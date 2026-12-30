import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const content = fileURLToPath(new URL("../../content", import.meta.url));

export default defineConfig({
  plugins: [react()],
  define: { __OFFLINE__: "false" },
  resolve: { alias: { "@content": content } },
  build: { target: "es2022", assetsInlineLimit: 0 },
  server: {
    port: 5173,
    fs: { allow: [".", content] },
    proxy: { "/api": process.env.API_URL ?? "http://127.0.0.1:4370" },
  },
  test: { environment: "node", include: ["src/**/*.test.ts"] },
});
