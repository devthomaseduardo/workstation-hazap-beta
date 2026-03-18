import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import heroImg from "@/assets/hero-pc.jpg";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre as workstations Hazap.";
const proofPoints = [
  "Arquitetura, engenharia, software e IA",
  "+18.126 workstations entregues",
  "Consultoria técnica baseada em software real",
];

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5], [0.2, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <motion.div
        style={{ opacity: glowOpacity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[120px] gradient-bg"
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold font-heading leading-tight mb-6">
            Workstations que eliminam travamentos e{" "}
            <span className="gradient-text">multiplicam sua produtividade</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mb-8 mx-auto lg:mx-0">
            Projetadas para quem trabalha com Revit, Blender, SolidWorks, Docker, Unreal e IA e não pode perder tempo com gargalo de hardware.
          </p>

          <div className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
            {proofPoints.map((point) => (
              <span
                key={point}
                className="px-4 py-2 rounded-full border border-border bg-card/60 text-sm text-foreground/85"
              >
                {point}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-bg px-8 py-4 rounded-xl text-primary-foreground font-semibold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 glow-orange"
            >
              <FaWhatsapp size={20} />
              Falar com especialista
            </a>
            <a
              href="#configuracoes"
              className="px-8 py-4 rounded-xl font-semibold text-lg border border-border text-foreground hover:bg-secondary transition-colors text-center flex items-center justify-center gap-2"
            >
              Ver configurações reais
              <ChevronRight size={18} />
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center lg:text-left"
          >
            <p className="text-xs text-muted-foreground mt-2">
              Fale direto com quem especifica CPU, GPU, RAM e armazenamento para o seu cenário.
            </p>
          </motion.div>
        </motion.div>

          <motion.div
            style={{ y: imgY, scale: imgScale }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden glow-orange">
              <img
                src={heroImg}
                alt="Workstation Hazap com iluminação cinematográfica"
                className="w-full h-auto object-cover rounded-2xl"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
