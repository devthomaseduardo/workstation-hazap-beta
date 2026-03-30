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
      className={`fixed left-1/2 top-2 z-50 w-[min(92vw,44rem)] max-w-[100%] -translate-x-1/2 rounded-full border border-white/10 bg-[#050505]/60 shadow-lg backdrop-blur-xl transition-all duration-300 ease-out will-change-transform sm:top-3 ${
        hidden ? "pointer-events-none -translate-y-[150%]" : "translate-y-0"
      }`}
    >
      <div className="flex h-11 items-center justify-between gap-1.5 px-3 sm:gap-2 sm:px-4">
        <a
          href={import.meta.env.BASE_URL}
          className="flex min-w-0 shrink-0 items-center gap-2"
        >
          <img src={publicUrl("/logos/logo-hazap-nova.png")} alt="Hazap" className="h-7 w-auto sm:h-8" />
          <span className="hidden font-heading text-[11px] font-extrabold uppercase tracking-[0.12em] text-white/90 sm:inline lg:text-xs">
            Workstation
          </span>
        </a>

        <div className="hidden items-center justify-center gap-3 md:flex lg:gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[11px] font-medium text-white/60 transition-colors hover:text-white lg:text-[12px]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden shrink-0 items-center md:flex">
          <a
            href={WHATSAPP_NAVBAR_URL}
            className={cn(
              lpPrimaryCtaClass({ fullWidth: false, density: "nav" }),
              "hover:scale-[1.03] active:scale-[0.98]",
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
            className="overflow-hidden rounded-b-3xl bg-[#050505]/90 md:hidden"
          >
            <div className="flex flex-col gap-0.5 p-3 sm:p-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-2 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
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
