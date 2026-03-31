import { Link } from "react-router-dom";
import logo from "@/assets/leafora-logo.png";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Leafora" className="h-20 w-auto" />
          <span className="font-heading text-xl font-bold text-foreground">Leafora</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Home
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
