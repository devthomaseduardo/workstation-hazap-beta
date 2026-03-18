import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import pcBlue from "@/assets/pc-blue.jpg";
import SectionWrapper from "./SectionWrapper";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero conversar sobre a workstation ideal para a minha operação.";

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
          className="h-full w-full object-cover saturate-[0.66] contrast-105"
        />
        <div className="absolute inset-0 bg-background/88" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold font-heading mb-8 max-w-4xl mx-auto leading-tight">
            Planeje a próxima workstation da sua operação com <span className="gradient-text">orientação técnica</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Converse com a Hazap para definir CPU, GPU, memória, armazenamento e margem de expansão conforme o fluxo real da sua equipe.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#configuracoes"
              className="px-8 py-4 rounded-xl font-semibold text-lg border border-border text-foreground hover:bg-secondary transition-colors text-center"
            >
              Ver exemplos de configuração
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="gradient-bg px-8 py-4 rounded-xl text-primary-foreground font-semibold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 glow-orange"
            >
              <FaWhatsapp size={20} />
              Falar com consultor
            </a>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Receba uma recomendação técnica baseada em software, simultaneidade de uso e evolução da equipe.
          </p>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default FinalCTASection;
