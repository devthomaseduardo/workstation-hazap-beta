import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";
import { LpPrimaryCta } from "@/components/lp/LpPrimaryCta";
import { LP_BG_DARK, LP_GRADIENT_FADE_L } from "@/lib/lp-ui";
import { publicUrl } from "@/lib/publicUrl";

const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -60]);
  const imgScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [1.03, 1.08]);

  return (
    <section
      ref={ref}
      id="inicio"
      className={`relative flex min-h-[min(88dvh,820px)] max-w-[100vw] flex-col overflow-x-clip overflow-y-visible ${LP_BG_DARK} xs:min-h-[min(90dvh,860px)] sm:min-h-[100dvh] lg:min-h-0 lg:flex-row lg:items-stretch`}
    >
      <div
        className={`relative z-10 flex flex-1 flex-col justify-center ${LP_BG_DARK} px-page py-10 sm:py-16 lg:max-w-[42rem] lg:flex-none lg:shrink-0 lg:py-28 lg:pl-[max(var(--page-inline),1.5rem)] lg:pr-10 xl:pl-12`}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-2 font-heading text-[11px] font-extrabold uppercase tracking-[0.28em] text-[#FF5A00] sm:mb-3 sm:text-xs">
            Workstation <span className="text-white/35">·</span> Hazap
          </p>
          <h1 className="font-heading text-[1.65rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-white xs:text-[1.85rem] sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem]">
            Sua operação não está lenta.{" "}
            <span className="gradient-text">Sua máquina está errada.</span>
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400 sm:mt-6 sm:text-lg lg:text-xl">
            Render lento, travamentos e multitarefa no limite não são &quot;normais&quot;. São sinais de
            dimensionamento errado.
          </p>

          <div className="mt-6 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:items-center sm:gap-4">
            <LpPrimaryCta href={WHATSAPP_URL}>
              <FaWhatsapp className="h-[1.15em] w-[1.15em] shrink-0 sm:h-5 sm:w-5" aria-hidden />
              Quero desempenho de verdade
            </LpPrimaryCta>

            <a
              href="#para-voce"
              className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 px-1 text-sm font-medium text-zinc-400 transition-colors hover:text-white sm:min-h-0 sm:justify-start sm:px-2"
            >
              Essa solução é para mim?
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <p className="mt-4 text-[11px] leading-snug text-zinc-600 sm:mt-5 sm:text-xs">
            Diagnóstico rápido · Sem compromisso · Especialista técnico
          </p>
        </motion.div>
      </div>

      <div className="relative w-full min-h-[200px] flex-1 overflow-hidden sm:min-h-[260px] lg:min-h-0">
        <motion.div
          className="relative lg:absolute lg:inset-0 will-change-transform"
          style={{ scale: imgScale }}
        >
          <img
            src={publicUrl("/pcs/pc-vermelho.png")}
            alt="Workstation profissional Hazap"
            className="w-full object-contain lg:h-full lg:object-center"
            loading="eager"
            decoding="async"
          />
        </motion.div>

        <div
          className={`pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-24 lg:block ${LP_GRADIENT_FADE_L}`}
          aria-hidden
        />
      </div>
    </section>
  );
};

export default HeroSection;
