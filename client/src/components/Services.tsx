import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Shield, 
  Phone, 
  Building, 
  Users, 
  FileCheck, 
  AlertTriangle,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const services = [
  {
    icon: Phone,
    title: "Call Center Protection",
    description: "Real-time voice fraud detection for customer service calls and phone banking operations.",
    features: [
      "Live call monitoring",
      "Instant fraud alerts",
      "Agent dashboard integration",
      "Call recording analysis"
    ],
    badge: "Real-time",
    popular: true
  },
  {
    icon: Building,
    title: "Enterprise Security Suite",
    description: "Comprehensive audio fraud protection for large organizations with custom integration support.",
    features: [
      "Multi-location deployment",
      "Custom API integration",
      "Advanced reporting",
      "24/7 security monitoring"
    ],
    badge: "Enterprise",
    popular: false
  },
  {
    icon: FileCheck,
    title: "Forensic Analysis",
    description: "Detailed investigation of suspicious audio files with court-ready documentation and evidence.",
    features: [
      "Deep audio analysis",
      "Expert testimony support",
      "Chain of custody tracking",
      "Detailed forensic reports"
    ],
    badge: "Investigation",
    popular: false
  },
  {
    icon: Users,
    title: "Identity Verification",
    description: "Voice biometric authentication and speaker identification for secure access control.",
    features: [
      "Speaker identification",
      "Voice enrollment",
      "Multi-factor authentication",
      "Liveness detection"
    ],
    badge: "Biometric",
    popular: false
  },
  {
    icon: AlertTriangle,
    title: "Threat Intelligence",
    description: "Continuous monitoring and analysis of emerging voice fraud techniques and attack patterns.",
    features: [
      "Real-time threat feeds",
      "Attack pattern analysis",
      "Industry advisories",
      "Preventive recommendations"
    ],
    badge: "Intelligence",
    popular: false
  },
  {
    icon: Shield,
    title: "Compliance & Audit",
    description: "Regulatory compliance support with detailed audit trails and compliance reporting.",
    features: [
      "Regulatory compliance",
      "Audit trail management",
      "Risk assessments",
      "Compliance reporting"
    ],
    badge: "Compliance",
    popular: false
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="text-primary border-primary">
            Security Services
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Comprehensive Cybersecurity Solutions
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            From real-time fraud detection to forensic analysis, our suite of services 
            provides complete protection against voice-based cyber threats.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className={`hover-elevate border-card-border bg-card relative overflow-hidden ${
                service.popular ? 'ring-2 ring-primary/20' : ''
              }`}
              data-testid={`card-service-${index}`}
            >
              {service.popular && (
                <div className="absolute -right-12 top-4 bg-primary text-primary-foreground text-sm font-medium px-12 py-1 rotate-45 transform origin-center">
                  Popular
                </div>
              )}

              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-4">
                  <service.icon className="w-8 h-8 text-primary" />
                  <Badge variant="secondary">
                    {service.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl text-card-foreground">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-card-foreground/70 leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3 text-sm text-card-foreground/80">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button 
                  variant="outline" 
                  className="w-full mt-6 hover-elevate group"
                  data-testid={`button-service-learn-more-${index}`}
                  onClick={() => console.log(`Learn more about ${service.title}`)}
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-muted/30 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Need a Custom Solution?
          </h3>
          <p className="text-foreground/70 mb-6 max-w-2xl mx-auto">
            Our security experts can design a tailored solution for your specific requirements. 
            Get in touch to discuss your cybersecurity needs.
          </p>
          <Button 
            size="lg" 
            data-testid="button-custom-solution"
            onClick={() => console.log('Contact for custom solution')}
            className="hover-elevate"
          >
            Contact Security Experts
          </Button>
        </div>
      </div>
    </section>
  );
}