import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const faqs = [
  {
    q: "Como funciona a consultoria técnica?",
    a: "Levantamos softwares, rotina de uso, simultaneidade, volume de arquivos e expectativa de expansão antes de recomendar a configuração.",
  },
  {
    q: "Vocês atendem apenas empresas?",
    a: "Atendemos equipes, escritórios, estúdios e profissionais que precisam de especificação técnica alinhada ao fluxo de trabalho.",
  },
  {
    q: "A workstation já chega pronta para produção?",
    a: "Sim. Entregamos a máquina montada, validada e preparada para entrar em operação no ambiente profissional.",
  },
  {
    q: "Há suporte após a entrega?",
    a: "Sim. O acompanhamento continua para ajustes, dúvidas e planejamento de expansão quando necessário.",
  },
  {
    q: "Vocês entregam para todo o Brasil?",
    a: "Sim. O atendimento e a logística cobrem todas as regiões do país.",
  },
  {
    q: "Posso pedir uma recomendação sem configuração fechada?",
    a: "Pode. A consultoria existe justamente para transformar o seu cenário de uso em uma especificação objetiva.",
  },
];

const FAQSection = () => (
  <SectionWrapper number="11" id="faq" className="py-24 bg-surface-2">
    <div className="container mx-auto px-4 max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
          Perguntas <span className="gradient-text">frequentes</span>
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
              className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/30 transition-colors"
            >
              <AccordionTrigger className="text-left font-heading font-semibold text-foreground hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>
    </div>
  </SectionWrapper>
);

export default FAQSection;
