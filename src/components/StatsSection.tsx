import { motion } from "framer-motion";

const stats = [
  { value: "+59.555", label: "clientes atendidos" },
  { value: "+18.126", label: "workstations entregues" },
  { value: "+17.594", label: "projetos atendidos" },
];

const StatsSection = () => (
  <section className="py-24 bg-background">
    <div className="container mx-auto px-4">
      <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="text-center p-8"
          >
            <p className="text-5xl sm:text-6xl font-heading font-bold gradient-text text-glow mb-3">
              {stat.value}
            </p>
            <p className="text-muted-foreground text-lg">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsSection;
