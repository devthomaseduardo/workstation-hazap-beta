import { Fragment, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { BrainCircuit, Building2, Clapperboard } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
const pcWhite = "/pcs/benchmark-pc-white.png";
const pcRed = "/pcs/benchmark-pc-red.png";
const heroPc = "/pcs/benchmark-pc-hero.png";

const SPEC_ROW_LABELS = ["Processador", "GPU", "Memória", "Armazenamento"] as const;

const benchmarkScenarios = [
  {
    id: "criacao",
    label: "3D, motion e vídeo",
    short: "Blender · Adobe · timeline",
    icon: Clapperboard,
    category: "Criação",
    headline: "Render, timeline e multitarefa sem disputar o mesmo hardware",
    image: pcWhite,
    summary:
      "Fluxo típico de estúdio: Blender, After Effects, Premiere e assets pesados no mesmo dia, com folga para preview e export.",
    reference: "Cenas 3D médias/grandes, timeline 4K e export com GPU ativa.",
    baselineSpecs: ["Ryzen 7 / i7", "RTX 3060", "32GB", "1TB NVMe"],
    recommendedSpecs: ["Ryzen 9 / i9", "RTX 4070 a 4080", "64GB", "2TB NVMe"],
    metrics: [
      {
        label: "Render de revisão",
        baseline: "Filas longas e gargalos frequentes",
        recommended: "1,8× a 2,4× mais rápido",
        gain: "+80% a +140%",
      },
      {
        label: "Viewport + timeline com vários assets",
        baseline: "Quedas perceptíveis sob carga",
        recommended: "Fluxo estável; ~40 a 70% menos travadas",
        gain: "Mais fluidez",
      },
    ],
  },
  {
    id: "bim-cad",
    label: "BIM & CAD pesado",
    short: "Revit · SolidWorks · V-Ray",
    icon: Building2,
    category: "Projeto técnico",
    headline: "Modelos grandes, viewport fluida e rebuild menos custoso",
    image: pcRed,
    summary:
      "Para quem navega em BIM denso, montagens complexas e precisa de render de revisão sem travar a operação.",
    reference: "Modelos grandes, bibliotecas carregadas e revisões contínuas.",
    baselineSpecs: ["i7 / Ryzen 7", "RTX 3060 a 4060", "32GB", "1TB NVMe"],
    recommendedSpecs: ["i9 / Ryzen 9", "RTX 4070S a 4080", "64GB", "2TB NVMe"],
    metrics: [
      {
        label: "Abertura, vínculos e rebuild",
        baseline: "Esperas altas em arquivos grandes",
        recommended: "1,5× a 2,2× mais rápido",
        gain: "+50% a +120%",
      },
      {
        label: "Viewport e render de revisão",
        baseline: "Iteração lenta entre ajustes",
        recommended: "2× a 3× mais rápido no render típico",
        gain: "Ganho forte",
      },
    ],
  },
  {
    id: "dev-ia",
    label: "Dev & IA local",
    short: "Docker · builds · PyTorch",
    icon: BrainCircuit,
    category: "Engenharia de software",
    headline: "Builds, containers, IDE e GPU com folga para inferência",
    image: heroPc,
    summary:
      "Projetos com compile pesado, ambientes paralelos e validação de modelos na máquina, sem RAM e VRAM no limite o tempo todo.",
    reference: "Containers, banco local, emulador e/ou treino e inferência moderados.",
    baselineSpecs: ["Ryzen 7 / i7", "RTX 4060 Ti 16GB", "32GB", "1TB NVMe"],
    recommendedSpecs: ["Ryzen 9 / i9", "RTX 4070 a 4090", "64 a 128 GB", "2TB+ NVMe"],
    metrics: [
      {
        label: "Build, indexação e multitarefa",
        baseline: "Ciclos longos de feedback",
        recommended: "1,7× a 2,3× mais rápido",
        gain: "+70% a +130%",
      },
      {
        label: "Inferência e VRAM",
        baseline: "Throughput limitado; pouca margem de lote",
        recommended: "Até ~2,7× mais throughput típico",
        gain: "+80% a +170%",
      },
    ],
  },
] as const;

type BenchmarkScenario = (typeof benchmarkScenarios)[number];
type BenchmarkScenarioId = BenchmarkScenario["id"];

const BenchmarkSection = () => {
  const [selectedId, setSelectedId] = useState<BenchmarkScenarioId>("bim-cad");

  const scenario =
    benchmarkScenarios.find((item) => item.id === selectedId) ?? benchmarkScenarios[0];

  const whatsappMessage = encodeURIComponent(
    `Olá! Quero validar um benchmark para ${scenario.label} e entender a configuração recomendada pela Hazap.`
  );
  const whatsappRedirectUrl = `/#/whatsapp?msg=${whatsappMessage}`;

  return (
    <SectionWrapper number="05" id="benchmarks" className="bg-[#000000] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 max-w-3xl sm:mb-12"
        >
          <h2 className="font-heading text-3xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
            Antes e depois do{" "}
            <span className="gradient-text">dimensionamento</span>.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Comparativo de referência: ganhos variam com projeto e versão de software; na consultoria calibramos para o seu ambiente.
          </p>
        </motion.div>

        <div className="flex flex-col gap-5 pb-8 sm:flex-row sm:flex-wrap sm:gap-8" role="tablist" aria-label="Cenários">
          {benchmarkScenarios.map((item) => {
            const isActive = item.id === selectedId;
            const ScenarioIcon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                onClick={() => setSelectedId(item.id)}
                className={`text-left transition-colors ${
                  isActive ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <span className="inline-flex items-center gap-2 font-heading text-lg font-semibold sm:text-xl">
                  <ScenarioIcon className="h-4 w-4 text-primary" aria-hidden />
                  {item.label}
                </span>
                <span className="mt-1 block text-sm text-zinc-500">{item.short}</span>
                {isActive && <span className="mt-2 block h-0.5 w-10 rounded-full bg-primary" aria-hidden />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative left-1/2 mt-8 w-screen max-w-none -translate-x-1/2">
        <AnimatePresence mode="wait">
          <motion.article
            key={scenario.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            aria-labelledby={`benchmark-title-${scenario.id}`}
            className="relative min-h-[min(680px,88vh)] w-full"
          >
            <img
              src={scenario.image}
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full object-contain object-center p-8 [mix-blend-mode:screen]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-[#000000]" style={{ zIndex: -1 }} aria-hidden />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/85 to-[#000000]/50" aria-hidden />
            <div className="absolute inset-0 bg-gradient-to-r from-[#000000]/80 via-transparent to-transparent lg:from-[#000000]/70" aria-hidden />

            <div className="relative z-10 mx-auto flex min-h-[inherit] max-w-5xl flex-col gap-10 px-6 py-14 sm:px-10 sm:py-18 lg:gap-14 lg:py-24">
              <header className="max-w-2xl space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">{scenario.category}</p>
                <h3
                  id={`benchmark-title-${scenario.id}`}
                  className="font-heading text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl"
                >
                  {scenario.headline}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400">{scenario.reference}</p>
                <p className="text-base leading-relaxed text-zinc-300">{scenario.summary}</p>
              </header>

              <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                <div>
                  <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">Setup</p>
                  <div className="grid grid-cols-[auto_1fr_1fr] gap-x-4 gap-y-0 text-sm">
                    <div />
                    <div className="pb-2 text-xs font-medium text-zinc-500">Comum</div>
                    <div className="pb-2 text-xs font-medium text-primary">Hazap</div>
                    {scenario.baselineSpecs.map((b, i) => (
                      <Fragment key={SPEC_ROW_LABELS[i] ?? i}>
                        <div className="py-3 text-xs text-zinc-500">{SPEC_ROW_LABELS[i]}</div>
                        <div className="py-3 text-zinc-300">{b}</div>
                        <div className="py-3 font-medium text-white">{scenario.recommendedSpecs[i]}</div>
                      </Fragment>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">Ganho esperado</p>
                  <ul className="space-y-10">
                    {scenario.metrics.map((metric) => (
                      <li key={metric.label}>
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                          <p className="max-w-xs font-heading text-base font-semibold text-white">{metric.label}</p>
                          <p className="font-mono text-2xl font-bold text-primary sm:text-3xl">{metric.gain}</p>
                        </div>
                        <p className="mt-2 text-sm text-zinc-500">Hoje: {metric.baseline}</p>
                        <p className="mt-1 text-sm text-zinc-200">Dimensionado: {metric.recommended}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6">
                <motion.a
                  href={whatsappRedirectUrl}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex w-full min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-primary px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary/25 transition-shadow hover:shadow-primary/45 sm:w-auto"
                >
                  <FaWhatsapp size={18} aria-hidden />
                  Validar meu cenário
                </motion.a>
                <p className="mt-4 max-w-xl text-xs leading-relaxed text-zinc-500">
                  Ganhos variam com versão do software, cena, plugins e método de teste.
                </p>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
};

export default BenchmarkSection;
