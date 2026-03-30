import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_E164 } from "@/lib/constants";
import { publicUrl } from "@/lib/publicUrl";

const WHATSAPP_NUMBER = WHATSAPP_E164;
const DEFAULT_MSG = "Olá! Vim pelo site da Hazap e gostaria de solicitar um atendimento personalizado.";
const REDIRECT_DELAY = 3000;

const WhatsappRedirect = () => {
  const [searchParams] = useSearchParams();
  const [countdown, setCountdown] = useState(3);

  const msg = searchParams.get("msg") || DEFAULT_MSG;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

  useEffect(() => {
    const timerRedirect = setTimeout(() => {
      window.location.href = whatsappUrl;
    }, REDIRECT_DELAY);

    const timerCountdown = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timerCountdown);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearTimeout(timerRedirect);
      clearInterval(timerCountdown);
    };
  }, [whatsappUrl]);

  return (
    <main
      className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-black to-neutral-900 text-white px-page"
      role="main"
      aria-label="Redirecionamento para atendimento via WhatsApp"
    >
      <header className="fixed top-0 left-0 w-full bg-primary text-white text-center py-3 text-sm font-semibold z-30 shadow-md">
        Atendimento rápido e personalizado via WhatsApp
      </header>

      <section className="flex flex-col items-center text-center max-w-md space-y-8 mt-14">
        <img
          src={publicUrl("/logos/logo-hazap-nova.png")}
          alt="Hazap"
          className="w-24 h-24 object-contain animate-bounce"
          loading="eager"
        />

        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
            Preparando seu atendimento exclusivo
          </h1>
          <p className="text-gray-300 text-lg">
            Em <strong className="text-primary">{countdown}s</strong> você será
            direcionado para conversar com nosso especialista no WhatsApp.
          </p>
        </div>

        <div className="w-full max-w-xs bg-white/10 rounded-full h-1.5 overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all ease-linear"
            style={{
              width: `${((3 - countdown) / 3) * 100}%`,
              transitionDuration: "1000ms",
            }}
          />
        </div>

        <p className="text-sm text-gray-400">
          Caso não seja redirecionado automaticamente, clique no botão abaixo.
        </p>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          aria-label="Abrir WhatsApp para atendimento"
          className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-8 py-4 rounded-full transition-colors duration-300 w-full max-w-xs text-base shadow-lg shadow-[#25D366]/25"
        >
          <FaWhatsapp size={22} aria-hidden />
          Abrir WhatsApp Agora
        </a>
      </section>

      <footer className="fixed bottom-4 left-0 w-full text-center text-xs text-gray-500 z-20 px-page">
        Atendimento 100% seguro e confidencial · Hazap
      </footer>
    </main>
  );
};

export default WhatsappRedirect;
