import { motion } from "framer-motion";
import { Shield, Award, Clock } from "lucide-react";
import heroPc from "@/assets/hero-pc.jpg";
import pcWhite from "@/assets/pc-white.jpg";
import SectionWrapper from "./SectionWrapper";

const sectors = [
  {
    title: "Arquitetura e BIM",
    desc: "Times que trabalham com Revit, SketchUp, Enscape e V-Ray em arquivos grandes.",
  },
  {
    title: "Estúdios criativos",
    desc: "Operações de vídeo, motion, 3D e render que precisam manter prazo e fluidez.",
  },
  {
    title: "Engenharia e CAD",
    desc: "Fluxos com SolidWorks, AutoCAD e simulações que exigem memória e estabilidade.",
  },
  {
    title: "Desenvolvimento",
    desc: "Squads com containers, builds pesadas, bancos locais e ambientes paralelos.",
  },
  {
    title: "IA e dados",
    desc: "Profissionais que treinam, inferem e iteram modelos com GPU local.",
  },
  {
    title: "Times internos de empresas",
    desc: "Equipes que precisam de previsibilidade operacional e especificação bem dimensionada.",
  },
];

const trustPillars = [
  {
    icon: Shield,
    title: "Diagnóstico por software",
    desc: "Levantamento de aplicações, plugins e arquivos críticos antes da recomendação.",
  },
  {
    icon: Award,
    title: "Montagem validada",
    desc: "Componentes escolhidos para estabilidade, refrigeração e margem de expansão.",
  },
  {
    icon: Clock,
    title: "Suporte consultivo",
    desc: "Acompanhamento para implantação, ajustes e próximos ciclos da operação.",
  },
];

const TrustSection = () => (
  <SectionWrapper number="07" className="py-20 bg-surface-2">
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-xl">
            <img
              src={heroPc}
              alt="Workstation Hazap em ambiente profissional"
              className="w-full max-h-[520px] object-contain sm:object-cover sm:h-[440px] lg:h-[480px] saturate-[0.74] contrast-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
            <div className="absolute left-6 right-6 bottom-6 rounded-2xl border border-primary/20 bg-background/75 p-5 backdrop-blur">
              <p className="text-sm text-foreground/90">
                Acabamento limpo, montagem organizada e validação pensada para uso contínuo em fluxos profissionais.
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="absolute -right-8 -bottom-8 hidden w-48 overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-xl sm:block"
          >
            <img
              src={pcWhite}
              alt="Detalhe de workstation Hazap"
              className="h-48 w-full object-contain saturate-[0.74] contrast-105"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-4 block sm:hidden rounded-[1.5rem] border border-border bg-card shadow-xl overflow-hidden"
          >
            <img
              src={pcWhite}
              alt="Detalhe de workstation Hazap"
              className="w-full h-44 object-contain saturate-[0.74] contrast-105"
              loading="lazy"
            />
          </motion.div>
        </motion.div>

        <div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center lg:text-left mb-16"
          >
            <div className="grid gap-3 sm:grid-cols-3 mb-8">
              {trustPillars.map((pillar) => (
                <div key={pillar.title} className="rounded-2xl border border-border bg-card px-5 py-5 text-left">
                  <div className="mb-3 inline-flex rounded-xl border border-primary/15 bg-primary/10 p-3 text-primary">
                    <pillar.icon size={20} />
                  </div>
                  <p className="mb-2 font-heading font-semibold text-foreground">{pillar.title}</p>
                  <p className="text-sm text-muted-foreground">{pillar.desc}</p>
                </div>
              ))}
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-4">
              Estrutura pensada para <span className="gradient-text">operações que precisam de previsibilidade</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl lg:mx-0">
              Da especificação ao suporte pós-entrega, o foco é reduzir atrito técnico e manter a equipe produtiva em softwares críticos.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {sectors.map((sector, i) => (
              <motion.div
                key={sector.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05, borderColor: "hsl(var(--primary) / 0.22)" }}
                className="p-6 rounded-xl bg-card border border-border transition-all text-left col-span-2 sm:col-span-2 min-h-[150px]"
              >
                <div>
                  <p className="text-foreground font-heading font-semibold text-lg mb-2">{sector.title}</p>
                  <p className="text-sm text-muted-foreground">{sector.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </SectionWrapper>
);

export default TrustSection;
