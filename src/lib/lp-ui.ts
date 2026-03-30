import { cn } from "@/lib/utils";

/** Secções: respiro confortável no mobile, ritmo estável no desktop */
export const LP_SECTION_Y = "py-6 sm:py-8 md:py-10 lg:py-12";

/** Fundo claro único da landing: `var(--lp-light)` (#fafafa); ver `index.css` */
export const LP_BG_LIGHT = "bg-lp-light";

/** Sem “degrau” em relação ao fundo: mesmo token (evita zinc-100 vs zinc-50) */
export const LP_SURFACE_ON_LIGHT = "bg-lp-light";

/** Fundo único das secções escuras da landing (evita mistura black / #000 / zinc-950) */
export const LP_BG_DARK = "bg-[#050505]";

/** Máscara que funde conteúdo com o fundo escuro padrão (ex.: hero imagem → texto) */
export const LP_GRADIENT_FADE_L = "bg-gradient-to-r from-[#050505] to-transparent";

/** Vinheta sobre vídeo / imagem em secção escura */
export const LP_GRADIENT_VIDEO_VIGNETTE =
  "bg-gradient-to-b from-[#050505]/60 via-transparent to-[#050505]/80";

/** Fade nas laterais do marquee (hex idêntico ao fundo claro) */
export const LP_GRADIENT_MARQUEE_L = "bg-gradient-to-r from-[var(--lp-light)] to-transparent";
export const LP_GRADIENT_MARQUEE_R = "bg-gradient-to-l from-[var(--lp-light)] to-transparent";

export type LpCtaDensity = "default" | "nav";

const primaryBase =
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-primary font-bold leading-none tracking-tight text-white shadow-lg shadow-primary/35 transition-shadow hover:shadow-primary/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

/** CTA primário: uma linha, min 44px tap, escala tipográfica por breakpoint */
export function lpPrimaryCtaClass(opts?: { fullWidth?: boolean; density?: LpCtaDensity }) {
  const fullWidth = opts?.fullWidth !== false;
  const density = opts?.density ?? "default";
  return cn(
    primaryBase,
    density === "nav"
      ? "h-9 min-h-0 rounded-lg px-3 py-0 text-[11px] font-semibold sm:px-3.5 sm:text-xs"
      : "min-h-[44px] rounded-xl px-4 text-[13px] sm:rounded-2xl sm:px-6 sm:text-sm md:px-8 md:text-base",
    fullWidth && "w-full sm:w-auto",
  );
}

/** CTA sobre fundo escuro (ex.: profissões): contraste + mesma regra de linha única */
export function lpLightCtaClass(opts?: { fullWidth?: boolean }) {
  const fullWidth = opts?.fullWidth !== false;
  return cn(
    "inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-4 text-[13px] font-black leading-none text-black shadow-md transition-colors hover:bg-primary hover:text-white sm:rounded-2xl sm:px-6 sm:text-sm md:px-8 md:text-base",
    fullWidth && "w-full sm:w-auto",
  );
}
