import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsappRedirect } from "@/lib/constants";

const HUB = { id: "campinas", label: "Campinas", x: 271, y: 280, isHub: true };

const WHATSAPP_LOGISTICS_NOTE = "Atendimento e entrega com base em Campinas/SP.";

const cities = [
  { id: "sao-paulo",      label: "São Paulo",       x: 275, y: 287, region: "Sudeste",  delay: 0.1 },
  { id: "rio",            label: "Rio de Janeiro",  x: 309, y: 280, region: "Sudeste",  delay: 0.4 },
  { id: "belo-horizonte", label: "Minas Gerais",    x: 301, y: 249, region: "Sudeste",  delay: 0.7 },
  { id: "curitiba",       label: "Paraná",          x: 249, y: 307, region: "Sul",      delay: 0.2 },
  { id: "porto-alegre",   label: "Rio G. do Sul",   x: 230, y: 357, region: "Sul",      delay: 0.8 },
  { id: "brasilia",       label: "Distrito Federal",x: 262, y: 206, region: "Centro",   delay: 0.3 },
  { id: "salvador",       label: "Bahia",           x: 354, y: 178, region: "Nordeste", delay: 0.6 },
  { id: "recife",         label: "Pernambuco",      x: 389, y: 129, region: "Nordeste", delay: 0.9 },
  { id: "fortaleza",      label: "Ceará",           x: 354, y: 87,  region: "Nordeste", delay: 1.2 },
  { id: "manaus",         label: "Amazonas",        x: 145, y: 81,  region: "Norte",    delay: 1.5 },
  { id: "belem",          label: "Pará",            x: 257, y: 65,  region: "Norte",    delay: 1.1 },
  { id: "goiania",        label: "Goiás",           x: 250, y: 216, region: "Centro",   delay: 0.5 },
  { id: "maceio",         label: "Alagoas",         x: 381, y: 145, region: "Nordeste", delay: 1.0 },
  { id: "florianopolis",  label: "Santa Catarina",  x: 256, y: 330, region: "Sul",      delay: 0.45 },
];

const BRAZIL_PATH = "M168.259,359.291L181.224,344.062L192.191,333.34L198.716,328.873L206.898,322.85L207.096,314.176L202.221,307.944L197.409,310.01L199.317,303.8L200.633,297.466L200.638,291.604L197.141,289.675L193.496,291.394L189.873,290.923L188.738,286.836L187.833,277.154L186.014,274.012L179.451,271.171L175.485,273.227L165.227,271.212L165.873,257.043L162.999,251.276L166.037,249.138L165.102,243.255L167.764,238.747L169.49,230.673L167.195,224.326L161.887,221.467L160.845,217.455L162.272,211.6L143.642,211.182L139.905,199.43L142.741,199.262L142.613,194.926L140.719,191.996L140.291,186.205L134.647,183.24L128.534,183.338L124.512,180.438L117.944,178.461L114.121,174.738L103.239,173.095L92.687,164.196L93.468,157.554L92.273,153.753L93.307,146.354L80.592,148.025L75.472,151.731L66.976,155.736L64.808,158.729L59.805,158.945L52.58,158.107L47.099,159.812L42.678,158.675L43.327,143.675L35.354,149.486L26.779,149.231L23.104,143.971L16.655,143.4L18.709,139.173L13.309,133.192L9.265,124.354L11.829,122.563L11.818,118.426L17.692,115.602L16.723,110.314L19.203,106.915L19.908,102.359L31.02,95.721L38.984,93.846L40.287,92.381L49.043,92.839L53.411,66.158L53.641,61.942L52.119,56.377L47.809,52.832L47.858,45.772L53.331,44.171L55.274,45.177L55.602,41.454L49.908,40.45L49.788,34.367L68.721,34.585L71.935,31.233L74.635,34.317L76.529,40.051L78.363,38.853L83.713,43.993L91.268,43.363L93.149,40.389L100.375,38.12L104.376,36.525L105.505,32.408L112.446,29.641L111.921,27.597L103.689,26.761L102.34,20.634L102.732,14.108L98.383,11.583L100.204,10.686L107.398,11.933L115.124,14.367L117.929,12.065L124.917,10.553L135.786,6.905L139.34,3.184L138.053,0.431L143.105,0L145.367,2.248L144.103,6.53L147.442,8.006L149.671,12.534L146.975,15.965L145.429,24.25L147.917,29.167L148.621,33.667L154.599,38.228L159.369,38.71L160.443,36.806L163.514,36.386L167.91,34.681L171.07,32.095L176.445,32.92L178.809,32.572L184.092,33.367L184.968,31.381L183.338,29.448L184.31,26.631L188.231,27.496L192.819,26.501L198.386,28.562L202.629,30.568L205.637,27.931L207.81,28.338L209.136,31.076L213.788,30.381L217.512,26.687L220.496,19.522L226.244,10.611L229.555,10.15L231.958,15.537L237.409,32.552L242.605,34.157L242.868,40.866L235.559,48.866L238.581,51.795L255.758,53.321L256.108,63.062L263.489,56.685L275.717,60.178L291.856,66.113L296.599,71.811L295.005,77.195L306.304,74.197L325.215,79.342L339.733,78.963L354.097,87.018L366.508,97.934L373.993,100.748L382.302,101.139L385.824,104.218L389.122,116.661L390.735,122.585L386.865,138.814L381.922,145.243L368.225,158.988L362.034,170.202L354.841,178.835L352.411,179.029L349.697,186.38L350.386,205.206L347.677,220.823L346.645,227.542L343.572,231.575L341.85,245.308L331.997,258.829L330.345,269.61L322.48,274.156L320.205,280.469L309.648,280.444L294.362,284.505L287.518,289.221L276.635,292.327L265.199,300.829L256.973,311.497L255.559,319.587L257.175,325.604L255.36,336.689L253.155,342.082L246.363,348.193L235.582,367.963L227.037,376.992L220.431,382.351L215.999,393.338L209.571,400L206.88,393.401L211.165,387.907L205.545,380.078L197.922,373.76L187.923,366.484L184.31,366.815L174.566,358.093Z";

function ConnectionLine({ city, isActive }: { key?: string | number; city: typeof cities[0]; isActive: boolean }) {
  const d = `M ${HUB.x} ${HUB.y} Q ${(HUB.x + city.x) / 2 - 30} ${(HUB.y + city.y) / 2} ${city.x} ${city.y}`;

  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth={1}
      />

      <motion.path
        d={d}
        fill="none"
        stroke={isActive ? "#FF5A00" : "rgba(255, 90, 0, 0.4)"}
        strokeWidth={isActive ? 2 : 1.5}
        strokeDasharray={isActive ? "15 1000" : "8 1000"}
        initial={{ strokeDashoffset: 1000 }}
        animate={{ strokeDashoffset: -50 }}
        transition={{ 
          duration: isActive ? 1.5 : 3, 
          repeat: Infinity, 
          delay: city.delay, 
          ease: "linear" 
        }}
        style={{ filter: isActive ? "drop-shadow(0 0 6px #FF5A00)" : "none" }}
      />
    </g>
  );
}

function CityDot({
  city,
  isActive,
  onHover,
  onLeave,
}: {
  key?: string | number;
  city: typeof cities[0];
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  return (
    <g
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      style={{ cursor: "pointer" }}
    >
      <circle cx={city.x} cy={city.y} r={16} fill="transparent" />

      <circle 
        cx={city.x} 
        cy={city.y} 
        r={isActive ? 4 : 2.5} 
        fill={isActive ? "#FF5A00" : "#666"} 
        style={{ transition: "all 0.3s ease", filter: isActive ? "drop-shadow(0 0 8px #FF5A00)" : "none" }}
      />

      <text
        x={city.x + 8}
        y={city.y + 3}
        fill={isActive ? "#fff" : "rgba(255,255,255,0.6)"}
        fontSize="8"
        fontFamily="sans-serif"
        style={{ transition: "all 0.3s ease", pointerEvents: "none" }}
      >
        {city.label}
      </text>

      <AnimatePresence>
        {isActive && (
          <motion.circle
            cx={city.x}
            cy={city.y}
            r={12}
            fill="none"
            stroke="#FF5A00"
            strokeWidth={1}
            initial={{ scale: 0.5, opacity: 1 }}
            animate={{ scale: 2.5, opacity: 0 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>
    </g>
  );
}

export default function MapSection() {
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-400, 400], [6, -6]), { stiffness: 80, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-400, 400], [-6, 6]), { stiffness: 80, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <section
      className="relative py-24 md:py-32 overflow-hidden bg-[var(--color-bg-sec)]"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          <div className="lg:col-span-5 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6">
                Performance entregue em todo o <span className="hazap-text-gradient">Brasil.</span>
              </h2>

              <p className="text-lg text-[var(--color-text-sec)] leading-relaxed">
                Nossa base operacional em Campinas/SP garante logística estratégica. 
                Sua workstation viaja com seguro total, embalagem industrial e rastreamento em tempo real até a sua mesa.
              </p>

              <div className="mt-8">
                <a
                  href={buildWhatsappRedirect(
                    "Olá! Quero validar minha workstation com base na logística da Hazap em Campinas/SP.",
                  )}
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-primary px-8 py-4 font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  <FaWhatsapp size={18} aria-hidden />
                  Falar no WhatsApp
                </a>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 relative h-[500px] lg:h-[700px] w-full flex items-center justify-center">
            <motion.div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => { mouseX.set(0); mouseY.set(0); }}
              style={{ rotateX, rotateY, perspective: 1000, transformStyle: "preserve-3d" }}
              className="relative w-full h-full flex items-center justify-center"
            >
              <svg
                viewBox="0 0 400 400"
                className="w-full h-full max-h-full drop-shadow-2xl"
                style={{ overflow: "visible" }}
              >
                <defs>
                  <pattern id="dotPattern" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.15)" />
                  </pattern>

                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <motion.path
                  d={BRAZIL_PATH}
                  fill="url(#dotPattern)"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth={1}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.5 }}
                />

                {cities.map((city) => (
                  <ConnectionLine
                    key={city.id}
                    city={city}
                    isActive={hoveredCity === city.id}
                  />
                ))}

                <g>
                  <circle cx={HUB.x} cy={HUB.y} r={18} fill="rgba(255,90,0,0.1)" />
                  <circle cx={HUB.x} cy={HUB.y} r={8} fill="rgba(255,90,0,0.3)" />
                  <circle cx={HUB.x} cy={HUB.y} r={4} fill="#FF5A00" filter="url(#glow)" />
                  <text
                    x={HUB.x + 12}
                    y={HUB.y + 4}
                    fill="#FF5A00"
                    fontSize="8"
                    fontFamily="monospace"
                    fontWeight="bold"
                    letterSpacing="0.5"
                  >
                    Hazap · Campinas e região
                  </text>
                </g>

                {cities.map((city) => (
                  <CityDot
                    key={city.id}
                    city={city}
                    isActive={hoveredCity === city.id}
                    onHover={() => setHoveredCity(city.id)}
                    onLeave={() => setHoveredCity(null)}
                  />
                ))}
              </svg>

            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}