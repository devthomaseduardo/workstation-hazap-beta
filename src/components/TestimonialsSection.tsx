import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Marquee } from "./ui/Marquee";
import pcWhite from "@/assets/pc-white.jpg";
import pcRed from "@/assets/pc-red.jpg";
import heroPc from "@/assets/hero-pc.jpg";
import pcOrange from "@/assets/pc-orange.jpg";
import SectionWrapper from "./SectionWrapper";

const reviews = [
  {
    name: "Carlos Mendes",
    username: "Diretor de Arte · StudioX",
    body: "After Effects, Premiere e Blender no mesmo fluxo sem gargalo. Ganhamos estabilidade na revisão e render.",
    img: pcWhite,
  },
  {
    name: "Ana Ribeiro",
    username: "Arquiteta · ArquiPlan",
    body: "Revit, Enscape e V-Ray mais consistentes. A previsibilidade nas entregas mudou o jogo.",
    img: pcRed,
  },
  {
    name: "Lucas Silva",
    username: "Eng. ML · DataFlow",
    body: "Config pensada para PyTorch, datasets grandes e uso contínuo de GPU. Iteramos local sem improviso.",
    img: heroPc,
  },
  {
    name: "Marina Costa",
    username: "Designer · PixelForge",
    body: "Menos espera para arquivos pesados e uma máquina pronta para crescer com o estúdio.",
    img: pcOrange,
  },
  {
    name: "Renato Alves",
    username: "Gerente de Projetos · InfraTech",
    body: "SolidWorks e simulação com estabilidade térmica e rebuilds mais rápidos.",
    img: pcWhite,
  },
  {
    name: "Fernanda Lima",
    username: "Coord. BIM · BimPro",
    body: "Viewport de BIM fluida mesmo com bibliotecas grandes. Reduziu o atrito nas revisões.",
    img: pcRed,
  },
  {
    name: "Thiago Moreira",
    username: "Head de Tecnologia · MotionLab",
    body: "Benchmarks prévios nos deram segurança para aprovar o investimento. O ganho de throughput foi imediato.",
    img: heroPc,
  },
  {
    name: "Patrícia Souza",
    username: "Gestora · CloudEdge",
    body: "Suporte pós-entrega fez diferença: ajustes rápidos conforme a equipe cresceu.",
    img: pcOrange,
  },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({ img, name, username, body }: { img: string; name: string; username: string; body: string }) => (
  <figure
    className={cn(
      "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border border-border bg-card/90 p-4",
      "hover:border-primary/40 hover:shadow-[0_10px_40px_rgba(255,138,0,0.12)] transition-all"
    )}
  >
    <div className="flex items-center gap-2">
      <img className="h-10 w-10 rounded-full object-cover" alt={name} src={img} />
      <div className="flex flex-col text-left">
        <figcaption className="text-sm font-semibold text-foreground">{name}</figcaption>
        <p className="text-xs font-medium text-muted-foreground">{username}</p>
      </div>
    </div>
    <blockquote className="mt-3 text-sm leading-relaxed text-foreground/90">{body}</blockquote>
  </figure>
);

const TestimonialsSection = () => (
  <SectionWrapper number="08" id="depoimentos" className="py-24 bg-background">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mb-4">
          Relatos de quem buscava <span className="gradient-text">mais previsibilidade</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Depoimentos contínuos em movimento, mostrando como cada operação ganhou estabilidade.
        </p>
      </motion.div>

      <div className="relative space-y-4 overflow-hidden">
        <Marquee pauseOnHover className="[--duration:18s]">
          {firstRow.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:18s]">
          {secondRow.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
      </div>
    </div>
  </SectionWrapper>
);

export default TestimonialsSection;
