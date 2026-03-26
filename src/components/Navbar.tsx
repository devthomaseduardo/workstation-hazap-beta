import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const WHATSAPP_URL = `/#/whatsapp?msg=${encodeURIComponent("Olá! Vim pelo site da Hazap e quero fazer meu diagnóstico técnico gratuito.")}`;

const navLinks = [
  { label: "Workstations", href: "#solucoes" },
  { label: "Produtos", href: "#produtos" },
  { label: "Empresa", href: "#trust" },
  { label: "FAQ", href: "#faq" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (open) {
        setHidden(false);
        lastY.current = y;
        return;
      }
      if (y < 24) {
        setHidden(false);
      } else if (y > lastY.current && y > 72) {
        setHidden(true);
      } else if (y < lastY.current) {
        setHidden(false);
      }
      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  return (
    <nav
      className={`fixed left-1/2 -translate-x-1/2 top-4 z-50 w-[95%] max-w-4xl rounded-full border border-white/10 bg-black/60 backdrop-blur-xl transition-all duration-300 ease-out will-change-transform shadow-2xl ${
        hidden ? "-translate-y-[150%] pointer-events-none" : "translate-y-0"
      }`}
    >
      <div className="flex h-14 items-center justify-between px-6">
        <a href="#" className="flex items-center">
          <img src="/logos/logo-hazap-nova.png" alt="Hazap" className="h-10 w-auto" />
        </a>

        <div className="hidden items-center justify-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[13px] font-medium text-white/60 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={WHATSAPP_URL}
            className="inline-flex items-center gap-2 rounded-2xl bg-primary px-5 py-2 text-sm font-bold text-white shadow-lg shadow-primary/25 transition-all hover:shadow-primary/45 hover:scale-105 active:scale-95"
          >
            <span>Diagnóstico em</span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold tracking-wide">2 min</span>
          </a>
        </div>

        <button
          type="button"
          className="text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden rounded-b-[2rem] bg-black/90 md:hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-white/60 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={WHATSAPP_URL}
                className="inline-flex w-full min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-primary px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary/25 transition-shadow hover:shadow-primary/45"
              >
                <span>Diagnóstico em</span>
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-bold tracking-wide">
                  2 min
                </span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
