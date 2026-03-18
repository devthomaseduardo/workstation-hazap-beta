import { motion } from "framer-motion";
import { MessageCircle, ChevronRight, Cpu, Users, Truck } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero entender a workstation ideal para a minha equipe.";

const features = [
  {
    icon: Cpu,
    text: "Otimização real para Revit, V-Ray, SolidWorks e fluxos de IA",
  },
  {
    icon: Users,
    text: "Consultores que entendem seu fluxo antes de propor qualquer peça",
  },
  {
    icon: Truck,
    text: "Entrega rápida em todo Brasil + suporte dedicado para empresas",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-workstation-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-[#0f0f0f]/85" />
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f0f]/60 via-transparent to-[#0f0f0f]" />
        {/* Orange glow accent */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#ff6200]/5 blur-[120px] rounded-full" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 py-24 lg:py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center"
        >
          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-heading leading-tight tracking-tight text-white mb-6"
          >
            <span className="text-balance">
              Workstations que eliminam gargalos e{" "}
              <span className="text-[#ff6200]">aceleram a produtividade</span>{" "}
              da sua equipe
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-neutral-300 max-w-3xl mx-auto mb-10 leading-relaxed text-pretty"
          >
            Consultoria técnica especializada, montagem sob medida e suporte prioritário 
            para arquitetos, engenheiros e equipes de IA. Entregue projetos mais rápido, sem travamentos.
          </motion.p>

          {/* Features */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-4 mb-10 max-w-2xl mx-auto"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-center gap-4 text-left bg-white/[0.03] border border-white/[0.06] rounded-xl px-5 py-4 backdrop-blur-sm"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#ff6200]/10 border border-[#ff6200]/20 flex items-center justify-center">
                  <feature.icon className="w-5 h-5 text-[#ff6200]" />
                </div>
                <span className="text-neutral-200 text-sm sm:text-base">
                  {feature.text}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#ff6200] hover:bg-[#ff6200]/90 text-white font-semibold text-base sm:text-lg px-8 py-4 rounded-xl transition-all duration-300 shadow-[0_0_40px_rgba(255,98,0,0.25)] hover:shadow-[0_0_60px_rgba(255,98,0,0.35)] hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" />
              Falar com consultor técnico agora
            </a>
            <a
              href="#profissoes"
              className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/40 text-white font-semibold text-base sm:text-lg px-8 py-4 rounded-xl transition-all duration-300 hover:bg-white/5"
            >
              Ver soluções por operação
              <ChevronRight className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default HeroSection;
