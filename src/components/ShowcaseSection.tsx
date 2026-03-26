import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_URL } from "@/lib/constants";

const pcs = [
  {
    image: "/pcs/pc-preto-hazap.png",
    tag: "Performance",
    title: "Construída para aguentar",
    desc: "Carga máxima, dia após dia. Componentes selecionados para operação profissional contínua.",
    size: "large",
  },
  {
    image: "/pcs/pc-branco-hexagonal.png",
    tag: "Design & Engenharia",
    title: "Forma e função no mesmo nível",
    desc: "Estética premium sem abrir mão de performance real.",
    size: "small",
  },
  {
    image: "/pcs/pc-laranja-hazap.png",
    tag: "Identidade",
    title: "Com a sua cara",
    desc: "Personalização visual alinhada à identidade do seu studio ou empresa.",
    size: "small",
  },
  {
    image: "/pcs/pc-interno-azul.png",
    tag: "Hardware",
    title: "Dentro do que importa",
    desc: "GeForce RTX, cooling líquido e cabos gerenciados. Tudo especificado para o seu workload.",
    size: "medium",
  },
  {
    image: "/pcs/pc-branco-hexagonal-2.png",
    tag: "Premium",
    title: "Quando a vitrine também é o produto",
    desc: "Torre de vidro temperado. Presença que comunica antes mesmo de ligar.",
    size: "medium",
  },
];

const ShowcaseSection = () => (
  <section id="portfolio" className="overflow-hidden bg-[#000000] py-20 sm:py-24">
    <div className="mx-auto max-w-6xl px-6 sm:px-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 sm:mb-16"
      >
        <h2 className="font-heading text-3xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
          Não existe uma máquina{" "}
          <span className="gradient-text">para tudo.</span>
          <br className="hidden sm:block" />
          {" "}Existe a <span className="gradient-text">sua.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          Cada workstation é dimensionada a partir do seu fluxo real  software, carga simultânea e objetivo de entrega.
        </p>
      </motion.div>
    </div>

    <div className="mx-auto max-w-6xl px-6 sm:px-10">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="group relative col-span-2 overflow-hidden rounded-2xl lg:col-span-2"
        >
          <img
            src={pcs[0].image}
            alt={pcs[0].title}
            className="h-[280px] w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03] sm:h-[360px] lg:h-[440px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 p-5 sm:p-7">
            <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
              {pcs[0].tag}
            </span>
            <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">{pcs[0].title}</h3>
            <p className="mt-1.5 max-w-sm text-sm text-zinc-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {pcs[0].desc}
            </p>
          </div>
        </motion.div>

        {pcs.slice(1, 3).map((pc, i) => (
          <motion.div
            key={pc.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (i + 1) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-2xl"
          >
            <img
              src={pc.image}
              alt={pc.title}
              className="h-[180px] w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04] sm:h-[210px] lg:h-[210px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-4">
              <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.25em] text-primary">
                {pc.tag}
              </span>
              <h3 className="font-heading text-sm font-bold leading-snug text-white sm:text-base">
                {pc.title}
              </h3>
            </div>
          </motion.div>
        ))}

        {pcs.slice(3, 5).map((pc, i) => (
          <motion.div
            key={pc.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (i + 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-2xl"
          >
            <img
              src={pc.image}
              alt={pc.title}
              className="h-[200px] w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04] sm:h-[240px] lg:h-[260px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5">
              <span className="mb-1.5 block text-[9px] font-bold uppercase tracking-[0.25em] text-primary">
                {pc.tag}
              </span>
              <h3 className="font-heading text-base font-bold text-white sm:text-lg">{pc.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:text-sm">
                {pc.desc}
              </p>
            </div>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center justify-center gap-5 overflow-hidden rounded-2xl bg-primary/10 px-6 py-10 text-center"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,rgba(255,98,0,0.18),transparent)]" />
          <p className="relative font-heading text-lg font-extrabold leading-snug text-white sm:text-xl">
            A sua workstation começa com uma conversa.
          </p>
          <motion.a
            href={WHATSAPP_URL}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="relative inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/30"
          >
            <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden />
            Quero a minha
          </motion.a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default ShowcaseSection;
