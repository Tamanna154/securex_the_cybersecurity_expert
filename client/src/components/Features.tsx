import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Mic, 
  Brain, 
  Shield, 
  Zap, 
  FileAudio, 
  BarChart3,
  Lock,
  Globe
} from "lucide-react";

const features = [
  {
    icon: Mic,
    title: "Live Audio Recording",
    description: "Record audio directly in your browser with real-time waveform visualization and high-quality capture.",
    badge: "Real-time",
    color: "text-primary"
  },
  {
    icon: FileAudio,
    title: "File Upload Analysis",
    description: "Upload audio files with drag-and-drop support. Supports MP3, WAV, M4A and other major formats.",
    badge: "Multi-format",
    color: "text-accent"
  },
  {
    icon: Brain,
    title: "AI-Powered Detection",
    description: "Advanced machine learning algorithms trained on millions of samples to detect sophisticated audio manipulation.",
    badge: "ML/AI",
    color: "text-primary"
  },
  {
    icon: Zap,
    title: "Real-time Processing",
    description: "Get fraud detection results in seconds, not minutes. Perfect for live call monitoring and verification.",
    badge: "< 3 seconds",
    color: "text-accent"
  },
  {
    icon: BarChart3,
    title: "Detailed Analytics",
    description: "Comprehensive fraud probability scores with confidence metrics and detailed analysis breakdowns.",
    badge: "99.8% accuracy",
    color: "text-primary"
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description: "End-to-end encryption, zero data retention, and compliance with SOC2 and ISO 27001 standards.",
    badge: "Certified",
    color: "text-accent"
  },
  {
    icon: Globe,
    title: "API Integration",
    description: "Easy-to-use REST API for seamless integration with your existing systems and workflows.",
    badge: "REST API",
    color: "text-primary"
  },
  {
    icon: Shield,
    title: "Threat Intelligence",
    description: "Continuously updated with the latest fraud patterns and attack vectors from our security research team.",
    badge: "24/7 updates",
    color: "text-accent"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="text-primary border-primary">
            Features & Capabilities
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Advanced Audio Fraud Detection
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Comprehensive cybersecurity tools designed to protect your organization 
            from sophisticated voice-based attacks and audio manipulation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="hover-elevate border-card-border bg-card transition-all duration-300"
              data-testid={`card-feature-${index}`}
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <feature.icon className={`w-8 h-8 ${feature.color} mb-2`} />
                  <Badge variant="secondary" className="text-xs">
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-lg text-card-foreground">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-card-foreground/70 leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-border">
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-primary">99.8%</div>
            <div className="text-foreground/70">Detection Accuracy</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-primary">&lt; 3s</div>
            <div className="text-foreground/70">Analysis Time</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-primary">2M+</div>
            <div className="text-foreground/70">Audio Samples Trained</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-primary">24/7</div>
            <div className="text-foreground/70">Threat Monitoring</div>
          </div>
        </div>
      </div>
    </section>
  );
}