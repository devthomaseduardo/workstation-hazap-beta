import { motion } from "framer-motion";

const companies = [
  "TechCorp", "DesignStudio", "ArquiPlan", "DataFlow", "RenderPro",
  "BuildTech", "CloudSync", "PixelForge"
];

const TrustSection = () => (
  <section className="py-20 bg-surface-2">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-4">
          Empresas que <span className="gradient-text">confiam</span> na Hazap
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-4xl mx-auto">
        {companies.map((name, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center justify-center p-6 rounded-xl bg-card border border-border"
          >
            <span className="text-muted-foreground font-heading font-semibold text-lg">{name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustSection;
