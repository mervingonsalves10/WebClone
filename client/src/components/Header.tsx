import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center" data-testid="logo-indoglobal">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mr-3">
              <span className="text-white font-bold text-sm">IG</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">IndoGlobal Tours</h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a 
              href="#" 
              className="text-foreground hover:text-primary font-medium transition-colors"
              data-testid="nav-home"
            >
              Home
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary font-medium transition-colors"
              data-testid="nav-calendar"
            >
              Calendar
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary font-medium transition-colors"
              data-testid="nav-services"
            >
              Services
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-primary font-medium transition-colors"
              data-testid="nav-contact"
            >
              Contact
            </a>
          </nav>

          {/* Mobile menu button */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="md:hidden"
            data-testid="button-mobile-menu"
          >
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}