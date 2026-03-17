import { motion } from "framer-motion";
import { Brain, Wrench, Truck, Cpu, HeadphonesIcon } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const differentials = [
  { icon: Brain, title: "Consultoria técnica especializada", desc: "Especialistas que entendem seu fluxo de trabalho e recomendam a configuração ideal." },
  { icon: Wrench, title: "Montagem personalizada", desc: "Cada workstation é montada sob medida para suas necessidades." },
  { icon: Truck, title: "Entrega rápida", desc: "Logística otimizada para todo o Brasil com rastreamento em tempo real." },
  { icon: Cpu, title: "Hardware profissional", desc: "Componentes certificados de marcas como NVIDIA, AMD e Intel." },
  { icon: HeadphonesIcon, title: "Suporte especializado", desc: "Atendimento técnico dedicado pós-venda para sua tranquilidade." },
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
