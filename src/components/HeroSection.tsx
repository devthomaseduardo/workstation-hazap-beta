import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";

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
      className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-[#000000] lg:flex-row lg:items-stretch"
    >
      <div className="relative z-10 flex flex-1 flex-col justify-center bg-[#000000] px-6 py-24 sm:px-10 lg:max-w-[42rem] lg:flex-none lg:shrink-0 lg:py-32 lg:pl-12 lg:pr-10 xl:pl-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.35em] text-primary/80">
            Workstation B2B · Hazap
          </p>

          <h1 className="font-heading text-[2.25rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem]">
            Sua máquina está{" "}
            <span className="gradient-text">travando sua operação.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg lg:text-xl">
            Render lento, crash sob carga, multitarefa no limite  tudo isso é custo invisível todo dia.
            Workstations dimensionadas pelo seu fluxo real, não pelo catálogo.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <motion.a
              href={WHATSAPP_URL}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex w-full min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-primary px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary/25 transition-shadow hover:shadow-primary/45 sm:w-auto"
            >
              <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden />
              Quero minha configuração
            </motion.a>

            <a
              href="#para-voce"
              className="group inline-flex items-center gap-1.5 px-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
            >
              Essa solução é para mim?
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <p className="mt-5 text-xs text-zinc-600">
            Diagnóstico técnico gratuito · Sem compromisso
          </p>
        </motion.div>
      </div>

      <div className="relative w-full flex-1 overflow-hidden lg:min-h-0">
        <motion.div
          className="relative lg:absolute lg:inset-0 will-change-transform"
          style={{ scale: imgScale }}
        >
          <img
            src="/pcs/pc-vermelho.png"
            alt="Workstation profissional Hazap"
            className="w-full object-contain lg:h-full lg:object-center"
            loading="eager"
            decoding="async"
          />
        </motion.div>

        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-24 bg-gradient-to-r from-[#000000] to-transparent lg:block"
          aria-hidden
        />
      </div>
    </section>
  );
};

export default HeroSection;
