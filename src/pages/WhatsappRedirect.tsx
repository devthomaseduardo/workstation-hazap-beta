import { useEffect } from "react";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Quero falar com o time Hazap sobre workstations.";

const WhatsappRedirect = () => {
  useEffect(() => {
    window.location.replace(WHATSAPP_URL);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6">
      <div className="max-w-md text-center space-y-4">
        <h1 className="text-2xl font-heading font-bold">Redirecionando para o WhatsApp…</h1>
        <p className="text-muted-foreground">
          Se não abrir automaticamente, toque no botão abaixo para continuar a conversa com nosso consultor técnico.
        </p>
        <a
          href={WHATSAPP_URL}
          className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Abrir WhatsApp
        </a>
      </div>
    </main>
  );
};

export default WhatsappRedirect;
