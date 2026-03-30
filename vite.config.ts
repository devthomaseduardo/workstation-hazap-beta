import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

/**
 * Caminho público (`hazap.com.br/workstation/` no ar).
 *
 * - **Produção (`vite build`):** `base: "/workstation/"` por defeito (alinhado ao segmento do site).
 * - **Desenvolvimento (`vite`):** `base: "/"` para abrires `http://localhost:8080/` sem subpasta.
 * - **Override:** `VITE_BASE_PATH=` vazio ou `VITE_BASE_PATH=/` → raiz; `VITE_BASE_PATH=vendas` → `/vendas/`.
 *
 * Alimenta `import.meta.env.BASE_URL` e o `basename` do React Router.
 */
function normalizeBasePath(raw: string | undefined): string {
  if (raw !== undefined) {
    const t = raw.trim();
    if (t === "" || t === "/") return "/";
    const inner = t.replace(/^\/+|\/+$/g, "");
    return inner ? `/${inner}/` : "/";
  }
  return process.env.NODE_ENV === "production" ? "/workstation/" : "/";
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
