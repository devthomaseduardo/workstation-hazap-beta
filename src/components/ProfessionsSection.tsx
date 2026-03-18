import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Palette, Building2, Cog, Code, Brain } from "lucide-react";
import pcWhite from "@/assets/pc-white.jpg";
import pcRed from "@/assets/pc-red.jpg";
import pcBlue from "@/assets/pc-blue.jpg";
import pcOrange from "@/assets/pc-orange.jpg";
import heroPC from "@/assets/hero-pc.jpg";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre workstations para ";

const professions = [
  {
    id: "designers",
    icon: Palette,
    title: "Designers",
    shortDesc: "Criação e render sem travamento",
    desc: "Times de criação que precisam manter preview, render e exportação estáveis ao longo do dia.",
    img: pcWhite,
    spec: "Ryzen 9 ou i9 + RTX 4070 + 32GB/64GB",
    softwares: ["Photoshop", "Premiere", "After Effects", "Blender"],
  },
  {
    id: "arquitetos",
    icon: Building2,
    title: "Arquitetos",
    shortDesc: "BIM fluido em projetos grandes",
    desc: "Escritórios que trabalham com BIM, revisões e render sem perder fluidez nas entregas.",
    img: pcRed,
    spec: "Ryzen 9 ou i9 + RTX 4070/4080 + 64GB",
    softwares: ["Revit", "SketchUp", "V-Ray", "Enscape"],
  },
  {
    id: "engenheiros",
    icon: Cog,
    title: "Engenheiros",
    shortDesc: "CAD e simulações estáveis",
    desc: "Operações com CAD e simulação que exigem memória, estabilidade e resposta consistente.",
    img: pcBlue,
    spec: "i9 ou Ryzen 9 + 64GB + NVMe de alta leitura",
    softwares: ["SolidWorks", "AutoCAD", "ANSYS", "MATLAB"],
  },
  {
    id: "programadores",
    icon: Code,
    title: "Programadores",
    shortDesc: "Builds e containers rápidos",
    desc: "Squads que rodam IDE, containers, bancos locais e builds paralelos com previsibilidade.",
    img: pcOrange,
    spec: "Ryzen 9 + 64GB + 2TB NVMe",
    softwares: ["VS Code", "Docker", "Node.js", "Kubernetes"],
  },
  {
    id: "ia",
    icon: Brain,
    title: "Inteligência Artificial",
    shortDesc: "Treinamento e inferência local",
    desc: "Equipes que validam modelos, inferência local e datasets com GPU dedicada e margem de expansão.",
    img: heroPC,
    spec: "RTX 4080/4090 + 64GB/128GB + NVMe",
    softwares: ["PyTorch", "TensorFlow", "CUDA", "Jupyter"],
  },
];

const ProfessionsSection = () => {
  const [activeId, setActiveId] = useState(professions[0].id);
  const activeProfession = professions.find((p) => p.id === activeId) || professions[0];

  return (
    <section id="profissoes" className="relative py-20 lg:py-28 bg-[#0a0a0a] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <p className="text-xs font-semibold text-[#ff6200] uppercase tracking-[0.2em] mb-3">
            Soluções
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Workstations por{" "}
            <span className="text-[#ff6200]">fluxo de trabalho</span>
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-base">
            Não entregamos configuração genérica. A recomendação nasce do software e da carga real.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
          {/* Left - Tabs */}
          <div className="flex flex-col gap-2">
            {professions.map((prof, index) => (
              <motion.button
                key={prof.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setActiveId(prof.id)}
                className={`group relative flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300 ${
                  activeId === prof.id
                    ? "bg-[#ff6200]/10 border border-[#ff6200]/30"
                    : "bg-white/[0.02] border border-transparent hover:bg-white/[0.04] hover:border-white/[0.08]"
                }`}
              >
                {/* Active indicator */}
                {activeId === prof.id && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-[#ff6200] rounded-r-full"
                  />
                )}

                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                    activeId === prof.id
                      ? "bg-[#ff6200] text-white"
                      : "bg-white/[0.05] text-neutral-400 group-hover:text-white"
                  }`}
                >
                  <prof.icon className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <p
                    className={`font-semibold text-sm transition-colors ${
                      activeId === prof.id ? "text-white" : "text-neutral-300 group-hover:text-white"
                    }`}
                  >
                    {prof.title}
                  </p>
                  <p className="text-xs text-neutral-500 truncate">{prof.shortDesc}</p>
                </div>

                <ArrowRight
                  className={`w-4 h-4 flex-shrink-0 transition-all ${
                    activeId === prof.id
                      ? "text-[#ff6200] translate-x-0 opacity-100"
                      : "text-neutral-600 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                />
              </motion.button>
            ))}
          </div>

          {/* Right - Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] overflow-hidden">
                {/* Image */}
                <div className="relative h-48 sm:h-64 lg:h-72 overflow-hidden bg-gradient-to-b from-white/[0.02] to-transparent">
                  <motion.img
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.6 }}
                    src={activeProfession.img}
                    alt={`Workstation para ${activeProfession.title}`}
                    className="w-full h-full object-contain"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 lg:p-8 -mt-8 relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#ff6200] flex items-center justify-center">
                      <activeProfession.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl lg:text-2xl font-bold text-white">
                      {activeProfession.title}
                    </h3>
                  </div>

                  <p className="text-neutral-400 text-sm mb-6">{activeProfession.desc}</p>

                  {/* Spec */}
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] mb-6">
                    <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
                      Configuração típica
                    </p>
                    <p className="text-sm text-[#ff6200] font-medium">{activeProfession.spec}</p>
                  </div>

                  {/* Softwares */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {activeProfession.softwares.map((sw) => (
                      <span
                        key={sw}
                        className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.05] text-neutral-300 border border-white/[0.06]"
                      >
                        {sw}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <a
                    href={`${WHATSAPP_URL}${activeProfession.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#ff6200] hover:bg-[#ff6200]/90 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
                  >
                    Solicitar orientação
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ProfessionsSection;
