import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { LpPrimaryCta } from "@/components/lp/LpPrimaryCta";
import SectionWrapper from "./SectionWrapper";
import { LP_BG_DARK, LP_SECTION_Y } from "@/lib/lp-ui";
import { WHATSAPP_URL, fadeUp } from "@/lib/constants";

const painPoints = [
  {
    num: "01",
    title: "Render atrasando entregas",
    description: "Fila de render vira atraso de projeto e pressão no time inteiro.",
  },
  {
    num: "02",
    title: "Travamentos no deadline",
    description: "Instabilidade sob carga com cliente na sala é risco direto, não detalhe.",
  },
  {
    num: "03",
    title: "Performance no limite",
    description: "RAM e disco no teto geram micro-paradas que somam horas na semana.",
  },
  {
    num: "04",
    title: "Infraestrutura que não escala",
    description: "Sem dimensionamento certo, você troca de máquina antes da hora.",
  },
];

const PainPointsSection = () => (
  <SectionWrapper
    number="02"
    id="dores"
    className={`relative overflow-x-clip overflow-hidden ${LP_BG_DARK} ${LP_SECTION_Y}`}
  >
    <div className="bg-orange-ambient opacity-30" aria-hidden />

    <div className="relative z-10 w-full px-page">
      <motion.header {...fadeUp} className="mx-auto mb-4 w-full max-w-none text-center sm:mb-5">
        <h2 className="font-heading flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-2xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
          <span>O que parece irritação no dia a dia é, na prática,</span>
          <span className="gradient-text">perda de vazão</span>
          <span>.</span>
        </h2>
        <p className="mt-1.5 text-xs leading-snug text-zinc-400 sm:mt-2 sm:text-base sm:leading-relaxed">
          Não é marketing de medo. É o padrão que vemos quando o hardware não conversa com o software e a carga real.
        </p>
      </motion.header>

      <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-4">
        {painPoints.map((item, i) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-24px" }}
            transition={{ duration: 0.4, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="card-premium border border-white/[0.06] p-4 sm:p-6"
          >
            <span className="card-number">{item.num}</span>
            <h3 className="relative z-10 font-heading text-lg font-bold tracking-tight text-white sm:text-2xl">
              {item.title}
            </h3>
            <p className="relative z-10 mt-2 text-sm leading-snug text-zinc-400 sm:mt-3 sm:text-base sm:leading-relaxed">
              {item.description}
            </p>
          </motion.article>
        ))}
      </div>

      <motion.div
        {...fadeUp}
        className="mt-4 flex flex-col items-stretch gap-3 rounded-2xl border border-primary/25 bg-primary/[0.08] px-3 py-3 text-center sm:mt-5 sm:flex-row sm:items-center sm:gap-4 sm:px-4 sm:py-4 sm:text-left"
      >
        <div className="flex-1">
          <p className="font-heading text-base font-semibold text-white sm:text-lg">
            Identificou alguma dessas situações?
          </p>
          <p className="mt-0.5 text-xs leading-snug text-zinc-400 sm:mt-1 sm:text-sm sm:leading-relaxed">
            Fale com um engenheiro Hazap e entenda o custo real do seu setup atual.
          </p>
        </div>
        <LpPrimaryCta href={WHATSAPP_URL} className="border border-white/10">
          <FaWhatsapp className="h-[1.15em] w-[1.15em] shrink-0 sm:h-4 sm:w-4" aria-hidden />
          Falar com especialista agora
        </LpPrimaryCta>
      </motion.div>
    </div>
  </SectionWrapper>
);

export default PainPointsSection;
