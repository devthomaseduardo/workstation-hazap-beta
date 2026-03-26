import { motion } from "framer-motion";
import pcOrange from "@/assets/pc-orange.jpg";
import SectionWrapper from "./SectionWrapper";

const WHATSAPP_URL = `/#/whatsapp?msg=${encodeURIComponent("Olá! Quero solicitar um diagnóstico técnico personalizado para minha operação.")}`;

const decisionFactors = [
  "Quais softwares e plugins precisam rodar ao mesmo tempo",
  "Qual nível de simultaneidade a equipe exige no dia a dia",
  "Volume de arquivos, modelos, assets ou datasets hoje",
  "Como a workstation deve evoluir nos próximos ciclos da operação",
];

const CustomWorkstationSection = () => (
  <SectionWrapper number="06" id="workstation" className="border-t border-border/60 bg-background">
    <div className="grid lg:grid-cols-2">
      <div className="relative min-h-[360px] w-full sm:min-h-[460px] lg:min-h-[640px]">
        <img
          src={pcOrange}
          alt="Workstation personalizada Hazap"
          className="absolute inset-0 h-full w-full object-cover object-center saturate-[0.78]"
          loading="lazy"
        />
      </div>

      <div className="flex flex-col justify-center px-6 py-20 sm:px-10 sm:py-24 lg:px-14 lg:py-28 xl:px-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.26em] text-primary">Diagnóstico</p>
          <h2 className="font-heading text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.02em] text-foreground">
            Especificação <span className="gradient-text">para cada operação</span>
          </h2>
          <p className="mt-8 max-w-lg text-lg leading-[1.65] text-muted-foreground">
            Antes de indicar componentes, entendemos software, rotina de uso, carga crítica e plano de expansão.
          </p>
          <ul className="mt-12 space-y-5 text-base leading-relaxed text-foreground/90 sm:text-lg">
            {decisionFactors.map((factor) => (
              <li key={factor} className="flex gap-4 border-l-2 border-primary/35 pl-5">
                <span>{factor}</span>
              </li>
            ))}
          </ul>
          <a
            href={WHATSAPP_URL}
            className="mt-12 inline-flex bg-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Solicitar diagnóstico técnico
          </a>
        </motion.div>
      </div>
    </div>
  </SectionWrapper>
);

export default CustomWorkstationSection;
