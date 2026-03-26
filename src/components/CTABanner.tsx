import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_URL } from "@/lib/constants";

const stats = [
  { value: "8h+", label: "perdidas por semana com lentidão" },
  { value: "3×", label: "mais retrabalho por crash no deadline" },
  { value: "40%", label: "de queda de produtividade sem RAM adequada" },
];

const CTABanner = () => (
  <section
    id="cta-banner"
    className="relative overflow-hidden bg-zinc-50 py-16 sm:py-20"
    aria-label="Impacto da máquina errada"
  >
    <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-10">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-3xl text-center font-heading text-[1.75rem] font-extrabold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-4xl lg:text-5xl"
      >
        Cada semana com a máquina errada{" "}
        <span className="gradient-text">tem um custo invisível.</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-zinc-600 sm:text-lg"
      >
        Um profissional que perde 8h/semana em render, crash e reboot acumula mais de 30 dias de trabalho
        jogados fora em um ano. Multiplique pelo seu time.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 flex flex-wrap items-center justify-center gap-8 sm:gap-14"
      >
        {stats.map((s) => (
          <div key={s.value} className="flex flex-col items-center text-center">
            <span className="font-heading text-4xl font-extrabold text-primary sm:text-5xl">{s.value}</span>
            <span className="mt-1 max-w-[140px] text-xs leading-snug text-zinc-500 sm:text-sm">{s.label}</span>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10 flex flex-col items-center gap-3"
      >
        <motion.a
          href={WHATSAPP_URL}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex w-full min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-primary px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary/25 transition-shadow hover:shadow-primary/45 sm:w-auto"
        >
          <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden />
          Quero eliminar esse custo agora
        </motion.a>
        <p className="text-xs text-zinc-500">Diagnóstico técnico gratuito · Sem compromisso</p>
      </motion.div>
    </div>
  </section>
);

export default CTABanner;
