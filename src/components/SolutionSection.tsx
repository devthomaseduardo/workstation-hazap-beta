import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const phases = [
  {
    step: "01",
    title: "Mapeamento do workload",
    body: "Inventário de software, simultaneidade real, tamanho de projeto e picos, não checklist genérico.",
  },
  {
    step: "02",
    title: "Dimensionamento sob restrições",
    body: "CPU, GPU, RAM e I/O alinhados ao gargalo observado: render, viewport, compilação ou VRAM.",
  },
  {
    step: "03",
    title: "Validação antes do fechamento",
    body: "Cruzamos cenário com margem operacional e plano de expansão para evitar equipamento obsoleto em seis meses.",
  },
] as const;

const SolutionSection = () => (
  <SectionWrapper number="03" id="solucao" className="border-t border-border/60 bg-background py-28 sm:py-36 lg:py-40">
    <div className="mx-auto max-w-3xl px-6 sm:px-10">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.45 }}
        className="mb-24 sm:mb-32"
      >
        <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.26em] text-primary">Como a Hazap trabalha</p>
        <h2 className="font-heading text-[clamp(1.75rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground">
          Engenharia de workstation, não vitrine de peças.
        </h2>
        <p className="mt-8 text-lg leading-[1.65] text-muted-foreground sm:text-xl">
          Processo consultivo para eliminar gargalos e aumentar vazão, com especificação que se sustenta na conversa com seu
          time.
        </p>
      </motion.div>

      <div className="flex flex-col gap-20 sm:gap-24">
        {phases.map((phase, i) => (
          <motion.div
            key={phase.step}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-12 lg:gap-16"
          >
            <span className="font-mono text-4xl font-light tabular-nums text-primary/90 sm:text-5xl lg:text-6xl">
              {phase.step}
            </span>
            <div>
              <h3 className="mb-4 font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {phase.title}
              </h3>
              <p className="max-w-xl text-base leading-[1.7] text-muted-foreground sm:text-lg">{phase.body}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </SectionWrapper>
);

export default SolutionSection;
