import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

/**
 * Caminho público onde o site fica no domínio.
 *
 * - **Padrão (`VITE_BASE_PATH` vazio):** `base: "/"` — correto para Vercel,
 *   `*.vercel.app` e site na raiz (evita página em branco por 404 em `/workstation/assets/*`).
 * - **Subpasta** (ex.: `hazap.com.br/workstation/`): define `VITE_BASE_PATH=workstation`
 *   no build (ou `vendas` → `/vendas/`).
 *
 * O valor alimenta `import.meta.env.BASE_URL` (assets, links, React Router `basename`).
 */
function normalizeBasePath(raw: string | undefined): string {
  if (raw == null || raw.trim() === "") return "/";
  const inner = raw.trim().replace(/^\/+|\/+$/g, "");
  return inner ? `/${inner}/` : "/";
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
