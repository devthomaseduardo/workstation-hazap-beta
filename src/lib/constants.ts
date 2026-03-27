/** Número oficial Hazap (E.164, sem +). Usado em `WhatsappRedirect` e como referência única. */
export const WHATSAPP_E164 = "5519991480117";

const WA_REDIRECT = "/#/whatsapp";

export const WHATSAPP_URL =
  `${WA_REDIRECT}?msg=${encodeURIComponent(
    "Olá! Quero um diagnóstico técnico da minha operação (workstation Hazap).",
  )}`;

/** CTA por perfil profissional (slider de profissões). */
export const WHATSAPP_PROFILE_URL = (profile: string) =>
  `${WA_REDIRECT}?msg=${encodeURIComponent(
    `Olá! Gostaria de saber mais sobre a workstation ideal para ${profile}.`,
  )}`;

/** CTA por cenário do benchmark (mensagem específica ao contexto de uso). */
export const WHATSAPP_BENCHMARK_URL = (scenarioLabel: string) =>
  `${WA_REDIRECT}?msg=${encodeURIComponent(
    `Olá! Gostaria de saber mais sobre a workstation ideal para ${scenarioLabel}.`,
  )}`;

export const buildWhatsappRedirect = (msg: string) =>
  `${WA_REDIRECT}?msg=${encodeURIComponent(msg)}`;

export const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
} as const;
