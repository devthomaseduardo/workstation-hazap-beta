import { motion } from "framer-motion";
import { HeadphonesIcon, Shield, MapPin, Mail, Phone, ArrowUpRight, Linkedin, Instagram, Youtube } from "lucide-react";
import logo from "@/assets/logo-hazap.png";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Tenho uma dúvida sobre workstations.";

const footerLinks = [
  {
    title: "Soluções",
    links: [
      { label: "Workstations Desktop", href: "#profissoes" },
      { label: "Mobile Workstations", href: "#profissoes" },
      { label: "Servidores", href: "#profissoes" },
      { label: "Sob medida", href: "#configuracoes" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Diferenciais", href: "#diferenciais" },
      { label: "Depoimentos", href: "#depoimentos" },
      { label: "FAQ", href: "#faq" },
      { label: "Contato", href: WHATSAPP_URL, external: true },
    ],
  },
  {
    title: "Recursos",
    links: [
      { label: "Configurações", href: "#configuracoes" },
      { label: "Benchmarks", href: "#benchmarks" },
      { label: "Softwares suportados", href: "#softwares" },
      { label: "Cobertura", href: "#cobertura" },
    ],
  },
];

const socialLinks = [
  { icon: Linkedin, href: "https://linkedin.com/company/hazap", label: "LinkedIn" },
  { icon: Instagram, href: "https://instagram.com/hazap", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com/hazap", label: "YouTube" },
];

const Footer = () => {
  return (
    <footer className="relative bg-[#050505] overflow-hidden">
      {/* Top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent" />
      
      {/* Background glow */}
      <motion.div
        animate={{ opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#ff6200]/10 blur-[200px] rounded-full pointer-events-none"
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Main footer content */}
        <div className="py-16 lg:py-20">
          <div className="grid lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12 lg:gap-8">
            {/* Brand column */}
            <div>
              <motion.a
                href="#"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block mb-6"
              >
                <img src={logo} alt="Hazap" className="h-9" />
              </motion.a>
              
              <p className="text-sm text-neutral-500 max-w-xs mb-6 leading-relaxed">
                Consultoria e workstations profissionais dimensionadas para equipes e operações críticas.
              </p>

              {/* Trust seals */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#ff6200]/10 border border-[#ff6200]/20 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-[#ff6200]" />
                  </div>
                  <span className="text-sm text-neutral-400">Consultoria técnica dedicada</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#ff6200]/10 border border-[#ff6200]/20 flex items-center justify-center">
                    <HeadphonesIcon className="w-4 h-4 text-[#ff6200]" />
                  </div>
                  <span className="text-sm text-neutral-400">Suporte nacional prioritário</span>
                </div>
              </div>

              {/* Social links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-neutral-500 hover:text-[#ff6200] hover:border-[#ff6200]/30 transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {footerLinks.map((column, colIndex) => (
              <motion.div
                key={column.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: colIndex * 0.1 }}
              >
                <h4 className="text-sm font-semibold text-white mb-5">{column.title}</h4>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="group inline-flex items-center gap-1 text-sm text-neutral-500 hover:text-white transition-colors"
                      >
                        {link.label}
                        {link.external && (
                          <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contact strip */}
        <div className="py-6 border-t border-white/[0.06]">
          <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
            <a
              href="mailto:contato@hazap.com.br"
              className="flex items-center gap-2 text-sm text-neutral-500 hover:text-[#ff6200] transition-colors"
            >
              <Mail className="w-4 h-4" />
              contato@hazap.com.br
            </a>
            <a
              href="tel:+5511999999999"
              className="flex items-center gap-2 text-sm text-neutral-500 hover:text-[#ff6200] transition-colors"
            >
              <Phone className="w-4 h-4" />
              +55 11 99999-9999
            </a>
            <span className="flex items-center gap-2 text-sm text-neutral-500">
              <MapPin className="w-4 h-4" />
              Sao Paulo, Brasil
            </span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/[0.06]">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-neutral-600">
              © {new Date().getFullYear()} Hazap. Todos os direitos reservados.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors">
                Termos de uso
              </a>
              <a href="#" className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors">
                Politica de privacidade
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
