import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, ChevronRight, Cpu, Users, Truck, ArrowDown } from "lucide-react";
import { useState, useEffect } from "react";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero entender a workstation ideal para a minha equipe.";

const typingWords = ["arquitetos", "engenheiros", "designers", "programadores", "equipes de IA"];

const features = [
  {
    icon: Cpu,
    title: "Performance real",
    text: "Revit, V-Ray, SolidWorks e fluxos de IA",
  },
  {
    icon: Users,
    title: "Consultoria especializada",
    text: "Entendemos seu fluxo antes de propor",
  },
  {
    icon: Truck,
    title: "Entrega nacional",
    text: "Todo Brasil + suporte dedicado",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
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
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % typingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Background layers */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-workstation-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/70 to-[#0a0a0a]" />
        {/* Animated gradient orbs */}
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#ff6200]/20 blur-[150px] rounded-full"
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#ff6200]/10 blur-[120px] rounded-full"
        />
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 pt-24 pb-16 lg:pt-28 lg:pb-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#ff6200]/30 bg-[#ff6200]/10 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff6200] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff6200]" />
              </span>
              <span className="text-xs font-medium text-[#ff6200] tracking-wide uppercase">
                Consultoria disponível agora
              </span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-heading leading-[1.1] tracking-tight text-white text-center mb-6"
          >
            <span className="text-balance">
              Workstations de alta performance para{" "}
              <span className="relative inline-block">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={wordIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="text-[#ff6200] inline-block"
                  >
                    {typingWords[wordIndex]}
                  </motion.span>
                </AnimatePresence>
                <motion.span 
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="text-[#ff6200] ml-0.5"
                >
                  _
                </motion.span>
              </span>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-neutral-400 max-w-2xl mx-auto mb-12 leading-relaxed text-center text-pretty"
          >
            Consultoria técnica especializada, montagem sob medida e suporte prioritário. 
            Entregue projetos mais rápido, sem travamentos.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-2 bg-[#ff6200] text-white font-semibold text-base px-8 py-4 rounded-xl overflow-hidden transition-all duration-300"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#ff6200] to-[#ff8533] opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="absolute inset-0 shadow-[0_0_40px_rgba(255,98,0,0.4)] opacity-0 group-hover:opacity-100 transition-opacity" />
              <MessageCircle className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Falar com consultor</span>
            </a>
            <a
              href="#profissoes"
              className="group inline-flex items-center justify-center gap-2 border border-white/20 hover:border-[#ff6200]/50 text-white font-semibold text-base px-8 py-4 rounded-xl transition-all duration-300 hover:bg-[#ff6200]/5"
            >
              Ver soluções
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            variants={itemVariants}
            className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -4, borderColor: "rgba(255,98,0,0.3)" }}
                className="group flex flex-col items-center text-center p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#ff6200]/10 border border-[#ff6200]/20 flex items-center justify-center mb-4 group-hover:bg-[#ff6200]/20 transition-colors">
                  <feature.icon className="w-5 h-5 text-[#ff6200]" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{feature.title}</h3>
                <p className="text-neutral-500 text-xs">{feature.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.a
          href="#profissoes"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-neutral-500 hover:text-[#ff6200] transition-colors"
        >
          <span className="text-xs uppercase tracking-widest">Explorar</span>
          <ArrowDown className="w-4 h-4" />
        </motion.a>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
    </section>
  );
};

export default HeroSection;
