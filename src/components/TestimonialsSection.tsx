import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star, Building2, Palette, Code, Brain, Cog } from "lucide-react";
import pcWhite from "@/assets/pc-white.jpg";
import pcRed from "@/assets/pc-red.jpg";
import heroPc from "@/assets/hero-pc.jpg";
import pcOrange from "@/assets/pc-orange.jpg";
import pcBlue from "@/assets/pc-blue.jpg";

const reviews = [
  {
    name: "Carlos Mendes",
    role: "Diretor de Arte",
    company: "StudioX",
    body: "After Effects, Premiere e Blender no mesmo fluxo sem gargalo. Ganhamos estabilidade na revisão e render. O investimento se pagou em menos de 3 meses com a produtividade que ganhamos.",
    img: pcWhite,
    avatar: "CM",
    rating: 5,
    icon: Palette,
    category: "Design",
  },
  {
    name: "Ana Ribeiro",
    role: "Arquiteta Sênior",
    company: "ArquiPlan",
    body: "Revit, Enscape e V-Ray mais consistentes. A previsibilidade nas entregas mudou o jogo. Antes perdíamos horas esperando renders, agora entregamos no prazo.",
    img: pcRed,
    avatar: "AR",
    rating: 5,
    icon: Building2,
    category: "Arquitetura",
  },
  {
    name: "Lucas Silva",
    role: "Engenheiro ML",
    company: "DataFlow",
    body: "Config pensada para PyTorch, datasets grandes e uso contínuo de GPU. Iteramos local sem improviso. O time de dados triplicou a velocidade de experimentação.",
    img: heroPc,
    avatar: "LS",
    rating: 5,
    icon: Brain,
    category: "IA",
  },
  {
    name: "Marina Costa",
    role: "Head de Design",
    company: "PixelForge",
    body: "Menos espera para arquivos pesados e uma máquina pronta para crescer com o estúdio. A consultoria fez toda diferença na escolha das especificações certas.",
    img: pcOrange,
    avatar: "MC",
    rating: 5,
    icon: Palette,
    category: "Design",
  },
  {
    name: "Renato Alves",
    role: "Gerente de Projetos",
    company: "InfraTech",
    body: "SolidWorks e simulação com estabilidade térmica e rebuilds mais rápidos. O suporte pós-venda resolveu todas as dúvidas da equipe de engenharia.",
    img: pcBlue,
    avatar: "RA",
    rating: 5,
    icon: Cog,
    category: "Engenharia",
  },
  {
    name: "Thiago Moreira",
    role: "Head de Tecnologia",
    company: "MotionLab",
    body: "Benchmarks prévios nos deram segurança para aprovar o investimento. O ganho de throughput foi imediato e mensurável desde o primeiro dia.",
    img: heroPc,
    avatar: "TM",
    rating: 5,
    icon: Code,
    category: "Tecnologia",
  },
];

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  }, []);

  const goToPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(goToNext, 6000);
    return () => clearInterval(interval);
  }, [isPaused, goToNext]);

  const activeReview = reviews[activeIndex];

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <section id="depoimentos" className="relative py-24 lg:py-32 bg-[#0a0a0a] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <motion.div
          animate={{ opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ff6200]/10 blur-[200px] rounded-full"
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
          <p className="text-xs font-semibold text-[#ff6200] uppercase tracking-[0.2em] mb-4">
            Depoimentos
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4 text-white">
            Relatos de quem buscava{" "}
            <span className="text-[#ff6200]">mais previsibilidade</span>
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Veja como diferentes equipes ganharam produtividade com workstations dimensionadas para seus fluxos.
          </p>
        </motion.div>

        {/* Main Content */}
        <div
          className="max-w-5xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-12 items-center">
            {/* Left - Image */}
            <div className="relative">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="relative"
                >
                  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-white/[0.05] to-white/[0.02] border border-white/[0.08]">
                    <img
                      src={activeReview.img}
                      alt={`Workstation de ${activeReview.name}`}
                      className="w-full h-64 lg:h-80 object-contain"
                    />
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
                    
                    {/* Category badge */}
                    <div className="absolute top-4 left-4">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ff6200]/20 backdrop-blur-sm"
                      >
                        <activeReview.icon className="w-3.5 h-3.5 text-[#ff6200]" />
                        <span className="text-xs font-medium text-[#ff6200]">
                          {activeReview.category}
                        </span>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right - Content */}
            <div className="relative">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="space-y-6"
                >
                  {/* Quote icon */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Quote className="w-10 h-10 text-[#ff6200]/30" />
                  </motion.div>

                  {/* Rating */}
                  <div className="flex gap-1">
                    {[...Array(activeReview.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 + i * 0.05 }}
                      >
                        <Star className="w-5 h-5 fill-[#ff6200] text-[#ff6200]" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Quote text */}
                  <p className="text-lg lg:text-xl text-white leading-relaxed">
                    "{activeReview.body}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-4 border-t border-white/[0.08]">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white"
                      style={{ backgroundColor: "#ff6200" }}
                    >
                      {activeReview.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{activeReview.name}</p>
                      <p className="text-sm text-neutral-500">
                        {activeReview.role} · {activeReview.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-white/[0.06]">
            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > activeIndex ? 1 : -1);
                    setActiveIndex(i);
                  }}
                  className={`relative h-2 rounded-full transition-all duration-300 ${
                    i === activeIndex ? "w-8 bg-[#ff6200]" : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Ir para depoimento ${i + 1}`}
                >
                  {i === activeIndex && (
                    <motion.div
                      layoutId="activeDot"
                      className="absolute inset-0 rounded-full bg-[#ff6200]"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Counter */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-neutral-500">
                <span className="text-[#ff6200] font-semibold">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                {" / "}
                {String(reviews.length).padStart(2, "0")}
              </span>

              {/* Arrow buttons */}
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={goToPrev}
                  className="w-10 h-10 rounded-full border border-white/[0.1] flex items-center justify-center text-white hover:border-[#ff6200]/50 hover:bg-[#ff6200]/10 transition-colors"
                  aria-label="Depoimento anterior"
                >
                  <ChevronLeft className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={goToNext}
                  className="w-10 h-10 rounded-full border border-white/[0.1] flex items-center justify-center text-white hover:border-[#ff6200]/50 hover:bg-[#ff6200]/10 transition-colors"
                  aria-label="Próximo depoimento"
                >
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
