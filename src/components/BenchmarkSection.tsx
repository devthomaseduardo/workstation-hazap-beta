import { WHATSAPP_BENCHMARK_URL } from "@/lib/constants";
import { LP_BG_DARK, LP_SECTION_Y } from "@/lib/lp-ui";
import { useState, type ComponentType } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import {
  BrainCircuit,
  Building2,
  Clapperboard,
  ArrowUpRight,
  CheckCircle2,
  TrendingUp,
  Zap,
  Gauge,
  Cpu,
  MonitorDot,
  MemoryStick,
  HardDrive,
} from "lucide-react";

const SPEC_ROW_LABELS = ["Processador", "GPU", "Memória", "Armazenamento"] as const;

type Metric = {
  label: string;
  baseline: string;
  recommended: string;
  gain: string;
  icon: ComponentType<{ className?: string }>;
};

const benchmarkScenarios = [
  {
    id: "01",
    label: "3D, motion e vídeo",
    short: "Blender · Adobe · timeline",
    icon: Clapperboard,
    category: "Criação",
    headline: "Render, timeline e multitarefa sem disputar o mesmo hardware",
    image:
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=1000&auto=format&fit=crop",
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
        gain: "+140%",
        icon: Zap,
      },
      {
        label: "Viewport + timeline",
        baseline: "Quedas perceptíveis sob carga",
        recommended: "Fluxo estável; ~70% menos travadas",
        gain: "Fluidez",
        icon: Gauge,
      },
    ] satisfies Metric[],
  },
  {
    id: "02",
    label: "IA e Data Science",
    short: "PyTorch · CUDA · Big Data",
    icon: BrainCircuit,
    category: "Inteligência",
    headline: "Treinamento local e inferência com latência mínima",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop",
    summary:
      "Ideal para cientistas de dados que precisam de VRAM massiva e núcleos CUDA para prototipagem rápida de LLMs e Visão Computacional.",
    reference: "Modelos de 7B a 13B parâmetros, datasets de milhões de linhas.",
    baselineSpecs: ["Ryzen 7 / i7", "RTX 3060 12GB", "32GB", "1TB NVMe"],
    recommendedSpecs: ["Threadripper / i9", "RTX 4090 24GB", "128GB", "4TB NVMe"],
    metrics: [
      {
        label: "Treinamento (Epoch)",
        baseline: "Horas de espera e risco de OOM",
        recommended: "Processamento em frações do tempo",
        gain: "3,5×",
        icon: BrainCircuit,
      },
      {
        label: "Inferência local",
        baseline: "Tokens/s limitados pela VRAM",
        recommended: "Resposta instantânea em tempo real",
        gain: "Ultra",
        icon: Zap,
      },
    ] satisfies Metric[],
  },
  {
    id: "03",
    label: "Arquitetura e BIM",
    short: "Revit · Lumion · Enscape",
    icon: Building2,
    category: "Engenharia",
    headline: "Projetos complexos sem o 'lag' de navegação",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop",
    summary:
      "Foco em single-core alto para modelagem e GPU robusta para renderização em tempo real de grandes maquetes eletrônicas.",
    reference: "Projetos BIM nível LOD 400, renders 4K ultra-realistas.",
    baselineSpecs: ["Ryzen 5 / i5", "RTX 3050", "16GB", "512GB SSD"],
    recommendedSpecs: ["Ryzen 7 / i7 High", "RTX 4070 Ti", "32GB+", "2TB NVMe"],
    metrics: [
      {
        label: "Navegação 3D",
        baseline: "Stuttering em modelos pesados",
        recommended: "60 FPS constantes em Ultra",
        gain: "Smooth",
        icon: TrendingUp,
      },
      {
        label: "Render final",
        baseline: "Minutos preciosos por frame",
        recommended: "Segundos para entrega final",
        gain: "-85%",
        icon: Zap,
      },
    ] satisfies Metric[],
  },
];

const specIcon = (part: string) => {
  const p = part.toLowerCase();
  if (p.includes("rtx") || p.includes("gpu") || p.includes("quadro"))
    return <MonitorDot className="h-4 w-4 shrink-0" aria-hidden />;
  if ((p.includes("gb") || p.includes("tb")) && !p.includes("nvme") && !p.includes("ssd"))
    return <MemoryStick className="h-4 w-4 shrink-0" aria-hidden />;
  if (p.includes("nvme") || p.includes("ssd") || p.includes("tb"))
    return <HardDrive className="h-4 w-4 shrink-0" aria-hidden />;
  return <Cpu className="h-4 w-4 shrink-0" aria-hidden />;
};

export function Benchmarks() {
  const [activeId, setActiveId] = useState(benchmarkScenarios[0].id);
  const activeScenario = benchmarkScenarios.find((s) => s.id === activeId)!;

  return (
    <section
      id="benchmarks"
      className={`relative overflow-x-clip selection:bg-[#FF5A00]/30 ${LP_BG_DARK} ${LP_SECTION_Y} sm:py-12 md:py-16 lg:py-20 xl:py-24`}
    >
      <div className="pointer-events-none absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeScenario.image}
            src={activeScenario.image}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.08 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
      </div>

      <div
        className="pointer-events-none absolute left-1/4 top-0 z-0 h-[min(50vw,500px)] w-[min(50vw,500px)] -translate-x-1/2 rounded-full bg-[#FF5A00]/10 blur-[100px] sm:blur-[120px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 z-0 h-[min(45vw,420px)] w-[min(45vw,420px)] translate-x-1/4 rounded-full bg-[#FF5A00]/5 blur-[80px] sm:blur-[120px]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-page">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 flex flex-col gap-3 sm:mb-10 md:mb-14 lg:mb-16"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#FF5A00] sm:text-xs sm:tracking-[0.2em]">
            Performance comparada
          </span>
          <h2 className="font-heading max-w-4xl text-2xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
            <span className="block sm:inline">Benchmarks </span>
            <span className="gradient-text">de fluxo real</span>
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base lg:text-lg">
            Não medimos apenas números sintéticos. Testamos o comportamento do hardware sob carga real de
            produção, onde cada segundo economizado é lucro direto.
          </p>
        </motion.div>

        <div
          className="-mx-1 mb-8 flex snap-x snap-mandatory flex-nowrap gap-2 overflow-x-auto pb-4 sm:gap-3 sm:pb-6 md:mb-10 md:gap-4 md:pb-8 no-scrollbar"
          aria-label="Cenários de benchmark"
        >
          {benchmarkScenarios.map((scenario) => {
            const active = activeId === scenario.id;
            const Icon = scenario.icon;
            return (
              <button
                key={scenario.id}
                type="button"
                {...(active ? { "aria-current": "true" as const } : {})}
                onClick={() => setActiveId(scenario.id)}
                className={`group relative flex min-w-[min(85vw,280px)] shrink-0 snap-start items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left transition-all duration-300 sm:min-w-0 sm:gap-3 sm:rounded-none sm:border-0 sm:px-4 sm:py-3 md:gap-4 md:px-5 md:py-4 ${
                  active
                    ? "border-[#FF5A00]/40 bg-white/[0.06] text-white sm:border-transparent sm:bg-transparent"
                    : "border-white/5 bg-transparent text-zinc-500 hover:border-white/10 hover:bg-white/[0.02] hover:text-zinc-300 sm:border-transparent sm:hover:bg-transparent"
                }`}
              >
                <div
                  className={`rounded-lg p-1.5 transition-colors duration-300 sm:p-2 ${
                    active
                      ? "bg-[#FF5A00] text-white"
                      : "bg-zinc-900 text-zinc-600 group-hover:bg-zinc-800 group-hover:text-zinc-400"
                  }`}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
                </div>
                <div className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
                  <span className="text-[10px] font-medium tabular-nums text-zinc-500 sm:text-xs">
                    {scenario.id}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-tight text-inherit sm:text-sm">
                    {scenario.label}
                  </span>
                  <span className="hidden text-[10px] text-zinc-500 sm:line-clamp-1 sm:text-xs md:block">
                    {scenario.short}
                  </span>
                </div>
                {active ? (
                  <motion.div
                    layoutId="benchmarkActiveTab"
                    className="absolute bottom-0 left-0 right-0 hidden h-0.5 bg-[#FF5A00] sm:block"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12"
          >
            <div className="space-y-8 lg:col-span-5 lg:space-y-10">
              <div className="relative">
                <span className="pointer-events-none absolute -left-2 -top-6 hidden select-none text-[6rem] font-black leading-none text-white/[0.03] sm:text-[8rem] md:block lg:-left-4 lg:-top-10 lg:text-[10rem]">
                  {activeScenario.id}
                </span>

                <div className="relative space-y-4 sm:space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#FF5A00]/20 bg-[#FF5A00]/10 px-3 py-1">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5A00] opacity-40" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FF5A00]" />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF5A00]">
                      {activeScenario.category}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl md:text-3xl lg:text-4xl">
                    {activeScenario.headline}
                  </h3>

                  <p className="text-sm leading-relaxed text-zinc-400 sm:text-base lg:text-lg">
                    {activeScenario.summary}
                  </p>

                  <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 sm:p-5">
                    <span className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      Cenário de referência
                    </span>
                    <p className="text-sm italic leading-relaxed text-zinc-300 sm:text-base">
                      &ldquo;{activeScenario.reference}&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 xs:grid-cols-2 sm:gap-4">
                {activeScenario.metrics.map((metric, idx) => {
                  const MetIcon = metric.icon;
                  return (
                    <div
                      key={`${metric.label}-${idx}`}
                      className="group rounded-2xl border border-zinc-800/50 bg-zinc-900/30 p-4 transition-colors hover:border-[#FF5A00]/30 sm:p-5 md:p-6"
                    >
                      <div className="mb-3 flex items-start justify-between gap-2">
                        <div className="rounded-lg bg-zinc-800 p-2 text-zinc-400 transition-colors group-hover:text-[#FF5A00]">
                          <MetIcon className="h-4 w-4" aria-hidden />
                        </div>
                        <span className="shrink-0 text-lg font-black leading-none text-[#FF5A00] sm:text-xl md:text-2xl">
                          {metric.gain}
                        </span>
                      </div>
                      <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-white">
                        {metric.label}
                      </span>
                      <p className="text-xs leading-relaxed text-zinc-500 sm:text-sm">{metric.recommended}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 backdrop-blur-sm sm:rounded-3xl">
                {/* Mobile: cartões empilhados */}
                <div className="divide-y divide-zinc-800 lg:hidden">
                  {SPEC_ROW_LABELS.map((label, idx) => (
                    <div key={label} className="space-y-3 p-4 sm:p-5">
                      <div className="flex items-center gap-2">
                        <div className="text-zinc-500">{specIcon(activeScenario.recommendedSpecs[idx])}</div>
                        <span className="text-xs font-bold uppercase tracking-wide text-zinc-400">{label}</span>
                      </div>
                      <div>
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                          Comum no mercado
                        </p>
                        <p className="text-sm text-zinc-600 line-through decoration-zinc-700">
                          {activeScenario.baselineSpecs[idx]}
                        </p>
                      </div>
                      <div>
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#FF5A00]">
                          Hazap performance
                        </p>
                        <p className="flex items-center gap-2 text-sm font-bold text-white">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#FF5A00]" aria-hidden />
                          {activeScenario.recommendedSpecs[idx]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop: tabela */}
                <div className="hidden lg:block">
                  <div className="grid grid-cols-3 border-b border-zinc-800">
                    <div className="border-r border-zinc-800 p-4 xl:p-6">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                        Componente
                      </span>
                    </div>
                    <div className="border-r border-zinc-800 bg-zinc-950/50 p-4 xl:p-6">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                        Comum no mercado
                      </span>
                    </div>
                    <div className="bg-[#FF5A00]/5 p-4 xl:p-6">
                      <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#FF5A00]">
                        Hazap performance
                      </span>
                    </div>
                  </div>

                  {SPEC_ROW_LABELS.map((label, idx) => (
                    <div
                      key={label}
                      className="grid grid-cols-3 border-b border-zinc-800 last:border-0 group"
                    >
                      <div className="flex items-center gap-3 border-r border-zinc-800 p-4 xl:p-6">
                        <div className="text-zinc-600 transition-colors group-hover:text-zinc-400">
                          {specIcon(activeScenario.recommendedSpecs[idx])}
                        </div>
                        <span className="text-xs font-bold uppercase text-zinc-400">{label}</span>
                      </div>
                      <div className="border-r border-zinc-800 bg-zinc-950/30 p-4 xl:p-6">
                        <span className="text-sm text-zinc-600 line-through decoration-zinc-800">
                          {activeScenario.baselineSpecs[idx]}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 bg-[#FF5A00]/5 p-4 xl:p-6">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#FF5A00]" aria-hidden />
                        <span className="text-sm font-bold text-white">
                          {activeScenario.recommendedSpecs[idx]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col items-stretch gap-4 bg-gradient-to-br from-zinc-900 to-zinc-950 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6 xl:p-8">
                  <div className="text-center sm:text-left">
                    <h4 className="font-heading text-lg font-bold text-white sm:text-xl">
                      Pronto para o próximo nível?
                    </h4>
                    <p className="mt-1 text-xs text-zinc-500 sm:text-sm">
                      Configurações customizadas para o seu workflow.
                    </p>
                  </div>
                  <a
                    href={WHATSAPP_BENCHMARK_URL(activeScenario.label)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#FF5A00] px-6 py-3.5 text-xs font-bold text-white transition-all hover:bg-[#FF7A33] hover:shadow-[0_0_28px_rgba(255,90,0,0.28)] sm:w-auto sm:gap-3 sm:px-8 sm:text-sm"
                  >
                    <FaWhatsapp size={18} className="sm:h-5 sm:w-5" aria-hidden />
                    <span>Consultar especialista</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default Benchmarks;
