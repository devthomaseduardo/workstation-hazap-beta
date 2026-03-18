import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero conversar sobre a workstation ideal para a minha operação.";

const FloatingWhatsApp = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full gradient-bg flex items-center justify-center glow-orange hover:scale-110 transition-transform shadow-2xl"
    aria-label="Falar pelo WhatsApp"
  >
    <FaWhatsapp size={24} className="text-primary-foreground" />
  </a>
);

export default FloatingWhatsApp;
