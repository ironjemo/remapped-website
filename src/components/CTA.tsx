import { Section } from "./ui/Section";
import { Container } from "./ui/Container";
import { Button } from "./ui/Button";

export function CTA() {
  return (
    <Section 
      id="contact" 
      variant="sage-green" 
      padding="expanded"
      className="relative overflow-hidden"
    >
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-8 animate-fade-in">
            Ready to begin your <br className="hidden md:block" />
            <span className="text-ivory">transformation journey?</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-white/90 mb-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Schedule your free 15-minute consultation to discuss your goals and how we can work together to create meaningful change in your life.
          </p>
          
          <div className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <Button 
              href="#contact-form" 
              variant="primary" 
              size="lg"
              className="mb-4"
            >
              Book Your Free Consultation
            </Button>
            <p className="text-white/70 text-sm mt-4">
              First consultation is free and obligation-free
            </p>
          </div>

          {/* Contact Info */}
          <div className="mt-16 pt-12 border-t border-white/20 grid md:grid-cols-3 gap-8 text-center animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <div>
              <p className="font-heading text-lg text-white mb-2">
                Location
              </p>
              <p className="text-white/80">
                New York, NY
              </p>
            </div>
            <div>
              <p className="font-heading text-lg text-white mb-2">
                Contact
              </p>
              <p className="text-white/80">
                contact@remapped.nyc
              </p>
            </div>
            <div>
              <p className="font-heading text-lg text-white mb-2">
                Hours
              </p>
              <p className="text-white/80">
                Mon-Fri: 9am-7pm
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
