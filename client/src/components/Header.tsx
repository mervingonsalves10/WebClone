import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import logoImage from "@assets/Untitled design (2)_1758908332369.png";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white/50 backdrop-blur-md shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center" data-testid="logo-indoglobal">
            <img 
              src={logoImage} 
              alt="IndoGlobal Tours" 
              className="h-12 w-auto mr-3"
            />
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-foreground">IndoGlobal Tours</h1>
              <p className="text-xs text-muted-foreground">Dream. Explore. Discover.</p>
            </div>
          </div>

          {/* Desktop Navigation - Centered */}
          <nav className="hidden md:flex items-center space-x-8 absolute left-1/2 transform -translate-x-1/2">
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
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-white/70 backdrop-blur-md">
            <div className="px-4 py-4 space-y-3">
              <a 
                href="#" 
                className="block text-foreground hover:text-primary font-medium transition-colors"
                data-testid="mobile-nav-upcoming-tours"
              >
                Upcoming Tours
              </a>
              <a 
                href="#" 
                className="block text-muted-foreground hover:text-primary font-medium transition-colors"
                data-testid="mobile-nav-destinations"
              >
                Destinations
              </a>
              <a 
                href="#" 
                className="block text-muted-foreground hover:text-primary font-medium transition-colors"
                data-testid="mobile-nav-gallery"
              >
                Gallery
              </a>
              <a 
                href="#" 
                className="block text-muted-foreground hover:text-primary font-medium transition-colors"
                data-testid="mobile-nav-reviews"
              >
                Reviews
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}