import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Services from "@/components/Services";
import AudioUpload from "@/components/AudioUpload";
import { useLocation } from "wouter";
import { useState, useRef } from "react";
import demoVideo from "@assets/Recording 2025-09-12 212225_1757692358379.mp4";

export default function Home() {
  const [, setLocation] = useLocation();
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleNavigation = (section: string) => {
    if (section === 'upload') {
      setLocation('/upload');
    }
  };

  const handleGetStarted = () => {
    setLocation('/upload');
  };

  const handleWatchDemo = () => {
    const demoSection = document.getElementById('demo-video');
    demoSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePlayVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onNavigate={handleNavigation} />
      
      <main>
        <Hero onGetStarted={handleGetStarted} onWatchDemo={handleWatchDemo} />
        <Features />
        
        {/* Demo Video Section */}
        <section id="demo-video" className="py-20 bg-muted/20">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
              See SecureX in Action
            </h2>
            <div className="max-w-4xl mx-auto">
              <div className="relative aspect-video bg-card border border-card-border rounded-2xl overflow-hidden hover-elevate">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover"
                  src={demoVideo}
                  onEnded={handleVideoEnded}
                  data-testid="video-demo"
                />
                {!isPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <button
                      onClick={handlePlayVideo}
                      className="w-20 h-20 bg-primary rounded-full flex items-center justify-center hover-elevate active-elevate-2 transition-transform"
                      data-testid="button-play-demo"
                    >
                      <svg className="w-10 h-10 text-primary-foreground ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="m9.5 16.5 7-4.5-7-4.5v9z"/>
                      </svg>
                    </button>
                  </div>
                )}
                {isPlaying && (
                  <div className="absolute top-4 right-4">
                    <button
                      onClick={handlePlayVideo}
                      className="w-10 h-10 bg-black/50 rounded-full flex items-center justify-center hover-elevate"
                      data-testid="button-pause-demo"
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <Testimonials />
        <Services />
        <AudioUpload />
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-card-border py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">SX</span>
                </div>
                <span className="text-xl font-bold text-card-foreground">SecureX</span>
              </div>
              <p className="text-card-foreground/70 text-sm">
                Advanced AI-powered audio fraud detection for enterprise security.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-card-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-card-foreground/70">
                <li>Features</li>
                <li>API Documentation</li>
                <li>Pricing</li>
                <li>Security</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-card-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-card-foreground/70">
                <li>About Us</li>
                <li>Blog</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-card-foreground mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-card-foreground/70">
                <li>Help Center</li>
                <li>Documentation</li>
                <li>Status</li>
                <li>Community</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-card-border pt-8 mt-8 text-center">
            <p className="text-card-foreground/50 text-sm">
              © 2024 SecureX. All rights reserved. Enterprise-grade cybersecurity solutions.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}