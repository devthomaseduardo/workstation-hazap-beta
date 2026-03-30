import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { LpPrimaryCta } from "@/components/lp/LpPrimaryCta";
import { lpPrimaryCtaClass } from "@/lib/lp-ui";
import { WHATSAPP_NAVBAR_URL } from "@/lib/constants";
import { publicUrl } from "@/lib/publicUrl";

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
      className={`fixed left-1/2 top-3 z-50 w-[min(95vw,56rem)] max-w-[100%] -translate-x-1/2 rounded-full border border-white/10 bg-[#050505]/60 shadow-2xl backdrop-blur-xl transition-all duration-300 ease-out will-change-transform sm:top-4 ${
        hidden ? "pointer-events-none -translate-y-[150%]" : "translate-y-0"
      }`}
    >
      <div className="flex h-14 items-center justify-between gap-2 px-4 sm:px-6">
        <a href={import.meta.env.BASE_URL} className="flex items-center">
          <img src={publicUrl("/logos/logo-hazap-nova.png")} alt="Hazap" className="h-10 w-auto" />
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
            href={WHATSAPP_NAVBAR_URL}
            className={cn(
              lpPrimaryCtaClass({ fullWidth: false, density: "nav" }),
              "hover:scale-105 active:scale-95",
            )}
          >
            Falar com especialista agora
          </a>
        </div>

        <button
          type="button"
          className="-mr-1 flex min-h-[44px] min-w-[44px] items-center justify-center text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          {...(open ? { "aria-expanded": "true" as const } : { "aria-expanded": "false" as const })}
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
            className="overflow-hidden rounded-b-[2rem] bg-[#050505]/90 md:hidden"
          >
            <div className="flex flex-col gap-1 p-4 sm:p-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[48px] items-center rounded-xl px-2 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <LpPrimaryCta
                href={WHATSAPP_NAVBAR_URL}
                className="w-full justify-center"
                onClick={() => setOpen(false)}
              >
                Falar com especialista agora
              </LpPrimaryCta>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
