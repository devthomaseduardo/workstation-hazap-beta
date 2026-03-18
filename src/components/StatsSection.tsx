import { useEffect, useState, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";
import { TrendingUp, Users, Clock, Award } from "lucide-react";

const stats = [
  { 
    value: 2500, 
    suffix: "+", 
    label: "Workstations entregues",
    icon: TrendingUp,
    color: "#ff6200",
  },
  { 
    value: 98, 
    suffix: "%", 
    label: "Clientes satisfeitos",
    icon: Users,
    color: "#10b981",
  },
  { 
    value: 11, 
    suffix: " anos", 
    label: "De experiência",
    icon: Award,
    color: "#3b82f6",
  },
  { 
    value: 48, 
    suffix: "h", 
    label: "Suporte prioritário",
    icon: Clock,
    color: "#f59e0b",
  },
];

interface AnimatedCounterProps {
  value: number;
  suffix: string;
  inView: boolean;
}

function AnimatedCounter({ value, suffix, inView }: AnimatedCounterProps) {
  const count = useMotionValue(0);
  const springValue = useSpring(count, { duration: 2000 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (inView) {
      animate(count, value, {
        duration: 2,
        ease: [0.25, 0.46, 0.45, 0.94],
      });
    }
  }, [count, value, inView]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplayValue(Math.floor(latest));
    });
    return () => unsubscribe();
  }, [springValue]);

  return (
    <span className="tabular-nums">
      {displayValue.toLocaleString("pt-BR")}
      {suffix}
    </span>
  );
}

const StatsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative py-20 lg:py-24 bg-[#050505] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <motion.div
          animate={{ opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[300px] bg-[#ff6200]/10 blur-[200px] rounded-full"
        />
      </div>

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold text-[#ff6200] uppercase tracking-[0.2em] mb-3">
            Nossos números
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
            Qualidade que se mede em{" "}
            <span className="text-[#ff6200]">resultados</span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative group"
            >
              <motion.div
                animate={{
                  borderColor: hoveredIndex === index ? `${stat.color}40` : "rgba(255,255,255,0.06)",
                  backgroundColor: hoveredIndex === index ? `${stat.color}05` : "rgba(255,255,255,0.02)",
                }}
                className="relative p-6 lg:p-8 rounded-2xl border text-center overflow-hidden transition-all duration-500"
              >
                {/* Animated glow */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: hoveredIndex === index ? 0.3 : 0,
                    scale: hoveredIndex === index ? 1.2 : 0.8,
                  }}
                  transition={{ duration: 0.5 }}
                  className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full blur-[60px] pointer-events-none"
                  style={{ backgroundColor: stat.color }}
                />

                {/* Icon */}
                <motion.div
                  animate={{
                    y: hoveredIndex === index ? -4 : 0,
                    scale: hoveredIndex === index ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center"
                  style={{ 
                    backgroundColor: `${stat.color}15`,
                    border: `1px solid ${stat.color}30`,
                  }}
                >
                  <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                </motion.div>

                {/* Value */}
                <motion.p
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2 relative z-10"
                  animate={{ scale: hoveredIndex === index ? 1.05 : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={inView} />
                </motion.p>

                {/* Label */}
                <p className="text-xs sm:text-sm text-neutral-500 uppercase tracking-wider relative z-10">
                  {stat.label}
                </p>

                {/* Bottom accent line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: hoveredIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{ 
                    background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)`,
                    transformOrigin: "center",
                  }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
