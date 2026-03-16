import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import pcBlue from "@/assets/pc-blue.jpg";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero ser atendido agora!";

const FinalCTASection = () => (
  <section className="relative py-32 overflow-hidden">
    {/* Background image */}
    <div className="absolute inset-0">
      <img src={pcBlue} alt="" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-background/85" />
      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
    </div>

    <div className="container mx-auto px-4 relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold font-heading mb-8 max-w-4xl mx-auto leading-tight">
          Pare de perder tempo com computadores <span className="gradient-text">lentos.</span>
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-bg px-8 py-4 rounded-xl text-primary-foreground font-semibold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 glow-orange"
          >
            <MessageCircle size={20} />
            Falar com especialista
          </a>
        </div>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block gradient-bg px-10 py-4 rounded-2xl text-primary-foreground font-bold text-xl hover:scale-105 transition-transform glow-orange animate-pulse-glow"
        >
          QUERO SER ATENDIDO AGORA
        </a>
        <p className="text-xs text-muted-foreground mt-2">
          Aperte o botão caso precise pular a fila
        </p>
      </motion.div>
    </div>
  </section>
);

export default FinalCTASection;
