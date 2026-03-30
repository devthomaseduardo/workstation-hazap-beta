import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { GraduationCap, ArrowUpRight, ShieldCheck, Globe, Users, Zap } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsappRedirect } from "@/lib/constants";
import { publicUrl } from "@/lib/publicUrl";
import { LP_BG_DARK } from "@/lib/lp-ui";

/** Altura fixa ≈ 3 instituições visíveis; o resto só por rolagem */
const INSTITUTIONS_VIEWPORT_CLASS = "h-[13.75rem] sm:h-[14.25rem]";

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
  subtitle: "Fundações, universidades e parcerias institucionais.",
  institutions: [
    {
      id: 1,
      shortName: "CNPQ",
      name: "Conselho Nacional de Desenvolvimento Científico e Tecnológico",
      detail: "Órgão federal · Pesquisa",
      href: "https://www.gov.br/cnpq/pt-br",
      logo: "/logos/institutions/cnpq.png",
    },
    {
      id: 2,
      shortName: "FAPES",
      name: "Fundação de Amparo à Pesquisa do Espírito Santo",
      detail: "Fomento · Espírito Santo",
      href: "https://fapes.es.gov.br/",
      logo: "/logos/institutions/fapes.png",
    },
    {
      id: 3,
      shortName: "FAPESP",
      name: "Fundação de Amparo à Pesquisa do Estado de São Paulo",
      detail: "Fomento · São Paulo",
      href: "https://fapesp.br/",
      logo: "/logos/institutions/fapesp.png",
    },
    {
      id: 4,
      shortName: "FUNCAMP",
      name: "Fundação Universitária de Desenvolvimento da Unicamp",
      detail: "Apoio · UNICAMP",
      href: "https://www.funcamp.unicamp.br/portal",
      logo: "/logos/institutions/funcamp.png",
    },
    {
      id: 5,
      shortName: "FEPAF",
      name: "Fundação de Estudos e Pesquisas Agrícolas e Florestais",
      detail: "Pesquisa agrícola · SP",
      href: "https://www.fepaf.org.br/",
      logo: "/logos/institutions/fepaf.png",
    },
    {
      id: 6,
      shortName: "UFES",
      name: "Universidade Federal do Espírito Santo",
      detail: "Universidade federal",
      href: "https://www.ufes.br/",
      logo: "/logos/institutions/ufes.png",
    },
    {
      id: 7,
      shortName: "UNESP",
      name: "Universidade Estadual Paulista",
      detail: "Universidade estadual · SP",
      href: "https://www2.unesp.br/",
      logo: "/logos/institutions/unesp.png",
    },
    {
      id: 8,
      shortName: "UNICAMP",
      name: "Universidade Estadual de Campinas",
      detail: "Universidade estadual · SP",
      href: "https://www.unicamp.br/",
      logo: "/logos/institutions/unicamp.png",
    },
    {
      id: 9,
      shortName: "UFMG",
      name: "Universidade Federal de Minas Gerais",
      detail: "Universidade federal · MG",
      href: "https://www.ufmg.br/",
      logo: "/logos/institutions/ufmg.png",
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
      className={`relative overflow-x-clip ${LP_BG_DARK} py-6 sm:py-8 md:py-9 lg:py-10`}
      aria-labelledby="academico-heading"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-page">
        <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12 lg:items-stretch lg:gap-5">
          {/* Cartão mais estreito: Confiança */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            className="group relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-4 sm:p-5 lg:col-span-5 lg:rounded-[1.75rem] lg:p-6"
          >
            <div className="pointer-events-none absolute -right-4 -top-4 opacity-[0.04] sm:-right-6 sm:-top-6" aria-hidden>
              <GraduationCap className="h-24 w-24 text-white sm:h-28 sm:w-28" strokeWidth={1} />
            </div>

            <div className="relative">
              <div className="mb-2 flex items-center gap-2 sm:mb-3">
                <span className="h-1 w-1 shrink-0 rounded-full bg-[#FF5A00]" aria-hidden />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF5A00]/90 sm:text-[11px]">
                  {a.eyebrow}
                </span>
              </div>

              <h2
                id="academico-heading"
                className="mb-2 max-w-xl font-heading text-xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:mb-3 sm:text-2xl md:text-3xl lg:text-[1.85rem] lg:leading-[1.15]"
              >
                {a.trustTitle}
              </h2>

              <p className="max-w-xl text-[13px] font-medium leading-snug text-white/45 sm:text-sm sm:leading-relaxed">
                {a.trustIntro}
              </p>
            </div>

            <div className="relative mt-3 grid grid-cols-1 gap-2 xs:grid-cols-3 sm:mt-4 sm:gap-2.5">
              {a.trustBullets.map((bullet) => {
                const Icon = bullet.icon;
                return (
                  <div
                    key={bullet.label}
                    className="group/item flex flex-col gap-1.5 rounded-xl border border-white/5 bg-white/[0.03] p-2.5 transition-colors hover:border-white/10 sm:gap-2 sm:p-3"
                  >
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-white/40 transition-colors group-hover/item:text-[#FF5A00]/80 sm:h-4 sm:w-4"
                      aria-hidden
                    />
                    <div>
                      <p className="mb-0.5 text-[9px] font-bold uppercase tracking-wider text-white/35">{bullet.label}</p>
                      <p className="font-heading text-[11px] font-bold leading-tight text-white sm:text-xs">{bullet.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-auto border-t border-white/10 pt-2.5 text-[10px] leading-snug text-white/40 sm:pt-3 sm:text-[11px]">
              <span className="font-semibold text-white/65">11+ anos</span>
              <span className="mx-1.5 text-white/25">·</span>
              <span>Montagem corporativa</span>
              <span className="mx-1.5 text-white/25">·</span>
              <span>Todo o Brasil</span>
            </p>
          </motion.div>

          {/* Cartão mais largo: instituições, mesma altura (stretch) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.06 }}
            className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-4 sm:p-5 lg:col-span-7 lg:rounded-[1.75rem] lg:p-6"
          >
            <div className="mb-2.5 flex shrink-0 items-start gap-2.5 sm:mb-3 sm:gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#FF5A00]/90">
                <Globe className="h-4 w-4" aria-hidden />
              </div>
              <div className="min-w-0">
                <h3 className="font-heading text-sm font-bold leading-snug text-white sm:text-base">{a.title}</h3>
                <p className="mt-0.5 text-[10px] leading-snug text-white/40 sm:text-xs">{a.subtitle}</p>
              </div>
            </div>

            <p id="academico-insts-hint" className="sr-only">
              Lista de {a.institutions.length} instituições: mostram-se três de cada vez; use a rolagem para ver as demais.
            </p>

            <div className={`shrink-0 overflow-hidden rounded-xl border border-white/5 bg-black/25 p-1 sm:p-1.5 ${INSTITUTIONS_VIEWPORT_CLASS}`}>
              <div
                role="region"
                aria-labelledby="academico-insts-hint"
                className="h-full overflow-y-auto overflow-x-hidden overscroll-y-contain pr-0.5 sm:pr-1"
              >
                <div className="flex flex-col gap-1.5 sm:gap-2">
                  {a.institutions.map((inst) => (
                    <a
                      key={inst.id}
                      href={inst.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/inst flex min-h-[4.25rem] cursor-pointer items-center justify-between gap-2 rounded-xl border border-white/5 bg-black/30 px-2 py-2 transition-colors hover:border-[#FF5A00]/30 hover:bg-black/45 sm:min-h-[4.375rem] sm:gap-2.5 sm:px-2.5 sm:py-2"
                      aria-label={`${inst.name} — abrir site em nova aba`}
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-2.5">
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 sm:h-9 sm:w-9 ${
                            inst.logo ? "bg-white p-1" : "bg-black/50"
                          }`}
                        >
                          {inst.logo ? (
                            <img
                              src={publicUrl(inst.logo)}
                              alt=""
                              className="h-full w-full object-contain"
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <span className="text-[9px] font-bold text-white/45">{inst.shortName}</span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="line-clamp-2 font-heading text-[11px] font-bold leading-snug text-white sm:text-xs">
                            {inst.name}
                          </p>
                          <p className="mt-0.5 text-[9px] uppercase tracking-wide text-white/35 sm:text-[10px]">{inst.detail}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/20 group-hover/inst:text-[#FF5A00]/80" aria-hidden />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="min-h-0 flex-1 lg:min-h-[2px]" aria-hidden />

            <p className="mt-2 shrink-0 text-[10px] leading-snug text-white/38 sm:mt-auto sm:text-[11px]">
              <span className="text-[#FF5A00]/80">↓</span> Role para ver todas ({a.institutions.length} instituições), cada item abre o site oficial.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: 0.08 }}
            className="flex flex-col items-stretch gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5 lg:col-span-12"
          >
            <p className="text-center text-sm text-white/65 sm:text-left">{a.ctaLine}</p>
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#FF5A00]/40 hover:bg-[#FF5A00]/10 sm:w-auto sm:px-5"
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
