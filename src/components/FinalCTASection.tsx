import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import SectionWrapper from "./SectionWrapper";
import { WHATSAPP_URL } from "@/lib/constants";

const FinalCTASection = () => (
  <SectionWrapper number="13" className="py-0" showNumber={false}>
    <div className="relative overflow-hidden bg-[#000000] py-24 sm:py-32 lg:py-40">
      <video
        autoPlay
        loop
        muted
        playsInline
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-30 [animation-duration:3s]"
        style={{ filter: "blur(0px)" }}
        onLoadedData={(e) => { (e.target as HTMLVideoElement).playbackRate = 0.4; }}
      >
        <source src="/media/video-hero.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-[#000000]/60 via-transparent to-[#000000]/80" aria-hidden />

      <div className="container relative z-10 mx-auto px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="mx-auto mb-6 max-w-2xl font-heading text-4xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
            Pare de perder tempo com{" "}
            <span className="gradient-text">lentidão e retrabalho</span>
          </h2>

          <p className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Uma conversa técnica alinha software, carga simultânea e orçamento, antes de qualquer proposta fechada.
          </p>

          <motion.a
            href={WHATSAPP_URL}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex w-full min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-primary px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary/25 transition-shadow hover:shadow-primary/45 sm:w-auto"
          >
            <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden />
            Falar no WhatsApp
          </motion.a>

          <p className="mx-auto mt-6 max-w-lg text-xs leading-relaxed text-zinc-500">
            A recomendação considera software em uso, picos de uso e evolução do time  não apenas "mais GHz" ou "mais VRAM".
          </p>
        </motion.div>
      </div>
    </div>
  </SectionWrapper>
);

export default FinalCTASection;
