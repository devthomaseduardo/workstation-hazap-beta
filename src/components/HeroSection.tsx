import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { MessageCircle, ChevronRight, Cpu, Users, Truck, ArrowDown, Play, Sparkles } from "lucide-react";
import { useState, useEffect, useRef } from "react";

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

const floatingElements = [
  { size: 300, x: "10%", y: "20%", delay: 0 },
  { size: 200, x: "80%", y: "15%", delay: 1 },
  { size: 250, x: "70%", y: "70%", delay: 2 },
  { size: 180, x: "15%", y: "75%", delay: 0.5 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

const HeroSection = () => {
  const [wordIndex, setWordIndex] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % typingWords.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505]"
    >
      {/* Animated Background Layers */}
      <motion.div style={{ y: backgroundY, scale }} className="absolute inset-0 z-0">
        <img
          src="/images/hero-workstation-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/60 to-[#050505]" />
      </motion.div>

      {/* Floating Gradient Orbs with parallax */}
      {floatingElements.map((el, i) => (
        <motion.div
          key={i}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
            x: [0, 20, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: el.delay,
          }}
          style={{
            position: "absolute",
            left: el.x,
            top: el.y,
            width: el.size,
            height: el.size,
            transform: `translate(${(mousePosition.x - 0.5) * 20}px, ${(mousePosition.y - 0.5) * 20}px)`,
          }}
          className="bg-[#ff6200]/15 blur-[100px] rounded-full pointer-events-none"
        />
      ))}

      {/* Animated Grid Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ opacity: [0.02, 0.04, 0.02] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 98, 0, 0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 98, 0, 0.03) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Radial Gradient Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 50% at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(255, 98, 0, 0.08) 0%, transparent 60%)`,
        }}
      />

      {/* Content */}
      <motion.div style={{ opacity }} className="container relative z-10 mx-auto px-6 pt-24 pb-16 lg:pt-28 lg:pb-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto"
        >
          {/* Animated Badge */}
          <motion.div variants={itemVariants} className="flex justify-center mb-8">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="group inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[#ff6200]/30 bg-[#ff6200]/10 backdrop-blur-sm cursor-default"
            >
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="relative flex h-2.5 w-2.5"
              >
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff6200] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ff6200]" />
              </motion.span>
              <span className="text-xs font-medium text-[#ff6200] tracking-wide uppercase">
                Consultoria disponível agora
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#ff6200] opacity-60 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          </motion.div>

          {/* Main Headline with Enhanced Animation */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-heading leading-[1.05] tracking-tight text-white text-center mb-6"
          >
            <span className="block text-balance">
              Workstations de alta performance para{" "}
            </span>
            <span className="relative inline-block mt-2">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  initial={{ opacity: 0, y: 30, rotateX: -90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -30, rotateX: 90 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="text-[#ff6200] inline-block"
                  style={{ perspective: 1000 }}
                >
                  {typingWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="text-[#ff6200] ml-1"
              >
                |
              </motion.span>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed text-center text-pretty"
          >
            Consultoria técnica especializada, montagem sob medida e suporte prioritário.
            Entregue projetos mais rápido, sem travamentos.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center justify-center gap-2 bg-[#ff6200] text-white font-semibold text-base px-8 py-4 rounded-2xl overflow-hidden transition-all duration-300"
            >
              {/* Animated background gradient */}
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-[#ff6200] via-[#ff8533] to-[#ff6200]"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                style={{ opacity: 0.5 }}
              />
              {/* Glow effect */}
              <span className="absolute inset-0 shadow-[0_0_40px_rgba(255,98,0,0.5)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <MessageCircle className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Falar com consultor</span>
            </motion.a>
            
            <motion.a
              href="#profissoes"
              whileHover={{ scale: 1.02, borderColor: "rgba(255,98,0,0.5)" }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-2 border border-white/20 text-white font-semibold text-base px-8 py-4 rounded-2xl transition-all duration-300 hover:bg-[#ff6200]/5 backdrop-blur-sm"
            >
              <Play className="w-4 h-4 group-hover:text-[#ff6200] transition-colors" />
              Ver soluções
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 group-hover:text-[#ff6200] transition-all" />
            </motion.a>
          </motion.div>

          {/* Features Grid with Enhanced Cards */}
          <motion.div
            variants={itemVariants}
            className="grid sm:grid-cols-3 gap-4 max-w-4xl mx-auto"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  y: -8,
                  borderColor: "rgba(255,98,0,0.4)",
                  boxShadow: "0 20px 40px rgba(0,0,0,0.3), 0 0 60px rgba(255,98,0,0.1)"
                }}
                className="group relative flex flex-col items-center text-center p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm transition-all duration-500 cursor-default"
              >
                {/* Hover glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none overflow-hidden">
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-32 h-32 bg-[#ff6200]/30 blur-[50px] rounded-full" />
                </div>
                
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-[#ff6200]/20 to-[#ff6200]/5 border border-[#ff6200]/20 flex items-center justify-center mb-4 group-hover:border-[#ff6200]/40 transition-colors"
                >
                  <feature.icon className="w-6 h-6 text-[#ff6200]" />
                </motion.div>
                <h3 className="text-white font-semibold text-sm mb-1 group-hover:text-[#ff6200] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-neutral-500 text-xs leading-relaxed">{feature.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Animated Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.a
          href="#profissoes"
          whileHover={{ scale: 1.1 }}
          className="flex flex-col items-center gap-2 text-neutral-500 hover:text-[#ff6200] transition-colors group"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] font-medium">Explorar</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="w-6 h-10 rounded-full border-2 border-current flex items-start justify-center p-1.5">
              <motion.div
                animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-1 h-2 rounded-full bg-current"
              />
            </div>
          </motion.div>
        </motion.a>
      </motion.div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background via-background/80 to-transparent z-10 pointer-events-none" />
    </section>
  );
};

export default HeroSection;
