import { motion } from "framer-motion";
import pcWhite from "@/assets/pc-white.jpg";
import pcRed from "@/assets/pc-red.jpg";
import pcBlue from "@/assets/pc-blue.jpg";
import pcOrange from "@/assets/pc-orange.jpg";
import heroPC from "@/assets/hero-pc.jpg";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre workstations para ";

const professions = [
  { title: "Designers", desc: "Renderização em tempo real e edição de vídeo sem travamentos.", img: pcWhite, color: "from-purple-500/20" },
  { title: "Arquitetos", desc: "Projetos 3D complexos com fluidez total no Revit, SketchUp e V-Ray.", img: pcRed, color: "from-red-500/20" },
  { title: "Engenheiros", desc: "Simulações e cálculos pesados com máxima estabilidade.", img: pcBlue, color: "from-blue-500/20" },
  { title: "Programadores", desc: "Compilação rápida, múltiplas VMs e ambientes de desenvolvimento.", img: pcOrange, color: "from-orange-500/20" },
  { title: "Inteligência Artificial", desc: "Treinamento de modelos com GPUs profissionais de alto desempenho.", img: heroPC, color: "from-cyan-500/20" },
];

const ProfessionsSection = () => (
  <section id="profissoes" className="py-24 bg-surface-2">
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
          Configurações otimizadas para o seu fluxo de trabalho específico.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {professions.map((prof, i) => (
          <motion.div
            key={prof.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/40 transition-all duration-300 hover:glow-orange"
          >
            <div className="aspect-[4/3] overflow-hidden relative">
              <img
                src={prof.img}
                alt={`Workstation para ${prof.title}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${prof.color} to-transparent`} />
            </div>
            <div className="p-5">
              <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">{prof.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{prof.desc}</p>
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
        ))}
      </div>
    </div>
  </section>
);

export default ProfessionsSection;
