import { motion } from "framer-motion";
import { Shield, Award, Clock } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

const companies = [
  "TechCorp", "DesignStudio", "ArquiPlan", "DataFlow", "RenderPro",
  "BuildTech", "CloudSync", "PixelForge"
];

const TrustSection = () => (
  <SectionWrapper number="05" className="py-20 bg-surface-2">
    <div className="container mx-auto px-4">
      {/* Years in market highlight */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="text-center mb-16"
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
          Empresas que <span className="gradient-text">confiam</span> na Hazap
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {companies.map((name, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.05, borderColor: "hsl(25 100% 50% / 0.3)" }}
            className="flex items-center justify-center p-6 rounded-xl bg-card border border-border transition-all"
          >
            <span className="text-muted-foreground font-heading font-semibold text-lg">{name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </SectionWrapper>
);

export default TrustSection;
