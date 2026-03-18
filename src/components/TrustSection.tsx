import { motion, useScroll, useTransform } from "framer-motion";
import { Shield, Award, Clock, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { useRef, useState } from "react";
import heroPc from "@/assets/hero-pc.jpg";
import pcWhite from "@/assets/pc-white.jpg";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero saber mais sobre a consultoria da Hazap.";

const sectors = [
  {
    title: "Arquitetura e BIM",
    desc: "Times que trabalham com Revit, SketchUp, Enscape e V-Ray em arquivos grandes.",
    features: ["Viewport fluida", "Renders rápidos", "Libs pesadas"],
  },
  {
    title: "Estúdios criativos",
    desc: "Operações de vídeo, motion, 3D e render que precisam manter prazo e fluidez.",
    features: ["Multi-software", "Timelines 4K+", "Exportação ágil"],
  },
  {
    title: "Engenharia e CAD",
    desc: "Fluxos com SolidWorks, AutoCAD e simulações que exigem memória e estabilidade.",
    features: ["Simulações", "CAD pesado", "Análise FEA"],
  },
  {
    title: "Desenvolvimento",
    desc: "Squads com containers, builds pesadas, bancos locais e ambientes paralelos.",
    features: ["Docker/K8s", "Builds rápidas", "VMs locais"],
  },
  {
    title: "IA e dados",
    desc: "Profissionais que treinam, inferem e iteram modelos com GPU local.",
    features: ["CUDA/cuDNN", "Large datasets", "Model training"],
  },
  {
    title: "Times internos",
    desc: "Equipes que precisam de previsibilidade operacional e especificação bem dimensionada.",
    features: ["Padronização", "TCO otimizado", "Escalável"],
  },
];

const trustPillars = [
  {
    icon: Shield,
    title: "Diagnóstico por software",
    desc: "Levantamento de aplicações, plugins e arquivos críticos antes da recomendação.",
    color: "#3b82f6",
  },
  {
    icon: Award,
    title: "Montagem validada",
    desc: "Componentes escolhidos para estabilidade, refrigeração e margem de expansão.",
    color: "#10b981",
  },
  {
    icon: Clock,
    title: "Suporte consultivo",
    desc: "Acompanhamento para implantação, ajustes e próximos ciclos da operação.",
    color: "#f59e0b",
  },
];

const TrustSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredSector, setHoveredSector] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);

  return (
    <section ref={containerRef} className="relative py-24 lg:py-32 bg-[#080808] overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <motion.div
          animate={{ opacity: [0.03, 0.08, 0.03] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-[#ff6200]/10 blur-[200px] rounded-full"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-start">
          {/* Left - Image Section */}
          <div className="lg:sticky lg:top-24">
            <motion.div
              style={{ y: imageY, scale: imageScale }}
              className="relative"
            >
              {/* Main image */}
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.03] to-transparent">
                <img
                  src={heroPc}
                  alt="Workstation Hazap em ambiente profissional"
                  className="w-full h-[400px] lg:h-[500px] object-contain"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
                
                {/* Floating info card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="absolute bottom-6 left-6 right-6"
                >
                  <div className="rounded-xl border border-white/[0.1] bg-[#0a0a0a]/90 backdrop-blur-xl p-5">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#ff6200]/20 flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-5 h-5 text-[#ff6200]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white mb-1">
                          Montagem profissional
                        </p>
                        <p className="text-xs text-neutral-500">
                          Acabamento limpo, cable management e validação para uso contínuo.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Secondary image */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="absolute -right-4 lg:-right-8 -bottom-8 w-40 lg:w-48"
              >
                <div className="rounded-xl overflow-hidden border border-white/[0.08] bg-[#0a0a0a] shadow-2xl">
                  <img
                    src={pcWhite}
                    alt="Detalhe workstation"
                    className="w-full h-40 lg:h-48 object-contain"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right - Content */}
          <div>
            {/* Trust Pillars */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-3 mb-10"
            >
              {trustPillars.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4, borderColor: `${pillar.color}40` }}
                  className="p-4 rounded-xl border border-white/[0.08] bg-white/[0.02] transition-all duration-300"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                    style={{ 
                      backgroundColor: `${pillar.color}15`,
                      border: `1px solid ${pillar.color}30`,
                    }}
                  >
                    <pillar.icon className="w-5 h-5" style={{ color: pillar.color }} />
                  </div>
                  <p className="text-sm font-semibold text-white mb-1">{pillar.title}</p>
                  <p className="text-xs text-neutral-500 leading-relaxed">{pillar.desc}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <p className="text-xs font-semibold text-[#ff6200] uppercase tracking-[0.2em] mb-4">
                Para quem servimos
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-4 text-white">
                Estrutura pensada para{" "}
                <span className="text-[#ff6200]">operações que precisam de previsibilidade</span>
              </h2>
              <p className="text-neutral-400 leading-relaxed">
                Da especificação ao suporte pós-entrega, o foco é reduzir atrito técnico e manter a equipe produtiva em softwares críticos.
              </p>
            </motion.div>

            {/* Sectors Grid */}
            <div className="grid grid-cols-2 gap-3">
              {sectors.map((sector, i) => (
                <motion.div
                  key={sector.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  onMouseEnter={() => setHoveredSector(i)}
                  onMouseLeave={() => setHoveredSector(null)}
                  className={`relative p-5 rounded-xl border transition-all duration-300 cursor-default overflow-hidden ${
                    hoveredSector === i
                      ? "border-[#ff6200]/40 bg-[#ff6200]/5"
                      : "border-white/[0.08] bg-white/[0.02] hover:border-white/[0.15]"
                  }`}
                >
                  {/* Glow effect */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredSector === i ? 0.1 : 0 }}
                    className="absolute -top-10 -right-10 w-32 h-32 bg-[#ff6200] blur-[60px] rounded-full pointer-events-none"
                  />

                  <div className="relative z-10">
                    <h3 className="font-semibold text-white mb-2 flex items-center gap-2">
                      {sector.title}
                      <motion.span
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ 
                          opacity: hoveredSector === i ? 1 : 0,
                          x: hoveredSector === i ? 0 : -5,
                        }}
                      >
                        <ArrowRight className="w-4 h-4 text-[#ff6200]" />
                      </motion.span>
                    </h3>
                    <p className="text-xs text-neutral-500 mb-3 leading-relaxed">
                      {sector.desc}
                    </p>
                    
                    {/* Features */}
                    <div className="flex flex-wrap gap-1.5">
                      {sector.features.map((feature) => (
                        <span
                          key={feature}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-white/[0.05] text-neutral-400"
                        >
                          <CheckCircle2 className="w-2.5 h-2.5 text-[#ff6200]" />
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-8"
            >
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 bg-[#ff6200] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#ff6200]/90 transition-colors"
              >
                Solicitar diagnóstico gratuito
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
