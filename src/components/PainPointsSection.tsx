import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import SectionWrapper from "./SectionWrapper";
import { WHATSAPP_URL, fadeUp } from "@/lib/constants";

const painPoints = [
  {
    num: "01",
    title: "Render atrasando entregas",
    description:
      "Cada minuto em fila de render é produção que não volta. Em escala de time, vira contrato e reputação perdida.",
  },
  {
    num: "02",
    title: "Travamentos no deadline",
    description:
      "Revisão com cliente na sala, prazo apertado: instabilidade não é incômodo, é risco operacional direto.",
  },
  {
    num: "03",
    title: "Performance no limite",
    description:
      "RAM, I/O e VRAM no teto criam micro-paradas e retrabalho invisível que corroem a margem do projeto.",
  },
  {
    num: "04",
    title: "Infraestrutura que não escala",
    description:
      "Sem dimensionamento alinhado ao workload real, você compra de novo antes da hora  gasto duplicado.",
  },
];

const PainPointsSection = () => (
  <SectionWrapper number="02" id="dores" className="relative overflow-hidden bg-[#000000] py-16 sm:py-20">
    <div className="bg-orange-ambient opacity-30" aria-hidden />

    <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
      <motion.header {...fadeUp} className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">
        <h2 className="font-heading text-3xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
          O que parece irritação no dia a dia é, na prática,{" "}
          <span className="gradient-text">perda de vazão</span>.
        </h2>
        <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
          Não é marketing de medo. É o padrão que vemos quando o hardware não conversa com o software e a carga real.
        </p>
      </motion.header>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
        {painPoints.map((item, i) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-24px" }}
            transition={{ duration: 0.4, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="card-premium border border-white/[0.06] p-6 sm:p-8"
          >
            <span className="card-number">{item.num}</span>
            <h3 className="relative z-10 font-heading text-xl font-bold tracking-tight text-white sm:text-2xl">
              {item.title}
            </h3>
            <p className="relative z-10 mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {item.description}
            </p>
          </motion.article>
        ))}
      </div>

      <motion.div
        {...fadeUp}
        className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-primary/20 bg-primary/[0.07] px-6 py-7 text-center sm:mt-12 sm:flex-row sm:text-left"
      >
        <div className="flex-1">
          <p className="font-heading text-lg font-semibold text-white">
            Identificou alguma dessas situações?
          </p>
          <p className="mt-1 text-sm text-zinc-400">
            Fale com um engenheiro Hazap e entenda o custo real do seu setup atual.
          </p>
        </div>
        <motion.a
          href={WHATSAPP_URL}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex w-full min-h-[52px] shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-primary px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary/25 transition-shadow hover:shadow-primary/45 sm:w-auto"
        >
          <FaWhatsapp className="h-4 w-4" aria-hidden />
          Falar no WhatsApp
        </motion.a>
      </motion.div>
    </div>
  </SectionWrapper>
);

export default PainPointsSection;
