import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Cpu, HardDrive, MemoryStick, MonitorDot, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_PROFILE_URL } from "@/lib/constants";
import { publicUrl } from "@/lib/publicUrl";
import { LP_BG_DARK, LP_SECTION_Y } from "@/lib/lp-ui";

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

const professions = [
  {
    title: "Designers",
    dor: "Preview e render competem por recurso ao longo do dia.",
    desc: "Adobe Creative Cloud e render simultâneo, estáveis o dia inteiro.",
    spec: "Ryzen 9 · RTX 4070 · 64GB",
    image: "/pcs/prof-designers.png",
    software: ["Photoshop", "After Effects", "Premiere", "Figma"],
  },
  {
    title: "Arquitetos",
    dor: "Viewport instável em projetos BIM mais complexos.",
    desc: "Revit, SketchUp e render em tempo real com previsibilidade.",
    spec: "Ryzen 9 · RTX 4080 · 64GB",
    image: "/pcs/prof-arquitetos.png",
    software: ["Revit", "SketchUp", "V-Ray", "AutoCAD"],
  },
  {
    title: "Engenheiros",
    dor: "Simulações e CAD exigem memória e I/O consistentes.",
    desc: "SolidWorks e simulações pesadas sem gargalo de RAM ou disco.",
    spec: "i9 · 64GB · NVMe",
    image: "/pcs/prof-engenheiros.png",
    software: ["SolidWorks", "ANSYS", "MATLAB", "AutoCAD"],
  },
  {
    title: "Programadores",
    dor: "Containers, builds e IDEs consomem recursos ao mesmo tempo.",
    desc: "Compilação rápida e vários ambientes virtuais em paralelo.",
    spec: "Ryzen 9 · 64GB · 2TB NVMe",
    image: "/pcs/prof-programadores.png",
    software: ["VS Code", "Docker", "IntelliJ", "Kubernetes"],
  },
  {
    title: "Inteligência Artificial",
    dor: "Treino e inferência limitados por GPU e VRAM.",
    desc: "Deep Learning e modelos locais com GPU dimensionada de verdade.",
    spec: "RTX 4090 · 128GB",
    image: "/pcs/prof-ia.png",
    software: ["PyTorch", "TensorFlow", "Jupyter", "CUDA"],
  },
] as const;

const Lightbox = ({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative max-h-[90vh] max-w-5xl w-full"
      onClick={(e) => e.stopPropagation()}
    >
      <img src={src} alt={alt} className="max-h-[85vh] w-full rounded-2xl object-contain" />
      <button
        type="button"
        onClick={onClose}
        className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-black shadow-xl transition hover:scale-110"
        aria-label="Fechar"
      >
        <X className="h-4 w-4" />
      </button>
    </motion.div>
  </motion.div>
);

export function Professions() {
  const [active, setActive] = useState(0);
  const [[page, direction], setPage] = useState([0, 0]);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  const paginate = (newDirection: number) => {
    const nextIndex = (active + newDirection + professions.length) % professions.length;
    setActive(nextIndex);
    setPage([page + newDirection, newDirection]);
  };

  const item = professions[active];

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <section
      id="profissoes"
      className={`relative overflow-x-clip ${LP_BG_DARK} ${LP_SECTION_Y} selection:bg-[#FF5A00] selection:text-white sm:py-10 md:py-14 lg:py-16`}
    >
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#FF5A00]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#FF5A00]/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-page">
        <div className="relative mb-8 overflow-hidden sm:mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full text-center"
          >
            <h2 className="font-heading flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
              <span>Escolha seu perfil: </span>
              <span className="text-[#FF5A00]">mesma excelência</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/45 sm:mt-5 sm:text-base md:text-lg">
              Hardware e ajuste alinhados ao que você roda de fato. Navegue pelos perfis abaixo.
            </p>
          </motion.div>
        </div>

        {/* Slider Container */}
        <div className="relative max-w-7xl mx-auto">
          {/* Navigation Arrows - Desktop */}
          <div className="absolute -left-2 top-1/2 z-20 hidden -translate-y-1/2 lg:block lg:-left-4 xl:-left-8 2xl:-left-12">
            <button
              type="button"
              onClick={() => paginate(-1)}
              className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all hover:bg-[#FF5A00] hover:border-[#FF5A00] hover:scale-110 active:scale-95"
              aria-label="Anterior"
            >
              <ArrowUpRight className="h-7 w-7 -rotate-180" aria-hidden />
            </button>
          </div>
          <div className="absolute -right-2 top-1/2 z-20 hidden -translate-y-1/2 lg:block lg:-right-4 xl:-right-8 2xl:-right-12">
            <button
              type="button"
              onClick={() => paginate(1)}
              className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all hover:bg-[#FF5A00] hover:border-[#FF5A00] hover:scale-110 active:scale-95"
              aria-label="Próximo"
            >
              <ArrowUpRight className="h-7 w-7" aria-hidden />
            </button>
          </div>

          <div className="relative min-h-[420px] md:min-h-[480px] lg:min-h-[520px]">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={active}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="grid items-center gap-8 rounded-2xl border border-white/10 bg-white/[0.02] p-4 shadow-2xl backdrop-blur-sm sm:gap-10 sm:rounded-[2rem] sm:p-8 md:gap-12 md:p-10 lg:grid-cols-2 lg:gap-16 lg:rounded-[3rem] lg:p-12 xl:gap-20 xl:p-16"
              >
                {/* Background Watermark */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none opacity-[0.02] text-[15vw] font-black text-white whitespace-nowrap z-0">
                  {item.title.toUpperCase()}
                </div>

                <div className="relative z-10 mx-auto w-full max-w-lg">
                  <button
                    type="button"
                    aria-label={`Ampliar imagem do perfil ${item.title}`}
                    className="group relative isolate block aspect-[3/4] max-h-[min(78dvh,520px)] w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/10 bg-black/40 shadow-2xl sm:max-h-[min(82dvh,580px)] sm:rounded-[2rem] md:rounded-[2.5rem] lg:max-h-[min(85dvh,640px)]"
                    onClick={() => setLightbox({ src: publicUrl(item.image), alt: item.title })}
                  >
                    <div
                      className="pointer-events-none absolute inset-0 z-0 scale-75 rounded-full bg-[#FF5A00]/10 blur-[100px] transition-colors group-hover:bg-[#FF5A00]/20"
                      aria-hidden
                    />
                    <motion.img
                      layoutId={`img-${item.title}`}
                      src={publicUrl(item.image)}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 z-10 h-full w-full object-cover object-bottom origin-bottom transition duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </button>

                  {/* Setas mobile: dentro da área da imagem */}
                  <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-between px-1 sm:px-3 lg:hidden">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        paginate(-1);
                      }}
                      className="pointer-events-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white shadow-xl backdrop-blur-md transition hover:border-[#FF5A00] hover:bg-[#FF5A00]"
                      aria-label="Perfil anterior"
                    >
                      <ArrowUpRight className="h-6 w-6 -rotate-180" aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        paginate(1);
                      }}
                      className="pointer-events-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white shadow-xl backdrop-blur-md transition hover:border-[#FF5A00] hover:bg-[#FF5A00]"
                      aria-label="Próximo perfil"
                    >
                      <ArrowUpRight className="h-6 w-6" aria-hidden />
                    </button>
                  </div>
                </div>

                <div className="relative z-10 text-center lg:text-left">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <div className="mb-4 flex items-center justify-center lg:justify-start">
                      <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#FF5A00]">
                        Perfil Profissional
                      </span>
                    </div>
                    <h3 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-base font-medium italic leading-snug text-[#FF5A00] sm:mt-4 sm:text-lg md:text-xl">
                      &ldquo;{item.dor}&rdquo;
                    </p>
                    <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/50 sm:mt-5 sm:text-base md:text-lg lg:mx-0">
                      {item.desc}
                    </p>

                    {/* Software List */}
                    <div className="mt-8">
                      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/25 mb-4">
                        Otimizado para
                      </p>
                      <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                        {item.software.map((sw) => (
                          <span key={sw} className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white/40 text-xs font-medium">
                            {sw}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-10">
                      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/25 mb-4">
                        Configuração sugerida
                      </p>
                      <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
                        {item.spec.split(" · ").map((part) => (
                          <div
                            key={part}
                            className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.04] px-4 py-2.5 text-white/75 transition-colors hover:bg-white/[0.08]"
                          >
                            <div className="text-[#FF5A00]">{specIcon(part)}</div>
                            <span className="font-mono text-xs sm:text-sm font-medium">{part}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row sm:justify-start lg:justify-start">
                      <a
                        href={WHATSAPP_PROFILE_URL(item.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#FF5A00] px-6 py-3.5 text-sm font-bold text-white shadow-[0_15px_30px_rgba(255,90,0,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#E65100] hover:shadow-[0_20px_40px_rgba(255,90,0,0.35)] sm:w-auto sm:gap-3 sm:px-8 sm:py-4 sm:text-base md:px-10 md:py-5 md:text-lg"
                      >
                        <FaWhatsapp className="h-5 w-5 sm:h-6 sm:w-6" />
                        Consultar especialista
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-5 sm:w-5" />
                      </a>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Indicators / Tabs */}
          <div className="mt-8 flex snap-x snap-mandatory justify-start gap-3 overflow-x-auto pb-4 sm:mt-12 sm:justify-center sm:gap-4 sm:pb-6 md:mt-14 no-scrollbar">
            {professions.map((p, i) => {
              const isOn = i === active;
              return (
                <button
                  key={p.title}
                  type="button"
                  aria-label={`Ver perfil ${p.title}`}
                  {...(isOn ? { "aria-current": "true" as const } : {})}
                  onClick={() => {
                    const dir = i > active ? 1 : -1;
                    setActive(i);
                    setPage([page + dir, dir]);
                  }}
                  className={`group relative flex min-w-[4.5rem] shrink-0 snap-center flex-col items-center gap-2 transition-all sm:min-w-0 ${isOn ? "opacity-100" : "opacity-35 hover:opacity-70"}`}
                >
                  <div
                    className={`h-1.5 rounded-full transition-all duration-500 sm:h-2 ${isOn ? "w-14 bg-[#FF5A00] sm:w-20 md:w-24" : "w-10 bg-white/20 sm:w-16"}`}
                  />
                  <span className="max-w-[5.5rem] text-center text-[9px] font-bold uppercase leading-tight tracking-wider text-white sm:max-w-none sm:text-[10px] sm:tracking-[0.15em] md:text-[11px]">
                    {p.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {lightbox ? (
          <Lightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />
        ) : null}
      </AnimatePresence>
    </section>
  );
}

export default Professions;
