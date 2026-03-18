import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiAutodesk,
  SiBlender,
  SiDavinciresolve,
  SiUnity,
  SiUnrealengine,
} from "react-icons/si";
import SectionWrapper from "./SectionWrapper";
import ParticlesBackground from "./ParticlesBackground";

const softwares = [
  { name: "Adobe Creative Cloud", image: "/software/adobe-creative-cloud.svg", imageClassName: "max-h-10 w-auto" },
  { name: "Blender", icon: SiBlender, color: "#F5792A" },
  { name: "Unreal Engine", icon: SiUnrealengine, color: "#FFFFFF" },
  { name: "Autodesk", icon: SiAutodesk, color: "#37A0CA" },
  { name: "SolidWorks", image: "/software/solidworks.svg", imageClassName: "max-h-8 w-auto" },
  { name: "DaVinci Resolve", icon: SiDavinciresolve, color: "#233A81" },
  { name: "MATLAB", image: "/software/matlab.png", imageClassName: "max-h-10 w-auto" },
  { name: "Unity", icon: SiUnity, color: "#FFFFFF" },
];

interface SoftwareItem {
  name: string;
  icon?: IconType;
  image?: string;
  color?: string;
  imageClassName?: string;
}

const SoftwareSection = () => (
  <SectionWrapper number="03" id="softwares" className="py-24 bg-surface-2 relative">
    <ParticlesBackground />
    <div className="container mx-auto px-4 relative z-10">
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
        {softwares.map((sw: SoftwareItem, i) => (
          <motion.div
            key={sw.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -6, scale: 1.05, transition: { duration: 0.3 } }}
            className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all group"
          >
            <motion.div
              className="w-16 h-16 rounded-xl bg-secondary border border-border/60 flex items-center justify-center p-3 group-hover:glow-orange transition-shadow"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
            >
              {sw.icon ? (
                <sw.icon size={34} style={{ color: sw.color }} aria-hidden />
              ) : (
                <img
                  src={sw.image}
                  alt={`${sw.name} logo`}
                  className={sw.imageClassName ?? "max-h-10 w-auto object-contain"}
                  loading="lazy"
                />
              )}
            </motion.div>
            <span className="text-sm text-muted-foreground text-center">{sw.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </SectionWrapper>
);

export default SoftwareSection;
