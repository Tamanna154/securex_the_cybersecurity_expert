import { useState } from "react";
import AudioUpload from "@/components/AudioUpload";
import AudioRecorder from "@/components/AudioRecorder";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Mic, Shield, Moon, Sun } from "lucide-react";
import { useLocation } from "wouter";
import { useTheme } from "@/components/ThemeProvider";

export default function UploadPage() {
  const [, setLocation] = useLocation();
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background">
      {/* Simplified Header with only Home link */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-foreground">SecureX</span>
            </div>

            {/* Navigation - only Home link */}
            <nav className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                data-testid="button-nav-home"
                onClick={() => setLocation('/')}
                className="text-foreground hover-elevate"
              >
                Home
              </Button>
              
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
            </nav>
          </div>
        </div>
      </header>
      
      <main className="pt-20">
        {/* Header Section */}
        <section className="py-12 bg-muted/20">
          <div className="container mx-auto px-4 lg:px-8">

            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <Badge variant="outline" className="text-primary border-primary">
                Audio Fraud Detection
              </Badge>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
                Analyze Audio for Fraud
              </h1>
              <p className="text-xl text-foreground/70">
                Upload audio files or record live audio for instant AI-powered fraud detection analysis. 
                Get detailed results in seconds with enterprise-grade accuracy.
              </p>
            </div>
          </div>
        </section>

        {/* Analysis Tools */}
        <section className="py-12">
          <div className="container mx-auto px-4 lg:px-8">
            <Tabs defaultValue="upload" className="max-w-4xl mx-auto">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="upload" className="flex items-center gap-2" data-testid="tab-upload">
                  <Upload className="w-4 h-4" />
                  Upload Files
                </TabsTrigger>
                <TabsTrigger value="record" className="flex items-center gap-2" data-testid="tab-record">
                  <Mic className="w-4 h-4" />
                  Live Recording
                </TabsTrigger>
              </TabsList>

              <TabsContent value="upload" className="space-y-8">
                <AudioUpload />
              </TabsContent>

              <TabsContent value="record" className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    Record Live Audio
                  </h3>
                  <p className="text-foreground/70 max-w-2xl mx-auto">
                    Use your microphone to record audio directly in the browser. 
                    Perfect for testing voice samples or analyzing live conversations.
                  </p>
                </div>
                <AudioRecorder />
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Instructions */}
        <section className="py-16 bg-muted/20">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
                How to Use SecureX Audio Analysis
              </h2>

              <div className="grid md:grid-cols-2 gap-8">
                <Card className="hover-elevate">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                        1
                      </div>
                      <h3 className="font-semibold text-card-foreground">Upload or Record</h3>
                    </div>
                    <p className="text-card-foreground/70">
                      Choose your preferred method: upload existing audio files (MP3, WAV, M4A, OGG) 
                      or record live audio using your microphone with real-time waveform visualization.
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover-elevate">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                        2
                      </div>
                      <h3 className="font-semibold text-card-foreground">AI Analysis</h3>
                    </div>
                    <p className="text-card-foreground/70">
                      Our advanced machine learning algorithms analyze the audio for signs of manipulation, 
                      deepfakes, voice synthesis, and other fraud indicators in real-time.
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover-elevate">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                        3
                      </div>
                      <h3 className="font-semibold text-card-foreground">Get Results</h3>
                    </div>
                    <p className="text-card-foreground/70">
                      Receive detailed analysis results including fraud probability scores, confidence metrics, 
                      risk levels, and comprehensive threat assessments within seconds.
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover-elevate">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                        4
                      </div>
                      <h3 className="font-semibold text-card-foreground">Take Action</h3>
                    </div>
                    <p className="text-card-foreground/70">
                      Use the analysis results to make informed security decisions. Download reports, 
                      integrate with your existing systems via API, or escalate high-risk detections.
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Security Notice */}
              <Card className="mt-12 bg-muted/30">
                <CardContent className="p-6 text-center space-y-4">
                  <h3 className="text-lg font-semibold text-card-foreground flex items-center justify-center gap-2">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    Enterprise Security & Privacy
                  </h3>
                  <p className="text-card-foreground/70 max-w-2xl mx-auto">
                    All audio processing happens securely with end-to-end encryption. We don't store your audio files. 
                    Analysis is performed in real-time and results are delivered directly to you. 
                    SOC2 and ISO 27001 compliant.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}