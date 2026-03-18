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
    desc: "After Effects, Premiere e Blender abertos no mesmo fluxo, com preview mais fluido e render sem travar a entrega.",
    img: pcWhite,
    color: "from-purple-500/20",
    spec: "Ryzen 9 ou i9 + RTX 4070 + 32GB/64GB",
  },
  {
    title: "Arquitetos",
    desc: "Revit, SketchUp, Enscape e V-Ray rodando com viewport estável para revisar e renderizar projetos grandes.",
    img: pcRed,
    color: "from-red-500/20",
    spec: "Ryzen 9 ou i9 + RTX 4070/4080 + 64GB",
  },
  {
    title: "Engenheiros",
    desc: "SolidWorks, AutoCAD e simulações pesadas com foco em estabilidade, memória e processamento contínuo.",
    img: pcBlue,
    color: "from-blue-500/20",
    spec: "i9 ou Ryzen 9 + 64GB + NVMe de alta leitura",
  },
  {
    title: "Programadores",
    desc: "Builds grandes, múltiplos containers, Android Studio, bancos locais e VMs sem estrangular CPU e RAM.",
    img: pcOrange,
    color: "from-orange-500/20",
    spec: "Ryzen 9 + 64GB + 2TB NVMe",
  },
  {
    title: "Inteligência Artificial",
    desc: "Treine modelos, rode inferência local e lide com datasets pesados usando GPU dedicada e refrigeração dimensionada.",
    img: heroPC,
    color: "from-cyan-500/20",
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
      className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/40 transition-all duration-300 hover:glow-orange"
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        <motion.img
          src={prof.img}
          alt={`Workstation para ${prof.title}`}
          className="w-full h-full object-cover"
          loading="lazy"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6 }}
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${prof.color} to-transparent`} />
      </div>
      <div className="p-5">
        <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">{prof.title}</h3>
        <p className="text-sm text-muted-foreground mb-4">{prof.desc}</p>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-4">
          Configuração comum: {prof.spec}
        </p>
        <a
          href={`${WHATSAPP_URL}${prof.title}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold gradient-text hover:opacity-80 transition-opacity"
        >
          Ver solução →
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
          Soluções para cada <span className="gradient-text">profissão</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Não vendemos um PC genérico. Especificamos a máquina conforme software, carga de projeto e nível de exigência da sua rotina.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {professions.map((prof, i) => (
          <ProfessionCard key={prof.title} prof={prof} index={i} />
        ))}
      </div>
    </div>
  </SectionWrapper>
);

export default ProfessionsSection;
