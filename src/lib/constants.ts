const WA_REDIRECT = "/#/whatsapp";

export const WHATSAPP_URL =
  `${WA_REDIRECT}?msg=${encodeURIComponent(
    "Olá! Quero um diagnóstico técnico da minha operação (workstation Hazap).",
  )}`;

export const WHATSAPP_PROFILE_URL = (profile: string) =>
  `${WA_REDIRECT}?msg=${encodeURIComponent(
    `Olá! Quero orientação sobre workstation para ${profile}.`,
  )}`;

export const buildWhatsappRedirect = (msg: string) =>
  `${WA_REDIRECT}?msg=${encodeURIComponent(msg)}`;

export const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
} as const;
