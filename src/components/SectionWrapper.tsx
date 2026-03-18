import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface SectionWrapperProps {
  number: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
  showNumber?: boolean;
}

const SectionWrapper = ({ number, children, className = "", id, showNumber = false }: SectionWrapperProps) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const numberY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const numberOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.08, 0.08, 0]);

  return (
    <section ref={ref} id={id} className={`relative overflow-hidden ${className}`}>
      {showNumber && (
        <motion.span
          style={{ y: numberY, opacity: numberOpacity }}
          className="absolute -right-4 top-1/2 -translate-y-1/2 text-[20rem] sm:text-[28rem] font-heading font-bold text-foreground pointer-events-none select-none leading-none"
          aria-hidden
        >
          {number}
        </motion.span>
      )}
      <div className="relative z-10">{children}</div>
    </section>
  );
};

export default SectionWrapper;
