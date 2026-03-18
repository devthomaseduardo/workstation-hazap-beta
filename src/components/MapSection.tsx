import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import brazilMap from "@/assets/brazil-map.png";
import SectionWrapper from "./SectionWrapper";

const MapSection = () => {
  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  });

  const mapY = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const mapRotate = useTransform(scrollYProgress, [0, 1], [-2, 2]);

  return (
    <SectionWrapper number="09" className="py-24 bg-surface-2">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-6">
              Atendemos profissionais em <span className="gradient-text">todo o Brasil</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-lg">
              De Norte a Sul, entregamos workstations profissionais com logística dedicada e suporte técnico remoto para todo o território nacional.
            </p>
          </motion.div>

          <motion.div
            ref={imgRef}
            style={{ y: mapY, rotate: mapRotate }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img
              src={brazilMap}
              alt="Mapa do Brasil com pontos de atendimento Hazap"
              className="w-full max-w-md h-auto"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default MapSection;
