import { motion } from "framer-motion";
import { useParallax } from "@/hooks/useParallax";
import pcWhite from "@/assets/pc-white.jpg";
import pcRed from "@/assets/pc-red.jpg";
import pcBlue from "@/assets/pc-blue.jpg";
import pcOrange from "@/assets/pc-orange.jpg";
import heroPC from "@/assets/hero-pc.jpg";
import SectionWrapper from "./SectionWrapper";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre workstations para ";

const professions = [
  {
    title: "Designers",
    desc: "Times de criação que precisam manter preview, render e exportação estáveis ao longo do dia.",
    img: pcWhite,
    spec: "Ryzen 9 ou i9 + RTX 4070 + 32GB/64GB",
  },
  {
    title: "Arquitetos",
    desc: "Escritórios que trabalham com BIM, revisões e render sem perder fluidez nas entregas.",
    img: pcRed,
    spec: "Ryzen 9 ou i9 + RTX 4070/4080 + 64GB",
  },
  {
    title: "Engenheiros",
    desc: "Operações com CAD e simulação que exigem memória, estabilidade e resposta consistente.",
    img: pcBlue,
    spec: "i9 ou Ryzen 9 + 64GB + NVMe de alta leitura",
  },
  {
    title: "Programadores",
    desc: "Squads que rodam IDE, containers, bancos locais e builds paralelos com previsibilidade.",
    img: pcOrange,
    spec: "Ryzen 9 + 64GB + 2TB NVMe",
  },
  {
    title: "Inteligência Artificial",
    desc: "Equipes que validam modelos, inferência local e datasets com GPU dedicada e margem de expansão.",
    img: heroPC,
    spec: "RTX 4080/4090 + 64GB/128GB + NVMe",
  },
];

const ProfessionCard = ({ prof, index }: { prof: typeof professions[0]; index: number }) => {
  const { ref, y, scale } = useParallax(20);

  return (
    <motion.div
      ref={ref}
      style={{ y, scale }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card/90 transition-all duration-300 hover:border-primary/30 hover:-translate-y-1"
    >
      <div className="flex h-52 items-center justify-center overflow-hidden bg-secondary/30 p-4 sm:h-56 lg:h-52 xl:h-56">
        <motion.img
          src={prof.img}
          alt={`Workstation para ${prof.title}`}
          className="max-h-full w-full object-contain saturate-[0.74] contrast-105"
          loading="lazy"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.6 }}
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">{prof.title}</h3>
        <p className="text-sm text-muted-foreground mb-4">{prof.desc}</p>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-4">
          Perfil técnico comum: {prof.spec}
        </p>
        <a
          href={`${WHATSAPP_URL}${prof.title}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto text-sm font-semibold gradient-text hover:opacity-80 transition-opacity"
        >
          Solicitar orientação →
        </a>
      </div>
    </motion.div>
  );
};

const ProfessionsSection = () => (
  <SectionWrapper number="01" id="profissoes" className="py-24 bg-surface-2">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
          Soluções por <span className="gradient-text">fluxo de trabalho</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Não entregamos uma configuração genérica. A recomendação nasce do software, da carga de trabalho e da forma como a operação precisa responder.
        </p>
      </motion.div>

      <div className="grid auto-rows-fr gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
        {professions.map((prof, i) => (
          <ProfessionCard key={prof.title} prof={prof} index={i} />
        ))}
      </div>
    </div>
  </SectionWrapper>
);

export default ProfessionsSection;
