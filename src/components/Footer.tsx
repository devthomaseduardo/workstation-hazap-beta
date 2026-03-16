import logo from "@/assets/logo-hazap.png";

const Footer = () => (
  <footer className="py-12 bg-background border-t border-border">
    <div className="container mx-auto px-4 text-center">
      <img src={logo} alt="Hazap" className="h-10 mx-auto mb-4" />
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Hazap. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
