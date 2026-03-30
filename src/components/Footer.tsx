import { ArrowUp } from "lucide-react";
import { LP_BG_DARK } from "@/lib/lp-ui";
import { publicUrl } from "@/lib/publicUrl";

const Footer = () => (
  <footer className={`${LP_BG_DARK} overflow-x-clip py-6 sm:py-8`}>
    <div className="mx-auto w-full max-w-7xl px-page">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <img src={publicUrl("/logos/logo-texto-branco.png")} alt="Hazap" className="h-8 w-auto sm:h-9" />
          <p className="text-xs text-zinc-500 sm:text-sm">Campinas - SP</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 md:gap-6">
          <p className="text-center text-xs leading-snug text-zinc-500 sm:text-left sm:text-sm">
            © {new Date().getFullYear()} Hazap. Todos os direitos reservados.
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Voltar ao topo"
            className="group mx-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-700 text-zinc-400 transition-all duration-300 hover:border-primary hover:bg-primary/10 hover:text-primary sm:mx-0 sm:h-9 sm:w-9"
          >
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
