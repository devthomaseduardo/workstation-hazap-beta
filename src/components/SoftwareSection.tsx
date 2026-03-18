import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { IconType } from "react-icons";
import { SiAutodesk, SiBlender, SiDavinciresolve, SiUnity, SiUnrealengine, SiPython, SiDocker, SiTensorflow } from "react-icons/si";
import SectionWrapper from "./SectionWrapper";

/* ─── Data ─────────────────────────────────────────────────── */

interface SoftwareItem {
  name: string;
  icon?: IconType;
  image?: string;
  color: string;
  category: "3d" | "adobe" | "eng" | "dev";
  /** posição % no container flutuante */
  x: number;
  y: number;
  /** paralax speed — valores negativos movem na direção oposta ao scroll */
  speed: number;
  size: "sm" | "md" | "lg";
}

const softwares: SoftwareItem[] = [
  // 3D / Render
  { name: "Blender",         icon: SiBlender,               color: "#F5792A", category: "3d",    x: 14,  y: 12,  speed: -0.12, size: "lg" },
  { name: "Unreal Engine",   icon: SiUnrealengine,          color: "#e8e8e8", category: "3d",    x: 72,  y: 8,   speed: -0.08, size: "md" },
  { name: "Unity",           icon: SiUnity,                 color: "#e8e8e8", category: "3d",    x: 88,  y: 36,  speed: -0.14, size: "sm" },
  { name: "DaVinci Resolve", icon: SiDavinciresolve,        color: "#5B6EAE", category: "3d",    x: 6,   y: 55,  speed: -0.1,  size: "md" },

  // Adobe
  { name: "Premiere Pro",    image: "https://cdn.simpleicons.org/adobepremierepro/9999FF",      color: "#9999FF", category: "adobe", x: 28,  y: 6,   speed: 0.1,   size: "md" },
  { name: "After Effects",   image: "https://cdn.simpleicons.org/adobeaftereffects/9999FF",     color: "#9999FF", category: "adobe", x: 48,  y: 14,  speed: 0.08,  size: "sm" },
  { name: "Photoshop",       image: "https://cdn.simpleicons.org/adobephotoshop/31A8FF",        color: "#31A8FF", category: "adobe", x: 60,  y: 72,  speed: 0.12,  size: "md" },
  { name: "Illustrator",     image: "https://cdn.simpleicons.org/adobeillustrator/FF9A00",      color: "#FF9A00", category: "adobe", x: 18,  y: 78,  speed: 0.06,  size: "sm" },
  { name: "Lightroom",       image: "https://cdn.simpleicons.org/adobelightroom/31A8FF",        color: "#31A8FF", category: "adobe", x: 82,  y: 68,  speed: 0.09,  size: "sm" },

  // Engenharia / CAD
  { name: "Autodesk",        icon: SiAutodesk,              color: "#37A0CA", category: "eng",   x: 40,  y: 80,  speed: -0.07, size: "lg" },
  { name: "SolidWorks",      image: "/software/solidworks.svg", color: "#FF0000", category: "eng", x: 76, y: 20, speed: -0.11, size: "md" },
  { name: "MATLAB",          image: "/software/matlab.png", color: "#E16737", category: "eng",   x: 92,  y: 52,  speed: -0.09, size: "sm" },

  // Dev / IA
  { name: "Python",          icon: SiPython,                color: "#3776AB", category: "dev",   x: 56,  y: 88,  speed: 0.13,  size: "md" },
  { name: "Docker",          icon: SiDocker,                color: "#2496ED", category: "dev",   x: 8,   y: 32,  speed: 0.07,  size: "sm" },
  { name: "TensorFlow",      icon: SiTensorflow,            color: "#FF6F00", category: "dev",   x: 68,  y: 44,  speed: 0.1,   size: "lg" },
];

const sizeMap = { sm: 36, md: 44, lg: 54 };
const boxSizeMap = { sm: 60, md: 72, lg: 88 };

/* ─── Category legend ───────────────────────────────────────── */

const categories = [
  { id: "3d",    label: "3D e vídeo" },
  { id: "adobe", label: "Adobe" },
  { id: "eng",   label: "Engenharia" },
  { id: "dev",   label: "IA e dev" },
] as const;

/* ─── Floating icon ─────────────────────────────────────────── */

function FloatingIcon({
  item,
  containerRef,
}: {
  item: SoftwareItem;
  containerRef: React.RefObject<HTMLDivElement>;
}) {
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, item.speed * 180]);

  const iconSize = sizeMap[item.size];
  const boxSize = boxSizeMap[item.size];

  return (
    <motion.div
      style={{
        position: "absolute",
        left: `${item.x}%`,
        top: `${item.y}%`,
        y,
        zIndex: item.size === "lg" ? 3 : item.size === "md" ? 2 : 1,
      }}
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: Math.random() * 0.4, type: "spring", bounce: 0.3 }}
      whileHover={{ scale: 1.15, zIndex: 10 }}
    >
      <motion.div
        animate={{ y: [0, item.speed > 0 ? -6 : -4, 0] }}
        transition={{ duration: 3.5 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }}
        title={item.name}
        style={{
          width: boxSize,
          height: boxSize,
          borderRadius: item.size === "lg" ? 18 : 14,
          background: "rgba(255,255,255,0.04)",
          border: "0.5px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(8px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "default",
          boxShadow: `0 4px 24px rgba(0,0,0,0.4), inset 0 0.5px 0 rgba(255,255,255,0.08)`,
        }}
      >
        {item.icon ? (
          <item.icon size={iconSize} style={{ color: item.color }} aria-hidden />
        ) : (
          <img
            src={item.image}
            alt={item.name}
            style={{ width: iconSize, height: iconSize, objectFit: "contain" }}
            loading="lazy"
          />
        )}
      </motion.div>
    </motion.div>
  );
}

/* ─── Main component ────────────────────────────────────────── */

const SoftwareSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <SectionWrapper number="03" id="softwares" className="py-0 overflow-hidden">
      {/* Floating field — altura fixa, dark background próprio */}
      <div
        ref={containerRef}
        style={{
          position: "relative",
          height: "clamp(480px, 60vw, 680px)",
          background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,80,0,0.07), transparent 70%), #0A0A14",
          overflow: "hidden",
        }}
      >
        {/* Ícones flutuantes */}
        {softwares.map((sw) => (
          <FloatingIcon key={sw.name} item={sw} containerRef={containerRef} />
        ))}

        {/* Texto central */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            zIndex: 5,
            padding: "0 24px",
            pointerEvents: "none",
          }}
        >
          {/* halo atrás do texto para legibilidade */}
          <div
            style={{
              position: "absolute",
              width: 320,
              height: 200,
              borderRadius: "50%",
              background: "radial-gradient(ellipse, rgba(10,10,20,0.92) 40%, transparent 100%)",
              zIndex: -1,
            }}
          />
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#FF6B2B", marginBottom: 12 }}
          >
            Compatibilidade
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            style={{
              fontSize: "clamp(22px, 3vw, 38px)",
              fontWeight: 800,
              color: "#F2F2FF",
              lineHeight: 1.2,
              letterSpacing: "-0.03em",
              maxWidth: 360,
              margin: 0,
            }}
          >
            Para os softwares{" "}
            <span style={{ background: "linear-gradient(90deg, #FF8A00, #FF003C)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              mais exigentes
            </span>{" "}
            do mercado
          </motion.h2>
        </div>

        {/* Vignette edges */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 55%, #0A0A14 100%)", zIndex: 4, pointerEvents: "none" }} />
      </div>

      {/* Category pills — abaixo do campo de ícones */}
      <div
        style={{
          background: "#0A0A14",
          borderTop: "0.5px solid rgba(255,255,255,0.06)",
          padding: "20px 24px",
          display: "flex",
          flexWrap: "wrap",
          gap: 10,
          justifyContent: "center",
        }}
      >
        {categories.map((cat) => (
          <div
            key={cat.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 16px",
              borderRadius: 100,
              border: "0.5px solid rgba(255,255,255,0.1)",
              background: "rgba(255,255,255,0.04)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: 4,
                alignItems: "center",
              }}
            >
              {softwares
                .filter((s) => s.category === cat.id)
                .slice(0, 3)
                .map((s) =>
                  s.icon ? (
                    <s.icon key={s.name} size={13} style={{ color: s.color, opacity: 0.8 }} aria-hidden />
                  ) : (
                    <img key={s.name} src={s.image} alt={s.name} style={{ width: 13, height: 13, objectFit: "contain", opacity: 0.8 }} />
                  )
                )}
            </div>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", whiteSpace: "nowrap" }}>
              {cat.label}
            </span>
          </div>
        ))}
        <div style={{ padding: "8px 16px", borderRadius: 100, border: "0.5px solid rgba(255,107,43,0.3)", background: "rgba(255,107,43,0.06)" }}>
          <span style={{ fontSize: 12, color: "#FF6B2B" }}>+ outros softwares</span>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default SoftwareSection;
