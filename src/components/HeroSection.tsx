import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { ChevronRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import heroImg from "@/assets/hero-pc.jpg";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero entender a workstation ideal para a minha equipe.";

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5], [0.2, 0]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.6;
    }
  }, []);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-background">
      <motion.div
        style={{ opacity: glowOpacity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[720px] w-[720px] rounded-full blur-[140px] gradient-bg"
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
            Workstations que eliminam gargalos e{" "}
            <span className="gradient-text">aceleram a produtividade da sua equipe</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mb-8 mx-auto lg:mx-0">
            Consultoria e especificação para empresas, escritórios e estúdios que trabalham com software pesado e precisam de performance previsível no dia a dia.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-bg px-8 py-4 rounded-xl text-primary-foreground font-semibold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 glow-orange"
            >
              <FaWhatsapp size={20} />
              Falar com consultor
            </a>
            <a
              href="#profissoes"
              className="px-8 py-4 rounded-xl font-semibold text-lg border border-border text-foreground hover:bg-secondary transition-colors text-center flex items-center justify-center gap-2"
            >
              Ver soluções por operação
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
              Receba uma recomendação baseada em software, simultaneidade de uso e plano de expansão.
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
            <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_80px_rgba(7,10,16,0.45)]">
              <video
                className="h-full w-full rounded-2xl object-cover md:object-contain"
                autoPlay
                loop
                muted
                playsInline
                poster={heroImg}
                ref={videoRef}
              >
                <source src="/media/hero-showcase.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-background/75 via-background/10 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
