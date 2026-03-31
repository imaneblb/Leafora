import logo from "@/assets/leafora-logo.png";

const Footer = () => (
  <footer className="border-t bg-card py-8">
    <div className="container flex flex-col items-center gap-2 text-center">
      <div className="flex items-center gap-2">
        <img src={logo} alt="Leafora" className="h-12 w-auto" />
        <span className="font-heading font-semibold text-foreground">Leafora</span>
      </div>
      <p className="text-sm text-muted-foreground">
        Helping farmers grow smarter with AI-powered recommendations.
      </p>
    </div>
  </footer>
);

export default Footer;
