import type { FC } from "react";
import { hazapContent } from "@/data/content";
import { Marquee } from "./ui/Marquee";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/constants";
import { LP_BG_LIGHT, LP_GRADIENT_MARQUEE_L, LP_GRADIENT_MARQUEE_R, LP_SECTION_Y } from "@/lib/lp-ui";
import { cn } from "@/lib/utils";

/** Repete itens para a pista do marquee ultrapassar a largura do ecrã (loop contínuo). */
function repeatItems<T>(items: T[], times: number): T[] {
  return Array.from({ length: times }, () => items).flat();
}

const pillClassName = cn(
  "group relative mx-1 flex h-11 w-[220px] shrink-0 items-center justify-center rounded-2xl border border-zinc-200/80 bg-white/90 px-4 shadow-sm transition-all duration-300 sm:mx-1.5 sm:h-14 sm:w-[260px] sm:px-5",
  "hover:border-primary/35 hover:shadow-md",
);

const SegmentPill: FC<{ name: string; logo: string; href?: string }> = ({ name, logo, href }) => {
  const inner = logo ? (
    <img
      src={logo}
      alt={name}
      title={name}
      className="max-h-6 w-auto max-w-[90%] object-contain opacity-45 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0 sm:max-h-8"
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
    />
  ) : (
    <span className="text-center text-[10px] font-bold uppercase leading-snug tracking-[0.12em] text-zinc-500 transition-colors duration-300 group-hover:text-zinc-900 sm:text-[11px] sm:tracking-[0.14em]">
      {name}
    </span>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2 }}
        className={pillClassName}
        aria-label={`${name} (abre site em nova aba)`}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.div whileHover={{ y: -2 }} className={pillClassName}>
      {inner}
    </motion.div>
  );
};

const ClientsCarousel = () => {
  const { clients } = hazapContent;
  const half = Math.ceil(clients.brands.length / 2);
  const firstRow = clients.brands.slice(0, half);
  const secondRow = clients.brands.slice(half);

  const firstTrack = repeatItems(firstRow, 5);
  const secondTrack = repeatItems(secondRow, 5);

  return (
    <section
      id="clientes"
      className={cn("relative overflow-x-clip", LP_BG_LIGHT, LP_SECTION_Y)}
      aria-label={`${clients.title} ${clients.titleAccent}`}
    >
      <div className="w-full px-page">
        <motion.div {...fadeUp} className="mx-auto mb-4 max-w-3xl text-center sm:mb-6">
          <h2 className="font-heading flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xl font-extrabold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-3xl lg:text-4xl">
            <span>{clients.title}</span>
            <span className="gradient-text">{clients.titleAccent}</span>
          </h2>
          {clients.subtitle ? (
            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-zinc-500 sm:mt-3 sm:text-base">
              {clients.subtitle}
            </p>
          ) : null}
        </motion.div>
      </div>

      <div className="relative space-y-3 overflow-hidden sm:space-y-4">
        <Marquee pauseOnHover className="[--duration:22s] [--gap:0]">
          {firstTrack.map((b, i) => (
            <SegmentPill key={`m1-${b.id}-${i}`} name={b.name} logo={b.logo} href={b.href} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:22s] [--gap:0]">
          {secondTrack.map((b, i) => (
            <SegmentPill key={`m2-${b.id}-${i}`} name={b.name} logo={b.logo} href={b.href} />
          ))}
        </Marquee>
        <div className={cn("pointer-events-none absolute inset-y-0 left-0 z-10 w-20 sm:w-28", LP_GRADIENT_MARQUEE_L)} />
        <div className={cn("pointer-events-none absolute inset-y-0 right-0 z-10 w-20 sm:w-28", LP_GRADIENT_MARQUEE_R)} />
      </div>

      {clients.footnote ? (
        <div className="mt-4 w-full px-page text-center sm:mt-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-400 sm:text-xs">
            {clients.footnote}
          </p>
        </div>
      ) : null}
    </section>
  );
};

export default ClientsCarousel;
