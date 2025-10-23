import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-replikanti.svg";

export const Header = () => {
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
      <div className="bg-background/80 backdrop-blur-md border border-border rounded-2xl shadow-soft px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Replikanti" className="h-10 w-10" />
          <span className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            Replikanti
          </span>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <a href="#benefits" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Benefits
          </a>
          <a href="#faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            FAQ
          </a>
          <Button variant="hero" size="sm">
            Get Started
          </Button>
        </nav>
      </div>
    </header>
  );
};
