import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import pcBlue from "@/assets/pc-blue.jpg";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero conversar sobre a workstation ideal para a minha operação.";

const benefits = [
  "Diagnóstico técnico gratuito",
  "Montagem sob medida",
  "Suporte especializado",
  "Entrega nacional",
];

const FinalCTASection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.05]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={ref} className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background with parallax */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
        <img
          src={pcBlue}
          alt=""
          className="h-full w-full object-cover"
          style={{ filter: "saturate(0.7) brightness(0.4)" }}
        />
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/80 to-[#050505]/60" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
      
      {/* Animated gradient orb */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#ff6200]/20 blur-[150px] rounded-full pointer-events-none"
      />

      {/* Content */}
      <motion.div style={{ opacity }} className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#ff6200]/30 bg-[#ff6200]/10 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-[#ff6200]" />
              <span className="text-sm font-medium text-[#ff6200]">
                Consultoria gratuita
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-6xl font-bold font-heading mb-6 text-white leading-tight"
          >
            Planeje a próxima workstation da sua operação com{" "}
            <span className="relative">
              <span className="text-[#ff6200]">orientação técnica</span>
              <motion.svg
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute -bottom-2 left-0 w-full h-3"
                viewBox="0 0 200 10"
                fill="none"
              >
                <path
                  d="M0 8 Q50 2, 100 8 T200 8"
                  stroke="#ff6200"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </motion.svg>
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-neutral-400 max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Converse com a Hazap para definir CPU, GPU, memória, armazenamento e margem de expansão conforme o fluxo real da sua equipe.
          </motion.p>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 mb-10"
          >
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.08]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#ff6200]" />
                <span className="text-sm text-neutral-300">{benefit}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center justify-center gap-2 bg-[#ff6200] text-white font-semibold text-lg px-8 py-4 rounded-2xl overflow-hidden transition-all duration-300"
            >
              {/* Animated shine effect */}
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ["-200%", "200%"] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              />
              {/* Glow */}
              <span className="absolute inset-0 shadow-[0_0_50px_rgba(255,98,0,0.5)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <MessageCircle className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Falar com consultor</span>
            </motion.a>

            <motion.a
              href="#configuracoes"
              whileHover={{ scale: 1.02, borderColor: "rgba(255,98,0,0.5)" }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-2 border border-white/20 text-white font-semibold text-lg px-8 py-4 rounded-2xl transition-all duration-300 hover:bg-white/[0.05] backdrop-blur-sm"
            >
              Ver configurações
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>

          {/* Sub-text */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-xs text-neutral-500 mt-6"
          >
            Receba uma recomendação técnica baseada em software, simultaneidade de uso e evolução da equipe.
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
};

export default FinalCTASection;
