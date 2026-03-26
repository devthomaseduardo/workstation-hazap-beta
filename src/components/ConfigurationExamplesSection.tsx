import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import SectionWrapper from "./SectionWrapper";
import pcWhite from "@/assets/pc-white.jpg";
import pcRed from "@/assets/pc-red.jpg";
import pcOrange from "@/assets/pc-orange.jpg";
import heroPc from "@/assets/hero-pc.jpg";

const recommendationLevels = {
  professional: "Base profissional",
  advanced: "Multitarefa intensiva",
  critical: "Operação crítica",
} as const;

const simulatorProfiles = {
  designers: {
    label: "Design e vídeo",
    software: "Adobe CC, DaVinci, Blender",
    recommendations: {
      professional: {
        cpu: "Ryzen 7",
        gpu: "RTX 4060 Ti",
        ram: "32GB",
        storage: "1TB NVMe",
        note: "Base recomendada para edição, motion e render moderado com boa folga operacional.",
      },
      advanced: {
        cpu: "Ryzen 9",
        gpu: "RTX 4070",
        ram: "64GB",
        storage: "2TB NVMe",
        note: "Indicada para multitarefa criativa intensa, timelines maiores e maior simultaneidade.",
      },
      critical: {
        cpu: "Intel i9 ou Ryzen 9",
        gpu: "RTX 4080",
        ram: "64GB/128GB",
        storage: "2TB NVMe + SSD adicional",
        note: "Voltada para estúdios com render frequente, arquivos pesados e rotina contínua de exportação.",
      },
    },
  },
  arquitetos: {
    label: "Arquitetura",
    software: "Revit, SketchUp, Enscape, V-Ray",
    recommendations: {
      professional: {
        cpu: "Intel i7",
        gpu: "RTX 4060",
        ram: "32GB",
        storage: "1TB NVMe",
        note: "Boa base para BIM, modelagem e render de revisão com carga moderada.",
      },
      advanced: {
        cpu: "Intel i9",
        gpu: "RTX 4070 Super",
        ram: "64GB",
        storage: "2TB NVMe",
        note: "Equilíbrio sólido para projeto, viewport e render em escritórios com revisões constantes.",
      },
      critical: {
        cpu: "Intel i9",
        gpu: "RTX 4080",
        ram: "64GB/128GB",
        storage: "2TB NVMe + SSD",
        note: "Pensada para escritórios com cenas pesadas, bibliotecas grandes e alta demanda de revisão.",
      },
    },
  },
  programadores: {
    label: "Desenvolvimento",
    software: "Docker, VMs, Android Studio, bancos locais",
    recommendations: {
      professional: {
        cpu: "Ryzen 7",
        gpu: "GPU dedicada de entrada",
        ram: "32GB",
        storage: "1TB NVMe",
        note: "Boa base para containers, IDEs, banco local e multitarefa do dia a dia.",
      },
      advanced: {
        cpu: "Ryzen 9",
        gpu: "RTX 4060/4070",
        ram: "64GB",
        storage: "2TB NVMe",
        note: "Indicada para squads com builds pesadas, virtualização, mobile e ambientes paralelos.",
      },
      critical: {
        cpu: "Ryzen 9 topo de linha",
        gpu: "RTX 4070/4080",
        ram: "128GB",
        storage: "2TB NVMe + SSD",
        note: "Voltada para ambientes paralelos, múltiplas VMs e alta simultaneidade de processos.",
      },
    },
  },
  ia: {
    label: "IA e Machine Learning",
    software: "PyTorch, inferência local, fine-tuning",
    recommendations: {
      professional: {
        cpu: "Ryzen 7",
        gpu: "RTX 4060 Ti 16GB",
        ram: "32GB",
        storage: "1TB NVMe",
        note: "Entrada sólida para protótipos locais, inferência e validação inicial com GPU.",
      },
      advanced: {
        cpu: "Ryzen 9",
        gpu: "RTX 4070 Ti Super",
        ram: "64GB",
        storage: "2TB NVMe",
        note: "Boa base para datasets maiores, treino moderado e uso frequente de GPU.",
      },
      critical: {
        cpu: "Ryzen 9 7950X",
        gpu: "RTX 4090",
        ram: "128GB",
        storage: "2TB NVMe + 4TB SSD",
        note: "Pensada para treino local pesado, lotes grandes e uso contínuo de GPU na operação.",
      },
    },
  },
} as const;

type SimulatorProfile = keyof typeof simulatorProfiles;
type RecommendationLevel = keyof typeof recommendationLevels;

const profileImages: Record<SimulatorProfile, string> = {
  designers: pcWhite,
  arquitetos: pcRed,
  programadores: pcOrange,
  ia: heroPc,
};

const specRows = [
  { key: "cpu" as const, label: "CPU" },
  { key: "gpu" as const, label: "GPU" },
  { key: "ram" as const, label: "RAM" },
  { key: "storage" as const, label: "Armazenamento" },
];

const ConfigurationExamplesSection = () => {
  const [profile, setProfile] = useState<SimulatorProfile>("designers");
  const [level, setLevel] = useState<RecommendationLevel>("advanced");

  const recommendation = simulatorProfiles[profile].recommendations[level];

  const whatsappMessage = encodeURIComponent(
    `Olá! Quero uma recomendação inicial de workstation para ${simulatorProfiles[profile].label}, no perfil ${recommendationLevels[level]}.`
  );
  const whatsappRedirectUrl = `/#/whatsapp?msg=${whatsappMessage}`;

  return (
    <SectionWrapper number="04" id="configuracoes" className="border-t border-border/60 bg-background py-28 sm:py-36 lg:py-40">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 max-w-3xl sm:mb-24"
        >
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.26em] text-primary">Simulador técnico</p>
          <h2 className="font-heading text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground">
            Pré-configuração por perfil e carga.
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Escolha a área para ver referência visual e técnica: o fechamento final passa pelo seu fluxo real na consultoria.
          </p>
        </motion.div>

        <motion.div
          id="diagnostico"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-12 border-t border-border/80 pt-16 lg:flex-row lg:items-start lg:gap-14 lg:pt-20"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted/30 sm:aspect-[16/10] lg:sticky lg:top-28 lg:aspect-auto lg:min-h-[480px] lg:w-[42%] lg:max-w-xl lg:shrink-0">
            <AnimatePresence mode="wait">
              <motion.img
                key={profile}
                src={profileImages[profile]}
                alt={`Referência de workstation, ${simulatorProfiles[profile].label}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover saturate-[0.85]"
              />
            </AnimatePresence>
          </div>

          <div className="grid flex-1 gap-14 lg:grid-cols-2 lg:gap-10">
            <div className="space-y-14">
              <div>
                <p className="mb-5 font-heading text-sm font-semibold text-foreground">Área</p>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(simulatorProfiles) as SimulatorProfile[]).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setProfile(item)}
                      className={`px-4 py-2.5 text-sm font-medium transition-colors ${
                        profile === item
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {simulatorProfiles[item].label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-5 font-heading text-sm font-semibold text-foreground">Carga da operação</p>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(recommendationLevels) as RecommendationLevel[]).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setLevel(item)}
                      className={`px-4 py-2.5 text-sm font-medium transition-colors ${
                        level === item
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {recommendationLevels[item]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Output</p>
              <h3 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
                {simulatorProfiles[profile].label}
              </h3>
              <p className="mt-2 text-muted-foreground">{simulatorProfiles[profile].software}</p>
              <p className="mt-3 font-mono text-sm text-primary">{recommendationLevels[level]}</p>

              <dl className="mt-10 space-y-0 divide-y divide-border/80 border-y border-border/80">
                {specRows.map(({ key, label }) => (
                  <div key={key} className="grid grid-cols-[5rem_1fr] gap-6 py-4 sm:grid-cols-[7rem_1fr]">
                    <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{label}</dt>
                    <dd className="text-base font-medium text-foreground">{recommendation[key]}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-8 border-l-2 border-primary/40 pl-5 text-base leading-relaxed text-muted-foreground">
                {recommendation.note}
              </p>

              <a
                href={whatsappRedirectUrl}
                className="mt-10 inline-flex min-h-[52px] w-full items-center justify-center gap-2 bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto sm:text-base"
              >
                <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden />
                Validar com consultor
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default ConfigurationExamplesSection;
