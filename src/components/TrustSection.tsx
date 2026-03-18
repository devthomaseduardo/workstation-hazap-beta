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
    desc: "Equipes que não podem parar por travamento, gargalo ou compra mal dimensionada.",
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
              alt="Workstation Hazap em ambiente de apresentação"
              className="h-[480px] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
            <div className="absolute left-6 right-6 bottom-6 rounded-2xl border border-primary/20 bg-background/75 p-5 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                Confiança construída na prática
              </p>
              <p className="text-sm text-foreground/90">
                Para ticket alto, a percepção de qualidade importa. Mostrar máquina, acabamento e contexto visual ajuda a sustentar a proposta premium.
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="hidden sm:block absolute -right-8 -bottom-8 w-48 overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-xl"
          >
            <img
              src={pcWhite}
              alt="Detalhe de workstation Hazap"
              className="h-48 w-full object-cover"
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
            <div className="inline-flex items-center gap-4 bg-card border border-border rounded-2xl px-8 py-6 mb-8">
              <div className="flex gap-3">
                <div className="p-3 rounded-xl gradient-bg">
                  <Shield size={24} className="text-primary-foreground" />
                </div>
                <div className="p-3 rounded-xl gradient-bg">
                  <Award size={24} className="text-primary-foreground" />
                </div>
                <div className="p-3 rounded-xl gradient-bg">
                  <Clock size={24} className="text-primary-foreground" />
                </div>
              </div>
              <div className="text-left">
                <p className="text-4xl sm:text-5xl font-heading font-bold gradient-text">+11 anos</p>
                <p className="text-muted-foreground text-sm">de excelência no mercado</p>
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-4">
              Mais de <span className="gradient-text">59.555 clientes</span> atendidos em áreas críticas
            </h2>
            <p className="text-muted-foreground max-w-2xl lg:mx-0">
              Quando a carga de trabalho é pesada, o padrão de compra muda. O cliente quer especificação certa, prazo e previsibilidade.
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
                whileHover={{ scale: 1.05, borderColor: "hsl(25 100% 50% / 0.3)" }}
                className="p-6 rounded-xl bg-card border border-border transition-all text-left col-span-2 sm:col-span-2"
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
