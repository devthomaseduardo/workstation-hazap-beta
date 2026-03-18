import { Plus } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero detalhes sobre consultoria e prazos da Hazap.";

const faqs = [
  {
    q: "Como funciona a consultoria inicial?",
    a: "Mapeamos software, simultaneidade, volume de arquivos, plugins e planos de expansão para definir CPU, GPU, RAM e armazenamento ideais.",
  },
  {
    q: "Qual o prazo médio de entrega para empresas?",
    a: "Variamos conforme validação técnica e logística dedicada, mantendo previsibilidade para operação crítica.",
  },
  {
    q: "Vocês atendem demandas de múltiplas workstations?",
    a: "Sim, atuamos com lotes, padronização e gestão de imagens para times inteiros.",
  },
  {
    q: "Como é o suporte após a entrega?",
    a: "Suporte consultivo para ajustes, expansão e dúvidas técnicas, com prioridade para ambientes produtivos.",
  },
  {
    q: "A workstation vem com garantia para uso corporativo?",
    a: "Garantia para uso profissional com cobertura de peças e mão de obra, alinhada ao SLA acordado.",
  },
  {
    q: "Como solicito um diagnóstico do meu fluxo atual?",
    a: "Compartilhe softwares, cargas simultâneas e gargalos percebidos para receber o diagnóstico inicial.",
  },
];

const FAQSection = () => (
  <SectionWrapper number="11" id="faq" className="py-24 bg-[#111]">
    <div className="container mx-auto px-4 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4 text-white">
          Perguntas frequentes
        </h2>
      </motion.div>

      <Accordion type="single" collapsible className="space-y-4">
        {faqs.map((faq, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <AccordionItem
              value={`faq-${i}`}
              className="rounded-xl border border-white/10 bg-[#151515] px-4 sm:px-6 data-[state=open]:border-primary/40 transition-colors"
            >
              <AccordionTrigger className="flex items-center justify-between gap-3 text-left font-heading font-semibold text-white hover:no-underline">
                <span>{faq.q}</span>
                <Plus className="h-4 w-4 text-muted-foreground transition-transform data-[state=open]:rotate-45" />
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                <span>{faq.a}</span>{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:underline"
                >
                  Fale com nosso time para mais detalhes.
                </a>
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>
    </div>
  </SectionWrapper>
);

export default FAQSection;
