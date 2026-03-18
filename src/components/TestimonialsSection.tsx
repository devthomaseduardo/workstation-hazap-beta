import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import pcWhite from "@/assets/pc-white.jpg";
import pcRed from "@/assets/pc-red.jpg";
import heroPc from "@/assets/hero-pc.jpg";
import pcOrange from "@/assets/pc-orange.jpg";
import SectionWrapper from "./SectionWrapper";

const testimonials = [
  {
    name: "Carlos Mendes",
    role: "Diretor de Arte, StudioX",
    image: pcWhite,
    text: "Precisávamos rodar After Effects, Premiere e Blender no mesmo fluxo. A Hazap especificou a máquina certa e acabamos com os travamentos nas etapas de revisão e render.",
  },
  {
    name: "Ana Ribeiro",
    role: "Arquiteta, ArquiPlan",
    image: pcRed,
    text: "Hoje Revit, Enscape e V-Ray rodam com muito mais fluidez. O ganho não foi só velocidade, foi previsibilidade para entregar projeto sem sufoco.",
  },
  {
    name: "Lucas Silva",
    role: "Engenheiro de ML, DataFlow",
    image: heroPc,
    text: "A configuração foi pensada para PyTorch, datasets grandes e uso contínuo de GPU. Conseguimos iterar localmente sem depender de improviso.",
  },
  {
    name: "Marina Costa",
    role: "Designer, PixelForge",
    image: pcOrange,
    text: "A diferença apareceu no dia a dia: menos espera para export, mais estabilidade com arquivos pesados e uma máquina pronta para crescer com o estúdio.",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((p) => (p + 1) % testimonials.length);
  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

  return (
    <SectionWrapper number="08" id="depoimentos" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
            O que nossos clientes <span className="gradient-text">dizem</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="bg-card border border-border rounded-2xl overflow-hidden"
            >
              <div className="grid md:grid-cols-[0.8fr_1.2fr] items-stretch">
                <div className="relative min-h-[260px] md:min-h-full">
                  <img
                    src={testimonials[current].image}
                    alt={`Imagem de workstation relacionada ao depoimento de ${testimonials[current].name}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                </div>

                <div className="p-8 sm:p-12 text-center md:text-left">
                  <div className="flex justify-center md:justify-start gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={20} className="fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-lg sm:text-xl text-foreground mb-8 leading-relaxed">
                    "{testimonials[current].text}"
                  </p>
                  <p className="font-heading font-semibold text-foreground">{testimonials[current].name}</p>
                  <p className="text-sm text-muted-foreground">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-3 rounded-full border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === current ? "gradient-bg w-6" : "bg-muted"}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="p-3 rounded-full border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default TestimonialsSection;
