import { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Cpu, MonitorDot, MemoryStick, HardDrive, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_PROFILE_URL } from "@/lib/constants";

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
    hover: "Fluxos criativos exigem estabilidade contínua.",
    desc: "Otimização para Adobe Creative Cloud e fluxos de renderização simultâneos.",
    spec: "Ryzen 9 · RTX 4070 · 64GB",
    image: "/pcs/pc-branco-hexagonal.png",
  },
  {
    title: "Arquitetos",
    dor: "Viewport instável em projetos BIM mais complexos.",
    hover: "Projetos maiores exigem previsibilidade no desempenho.",
    desc: "Performance dedicada para Revit, SketchUp e renderização em tempo real.",
    spec: "Ryzen 9 · RTX 4080 · 64GB",
    image: "/pcs/pc-laranja-hazap.png",
  },
  {
    title: "Engenheiros",
    dor: "Simulações e CAD exigem memória e I/O consistentes.",
    hover: "Ambientes técnicos não toleram gargalos.",
    desc: "Estabilidade para SolidWorks e cálculos estruturais de alta complexidade.",
    spec: "i9 · 64GB · NVMe",
    image: "/pcs/benchmark-pc-white.png",
  },
  {
    title: "Programadores",
    dor: "Containers, builds e IDEs consomem recursos simultaneamente.",
    hover: "Ambientes de desenvolvimento exigem fluidez constante.",
    desc: "Agilidade em compilação e múltiplos ambientes virtualizados.",
    spec: "Ryzen 9 · 64GB · 2TB NVMe",
    image: "/pcs/pc-preto-hazap.png",
  },
  {
    title: "Inteligência Artificial",
    dor: "Treinos e inferência limitados por GPU e VRAM.",
    hover: "Workloads de IA exigem capacidade real, não teórica.",
    desc: "Poder de processamento paralelo para Deep Learning e modelos locais.",
    spec: "RTX 4090 · 128GB",
    image: "/pcs/benchmark-pc-hero.png",
  },
];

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
        onClick={onClose}
        className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-black shadow-xl transition hover:scale-110"
        aria-label="Fechar"
      >
        <X className="h-4 w-4" />
      </button>
    </motion.div>
  </motion.div>
);

interface ProfessionSlideProps {
  item: (typeof professions)[number];
  index: number;
  onZoom: (src: string, alt: string) => void;
}

const ProfessionSlide = ({ item, index, onZoom }: ProfessionSlideProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden py-20 lg:py-0"
    >
      <motion.div
        style={{ y, opacity }}
        className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
      >
        <span className="whitespace-nowrap text-[20vw] font-black uppercase tracking-tighter text-white/[0.02]">
          {item.title}
        </span>
      </motion.div>

      <div className="container relative z-10 mx-auto px-6 lg:px-12">
        <div className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-24 ${index % 2 !== 0 ? "lg:direction-rtl" : ""}`}>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className={`relative flex aspect-square items-center justify-center lg:aspect-auto lg:h-[70vh] ${index % 2 !== 0 ? "lg:order-last" : ""}`}
            onClick={() => onZoom(item.image, item.title)}
          >
            <div className="absolute inset-0 scale-75 rounded-full bg-primary/10 blur-[120px]" />
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="relative z-10 h-full w-full cursor-zoom-in object-contain drop-shadow-[0_0_50px_rgba(255,90,0,0.2)] transition-transform duration-700 hover:scale-[1.03]"
            />
          </motion.div>

          <div className={`flex flex-col ${index % 2 !== 0 ? "lg:items-end lg:text-right" : ""}`}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="mb-6 inline-block rounded-full border border-primary/30 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary">
                Solução Especializada
              </span>

              <h3 className="mb-6 text-4xl font-black leading-none tracking-tighter text-white sm:text-5xl lg:text-6xl">
                {item.title}
              </h3>

              <div className="relative mb-8 h-16 overflow-hidden lg:h-20">
                <motion.p
                  className="text-xl font-medium leading-tight text-white/50 lg:text-3xl"
                  initial={{ y: 0 }}
                  whileHover={{ y: -40 }}
                  transition={{ duration: 0.4 }}
                >
                  {item.dor}
                </motion.p>
                <motion.p
                  className="absolute top-full text-xl font-medium italic leading-tight text-primary lg:text-3xl"
                  initial={{ y: 0 }}
                  whileHover={{ y: -80 }}
                  transition={{ duration: 0.4 }}
                >
                  {item.hover}
                </motion.p>
              </div>

              <p className="mb-12 max-w-lg text-lg font-light leading-relaxed text-white/40">
                {item.desc}
              </p>

              <div className={`flex flex-col gap-8 ${index % 2 !== 0 ? "lg:items-end" : ""}`}>
                <div className="space-y-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20">
                    Configuração Recomendada
                  </p>
                  <div className={`flex flex-wrap gap-3 ${index % 2 !== 0 ? "lg:justify-end" : ""}`}>
                    {item.spec.split(" · ").map((part) => (
                      <div
                        key={part}
                        className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-2 text-white/60 transition-all duration-300 hover:border-primary/40 hover:text-white"
                      >
                        {specIcon(part)}
                        <span className="font-mono text-xs font-medium tracking-tight">{part}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={WHATSAPP_PROFILE_URL(item.title)}
                  className="group relative inline-flex w-auto min-h-[52px] items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-white px-10 py-4 text-sm font-black text-black transition-all duration-500 hover:scale-105 hover:bg-primary hover:text-white active:scale-95"
                >
                  <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden />
                  Falar com Especialista
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </div>
  );
};

const ProfessionsSection = () => {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section id="profissoes" className="bg-black selection:bg-primary selection:text-white">
      <div className="relative overflow-hidden pb-20 pt-32">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl"
          >
            <h2 className="mb-8 text-4xl font-black leading-tight tracking-tighter text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              DESEMPENHO <br />
              <span className="gradient-text">SEM LIMITES.</span>
            </h2>
            <p className="max-w-2xl text-base font-light leading-relaxed text-white/40 sm:text-lg lg:text-xl">
              Não vendemos apenas hardware. Entregamos a ferramenta definitiva para quem não aceita menos que a perfeição técnica.
            </p>
          </motion.div>
        </div>
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-primary/5 to-transparent" />
      </div>

      <div className="relative">
        {professions.map((item, i) => (
          <ProfessionSlide
            key={item.title}
            item={item}
            index={i}
            onZoom={(src, alt) => setLightbox({ src, alt })}
          />
        ))}
      </div>

      <div className="flex flex-col items-center justify-center px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h4 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Sua profissão exige o melhor. <br />
            <span className="text-white/40">Nós entregamos.</span>
          </h4>
          <div className="mx-auto h-px w-24 bg-primary" />
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <Lightbox
            src={lightbox.src}
            alt={lightbox.alt}
            onClose={() => setLightbox(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProfessionsSection;
