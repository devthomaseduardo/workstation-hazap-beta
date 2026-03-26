import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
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
          <div className="bg-background/95 px-4 pb-5 pt-3 backdrop-blur-xl" style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}>
            <motion.a
              href={WHATSAPP_URL}
              whileTap={{ scale: 0.97 }}
              className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl bg-primary px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary/25 transition-shadow hover:shadow-primary/45"
            >
              <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden />
              <span>Falar com especialista</span>
            </motion.a>
            <p className="mt-1.5 text-center text-[11px] text-muted-foreground">
              Resposta rápida · Sem compromisso
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyMobileCTA;
