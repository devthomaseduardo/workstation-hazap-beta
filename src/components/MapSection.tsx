import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import brazilMap from "@/assets/brazil-map.png";
import SectionWrapper from "./SectionWrapper";

const markers = [
  { label: "São Paulo", x: 56, y: 72 },
  { label: "Rio de Janeiro", x: 60, y: 76 },
  { label: "Belo Horizonte", x: 58, y: 65 },
  { label: "Curitiba", x: 54, y: 86 },
  { label: "Porto Alegre", x: 50, y: 96 },
  { label: "Brasília", x: 52, y: 60 },
  { label: "Salvador", x: 66, y: 52 },
  { label: "Recife", x: 74, y: 44 },
  { label: "Fortaleza", x: 70, y: 36 },
  { label: "Manaus", x: 42, y: 30 },
  { label: "Belém", x: 60, y: 32 },
];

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
              Atendemos empresas e profissionais em <span className="gradient-text">todo o Brasil</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-lg">
              De Norte a Sul, entregamos workstations com logística dedicada e suporte remoto em todo o território.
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
            <div
              className="relative w-full max-w-3xl aspect-[4/5] sm:aspect-[4/3] rounded-[2rem] border border-border bg-card/80 overflow-hidden shadow-xl"
              style={{
                backgroundImage:
                  "radial-gradient(circle at center, rgba(255,255,255,0.08) 1px, transparent 0)",
                backgroundSize: "18px 18px",
              }}
            >
              <img
                src={brazilMap}
                alt="Mapa do Brasil com pontos de atendimento Hazap"
                className="absolute inset-0 w-full h-full object-contain opacity-15"
                loading="lazy"
              />
              {markers.map((m) => (
                <div
                  key={m.label}
                  className="absolute"
                  style={{ left: `${m.x}%`, top: `${m.y}%`, transform: "translate(-50%, -50%)" }}
                >
                  <div className="relative">
                    <div className="h-3 w-3 rounded-full bg-primary shadow-[0_0_0_6px_rgba(255,138,0,0.16)]" />
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-background/80 px-2 py-1 text-[11px] font-semibold text-foreground border border-border/60">
                      {m.label}
                    </span>
                  </div>
                </div>
              ))}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-background/40 via-transparent to-background/60" />
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default MapSection;
