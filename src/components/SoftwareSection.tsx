import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiAutodesk,
  SiBlender,
  SiCinema4D,
  SiDassaultsystemes,
  SiDavinciresolve,
  SiUnity,
  SiUnrealengine,
  SiPython,
  SiDocker,
  SiTensorflow,
  SiNodedotjs,
  SiFigma,
} from "react-icons/si";

interface SoftwareItem {
  name: string;
  icon?: IconType;
  image?: string;
  color: string;
  category: "3d" | "adobe" | "eng" | "dev";
}

const softwares: SoftwareItem[] = [
  { name: "Blender", icon: SiBlender, color: "#F5792A", category: "3d" },
  { name: "Unreal Engine", icon: SiUnrealengine, color: "#FFFFFF", category: "3d" },
  { name: "Unity", icon: SiUnity, color: "#FFFFFF", category: "3d" },
  { name: "Autodesk", icon: SiAutodesk, color: "#0696D7", category: "eng" },
  { name: "DaVinci Resolve", icon: SiDavinciresolve, color: "#DE4B43", category: "adobe" },
  {
    name: "Premiere Pro",
    image: "https://cdn.simpleicons.org/adobepremierepro/9999FF",
    color: "#9999FF",
    category: "adobe",
  },
  {
    name: "After Effects",
    image: "https://cdn.simpleicons.org/adobeaftereffects/9999FF",
    color: "#9999FF",
    category: "adobe",
  },
  {
    name: "Photoshop",
    image: "https://cdn.simpleicons.org/adobephotoshop/31A8FF",
    color: "#31A8FF",
    category: "adobe",
  },
  {
    name: "Illustrator",
    image: "https://cdn.simpleicons.org/adobeillustrator/FF9A00",
    color: "#FF9A00",
    category: "adobe",
  },
  { name: "Python", icon: SiPython, color: "#3776AB", category: "dev" },
  { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00", category: "dev" },
  { name: "Docker", icon: SiDocker, color: "#2496ED", category: "dev" },
  {
    name: "SolidWorks",
    icon: SiDassaultsystemes,
    color: "#E32526",
    category: "eng",
  },
  {
    name: "MATLAB",
    image: "https://cdn.simpleicons.org/mathworks/0076A8",
    color: "#0076A8",
    category: "eng",
  },
  { name: "Cinema 4D", icon: SiCinema4D, color: "#629BD3", category: "3d" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933", category: "dev" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E", category: "adobe" },
  {
    name: "Lightroom",
    image: "https://cdn.simpleicons.org/adobelightroom/31A8FF",
    color: "#31A8FF",
    category: "adobe",
  },
];

const SoftwareCard: React.FC<{ sw: SoftwareItem; index: number }> = ({ sw, index }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.05 }}
      className="group relative flex flex-col items-center justify-center p-4 transition-all duration-300"
    >
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-3xl rounded-full pointer-events-none scale-50"
        style={{ backgroundColor: sw.color }}
      />

      <div className="relative z-10 mb-4 transition-transform duration-300 group-hover:scale-110">
        {sw.icon ? (
          <div className="drop-shadow-[0_0_12px_rgba(0,0,0,0.3)]">
            <sw.icon color={sw.color} size={48} />
          </div>
        ) : sw.image && !imgFailed ? (
          <img
            src={sw.image}
            alt={sw.name}
            width={48}
            height={48}
            className="object-contain h-12 w-12 drop-shadow-[0_0_12px_rgba(0,0,0,0.3)]"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold shadow-lg"
            style={{ backgroundColor: sw.color }}
          >
            {sw.name.slice(0, 2).toUpperCase()}
          </div>
        )}
      </div>

      <span className="relative z-10 text-xs font-semibold text-[var(--color-text-sec)] group-hover:text-white transition-colors text-center tracking-wide opacity-80 group-hover:opacity-100">
        {sw.name}
      </span>
    </motion.div>
  );
};

export function Software() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      ref={containerRef}
      id="softwares"
      className="relative py-24 md:py-32 overflow-hidden bg-[var(--color-bg-sec)]"
    >
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,90,0,0.03),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            Para os softwares <span className="hazap-text-gradient">mais exigentes</span>
          </h2>
          <p className="text-[var(--color-text-sec)] max-w-2xl mx-auto text-lg leading-relaxed">
            Workstations projetadas para renderização 3D, edição de vídeo avançada, simulações de engenharia e treinamento de IA.
          </p>
        </motion.div>

        <motion.div 
          style={{ y }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
        >
          {softwares.map((sw, i) => (
            <SoftwareCard key={sw.name} sw={sw} index={i} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 flex flex-wrap justify-center gap-6 sm:gap-10"
        >
          {[
            { id: "3d", label: "3D & Render", color: "#F5792A" },
            { id: "adobe", label: "Criatividade", color: "#9999FF" },
            { id: "eng", label: "Engenharia", color: "#0696D7" },
            { id: "dev", label: "Dev & IA", color: "#3776AB" },
          ].map((cat) => (
            <div key={cat.id} className="flex items-center gap-3">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: cat.color, boxShadow: `0 0 10px ${cat.color}80` }}
              />
              <span className="text-sm font-medium text-[var(--color-text-sec)] uppercase tracking-wider">
                {cat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Software;
