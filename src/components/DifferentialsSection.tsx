import { motion } from "framer-motion";
import { Brain, Wrench, Truck, Cpu, HeadphonesIcon } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const differentials = [
  {
    icon: Brain,
    title: "Consultoria técnica especializada",
    desc: "Recomendamos CPU, GPU, RAM e armazenamento com base em Revit, Blender, Docker, Unreal ou PyTorch e não em ficha pronta.",
  },
  {
    icon: Wrench,
    title: "Montagem personalizada",
    desc: "Cada workstation é montada sob medida para orçamento, volume de projeto e tempo de render ou compilação exigido.",
  },
  {
    icon: Truck,
    title: "Entrega pronta para produção",
    desc: "A máquina segue com sistema, drivers e ajustes para chegar pronta para trabalhar, não para começar do zero.",
  },
  {
    icon: Cpu,
    title: "Hardware profissional",
    desc: "Componentes de marcas como NVIDIA, AMD e Intel selecionados para estabilidade térmica e performance sustentada.",
  },
  {
    icon: HeadphonesIcon,
    title: "Suporte especializado",
    desc: "O atendimento continua após a entrega para ajustes, expansão e dúvidas do time técnico ou criativo.",
  },
];

const DifferentialsSection = () => (
  <SectionWrapper number="02" id="diferenciais" className="py-24 bg-background">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
          Por que escolher a <span className="gradient-text">Hazap</span>?
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A proposta não é só vender hardware. É reduzir gargalo operacional com uma máquina que faz sentido para a sua carga real.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {differentials.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
            className="text-center p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all group"
          >
            <div className="inline-flex p-4 rounded-xl gradient-bg mb-5 group-hover:glow-orange transition-shadow">
              <item.icon size={28} className="text-primary-foreground" />
            </div>
            <h3 className="font-heading font-semibold mb-2 text-foreground">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </SectionWrapper>
);

export default DifferentialsSection;
