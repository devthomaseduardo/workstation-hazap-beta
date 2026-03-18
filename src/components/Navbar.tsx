import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ChevronDown, Monitor, Cpu, Server, Laptop } from "lucide-react";
import logo from "@/assets/logo-hazap.png";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero entender a workstation ideal para a minha operação.";

const solutions = [
  { icon: Monitor, label: "Workstations Desktop", desc: "Alta performance para operações críticas", href: "#profissoes" },
  { icon: Laptop, label: "Mobile Workstations", desc: "Portabilidade sem perder potência", href: "#profissoes" },
  { icon: Server, label: "Servidores", desc: "Processamento em escala", href: "#profissoes" },
  { icon: Cpu, label: "Sob medida", desc: "Configuração personalizada", href: "#configuracoes" },
];

const navLinks = [
  { label: "Soluções", href: "#profissoes", hasMega: true },
  { label: "Configurações", href: "#configuracoes", hasMega: false },
  { label: "Benchmarks", href: "#benchmarks", hasMega: false },
  { label: "Diferenciais", href: "#diferenciais", hasMega: false },
  { label: "Depoimentos", href: "#depoimentos", hasMega: false },
  { label: "FAQ", href: "#faq", hasMega: false },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
      setMegaOpen(false);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 20);
  });

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.nav
        initial={{ y: 0 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/[0.06] shadow-lg shadow-black/10" 
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between h-16 lg:h-18 px-4 lg:px-6">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 relative z-10">
            <img src={logo} alt="Hazap" className="h-7 lg:h-8 w-auto" />
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.hasMega && setMegaOpen(true)}
                onMouseLeave={() => link.hasMega && setMegaOpen(false)}
              >
                <a
                  href={link.href}
                  className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors rounded-lg
                    ${scrolled ? "text-neutral-300 hover:text-white hover:bg-white/5" : "text-neutral-400 hover:text-white hover:bg-white/5"}
                  `}
                >
                  {link.label}
                  {link.hasMega && (
                    <ChevronDown 
                      className={`w-3.5 h-3.5 transition-transform ${megaOpen ? "rotate-180" : ""}`} 
                    />
                  )}
                </a>

                {/* Mega Menu */}
                {link.hasMega && (
                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 pt-2"
                      >
                        <div className="w-[320px] rounded-2xl border border-white/[0.08] bg-[#0f0f0f]/98 backdrop-blur-xl p-2 shadow-2xl shadow-black/40">
                          {solutions.map((item) => (
                            <a
                              key={item.label}
                              href={item.href}
                              className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/[0.04] transition-colors group"
                            >
                              <div className="w-10 h-10 rounded-lg bg-[#ff6200]/10 border border-[#ff6200]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#ff6200]/20 transition-colors">
                                <item.icon className="w-4 h-4 text-[#ff6200]" />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-white group-hover:text-[#ff6200] transition-colors">
                                  {item.label}
                                </p>
                                <p className="text-xs text-neutral-500 mt-0.5">
                                  {item.desc}
                                </p>
                              </div>
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* CTA Desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden bg-[#ff6200] px-5 py-2.5 rounded-lg text-sm font-semibold text-white hover:bg-[#ff6200]/90 transition-all group"
            >
              <span className="relative z-10">Solicitar diagnóstico</span>
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-white p-2 relative z-10"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#ff6200] to-[#ff8533]"
          style={{
            scaleX: useMotionValueEvent ? undefined : 0,
            transformOrigin: "left",
          }}
        />
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-[#0a0a0a] border-l border-white/[0.06] z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-6 pt-20">
                {/* Solutions Grid */}
                <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">
                  Soluções
                </p>
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {solutions.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex flex-col items-center text-center p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-[#ff6200]/30 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#ff6200]/10 border border-[#ff6200]/20 flex items-center justify-center mb-2">
                        <item.icon className="w-4 h-4 text-[#ff6200]" />
                      </div>
                      <p className="text-xs font-medium text-white">{item.label}</p>
                    </a>
                  ))}
                </div>

                {/* Links */}
                <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-4">
                  Navegação
                </p>
                <div className="flex flex-col gap-1 mb-8">
                  {navLinks.filter(l => !l.hasMega).map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-neutral-300 hover:text-white py-3 px-4 rounded-lg hover:bg-white/[0.04] transition-colors font-medium"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="block w-full bg-[#ff6200] px-6 py-4 rounded-xl text-center font-semibold text-white hover:bg-[#ff6200]/90 transition-colors"
                >
                  Solicitar diagnóstico
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
