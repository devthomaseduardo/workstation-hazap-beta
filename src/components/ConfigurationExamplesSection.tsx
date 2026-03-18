import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import SectionWrapper from "./SectionWrapper";

const exampleConfigurations = [
  {
    title: "Design e vídeo avançado",
    audience: "After Effects, Premiere, Blender",
    specs: ["Ryzen 9 7900", "RTX 4070", "64GB DDR5", "2TB NVMe"],
  },
  {
    title: "Arquitetura e render",
    audience: "Revit, SketchUp, Enscape, V-Ray",
    specs: ["Intel i9", "RTX 4080", "64GB DDR5", "2TB NVMe"],
  },
  {
    title: "IA e treino local",
    audience: "PyTorch, datasets grandes, inferência",
    specs: ["Ryzen 9 7950X", "RTX 4090", "128GB DDR5", "2TB NVMe + 4TB SSD"],
  },
];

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

const ConfigurationExamplesSection = () => {
  const [profile, setProfile] = useState<SimulatorProfile>("designers");
  const [level, setLevel] = useState<RecommendationLevel>("advanced");

  const recommendation = simulatorProfiles[profile].recommendations[level];

  const whatsappMessage = encodeURIComponent(
    `Olá! Quero uma recomendação inicial de workstation para ${simulatorProfiles[profile].label}, no perfil ${recommendationLevels[level]}.`
  );

  return (
    <SectionWrapper number="04" id="configuracoes" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
            Configurações sugeridas para <span className="gradient-text">fluxos profissionais</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Use estes perfis como referência técnica de CPU, GPU, memória e armazenamento antes da conversa consultiva.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {exampleConfigurations.map((config, index) => (
            <motion.div
              key={config.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="flex h-full flex-col rounded-2xl border border-border bg-card p-6"
            >
              <h3 className="text-xl font-heading font-semibold text-foreground mb-2">{config.title}</h3>
              <p className="text-sm text-muted-foreground mb-5">{config.audience}</p>
              <div className="space-y-3">
                {config.specs.map((spec) => (
                  <div key={spec} className="flex items-center gap-3 text-sm text-foreground/85">
                    <Check size={16} className="text-primary shrink-0" />
                    {spec}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          id="diagnostico"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[2rem] border border-border bg-card p-8 lg:p-10"
        >
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
            <div>
              <h3 className="text-2xl sm:text-3xl font-heading font-semibold mb-4">
                Veja o perfil de workstation mais aderente ao seu cenário
              </h3>
              <p className="text-muted-foreground mb-6 max-w-xl">
                Escolha a área e o nível de carga da operação para receber uma recomendação inicial de componentes.
              </p>

              <div className="mb-6">
                <p className="text-sm font-semibold text-foreground mb-3">1. Qual é sua área?</p>
                <div className="flex flex-wrap gap-3">
                  {(Object.keys(simulatorProfiles) as SimulatorProfile[]).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setProfile(item)}
                      className={`px-4 py-2 rounded-full border transition-colors ${
                        profile === item
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {simulatorProfiles[item].label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-foreground mb-3">2. Como é a carga da sua operação?</p>
                <div className="flex flex-wrap gap-3">
                  {(Object.keys(recommendationLevels) as RecommendationLevel[]).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setLevel(item)}
                      className={`px-4 py-2 rounded-full border transition-colors ${
                        level === item
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {recommendationLevels[item]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-primary/20 bg-background/60 p-6">
              <h4 className="text-xl font-heading font-semibold mb-2">{simulatorProfiles[profile].label}</h4>
              <p className="text-sm text-muted-foreground mb-2">{simulatorProfiles[profile].software}</p>
              <p className="text-sm text-foreground/80 mb-6">{recommendationLevels[level]}</p>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-muted-foreground">CPU</span>
                  <span className="text-foreground font-medium text-right">{recommendation.cpu}</span>
                </div>
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-muted-foreground">GPU</span>
                  <span className="text-foreground font-medium text-right">{recommendation.gpu}</span>
                </div>
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-muted-foreground">RAM</span>
                  <span className="text-foreground font-medium text-right">{recommendation.ram}</span>
                </div>
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-muted-foreground">Armazenamento</span>
                  <span className="text-foreground font-medium text-right">{recommendation.storage}</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-6">{recommendation.note}</p>
              <div className="flex flex-col gap-3">
                <a
                  href={`https://wa.me/5511999999999?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gradient-bg px-6 py-3 rounded-xl text-primary-foreground font-semibold flex items-center justify-center gap-2 shadow-md"
                >
                  <FaWhatsapp size={18} />
                  Falar com consultor sobre esta configuração
                </a>
                <a
                  href="#workstation"
                  className="px-6 py-3 rounded-xl border border-border text-foreground font-semibold flex items-center justify-center gap-2"
                >
                  Entender o processo consultivo
                  <ChevronRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default ConfigurationExamplesSection;
