import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { LpPrimaryCta } from "@/components/lp/LpPrimaryCta";
import { LP_BG_DARK, LP_GRADIENT_VIDEO_VIGNETTE, LP_SECTION_Y } from "@/lib/lp-ui";
import SectionWrapper from "./SectionWrapper";
import { WHATSAPP_URL } from "@/lib/constants";
import { publicUrl } from "@/lib/publicUrl";

const FinalCTASection = () => (
  <SectionWrapper number="13" className="py-0" showNumber={false}>
    <div className={`relative overflow-x-clip ${LP_BG_DARK} ${LP_SECTION_Y} lg:py-12`}>
      <video
        autoPlay
        loop
        muted
        playsInline
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-30 [animation-duration:3s]"
        onLoadedData={(e) => {
          (e.target as HTMLVideoElement).playbackRate = 0.4;
        }}
      >
        <source src={publicUrl("/media/video-hero.mp4")} type="video/mp4" />
      </video>

      <div className={`absolute inset-0 ${LP_GRADIENT_VIDEO_VIGNETTE}`} aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-page">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-3xl text-center lg:max-w-4xl"
        >
          <h2 className="mx-auto mb-3 flex w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 font-heading text-2xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:mb-4 sm:text-4xl lg:mb-5 lg:text-5xl xl:text-6xl">
            <span>Pare de perder tempo com</span>
            <span className="gradient-text">lentidão e retrabalho</span>
          </h2>

          <p className="mx-auto mb-5 w-full text-sm leading-snug text-zinc-400 sm:mb-6 sm:text-lg sm:leading-relaxed">
            Uma conversa resolve o que meses de tentativa não resolvem.
          </p>

          <LpPrimaryCta href={WHATSAPP_URL}>
            <FaWhatsapp className="h-[1.15em] w-[1.15em] shrink-0 sm:h-5 sm:w-5" aria-hidden />
            Quero resolver isso agora
          </LpPrimaryCta>

          <p className="mx-auto mt-3 text-[11px] font-medium leading-snug text-zinc-500 sm:text-xs">
            Resposta rápida · Sem compromisso · Diagnóstico gratuito
          </p>
          <p className="mx-auto mt-3 w-full max-w-2xl text-[11px] leading-relaxed text-zinc-600 sm:mt-4 sm:text-xs">
            Alinhamos software, carga simultânea e orçamento; não só &quot;mais GHz&quot; ou &quot;mais VRAM&quot;.
          </p>
        </motion.div>
      </div>
    </div>
  </SectionWrapper>
);

export default FinalCTASection;
