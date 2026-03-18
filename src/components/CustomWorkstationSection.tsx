import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import pcOrange from "@/assets/pc-orange.jpg";
import SectionWrapper from "./SectionWrapper";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero solicitar um diagnóstico técnico para a minha operação.";
const decisionFactors = [
  "Quais softwares e plugins precisam rodar ao mesmo tempo",
  "Qual nível de simultaneidade a equipe exige no dia a dia",
  "Qual volume de arquivos, modelos, assets ou datasets existe hoje",
  "Como a workstation deve evoluir nos próximos ciclos da operação",
];

const CustomWorkstationSection = () => {
  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.02, 0.98]);

  return (
    <SectionWrapper number="06" id="workstation" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={imgRef}
            style={{ y: imgY, scale: imgScale }}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_80px_rgba(7,10,16,0.35)]"
          >
            <img
              src={pcOrange}
              alt="Workstation personalizada Hazap"
              className="h-auto w-full rounded-2xl saturate-[0.72] contrast-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/55 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-6">
              Diagnóstico e especificação <span className="gradient-text">para cada operação</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-lg">
              Nossa equipe projeta a workstation ideal para o seu contexto. Antes de indicar componentes, entendemos software, rotina de uso, carga crítica e plano de expansão.
            </p>
            <div className="space-y-3 mb-8">
              {decisionFactors.map((factor) => (
                <div
                  key={factor}
                  className="rounded-xl border border-border bg-card/70 px-4 py-3 text-sm text-foreground/85"
                >
                  {factor}
                </div>
              ))}
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block gradient-bg px-8 py-4 rounded-xl text-primary-foreground font-semibold text-lg hover:opacity-90 transition-opacity glow-orange"
            >
              Solicitar diagnóstico técnico
            </a>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default CustomWorkstationSection;
