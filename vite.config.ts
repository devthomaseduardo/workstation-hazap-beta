import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Tailwind continua via PostCSS (`postcss.config.js`), não uses `@tailwindcss/vite` aqui.
 *
 * - **Vercel / demo:** `npm run build` → `base: "/"`
 * - **Subpasta (Roasty, hazap.com.br/workstation/):** `npm run build:subpath` → `base: "/workstation/"`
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
