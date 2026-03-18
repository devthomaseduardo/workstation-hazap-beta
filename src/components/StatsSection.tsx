import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 2500, suffix: "+", label: "Workstations entregues" },
  { value: 98, suffix: "%", label: "Clientes satisfeitos" },
  { value: 11, suffix: " anos", label: "De experiência" },
  { value: 48, suffix: "h", label: "Suporte prioritário" },
];

function AnimatedNumber({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let startTime: number;
    const duration = 2000;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value, inView]);

  return (
    <span>
      {count.toLocaleString("pt-BR")}
      {suffix}
    </span>
  );
}

const StatsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-20 bg-[#0a0a0a] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#ff6200]/5 blur-[150px] rounded-full" />
      </div>

      <div ref={ref} className="container mx-auto px-4 relative z-10">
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

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <div className="relative p-6 lg:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-center overflow-hidden transition-all duration-300 hover:border-[#ff6200]/30 hover:bg-white/[0.04]">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-[#ff6200]/20 blur-[60px] rounded-full" />
                </div>

                <div className="relative z-10">
                  <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2 tabular-nums">
                    <AnimatedNumber value={stat.value} suffix={stat.suffix} inView={inView} />
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-500 uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
