import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";
import testimonial1 from "@assets/generated_images/Professional_woman_testimonial_66bb83e3.png";
import testimonial2 from "@assets/generated_images/Professional_man_testimonial_7c9c3eeb.png";
import testimonial3 from "@assets/generated_images/Cybersecurity_analyst_testimonial_aab95dc1.png";

//todo: remove mock functionality - replace with real customer testimonials
const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CISO",
    company: "TechCorp Financial",
    content: "SecureX has been a game-changer for our fraud prevention. We've caught several sophisticated deepfake attempts that would have cost us millions. The real-time analysis is incredibly accurate.",
    rating: 5,
    image: testimonial1,
    verified: true
  },
  {
    name: "Michael Chen",
    role: "Security Director",
    company: "Global Banking Solutions",
    content: "The integration was seamless, and the API documentation is excellent. Our call center now has an extra layer of protection against voice fraud that we never had before.",
    rating: 5,
    image: testimonial2,
    verified: true
  },
  {
    name: "Emily Rodriguez",
    role: "Cybersecurity Analyst",
    company: "Insurance Alliance",
    content: "What impressed me most is the low false positive rate. SecureX accurately identifies threats without disrupting legitimate business operations. The detailed analysis reports are invaluable.",
    rating: 5,
    image: testimonial3,
    verified: true
  }
];

export default function Testimonials() {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-yellow-500 fill-current' : 'text-muted-foreground/30'
        }`}
      />
    ));
  };

  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="text-primary border-primary">
            Customer Success Stories
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Trusted by Security Leaders
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Join thousands of organizations worldwide who rely on SecureX 
            to protect against sophisticated audio fraud attacks.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="hover-elevate border-card-border bg-card relative overflow-hidden"
              data-testid={`card-testimonial-${index}`}
            >
              <CardContent className="p-6 space-y-4">
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-primary/20 mb-2" />
                
                {/* Rating */}
                <div className="flex items-center gap-1">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Content */}
                <p className="text-card-foreground/80 leading-relaxed italic">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-card-border">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-card-foreground">
                        {testimonial.name}
                      </p>
                      {testimonial.verified && (
                        <Badge variant="secondary" className="text-xs">
                          Verified
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-card-foreground/60">
                      {testimonial.role}
                    </p>
                    <p className="text-xs text-card-foreground/40">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </CardContent>

              {/* Decorative element */}
              <div className="absolute -right-8 -top-8 w-16 h-16 bg-primary/5 rounded-full blur-xl"></div>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 pt-16 border-t border-border text-center">
          <p className="text-foreground/60 mb-8">Trusted by industry leaders worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold text-foreground/40">TechCorp</div>
            <div className="text-2xl font-bold text-foreground/40">Global Banking</div>
            <div className="text-2xl font-bold text-foreground/40">Insurance Alliance</div>
            <div className="text-2xl font-bold text-foreground/40">+500 More</div>
          </div>
        </div>
      </div>
    </section>
  );
}