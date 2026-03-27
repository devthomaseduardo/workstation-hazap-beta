import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { LpPrimaryCta } from "@/components/lp/LpPrimaryCta";
import { WHATSAPP_URL } from "@/lib/constants";

const StickyMobileCTA = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
        >
          <div
            className="pointer-events-none absolute -top-10 inset-x-0 h-10 bg-gradient-to-t from-background to-transparent"
            aria-hidden
          />
          <div
            className="bg-[#050505]/95 px-page pb-4 pt-2.5 backdrop-blur-xl"
            style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
          >
            <LpPrimaryCta href={WHATSAPP_URL}>
              <FaWhatsapp className="h-[1.15em] w-[1.15em] shrink-0 sm:h-5 sm:w-5" aria-hidden />
              Falar com especialista agora
            </LpPrimaryCta>
            <p className="mt-1.5 text-center text-[10px] leading-snug text-zinc-500">
              Resposta rápida · Sem compromisso
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyMobileCTA;
