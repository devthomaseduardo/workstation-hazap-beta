import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MessageCircle } from "lucide-react";
import pcBlue from "@/assets/pc-blue.jpg";
import SectionWrapper from "./SectionWrapper";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero ser atendido agora!";

const FinalCTASection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.05]);

  return (
    <SectionWrapper number="10" className="relative py-32" showNumber={false}>
      <div ref={ref} className="absolute inset-0 overflow-hidden">
        <motion.img
          style={{ y: bgY, scale: bgScale }}
          src={pcBlue}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Large "10" number */}
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.05 }}
        viewport={{ once: true }}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-[20rem] sm:text-[28rem] font-heading font-bold text-foreground pointer-events-none select-none leading-none z-[1]"
        aria-hidden
      >
        10
      </motion.span>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold font-heading mb-8 max-w-4xl mx-auto leading-tight">
            Pare de perder tempo com computadores <span className="gradient-text">subdimensionados.</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Se você trabalha com projeto pesado, a decisão certa não é comprar qualquer PC forte. É investir na configuração exata para o seu fluxo.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href="#configuracoes"
              className="px-8 py-4 rounded-xl font-semibold text-lg border border-border text-foreground hover:bg-secondary transition-colors text-center"
            >
              Ver configurações
            </a>
            <a
              href="#simulador"
              className="px-8 py-4 rounded-xl font-semibold text-lg border border-primary/30 text-foreground hover:bg-secondary transition-colors text-center"
            >
              Simular workstation
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-bg px-8 py-4 rounded-xl text-primary-foreground font-semibold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 glow-orange"
            >
              <MessageCircle size={20} />
              Falar com especialista
            </a>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block gradient-bg px-10 py-4 rounded-2xl text-primary-foreground font-bold text-xl hover:scale-105 transition-transform glow-orange animate-pulse-glow"
          >
            QUERO UMA ESPECIFICAÇÃO AGORA
          </a>
          <p className="text-xs text-muted-foreground mt-2">
            Receba uma recomendação técnica conforme software, orçamento e tipo de projeto.
          </p>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default FinalCTASection;
