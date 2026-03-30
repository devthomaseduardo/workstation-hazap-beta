/** Número oficial Hazap (E.164, sem +). Usado em `WhatsappRedirect` e como referência única. */
export const WHATSAPP_E164 = "5519991480117";

const whatsappAppPath = (msg: string) =>
  `${import.meta.env.BASE_URL}whatsapp?msg=${encodeURIComponent(msg)}`;

export const WHATSAPP_URL = whatsappAppPath(
  "Olá! Quero um diagnóstico técnico da minha operação (workstation Hazap).",
);

/** CTA por perfil profissional (slider de profissões). */
export const WHATSAPP_PROFILE_URL = (profile: string) =>
  whatsappAppPath(`Olá! Gostaria de saber mais sobre a workstation ideal para ${profile}.`);

/** CTA por cenário do benchmark (mensagem específica ao contexto de uso). */
export const WHATSAPP_BENCHMARK_URL = (scenarioLabel: string) =>
  whatsappAppPath(`Olá! Gostaria de saber mais sobre a workstation ideal para ${scenarioLabel}.`);

export const buildWhatsappRedirect = (msg: string) => whatsappAppPath(msg);

/** Mensagem específica do CTA fixo da barra de navegação. */
export const WHATSAPP_NAVBAR_URL = whatsappAppPath(
  "Olá! Vim pelo site da Hazap e quero fazer meu diagnóstico técnico gratuito.",
);

export const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
} as const;
