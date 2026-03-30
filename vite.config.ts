import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Base URL pública:
 * - **Por defeito (`npm run dev` / `npm run build`):** `/` — funciona na Vercel (`*.vercel.app/`), sem rewrites especiais.
 * - **Subpasta (`hazap.com.br/workstation/`, Roasty, zip):** `npm run build:subpath` ou `VITE_BASE_PATH=workstation vite build`.
 */
function publicBase(): string {
  const raw = process.env.VITE_BASE_PATH?.trim();
  if (raw === undefined || raw === "" || raw === "/") return "/";
  const inner = raw.replace(/^\/+|\/+$/g, "");
  return inner ? `/${inner}/` : "/";
}

export default defineConfig({
  base: publicBase(),
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: "::",
    port: 8080,
    hmr: process.env.DISABLE_HMR === "true" ? false : { overlay: false },
  },
});
