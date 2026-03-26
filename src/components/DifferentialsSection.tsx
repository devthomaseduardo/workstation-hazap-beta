import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import SectionWrapper from "./SectionWrapper";
import { WHATSAPP_URL, fadeUp } from "@/lib/constants";

const differentials = [
  {
    num: "01",
    title: "Consultoria técnica",
    desc: "CPU, GPU, RAM e armazenamento a partir do seu workload real  Revit, Blender, Docker ou PyTorch. Não de planilha genérica.",
  },
  {
    num: "02",
    title: "Montagem sob restrições",
    desc: "Orçamento, volume de projeto e tempo de render entram na equação. A máquina nasce justificada, não superdimensionada.",
  },
  {
    num: "03",
    title: "Pronta para produção",
    desc: "Sistema, drivers e ajustes para trabalhar no dia seguinte  sem reconfigurar tudo na primeira semana de uso.",
  },
  {
    num: "04",
    title: "Hardware sustentado",
    desc: "Componentes escolhidos para estabilidade térmica e performance contínua. Não picos de benchmark em condições ideais.",
  },
  {
    num: "05",
    title: "Suporte após entrega",
    desc: "Ajustes, expansão e dúvidas do time técnico ou criativo com foco em manter o ambiente produtivo ao longo do tempo.",
  },
  {
    num: "06",
    title: "Garantia uso corporativo",
    desc: "Cobertura de peças e mão de obra para carga profissional, com SLA alinhado à operação crítica  não a gabinete doméstico.",
  },
];

const DifferentialsSection = () => (
  <SectionWrapper number="03" id="diferenciais" className="relative overflow-hidden bg-white py-16 sm:py-20">
    <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
      <motion.header {...fadeUp} className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">
        <h2 className="font-heading text-3xl font-extrabold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-4xl lg:text-5xl">
          Menos vitrine,{" "}
          <span className="gradient-text">mais operação</span>.
        </h2>
        <p className="mt-5 text-base leading-relaxed text-zinc-500 sm:text-lg">
          O objetivo é reduzir gargalo com uma workstation dimensionada para a carga que você realmente roda.
        </p>
      </motion.header>

      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {differentials.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-24px" }}
            transition={{ delay: i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="card-light p-5 sm:p-7"
          >
            <span className="card-number">{item.num}</span>
            <h3 className="relative z-10 font-heading text-lg font-bold tracking-tight text-zinc-900 sm:text-xl">
              {item.title}
            </h3>
            <p className="relative z-10 mt-3 text-sm leading-relaxed text-zinc-500">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        {...fadeUp}
        className="mt-10 flex flex-col items-center gap-4 text-center sm:mt-12 sm:flex-row sm:text-left"
      >
        <p className="text-sm text-zinc-500 sm:flex-1">
          Esses são os critérios que usamos em cada projeto. Quer ver aplicado à sua operação?
        </p>
        <motion.a
          href={WHATSAPP_URL}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-shadow hover:shadow-primary/40"
        >
          <FaWhatsapp className="h-4 w-4" aria-hidden />
          Quero minha workstation ideal
        </motion.a>
      </motion.div>
    </div>
  </SectionWrapper>
);

export default DifferentialsSection;
