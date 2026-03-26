import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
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
    text: "Seu PC trava justamente quando você mais precisa  revisão, deadline, cliente.",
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
    className="relative overflow-hidden bg-zinc-50 py-16 sm:py-20"
  >
    <div
      className="pointer-events-none absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[100px]"
      aria-hidden
    />

    <div className="relative z-10 mx-auto max-w-3xl px-6 sm:px-10">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-3xl font-extrabold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-4xl lg:text-5xl"
          >
            Essa solução é para{" "}
            <span className="gradient-text">você se:</span>
          </motion.h2>

          <ul className="mt-8 space-y-0">
            {criteria.map((item, i) => (
              <motion.li
                key={item.num}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-start gap-5 border-b border-zinc-200 py-5 last:border-0"
              >
                <span className="shrink-0 font-heading text-[2.5rem] font-black leading-none tracking-[-0.04em] text-primary/25 sm:text-[3rem]">
                  <AnimatedNumber value={item.num} delay={i * 120} />
                </span>
                <p className="pt-2 text-base leading-relaxed text-zinc-900 sm:text-lg">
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
            className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
          >
            <motion.a
              href={WHATSAPP_URL}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex w-full min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-primary px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary/25 transition-shadow hover:shadow-primary/45 sm:w-auto"
            >
              <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden />
              Quero minha configuração ideal
            </motion.a>
            <p className="text-xs text-zinc-500">Resposta rápida · Sem compromisso</p>
          </motion.div>
        </div>
    </div>
  </section>
);

export default DecisionSection;
