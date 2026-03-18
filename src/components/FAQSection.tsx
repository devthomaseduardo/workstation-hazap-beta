import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero detalhes sobre consultoria e prazos da Hazap.";

const faqs = [
  {
    q: "Como funciona a consultoria inicial?",
    a: "Mapeamos software, simultaneidade, volume de arquivos, plugins e planos de expansão para definir CPU, GPU, RAM e armazenamento ideais. O diagnóstico é gratuito e sem compromisso.",
  },
  {
    q: "Qual o prazo médio de entrega para empresas?",
    a: "Variamos conforme validação técnica e logística dedicada, mantendo previsibilidade para operação crítica. Em média, de 7 a 15 dias úteis após aprovação.",
  },
  {
    q: "Vocês atendem demandas de múltiplas workstations?",
    a: "Sim, atuamos com lotes, padronização e gestão de imagens para times inteiros. Oferecemos condições especiais para projetos corporativos.",
  },
  {
    q: "Como é o suporte após a entrega?",
    a: "Suporte consultivo para ajustes, expansão e dúvidas técnicas, com prioridade para ambientes produtivos. Atendimento por WhatsApp, e-mail ou chamada remota.",
  },
  {
    q: "A workstation vem com garantia para uso corporativo?",
    a: "Garantia para uso profissional com cobertura de peças e mão de obra, alinhada ao SLA acordado. Componentes de primeira linha com garantia estendida.",
  },
  {
    q: "Como solicito um diagnóstico do meu fluxo atual?",
    a: "Compartilhe softwares, cargas simultâneas e gargalos percebidos para receber o diagnóstico inicial. Basta clicar no botão abaixo e iniciar uma conversa.",
  },
];

interface FAQItemProps {
  faq: { q: string; a: string };
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}

const FAQItem = ({ faq, index, isOpen, onToggle }: FAQItemProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="group"
    >
      <motion.button
        onClick={onToggle}
        whileHover={{ backgroundColor: "rgba(255, 98, 0, 0.02)" }}
        className={`w-full flex items-start justify-between gap-4 p-5 lg:p-6 rounded-2xl border transition-all duration-300 text-left ${
          isOpen
            ? "bg-[#ff6200]/5 border-[#ff6200]/30"
            : "bg-white/[0.02] border-white/[0.08] hover:border-white/[0.15]"
        }`}
      >
        <div className="flex items-start gap-4">
          <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center text-xs font-semibold text-neutral-500">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className={`font-semibold transition-colors ${isOpen ? "text-white" : "text-neutral-300"}`}>
            {faq.q}
          </span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
            isOpen ? "bg-[#ff6200] text-white" : "bg-white/[0.05] text-neutral-500"
          }`}
        >
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </motion.div>
      </motion.button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 lg:px-6 pb-5 lg:pb-6 pt-0">
              <div className="pl-12 pr-12">
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 lg:py-32 bg-[#0a0a0a] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <motion.div
          animate={{ opacity: [0.03, 0.06, 0.03] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#ff6200]/10 blur-[200px] rounded-full"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-xs font-semibold text-[#ff6200] uppercase tracking-[0.2em] mb-4">
              FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4 text-white">
              Perguntas frequentes
            </h2>
            <p className="text-neutral-400">
              Tire suas dúvidas sobre consultoria, prazos e suporte.
            </p>
          </motion.div>

          {/* FAQ List */}
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-neutral-500 mb-4">
              Não encontrou sua dúvida? Fale diretamente conosco.
            </p>
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-[#ff6200] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#ff6200]/90 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Falar com especialista
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
