import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { LpPrimaryCta } from "@/components/lp/LpPrimaryCta";
import { LP_BG_LIGHT, LP_SECTION_Y } from "@/lib/lp-ui";
import { WHATSAPP_URL } from "@/lib/constants";

const AnimatedNumber = ({ value, delay = 0 }: { value: number; delay?: number }) => {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView) return;
    const timeout = setTimeout(() => {
      const start = performance.now();
      const duration = 600;
      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(eased * value));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, delay);
    return () => clearTimeout(timeout);
  }, [inView, value, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {String(display).padStart(2, "0")}
    </span>
  );
};

const criteria = [
  {
    num: 1,
    text: "Você perde horas com render, simulação ou builds lentos toda semana.",
  },
  {
    num: 2,
    text: "Seu PC trava justamente quando você mais precisa de revisão, deadline, cliente.",
  },
  {
    num: 3,
    text: "Sua operação depende de performance consistente, não de sorte.",
  },
  {
    num: 4,
    text: "Você quer uma máquina dimensionada pelo seu fluxo real, não pelo catálogo.",
  },
];

const DecisionSection = () => (
  <section
    id="para-voce"
    className={`relative overflow-x-clip ${LP_BG_LIGHT} ${LP_SECTION_Y}`}
  >
    <div
      className="pointer-events-none absolute right-0 top-1/4 h-[min(70vw,280px)] w-[min(70vw,280px)] rounded-full bg-primary/10 blur-[80px] sm:h-[min(50vw,360px)] sm:w-[min(50vw,360px)] sm:blur-[100px] md:h-[400px] md:w-[400px]"
      aria-hidden
    />

    <div className="relative z-10 mx-auto max-w-3xl px-page">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-2xl font-extrabold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-4xl lg:text-5xl"
          >
            Essa solução é para{" "}
            <span className="gradient-text">você se:</span>
          </motion.h2>

          <ul className="mt-5 space-y-0 sm:mt-7">
            {criteria.map((item, i) => (
              <motion.li
                key={item.num}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-start gap-3 py-3.5 sm:gap-5 sm:py-5"
              >
                <span className="shrink-0 font-heading text-[2rem] font-black leading-none tracking-[-0.04em] text-primary/25 sm:text-[3rem]">
                  <AnimatedNumber value={item.num} delay={i * 120} />
                </span>
                <p className="pt-1 text-sm leading-snug text-zinc-900 sm:pt-2 sm:text-lg sm:leading-relaxed">
                  {item.text}
                </p>
              </motion.li>
            ))}
          </ul>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex flex-col items-stretch gap-2 sm:mt-7 sm:flex-row sm:items-center sm:gap-4"
          >
            <LpPrimaryCta href={WHATSAPP_URL}>
              <FaWhatsapp className="h-[1.15em] w-[1.15em] shrink-0 sm:h-5 sm:w-5" aria-hidden />
              Quero minha máquina ideal
            </LpPrimaryCta>
            <p className="text-center text-[11px] leading-snug text-zinc-500 sm:text-left sm:text-xs">
              Resposta rápida · Sem compromisso · Diagnóstico gratuito
            </p>
          </motion.div>
        </div>
    </div>
  </section>
);

export default DecisionSection;
