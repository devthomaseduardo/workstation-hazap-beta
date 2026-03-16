import { motion } from "framer-motion";

const softwares = [
  { name: "Adobe Creative Cloud", letter: "Ae" },
  { name: "Blender", letter: "Bl" },
  { name: "Unreal Engine", letter: "UE" },
  { name: "Autodesk", letter: "Ad" },
  { name: "SolidWorks", letter: "SW" },
  { name: "DaVinci Resolve", letter: "DV" },
  { name: "MATLAB", letter: "ML" },
  { name: "Unity", letter: "Un" },
];

const SoftwareSection = () => (
  <section id="softwares" className="py-24 bg-surface-2">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
          Preparado para os softwares <span className="gradient-text">mais exigentes</span> do mercado
        </h2>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {softwares.map((sw, i) => (
          <motion.div
            key={sw.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all group"
          >
            <div className="w-16 h-16 rounded-xl gradient-bg flex items-center justify-center text-primary-foreground font-heading font-bold text-xl group-hover:glow-orange transition-shadow">
              {sw.letter}
            </div>
            <span className="text-sm text-muted-foreground text-center">{sw.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SoftwareSection;
