import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

/**
 * Caminho público onde o site fica no domínio (SPA em subpasta).
 *
 * Produção padrão: `https://hazap.com.br/workstation/` → base `/workstation/`.
 * O valor alimenta `import.meta.env.BASE_URL` (assets, links internos, React Router).
 *
 * Outro caminho no build: `VITE_BASE_PATH=vendas npm run build` → `/vendas/`
 * (com ou sem barras; normalizamos para `/segmento/`).
 */
function normalizeBasePath(raw: string | undefined): string {
  if (raw == null || raw.trim() === "") return "/workstation/";
  const inner = raw.trim().replace(/^\/+|\/+$/g, "");
  return inner ? `/${inner}/` : "/workstation/";
}

const base = normalizeBasePath(process.env.VITE_BASE_PATH);

export default defineConfig(() => ({
  base,
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
