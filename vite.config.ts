import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Igual ao padrão dos outros projetos (ex.: vendas em subpasta no domínio).
 * Em dev: abre http://localhost:8080/workstation/
 * Build: assets e Router em /workstation/
 *
 * Para build na raiz do domínio (sem segmento): VITE_BASE_PATH=/ npm run build
 */
const baseRaw = process.env.VITE_BASE_PATH?.trim();
const base =
  baseRaw === "" || baseRaw === "/"
    ? "/"
    : baseRaw
      ? `/${baseRaw.replace(/^\/+|\/+$/g, "")}/`
      : "/workstation/";

export default defineConfig({
  base,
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
