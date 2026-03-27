import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Marquee } from "./ui/Marquee";
import SectionWrapper from "./SectionWrapper";
import { fadeUp } from "@/lib/constants";
import { LP_BG_LIGHT, LP_GRADIENT_MARQUEE_L, LP_GRADIENT_MARQUEE_R, LP_SECTION_Y } from "@/lib/lp-ui";

const reviews = [
  {
    name: "Carlos Henrique Souza",
    role: "Motion Designer",
    body: "Depois que começamos a usar as máquinas da Hazap, o tempo de render caiu quase pela metade. Isso impactou direto na produtividade da equipe.",
    initials: "CH",
  },
  {
    name: "Mariana Alves Ribeiro",
    role: "Arquiteta BIM",
    body: "Trabalho com modelagem 3D e nunca tive uma workstation tão estável. Simplesmente não trava.",
    initials: "MA",
  },
  {
    name: "Rafael Mendes Costa",
    role: "Engenheiro de Simulação",
    body: "A performance em simulações pesadas melhorou absurdamente. Vale cada centavo.",
    initials: "RM",
  },
  {
    name: "Juliana Fernandes",
    role: "Diretora de Arte",
    body: "O atendimento foi muito diferente do padrão. Entenderam exatamente o que eu precisava antes de montar a máquina.",
    initials: "JF",
  },
  {
    name: "Bruno Carvalho Lima",
    role: "Dev Backend",
    body: "Rodar múltiplos containers e serviços pesados ficou tranquilo. Antes era um caos.",
    initials: "BC",
  },
  {
    name: "Thiago Martins Rocha",
    role: "Coordenador BIM",
    body: "Uso para projetos em BIM e a diferença foi gritante. Ganhei velocidade e precisão no fluxo de trabalho.",
    initials: "TM",
  },
  {
    name: "Fernanda Gomes Batista",
    role: "Cientista de Dados",
    body: "Trabalho com IA e datasets grandes. A máquina aguenta sem engasgar.",
    initials: "FG",
  },
  {
    name: "Lucas Andrade Silva",
    role: "Desenvolvedor Full-Stack",
    body: "Saí de um setup comum pra um nível profissional. Mudou totalmente minha rotina.",
    initials: "LA",
  },
  {
    name: "Patrícia Nunes Oliveira",
    role: "Arquiteta",
    body: "A renderização que levava horas agora termina em minutos. Isso mudou minha entrega com clientes.",
    initials: "PN",
  },
  {
    name: "Eduardo Pereira Santos",
    role: "Engenheiro Mecânico",
    body: "Excelente construção, ótimo airflow e zero dor de cabeça.",
    initials: "EP",
  },
  {
    name: "Gabriel Teixeira Ramos",
    role: "Desenvolvedor Unreal",
    body: "Uso com Unreal Engine e ficou absurdo. Fluidez total mesmo em cenas pesadas.",
    initials: "GT",
  },
  {
    name: "Camila Rocha Freitas",
    role: "Product Designer",
    body: "Me senti segura desde o primeiro contato. Não é só vender, eles realmente orientam.",
    initials: "CR",
  },
  {
    name: "André Luiz Barbosa",
    role: "Dev Sênior",
    body: "Compilo projetos grandes muito mais rápido. Ganho de tempo real no dia a dia.",
    initials: "AL",
  },
  {
    name: "Beatriz Costa Menezes",
    role: "UX Designer",
    body: "Design impecável e performance ainda melhor. Setup ficou nível empresa grande.",
    initials: "BC",
  },
  {
    name: "Rodrigo Fernandes Pacheco",
    role: "Diretor de Vídeo",
    body: "Trabalho com edição de vídeo 4K e nunca mais tive travamento.",
    initials: "RF",
  },
  {
    name: "Vanessa Martins Duarte",
    role: "ML Engineer",
    body: "A máquina chegou pronta pra uso e já performando no máximo. Isso fez diferença.",
    initials: "VM",
  },
  {
    name: "Leonardo Alves Pinto",
    role: "Engenheiro de Software",
    body: "Ambiente de desenvolvimento ficou muito mais fluido. Rodar tudo local agora é viável.",
    initials: "LA",
  },
  {
    name: "Renata Souza Carvalho",
    role: "Designer Gráfica",
    body: "Consegui escalar meus projetos sem me preocupar com hardware.",
    initials: "RS",
  },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({
  name,
  role,
  body,
  initials,
  className,
}: {
  name: string;
  role: string;
  body: string;
  initials: string;
  className?: string;
}) => (
  <figure
    className={cn(
      "card-light relative h-full cursor-pointer overflow-hidden p-4 transition-all sm:p-5",
      className ?? "mx-auto w-full max-w-sm",
    )}
  >
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
        {initials}
      </div>
      <div className="flex flex-col text-left">
        <figcaption className="text-sm font-semibold text-zinc-900">{name}</figcaption>
        <p className="text-xs text-zinc-500">{role}</p>
      </div>
    </div>
    <blockquote className="mt-4 text-sm leading-relaxed text-zinc-600">"{body}"</blockquote>
  </figure>
);

const socialProofStats = [
  { value: "+120", label: "workstations entregues" },
  { value: "+30", label: "empresas atendidas" },
  { value: "–40%", label: "no tempo médio de render" },
  { value: "98%", label: "uptime nos primeiros 3 meses" },
];

const TestimonialsSection = () => (
  <SectionWrapper
    number="08"
    id="depoimentos"
    className={`overflow-x-clip ${LP_BG_LIGHT} ${LP_SECTION_Y}`}
  >
    <div className="w-full px-page">
      <motion.div {...fadeUp} className="mx-auto mb-4 w-full max-w-none text-center sm:mb-5">
        <h2 className="font-heading flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-2xl font-extrabold leading-tight tracking-[-0.03em] text-zinc-900 sm:text-4xl lg:text-5xl">
          <span>Quem já evoluiu a operação com a</span>
          <span className="gradient-text">Hazap</span>
        </h2>
        <p className="mt-2 text-xs leading-snug text-zinc-500 sm:mt-3 sm:text-base sm:leading-relaxed">
          Relatos reais de profissionais que precisavam de mais estabilidade, velocidade e previsibilidade.
        </p>
      </motion.div>

      <motion.div
        {...fadeUp}
        className="mb-6 grid grid-cols-2 gap-4 sm:mb-7 sm:flex sm:flex-wrap sm:justify-center sm:gap-6 md:gap-8"
      >
        {socialProofStats.map((s) => (
          <div key={s.value} className="flex flex-col items-center text-center sm:min-w-[7rem]">
            <span className="font-heading text-2xl font-extrabold text-primary sm:text-3xl md:text-4xl">{s.value}</span>
            <span className="mt-1 max-w-[9.5rem] px-1 text-[11px] leading-snug text-zinc-500 sm:max-w-[130px] sm:text-xs md:text-sm">
              {s.label}
            </span>
          </div>
        ))}
      </motion.div>
    </div>

    <div className="relative space-y-3 overflow-hidden">
      <Marquee pauseOnHover className="[--duration:22s]">
        {firstRow.map((review) => (
          <ReviewCard
            key={`marquee-1-${review.name}`}
            {...review}
            className="w-[min(18rem,calc(100vw-2.5rem))] shrink-0 sm:w-72"
          />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:22s]">
        {secondRow.map((review) => (
          <ReviewCard
            key={`marquee-2-${review.name}`}
            {...review}
            className="w-[min(18rem,calc(100vw-2.5rem))] shrink-0 sm:w-72"
          />
        ))}
      </Marquee>
      <div className={`pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 md:w-28 ${LP_GRADIENT_MARQUEE_L}`} />
      <div className={`pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 md:w-28 ${LP_GRADIENT_MARQUEE_R}`} />
    </div>
  </SectionWrapper>
);

export default TestimonialsSection;
