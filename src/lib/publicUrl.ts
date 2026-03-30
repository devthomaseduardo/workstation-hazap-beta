/**
 * Caminho resolvido para ficheiros em `public/` com o `base` do Vite (ex. `/workstation/`).
 * URLs `http(s):` são devolvidas sem alteração.
 */
export function publicUrl(path: string): string {
  if (!path || /^https?:\/\//i.test(path)) return path;
  const trimmed = path.replace(/^\//, "");
  const base = import.meta.env.BASE_URL;
  return base.endsWith("/") ? `${base}${trimmed}` : `${base}/${trimmed}`;
}
