import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronRight, MessageCircle } from "lucide-react";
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

const simulatorProfiles = {
  designers: {
    label: "Designers",
    software: "Adobe CC, DaVinci, Blender",
    budgets: {
      "até 12 mil": {
        cpu: "Ryzen 7",
        gpu: "RTX 4060 Ti",
        ram: "32GB",
        storage: "1TB NVMe",
        note: "Ideal para edição 4K, motion e render moderado.",
      },
      "12 a 20 mil": {
        cpu: "Ryzen 9",
        gpu: "RTX 4070",
        ram: "64GB",
        storage: "2TB NVMe",
        note: "Recomendado para multitarefa criativa intensa e projetos maiores.",
      },
      "20 mil +": {
        cpu: "Intel i9 ou Ryzen 9",
        gpu: "RTX 4080",
        ram: "64GB/128GB",
        storage: "2TB NVMe + SSD adicional",
        note: "Para estúdios com render frequente e arquivos pesados.",
      },
    },
  },
  arquitetos: {
    label: "Arquitetos",
    software: "Revit, SketchUp, Enscape, V-Ray",
    budgets: {
      "até 12 mil": {
        cpu: "Intel i7",
        gpu: "RTX 4060",
        ram: "32GB",
        storage: "1TB NVMe",
        note: "Boa base para BIM e render mais leve.",
      },
      "12 a 20 mil": {
        cpu: "Intel i9",
        gpu: "RTX 4070 Super",
        ram: "64GB",
        storage: "2TB NVMe",
        note: "Equilíbrio forte para projeto, viewport e render.",
      },
      "20 mil +": {
        cpu: "Intel i9",
        gpu: "RTX 4080",
        ram: "64GB/128GB",
        storage: "2TB NVMe + SSD",
        note: "Para escritórios com cenas pesadas e alta demanda de revisão.",
      },
    },
  },
  programadores: {
    label: "Programadores",
    software: "Docker, VMs, Android Studio, bancos locais",
    budgets: {
      "até 12 mil": {
        cpu: "Ryzen 7",
        gpu: "GPU dedicada de entrada",
        ram: "32GB",
        storage: "1TB NVMe",
        note: "Boa base para containers, IDEs e multitarefa.",
      },
      "12 a 20 mil": {
        cpu: "Ryzen 9",
        gpu: "RTX 4060/4070",
        ram: "64GB",
        storage: "2TB NVMe",
        note: "Para squads com builds pesadas, virtualização e mobile.",
      },
      "20 mil +": {
        cpu: "Ryzen 9 topo de linha",
        gpu: "RTX 4070/4080",
        ram: "128GB",
        storage: "2TB NVMe + SSD",
        note: "Para ambientes paralelos e uso intensivo de VMs.",
      },
    },
  },
  ia: {
    label: "IA e Machine Learning",
    software: "PyTorch, inferência local, fine-tuning",
    budgets: {
      "até 12 mil": {
        cpu: "Ryzen 7",
        gpu: "RTX 4060 Ti 16GB",
        ram: "32GB",
        storage: "1TB NVMe",
        note: "Entrada sólida para protótipo local com GPU.",
      },
      "12 a 20 mil": {
        cpu: "Ryzen 9",
        gpu: "RTX 4070 Ti Super",
        ram: "64GB",
        storage: "2TB NVMe",
        note: "Boa base para datasets maiores e treino moderado.",
      },
      "20 mil +": {
        cpu: "Ryzen 9 7950X",
        gpu: "RTX 4090",
        ram: "128GB",
        storage: "2TB NVMe + 4TB SSD",
        note: "Para treino local pesado, lotes grandes e uso contínuo de GPU.",
      },
    },
  },
} as const;

type SimulatorProfile = keyof typeof simulatorProfiles;
type BudgetLabel = keyof (typeof simulatorProfiles)["designers"]["budgets"];

const ConfigurationExamplesSection = () => {
  const [profile, setProfile] = useState<SimulatorProfile>("designers");
  const [budget, setBudget] = useState<BudgetLabel>("12 a 20 mil");

  const recommendation = simulatorProfiles[profile].budgets[budget];

  const whatsappMessage = encodeURIComponent(
    `Olá! Quero simular uma workstation Hazap para ${simulatorProfiles[profile].label} na faixa de ${budget}.`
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
            Configurações reais para quem trabalha com <span className="gradient-text">projeto pesado</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Antes de falar com um vendedor, veja exemplos de builds usadas nesse tipo de operação e simule a faixa ideal para o seu cenário.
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
              className="rounded-2xl border border-border bg-card p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                Exemplo de configuração
              </p>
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
          id="simulador"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[2rem] border border-border bg-card p-8 lg:p-10"
        >
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                Simulador rápido
              </p>
              <h3 className="text-2xl sm:text-3xl font-heading font-semibold mb-4">
                Descubra a faixa de workstation mais coerente para o seu uso
              </h3>
              <p className="text-muted-foreground mb-6 max-w-xl">
                Escolha sua área e orçamento para ver uma recomendação inicial. Isso não substitui a consultoria, mas acelera a decisão.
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
                <p className="text-sm font-semibold text-foreground mb-3">2. Qual é a faixa de investimento?</p>
                <div className="flex flex-wrap gap-3">
                  {(Object.keys(simulatorProfiles[profile].budgets) as BudgetLabel[]).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setBudget(item)}
                      className={`px-4 py-2 rounded-full border transition-colors ${
                        budget === item
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-primary/20 bg-background/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                Recomendação inicial
              </p>
              <h4 className="text-xl font-heading font-semibold mb-2">{simulatorProfiles[profile].label}</h4>
              <p className="text-sm text-muted-foreground mb-6">{simulatorProfiles[profile].software}</p>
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
                  className="gradient-bg px-6 py-3 rounded-xl text-primary-foreground font-semibold flex items-center justify-center gap-2"
                >
                  <MessageCircle size={18} />
                  Simular no WhatsApp
                </a>
                <a
                  href="#workstation"
                  className="px-6 py-3 rounded-xl border border-border text-foreground font-semibold flex items-center justify-center gap-2"
                >
                  Entender como montamos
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
