import { Button } from "@/components/ui/button";
import { Shield, Zap, Lock } from "lucide-react";

interface HeroProps {
  onGetStarted?: () => void;
  onWatchDemo?: () => void;
}

export default function Hero({ onGetStarted, onWatchDemo }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-32">
      {/* Clean gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-background" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 text-sm">
            <Shield className="w-4 h-4 text-primary" />
            <span className="text-primary font-medium">Advanced AI-Powered Detection</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
            Stop Audio Fraud
            <span className="text-primary block">Before It Strikes</span>
          </h1>

          {/* Subtext */}
          <p className="text-xl md:text-2xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
            SecureX uses cutting-edge AI to detect voice manipulation, deepfakes, and audio fraud in real-time. 
            Protect your organization with enterprise-grade cybersecurity.
          </p>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto pt-8">
            <div className="flex items-center gap-3 bg-card border border-card-border rounded-lg p-4">
              <Zap className="w-6 h-6 text-primary" />
              <span className="text-card-foreground font-medium">Real-time Analysis</span>
            </div>
            <div className="flex items-center gap-3 bg-card border border-card-border rounded-lg p-4">
              <Lock className="w-6 h-6 text-primary" />
              <span className="text-card-foreground font-medium">99.8% Accuracy</span>
            </div>
            <div className="flex items-center gap-3 bg-card border border-card-border rounded-lg p-4">
              <Shield className="w-6 h-6 text-primary" />
              <span className="text-card-foreground font-medium">Enterprise Security</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button 
              size="lg" 
              data-testid="button-hero-get-started"
              onClick={() => {
                console.log('Hero CTA clicked');
                onGetStarted?.();
              }}
              className="text-lg px-8 py-6 hover-elevate"
            >
              Get Started Free
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              data-testid="button-hero-demo"
              className="text-lg px-8 py-6 hover-elevate"
              onClick={() => {
                console.log('Watch demo clicked');
                onWatchDemo?.();
              }}
            >
              Watch Demo
            </Button>
          </div>
        </div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
    </section>
  );
}