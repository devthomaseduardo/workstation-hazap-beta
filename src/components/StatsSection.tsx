import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import SectionWrapper from "./SectionWrapper";

const stats = [
  { value: 59555, label: "clientes atendidos", prefix: "+" },
  { value: 18126, label: "workstations entregues", prefix: "+" },
  { value: 17594, label: "projetos atendidos", prefix: "+" },
];

const AnimatedCounter = ({ target, prefix }: { target: number; prefix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString("pt-BR")}
    </span>
  );
};

const StatsSection = () => (
  <SectionWrapper number="08" className="py-24 bg-background">
    <div className="container mx-auto px-4">
      <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="text-center p-8 rounded-2xl bg-card border border-border"
          >
            <p className="text-5xl sm:text-6xl font-heading font-bold gradient-text text-glow mb-3">
              <AnimatedCounter target={stat.value} prefix={stat.prefix} />
            </p>
            <p className="text-muted-foreground text-lg">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </SectionWrapper>
);

export default StatsSection;
