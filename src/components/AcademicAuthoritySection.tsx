import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { GraduationCap, ArrowUpRight, ShieldCheck, Globe, Users, Zap } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsappRedirect } from "@/lib/constants";
import { LP_BG_DARK, LP_SECTION_Y } from "@/lib/lp-ui";

const academicData = {
  trustTitle: "Confiança que vem da prática.",
  trustIntro:
    "Mais de 11 anos entregando workstations de altíssima performance para as maiores empresas e instituições de ensino do Brasil.",
  trustBullets: [
    { label: "Laboratórios", value: "Alto nível", icon: ShieldCheck },
    { label: "Projetos", value: "Customizados", icon: Zap },
    { label: "Ensino", value: "Técnico e superior", icon: Users },
  ] satisfies { label: string; value: string; icon: LucideIcon }[],
  eyebrow: "Autoridade acadêmica",
  title: "Faculdades e instituições",
  subtitle: "Fundações de fomento, universidades e parcerias institucionais ligadas à nossa atuação.",
  institutions: [
    {
      id: 1,
      shortName: "CNPQ",
      name: "Conselho Nacional de Desenvolvimento Científico e Tecnológico",
      detail: "Órgão federal · Pesquisa",
      href: "https://www.gov.br/cnpq/pt-br",
    },
    {
      id: 2,
      shortName: "FAPES",
      name: "Fundação de Amparo à Pesquisa do Espírito Santo",
      detail: "Fomento · Espírito Santo",
      href: "https://fapes.es.gov.br/",
    },
    {
      id: 3,
      shortName: "FAPESP",
      name: "Fundação de Amparo à Pesquisa do Estado de São Paulo",
      detail: "Fomento · São Paulo",
      href: "https://fapesp.br/",
    },
    {
      id: 4,
      shortName: "FUNCAMP",
      name: "Fundação Universitária de Desenvolvimento da Unicamp",
      detail: "Apoio institucional · UNICAMP",
      href: "https://www.funcamp.unicamp.br/portal",
    },
    {
      id: 5,
      shortName: "FEPAF",
      name: "Fundação de Estudos e Pesquisas Agrícolas e Florestais",
      detail: "Pesquisa agrícola e florestal · SP",
      href: "https://www.fepaf.org.br/",
    },
    {
      id: 6,
      shortName: "UFES",
      name: "Universidade Federal do Espírito Santo",
      detail: "Universidade federal",
      href: "https://www.ufes.br/",
    },
    {
      id: 7,
      shortName: "UNESP",
      name: "Universidade Estadual Paulista",
      detail: "Universidade estadual · SP",
      href: "https://www2.unesp.br/",
    },
    {
      id: 8,
      shortName: "UNICAMP",
      name: "Universidade Estadual de Campinas",
      detail: "Universidade estadual · SP",
      href: "https://www.unicamp.br/",
    },
    {
      id: 9,
      shortName: "UFMG",
      name: "Universidade Federal de Minas Gerais",
      detail: "Universidade federal · MG",
      href: "https://www.ufmg.br/",
    },
  ],
  ctaLine: "Sua instituição precisa de mais performance?",
  ctaLabel: "Consultar especialista",
  ctaMessage: "Olá! Gostaria de saber mais sobre workstations para laboratórios acadêmicos.",
};

const AcademicAuthoritySection = () => {
  const a = academicData;
  const ctaHref = buildWhatsappRedirect(a.ctaMessage);

  return (
    <section
      id="academico"
      className={`relative overflow-x-clip ${LP_BG_DARK} ${LP_SECTION_Y} md:py-12 lg:py-16 xl:py-20`}
      aria-labelledby="academico-heading"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-page">
        <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-12 lg:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-5 sm:p-8 lg:col-span-7 lg:rounded-[2.5rem] lg:p-10 xl:p-12"
          >
            <div
              className="pointer-events-none absolute -right-8 -top-8 opacity-[0.035] sm:-right-10 sm:-top-10"
              aria-hidden
            >
              <GraduationCap className="h-36 w-36 text-white sm:h-48 sm:w-48 md:h-64 md:w-64" strokeWidth={1} />
            </div>

            <div className="relative">
              <div className="mb-5 flex items-center gap-2.5 sm:mb-6 md:mb-8">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A00]/90" aria-hidden />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF5A00]/90 sm:text-[11px] sm:tracking-[0.28em]">
                  {a.eyebrow}
                </span>
              </div>

              <h2
                id="academico-heading"
                className="mb-5 font-heading text-2xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:mb-6 sm:text-3xl md:mb-8 md:text-4xl lg:text-5xl"
              >
                {a.trustTitle}
              </h2>

              <p className="mb-8 max-w-xl text-sm font-medium leading-relaxed text-white/45 sm:mb-10 sm:text-base md:mb-12 md:text-lg">
                {a.trustIntro}
              </p>
            </div>

            <div className="relative grid grid-cols-1 gap-3 xs:grid-cols-3 sm:gap-4">
              {a.trustBullets.map((bullet) => {
                const Icon = bullet.icon;
                return (
                  <div
                    key={bullet.label}
                    className="group/item flex flex-col gap-2.5 rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition-colors hover:border-white/10 sm:gap-3 sm:p-5"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-white/40 transition-colors group-hover/item:text-[#FF5A00]/80 sm:h-[18px] sm:w-[18px]"
                      aria-hidden
                    />
                    <div>
                      <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-white/35 sm:tracking-widest">
                        {bullet.label}
                      </p>
                      <p className="font-heading text-xs font-bold tracking-tight text-white sm:text-sm">{bullet.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.08 }}
            className="relative flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-5 sm:p-8 lg:col-span-5 lg:rounded-[2.5rem] lg:p-9 xl:p-10"
          >
            <div className="mb-6 flex items-start gap-3 sm:mb-7">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#FF5A00]/90">
                <Globe className="h-5 w-5" aria-hidden />
              </div>
              <div className="min-w-0">
                <h3 className="font-heading text-base font-bold leading-snug tracking-tight text-white sm:text-lg">
                  {a.title}
                </h3>
                <p className="mt-1 text-[10px] leading-snug text-white/40 sm:text-xs sm:leading-relaxed">
                  {a.subtitle}
                </p>
              </div>
            </div>

            <div className="flex max-h-[min(62vh,520px)] flex-1 flex-col gap-2.5 overflow-y-auto overflow-x-hidden pr-1 sm:max-h-[min(58vh,560px)] sm:gap-3 sm:pr-2">
              {a.institutions.map((inst) => (
                <motion.a
                  key={inst.id}
                  href={inst.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  className="group/inst flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-white/5 bg-black/25 p-3 transition-colors hover:border-[#FF5A00]/25 hover:bg-black/35 sm:gap-4 sm:p-4"
                  aria-label={`${inst.name} — abrir site em nova aba`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/40 shadow-inner sm:h-11 sm:w-11">
                      <span className="text-[10px] font-bold text-white/45 sm:text-[11px]">{inst.shortName}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-heading text-xs font-bold tracking-tight text-white sm:text-sm sm:whitespace-normal">
                        {inst.name}
                      </p>
                      <p className="mt-0.5 text-[9px] uppercase leading-snug tracking-wider text-white/35 sm:text-[10px] sm:tracking-widest">
                        {inst.detail}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-white/15 transition-colors group-hover/inst:text-[#FF5A00]/70" aria-hidden />
                </motion.a>
              ))}
            </div>

            <div className="mt-6 sm:mt-7">
              <div className="flex flex-col gap-1.5 text-[9px] font-medium uppercase tracking-wider text-white/28 sm:flex-row sm:items-center sm:justify-between sm:text-[10px] sm:tracking-widest">
                <span>Links oficiais das instituições</span>
                <span className="tabular-nums text-white/35">Brasil</span>
              </div>
            </div>
          </motion.div>

          {/* CTA discreto — substitui o bloco laranja */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-stretch gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6 lg:col-span-12 md:rounded-[2rem] md:p-8"
          >
            <p className="text-center text-sm text-white/65 sm:text-left sm:text-base">{a.ctaLine}</p>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-bold text-white transition-colors hover:border-[#FF5A00]/40 hover:bg-[#FF5A00]/10 hover:text-white sm:w-auto sm:gap-2.5 sm:px-6"
            >
              <FaWhatsapp className="h-5 w-5 shrink-0 text-[#FF5A00]" aria-hidden />
              {a.ctaLabel}
              <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AcademicAuthoritySection;
