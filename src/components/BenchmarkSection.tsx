import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, ChevronRight, MessageCircle } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import pcWhite from "@/assets/pc-white.jpg";
import pcRed from "@/assets/pc-red.jpg";
import pcBlue from "@/assets/pc-blue.jpg";
import pcOrange from "@/assets/pc-orange.jpg";
import heroPc from "@/assets/hero-pc.jpg";

const benchmarkScenarios = [
  {
    id: "blender-adobe",
    label: "Blender + Adobe CC",
    category: "3D, motion e vídeo",
    headline: "Quando render, timeline e multitarefa deixam de disputar hardware",
    image: pcWhite,
    summary:
      "Cenário típico de estúdio ou profissional que alterna Blender, After Effects, Premiere e assets pesados no mesmo fluxo.",
    reference:
      "Referência: cenas 3D médias/grandes, timeline 4K e export com GPU ativa.",
    baselineSpecs: ["Ryzen 7 / Core i7", "RTX 3060", "32GB RAM", "1TB NVMe"],
    recommendedSpecs: ["Ryzen 9 / Core i9", "RTX 4070 / 4080", "64GB RAM", "2TB NVMe"],
    metrics: [
      {
        label: "Render de revisão",
        baseline: "Filas longas e gargalos frequentes",
        recommended: "1.8x a 2.4x mais rápido",
        gain: "+80% a +140%",
      },
      {
        label: "Viewport e timeline com múltiplos assets",
        baseline: "Quedas perceptíveis sob carga",
        recommended: "40% a 70% menos engasgos",
        gain: "mais fluidez",
      },
      {
        label: "Export e cache de mídia",
        baseline: "I/O e GPU disputando recurso",
        recommended: "1.6x a 2.1x mais rápido",
        gain: "+60% a +110%",
      },
    ],
  },
  {
    id: "revit-vray",
    label: "Revit + V-Ray",
    category: "BIM e render",
    headline: "Mais fluidez em viewport e menos atraso em revisão de projeto",
    image: pcRed,
    summary:
      "Pensado para escritórios que precisam navegar em modelos grandes, revisar mais rápido e renderizar sem travar a operação.",
    reference:
      "Referência: modelos BIM grandes, bibliotecas carregadas e renders de revisão ao longo do dia.",
    baselineSpecs: ["Core i7", "RTX 3060 / 4060", "32GB RAM", "1TB NVMe"],
    recommendedSpecs: ["Core i9", "RTX 4070 Super / 4080", "64GB RAM", "2TB NVMe"],
    metrics: [
      {
        label: "Abertura de modelo e vínculos",
        baseline: "Espera alta em arquivos grandes",
        recommended: "1.5x a 2.1x mais rápido",
        gain: "+50% a +110%",
      },
      {
        label: "Navegação em viewport",
        baseline: "Travadas nas mudanças de cena",
        recommended: "35% a 60% mais fluida",
        gain: "menos atrito",
      },
      {
        label: "Render de revisão",
        baseline: "Iteração lenta entre ajustes",
        recommended: "2x a 3x mais rápido",
        gain: "ganho forte",
      },
    ],
  },
  {
    id: "solidworks",
    label: "SolidWorks",
    category: "Engenharia e CAD",
    headline: "Montagens grandes com mais estabilidade e rebuild menos custoso",
    image: pcBlue,
    summary:
      "Para times que abrem montagens pesadas, revisam detalhes técnicos e não podem perder tempo em rebuilds longos ou viewport instável.",
    reference:
      "Referência: montagens complexas, múltiplas peças e revisões contínuas no mesmo ambiente.",
    baselineSpecs: ["Core i7 / Ryzen 7", "RTX 3060 / RTX A2000", "32GB RAM", "1TB NVMe"],
    recommendedSpecs: ["Core i9 / Ryzen 9", "RTX 4070 / RTX A4000", "64GB RAM", "2TB NVMe"],
    metrics: [
      {
        label: "Abertura e rebuild de montagem",
        baseline: "Ciclos lentos de revisão",
        recommended: "1.6x a 2.2x mais rápido",
        gain: "+60% a +120%",
      },
      {
        label: "Rotação e manipulação do conjunto",
        baseline: "Oscilação sob carga gráfica",
        recommended: "30% a 55% mais estável",
        gain: "mais controle",
      },
      {
        label: "Exportações e simulações leves",
        baseline: "Fila crescente com multitarefa",
        recommended: "1.5x a 2x mais rápido",
        gain: "+50% a +100%",
      },
    ],
  },
  {
    id: "docker-android",
    label: "Docker + Android Studio",
    category: "Desenvolvimento",
    headline: "Menos tempo esperando build, indexação, emulador e containers",
    image: pcOrange,
    summary:
      "Voltado para quem compila projetos pesados, roda ambientes paralelos e precisa manter IDE, banco local e emulador em pé sem estrangular a máquina.",
    reference:
      "Referência: projetos médios/grandes com containers, banco local, emulador Android e multitarefa intensa.",
    baselineSpecs: ["Ryzen 7 / Core i7", "GPU básica", "32GB RAM", "1TB NVMe"],
    recommendedSpecs: ["Ryzen 9 / Core i9", "RTX 4060 / 4070", "64GB RAM", "2TB NVMe"],
    metrics: [
      {
        label: "Build local e indexação",
        baseline: "Ciclos longos de feedback",
        recommended: "1.7x a 2.3x mais rápido",
        gain: "+70% a +130%",
      },
      {
        label: "Containers e VMs em paralelo",
        baseline: "RAM no limite com frequência",
        recommended: "mais folga operacional",
        gain: "64GB muda o jogo",
      },
      {
        label: "IDE + emulador + banco local",
        baseline: "Queda de resposta sob carga",
        recommended: "40% a 65% menos travamento",
        gain: "mais previsibilidade",
      },
    ],
  },
  {
    id: "pytorch-llm",
    label: "PyTorch + inferência local",
    category: "IA e dados",
    headline: "GPU, VRAM e RAM deixam de ser gargalo para treino moderado e inferência",
    image: heroPc,
    summary:
      "Faz sentido para quem valida modelos localmente, trabalha com lotes maiores e precisa iterar mais sem depender o tempo todo da nuvem.",
    reference:
      "Referência: inferência local, fine-tuning moderado e datasets médios com uso contínuo de GPU.",
    baselineSpecs: ["Ryzen 7", "RTX 4060 Ti 16GB", "32GB RAM", "1TB NVMe"],
    recommendedSpecs: ["Ryzen 9 7950X", "RTX 4090", "128GB RAM", "2TB NVMe + 4TB SSD"],
    metrics: [
      {
        label: "Inferência local",
        baseline: "Throughput limitado por VRAM",
        recommended: "1.8x a 2.7x mais throughput",
        gain: "+80% a +170%",
      },
      {
        label: "Fine-tuning moderado",
        baseline: "Pouca margem para lote e contexto",
        recommended: "2x a 3.5x mais rápido",
        gain: "ganho agressivo",
      },
      {
        label: "Carga de dataset e cache",
        baseline: "Memória vira gargalo cedo",
        recommended: "operação mais estável com 64GB/128GB",
        gain: "menos interrupção",
      },
    ],
  },
] as const;

type BenchmarkScenario = (typeof benchmarkScenarios)[number];
type BenchmarkScenarioId = BenchmarkScenario["id"];

const BenchmarkSection = () => {
  const [selectedId, setSelectedId] = useState<BenchmarkScenarioId>("revit-vray");

  const scenario =
    benchmarkScenarios.find((item) => item.id === selectedId) ?? benchmarkScenarios[0];

  const whatsappMessage = encodeURIComponent(
    `Olá! Quero validar um benchmark para ${scenario.label} e entender a configuração recomendada pela Hazap.`
  );

  return (
    <SectionWrapper number="05" id="benchmarks" className="py-24 bg-surface-2">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm text-foreground mb-5">
            <BarChart3 size={16} className="text-primary" />
            Prova técnica para quem compra com critério
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
            Benchmarks por <span className="gradient-text">software e cenário de uso</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Em vez de promessa genérica, mostramos faixas de ganho por tipo de workload. Use como referência de pré-diagnóstico antes da consultoria.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start">
          <div className="space-y-3">
            {benchmarkScenarios.map((item) => {
              const isActive = item.id === selectedId;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full rounded-2xl border p-5 text-left transition-all ${
                    isActive
                      ? "border-primary/40 bg-card shadow-[0_0_0_1px_hsl(var(--primary)/0.08)]"
                      : "border-border bg-card/60 hover:border-primary/20"
                  }`}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                    {item.category}
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">{item.label}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{item.headline}</p>
                    </div>
                    <ChevronRight
                      size={18}
                      className={`shrink-0 transition-transform ${isActive ? "translate-x-1 text-primary" : "text-muted-foreground"}`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <motion.div
            key={scenario.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="rounded-[2rem] border border-border bg-card p-8 lg:p-10"
          >
            <div className="relative overflow-hidden rounded-[1.5rem] border border-border mb-8">
              <img
                src={scenario.image}
                alt={`Referência visual de workstation para ${scenario.label}`}
                className="h-64 w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute left-5 right-5 bottom-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                    {scenario.category}
                  </p>
                  <p className="text-lg font-heading font-semibold text-foreground">{scenario.label}</p>
                </div>
                <div className="hidden sm:block rounded-xl border border-primary/20 bg-background/70 px-4 py-3 text-sm text-foreground max-w-xs">
                  {scenario.reference}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                  {scenario.category}
                </p>
                <h3 className="text-2xl sm:text-3xl font-heading font-semibold mb-3">
                  {scenario.label}
                </h3>
                <p className="text-muted-foreground max-w-2xl">{scenario.summary}</p>
              </div>
              <div className="sm:hidden rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-sm text-foreground max-w-xs">
                {scenario.reference}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="rounded-2xl border border-border bg-background/50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-3">
                  Setup comum
                </p>
                <div className="space-y-3">
                  {scenario.baselineSpecs.map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-border/60 bg-card/50 px-4 py-3 text-sm text-foreground/85"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                  Hazap recomendada
                </p>
                <div className="space-y-3">
                  {scenario.recommendedSpecs.map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-primary/20 bg-card/80 px-4 py-3 text-sm text-foreground"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              {scenario.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-border bg-background/40 p-5"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-4">
                    <h4 className="font-heading font-semibold text-foreground">{metric.label}</h4>
                    <span className="inline-flex w-fit rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                      {metric.gain}
                    </span>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div className="rounded-xl border border-border/60 bg-card/60 px-4 py-3">
                      <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-2">
                        Em setup comum
                      </p>
                      <p className="text-foreground/85">{metric.baseline}</p>
                    </div>
                    <div className="rounded-xl border border-primary/20 bg-primary/5 px-4 py-3">
                      <p className="text-xs uppercase tracking-[0.16em] text-primary mb-2">
                        Com máquina bem dimensionada
                      </p>
                      <p className="text-foreground">{metric.recommended}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-5">
              <p className="text-sm text-muted-foreground mb-4">
                Estes números são referências comerciais para acelerar a decisão. Benchmark validado depende de versão do software, cena, resolução, plugins, dataset e método de teste.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/5511999999999?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gradient-bg px-6 py-3 rounded-xl text-primary-foreground font-semibold flex items-center justify-center gap-2"
                >
                  <MessageCircle size={18} />
                  Validar meu benchmark
                </a>
                <a
                  href="#simulador"
                  className="px-6 py-3 rounded-xl border border-border text-foreground font-semibold flex items-center justify-center gap-2"
                >
                  Cruza com meu orçamento
                  <ChevronRight size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default BenchmarkSection;
