import logo from "@/assets/logo-hazap.png";
import { HeadphonesIcon, Shield } from "lucide-react";

const Footer = () => (
  <footer className="py-16 bg-background border-t border-border">
    <div className="container mx-auto px-4">
      <div className="grid sm:grid-cols-3 gap-12 mb-12">
        {/* Brand */}
        <div>
          <img src={logo} alt="Hazap" className="h-10 mb-4" />
          <p className="text-sm text-muted-foreground max-w-xs">
            Consultoria e workstations profissionais dimensionadas para equipes e operações críticas.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-heading font-semibold text-foreground mb-4">Navegação</h4>
          <div className="flex flex-col gap-2">
            {["Soluções", "Diferenciais", "Softwares", "Depoimentos", "FAQ"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {l}
              </a>
            ))}
          </div>
        </div>

        {/* Trust seals */}
        <div>
          <h4 className="font-heading font-semibold text-foreground mb-4">Atendimento</h4>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-card border border-border">
              <Shield size={20} className="text-primary" />
            </div>
            <span className="text-sm text-muted-foreground">Consultoria técnica dedicada</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-card border border-border">
              <HeadphonesIcon size={20} className="text-primary" />
            </div>
            <span className="text-sm text-muted-foreground">Entrega nacional com suporte remoto</span>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-8 text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Hazap. Todos os direitos reservados.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
