import { Plus } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { LP_BG_LIGHT, LP_SECTION_Y } from "@/lib/lp-ui";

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

const FAQSection = () => {
  const leftFaqs = faqs.filter((_, i) => i % 2 === 0);
  const rightFaqs = faqs.filter((_, i) => i % 2 === 1);

  const renderColumn = (items: typeof faqs, colIndex: number) => (
    <Accordion type="single" collapsible className="w-full">
      {items.map((faq, i) => (
        <motion.div
          key={`${colIndex}-${i}`}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.04 }}
        >
          <AccordionItem
            value={`faq-${colIndex}-${i}`}
            className="border-0 bg-transparent px-0 shadow-none"
          >
            <AccordionTrigger className="group py-3.5 text-left font-heading text-sm font-semibold leading-snug text-zinc-800 hover:no-underline hover:text-zinc-900 sm:py-5 sm:text-base md:text-lg [&>svg:last-child]:hidden">
              <span className="min-w-0 flex-1 whitespace-normal break-words leading-snug pr-4">
                {faq.q}
              </span>
              <Plus className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-data-[state=open]:rotate-45 group-data-[state=open]:text-primary" />
            </AccordionTrigger>
            <AccordionContent className="pb-4 pt-1 text-sm leading-relaxed text-zinc-600 sm:pb-6 sm:text-base">
              <span className="block max-w-2xl">{faq.a}</span>
            </AccordionContent>
          </AccordionItem>
        </motion.div>
      ))}
    </Accordion>
  );

  return (
  <SectionWrapper
    number="12"
    id="faq"
    className={`overflow-x-clip ${LP_BG_LIGHT} ${LP_SECTION_Y}`}
  >
    <div className="mx-auto w-full max-w-5xl px-page">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-6 text-center sm:mb-8"
      >
        <h2 className="font-heading text-2xl font-extrabold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-4xl lg:text-5xl">
          Perguntas frequentes
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-zinc-500 sm:mt-3 sm:text-base">
          Respostas diretas antes de falar com o time.
        </p>
      </motion.div>

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-2 lg:gap-8">
        {renderColumn(leftFaqs, 0)}
        {renderColumn(rightFaqs, 1)}
      </div>
    </div>
  </SectionWrapper>
  );
};

export default FAQSection;
