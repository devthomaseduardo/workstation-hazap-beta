import { ArrowUp } from "lucide-react";

const logo = "/logos/logo-texto-branco.png";

const Footer = () => (
  <footer className="border-t border-zinc-800 bg-zinc-950 py-10 sm:py-12">
    <div className="container mx-auto px-6 sm:px-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Hazap" className="h-9 w-auto" />
          <p className="text-sm text-zinc-500">Campinas - SP</p>
        </div>

        <div className="flex items-center gap-6">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} Hazap. Todos os direitos reservados.
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Voltar ao topo"
            className="group flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 text-zinc-400 transition-all duration-300 hover:border-primary hover:bg-primary/10 hover:text-primary"
          >
            <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
