import { Button } from "@/components/ui/button";
import { Shield, Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface HeaderProps {
  onNavigate?: (section: string) => void;
}

export default function Header({ onNavigate }: HeaderProps) {
  const { theme, setTheme } = useTheme();

  const scrollToSection = (sectionId: string) => {
    console.log(`Scrolling to ${sectionId} section`);
    onNavigate?.(sectionId);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Shield className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-foreground">SecureX</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Button 
              variant="ghost" 
              data-testid="button-nav-help"
              onClick={() => scrollToSection('features')}
              className="text-foreground hover-elevate"
            >
              Help
            </Button>
            <Button 
              variant="ghost" 
              data-testid="button-nav-services"
              onClick={() => scrollToSection('services')}
              className="text-foreground hover-elevate"
            >
              Services
            </Button>
            <Button 
              data-testid="button-get-started"
              onClick={() => scrollToSection('upload')}
              className="hover-elevate"
            >
              Get Started
            </Button>
          </nav>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            data-testid="button-theme-toggle"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="hover-elevate"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </header>
  );
}