import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  { q: "Qual o prazo de entrega?", a: "Nosso prazo médio é de 7 a 15 dias úteis, dependendo da configuração escolhida e da sua localização." },
  { q: "Vocês oferecem garantia?", a: "Sim! Todas as workstations possuem garantia de 1 ano para peças e mão de obra, além do suporte técnico incluso." },
  { q: "Posso parcelar?", a: "Sim, aceitamos parcelamento em até 12x no cartão de crédito, além de PIX e boleto bancário." },
  { q: "A workstation vem com sistema operacional?", a: "Sim, instalamos e configuramos o sistema operacional e drivers otimizados para seu uso profissional." },
  { q: "Como funciona a consultoria técnica?", a: "Nossos especialistas analisam seu fluxo de trabalho e recomendam a configuração ideal, sem compromisso." },
  { q: "Vocês entregam para todo o Brasil?", a: "Sim! Entregamos em todo o território nacional com logística dedicada e embalagem reforçada." },
];

const FAQSection = () => (
  <section id="faq" className="py-24 bg-surface-2">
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
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/30"
          >
            <AccordionTrigger className="text-left font-heading font-semibold text-foreground hover:no-underline">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;
