import type { FC } from "react";
import { hazapContent } from "@/data/content";
import { Marquee } from "./ui/Marquee";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/constants";
import { LP_BG_LIGHT, LP_GRADIENT_MARQUEE_L, LP_GRADIENT_MARQUEE_R, LP_SECTION_Y } from "@/lib/lp-ui";
import { cn } from "@/lib/utils";
import { publicUrl } from "@/lib/publicUrl";

/** Repete marcas para o loop do marquee parecer contínuo. */
function repeatItems<T>(items: T[], times: number): T[] {
  return Array.from({ length: times }, () => items).flat();
}

/**
 * Faixa sem “cartão”: logo oficial + nome, sem bordas nem fundo de pílula.
 * Parar o hover pausa o marquee (Marquee pauseOnHover).
 */
const BrandStrip: FC<{ name: string; logo: string; href?: string }> = ({ name, logo, href }) => {
  const inner = (
    <>
      {logo ? (
        <img
          src={publicUrl(logo)}
          alt=""
          aria-hidden
          className="h-7 w-auto max-w-[100px] object-contain opacity-[0.72] saturate-[0.85] transition-[opacity,filter] duration-300 group-hover:opacity-100 group-hover:saturate-100 sm:h-8 sm:max-w-[116px] md:h-9 md:max-w-[132px]"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
        />
      ) : null}
      <span className="font-heading text-[0.9375rem] font-bold leading-none tracking-tight text-zinc-800 sm:text-base md:text-lg">
        {name}
      </span>
    </>
  );

  const className = cn(
    "group inline-flex shrink-0 items-center gap-3 sm:gap-4 md:gap-5",
    "py-1",
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        aria-label={`${name}: site do cliente (abre em nova aba)`}
        whileHover={{ opacity: 1 }}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.div className={className} whileHover={{ opacity: 1 }}>
      {inner}
    </motion.div>
  );
};

const ClientsCarousel = () => {
  const { clients } = hazapContent;
  /** Uma única pista, mais lenta, para dar tempo de ler logo + nome */
  const track = repeatItems([...clients.brands], 6);

  return (
    <section
      id="clientes"
      className={cn("relative overflow-x-clip", LP_BG_LIGHT, LP_SECTION_Y)}
      aria-label={`${clients.title} ${clients.titleAccent}`}
    >
      <div className="w-full px-page">
        <motion.div {...fadeUp} className="mx-auto mb-5 max-w-3xl text-center sm:mb-7">
          <h2 className="font-heading flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xl font-extrabold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-3xl lg:text-4xl">
            <span>{clients.title}</span>
            <span className="gradient-text">{clients.titleAccent}</span>
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-zinc-500 sm:mt-3 sm:text-sm">
            {clients.subtitle?.trim() ||
              "Marcas e operações reais, com ritmo calmo para conseguir ler cada nome."}
          </p>
        </motion.div>
      </div>

      <div className="relative overflow-hidden py-1">
        <Marquee
          pauseOnHover
          className="[--duration:82s] [--gap:2.75rem] sm:[--gap:3.5rem] md:[--gap:4rem]"
        >
          {track.map((b, i) => (
            <BrandStrip key={`${b.id}-${i}`} name={b.name} logo={b.logo} href={b.href} />
          ))}
        </Marquee>
        <div className={cn("pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24", LP_GRADIENT_MARQUEE_L)} />
        <div className={cn("pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24", LP_GRADIENT_MARQUEE_R)} />
      </div>

      {clients.footnote ? (
        <div className="mt-4 w-full px-page text-center sm:mt-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-400 sm:text-xs">{clients.footnote}</p>
        </div>
      ) : null}
    </section>
  );
};

export default ClientsCarousel;
