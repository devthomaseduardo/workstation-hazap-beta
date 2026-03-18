import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Brain, Wrench, Truck, Cpu, HeadphonesIcon, ArrowRight } from "lucide-react";
import { useState, useRef } from "react";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero saber mais sobre ";

const differentials = [
  {
    icon: Brain,
    title: "Consultoria técnica especializada",
    desc: "Recomendamos CPU, GPU, RAM e armazenamento com base em Revit, Blender, Docker, Unreal ou PyTorch e não em ficha pronta.",
    color: "#ff6200",
    highlight: "Diagnóstico gratuito",
  },
  {
    icon: Wrench,
    title: "Montagem personalizada",
    desc: "Cada workstation é montada sob medida para orçamento, volume de projeto e tempo de render ou compilação exigido.",
    color: "#3b82f6",
    highlight: "100% customizável",
  },
  {
    icon: Truck,
    title: "Entrega pronta para produção",
    desc: "A máquina segue com sistema, drivers e ajustes para chegar pronta para trabalhar, não para começar do zero.",
    color: "#10b981",
    highlight: "Plug & play",
  },
  {
    icon: Cpu,
    title: "Hardware profissional",
    desc: "Componentes de marcas como NVIDIA, AMD e Intel selecionados para estabilidade térmica e performance sustentada.",
    color: "#8b5cf6",
    highlight: "Tier enterprise",
  },
  {
    icon: HeadphonesIcon,
    title: "Suporte especializado",
    desc: "O atendimento continua após a entrega para ajustes, expansão e dúvidas do time técnico ou criativo.",
    color: "#f59e0b",
    highlight: "Pós-venda ativo",
  },
];

interface Card3DProps {
  item: typeof differentials[0];
  index: number;
}

const Card3D = ({ item, index }: Card3DProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className="relative group cursor-default"
    >
      <motion.div
        animate={{
          boxShadow: isHovered
            ? `0 30px 60px rgba(0,0,0,0.4), 0 0 60px ${item.color}20`
            : "0 10px 30px rgba(0,0,0,0.2)",
        }}
        className="relative h-full p-6 lg:p-8 rounded-2xl bg-gradient-to-b from-white/[0.05] to-white/[0.02] border border-white/[0.08] backdrop-blur-sm overflow-hidden transition-colors duration-500"
        style={{
          borderColor: isHovered ? `${item.color}40` : undefined,
        }}
      >
        {/* Animated gradient background */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: isHovered ? 0.15 : 0,
            scale: isHovered ? 1.2 : 0.8,
          }}
          transition={{ duration: 0.5 }}
          className="absolute -top-20 -right-20 w-60 h-60 rounded-full blur-[80px] pointer-events-none"
          style={{ backgroundColor: item.color }}
        />

        {/* Highlight badge */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -10 }}
          className="absolute top-4 right-4"
        >
          <span
            className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider"
            style={{ 
              backgroundColor: `${item.color}20`,
              color: item.color,
            }}
          >
            {item.highlight}
          </span>
        </motion.div>

        {/* Icon with animation */}
        <motion.div
          animate={{
            scale: isHovered ? 1.1 : 1,
            y: isHovered ? -4 : 0,
          }}
          transition={{ type: "spring", stiffness: 300 }}
          className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-all duration-300"
          style={{
            background: `linear-gradient(135deg, ${item.color}20, ${item.color}05)`,
            border: `1px solid ${item.color}30`,
          }}
        >
          <item.icon 
            size={26} 
            style={{ color: item.color }}
            className="transition-transform duration-300"
          />
          {/* Glow effect */}
          <motion.div
            animate={{ opacity: isHovered ? 0.5 : 0 }}
            className="absolute inset-0 rounded-xl blur-lg"
            style={{ backgroundColor: item.color }}
          />
        </motion.div>

        {/* Content */}
        <h3 className="font-heading font-semibold text-lg text-white mb-3 group-hover:text-white transition-colors">
          {item.title}
        </h3>
        <p className="text-sm text-neutral-400 leading-relaxed mb-5">
          {item.desc}
        </p>

        {/* CTA Link */}
        <motion.a
          href={`${WHATSAPP_URL}${item.title}`}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
          className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
          style={{ color: item.color }}
        >
          Saber mais
          <ArrowRight className="w-3.5 h-3.5" />
        </motion.a>

        {/* Bottom line accent */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-0 left-0 right-0 h-0.5"
          style={{ 
            background: `linear-gradient(90deg, transparent, ${item.color}, transparent)`,
            transformOrigin: "left",
          }}
        />
      </motion.div>
    </motion.div>
  );
};

const DifferentialsSection = () => {
  return (
    <section id="diferenciais" className="relative py-24 lg:py-32 bg-[#0a0a0a] overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <motion.div
          animate={{ opacity: [0.03, 0.06, 0.03] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#ff6200]/10 blur-[200px] rounded-full"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-semibold text-[#ff6200] uppercase tracking-[0.2em] mb-4"
          >
            Diferenciais
          </motion.p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4 text-white">
            Por que escolher a{" "}
            <span className="relative">
              <span className="text-[#ff6200]">Hazap</span>
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#ff6200] to-transparent"
                style={{ transformOrigin: "left" }}
              />
            </span>
            ?
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-base leading-relaxed">
            A proposta não é só vender hardware. É reduzir gargalo operacional com uma máquina que faz sentido para a sua carga real.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-6">
          {differentials.map((item, i) => (
            <Card3D key={item.title} item={item} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            href={WHATSAPP_URL + "os diferenciais da Hazap"}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#ff6200]/30 bg-[#ff6200]/5 text-[#ff6200] font-medium text-sm hover:bg-[#ff6200]/10 transition-colors"
          >
            Conhecer todos os benefícios
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default DifferentialsSection;
