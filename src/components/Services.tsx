import { Section } from "./ui/Section";
import { Container } from "./ui/Container";
import { Button } from "./ui/Button";

export function Services() {
  const services = [
    {
      title: "Individual Hypnosis Sessions",
      description: "Personalized sessions to address your specific goals, whether overcoming anxiety, changing habits, or finding mental clarity.",
      icon: "✨"
    },
    {
      title: "Transformational Life Coaching",
      description: "One-on-one coaching program designed to help you discover your purpose, set meaningful goals, and take confident action.",
      icon: "🎯"
    },
    {
      title: "Integrated Wellness Programs",
      description: "Complete packages combining hypnosis and coaching for deep, sustainable change in all areas of your life.",
      icon: "🌿"
    },
    {
      title: "Meditation Workshops & Groups",
      description: "Community spaces for support and growth where we explore deep relaxation techniques and guided self-reflection.",
      icon: "👥"
    }
  ];

  return (
    <Section 
      id="services" 
      variant="default" 
      padding="expanded"
    >
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="font-heading text-4xl md:text-5xl text-forest-green mb-6">
            Services <span className="text-sage-green">Offered</span>
          </h2>
          <p className="text-xl text-gray-600">
            Personalized approaches to your wellness and personal growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-full bg-forest-green/10 flex items-center justify-center mb-6 text-2xl">
                {service.icon}
              </div>
              
              <h3 className="font-heading text-xl text-forest-green mb-3">
                {service.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>
              
              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 text-forest-green hover:text-[#365959] transition-colors font-medium"
              >
                Learn more
              </a>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-ivory rounded-3xl p-12 text-center animate-slide-up">
          <h3 className="font-heading text-3xl md:text-4xl text-forest-green mb-6">
            Not sure which one to choose?
          </h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Schedule a free 15-minute consultation to discuss your needs and receive personalized recommendations.
          </p>
          <Button 
            href="#contact" 
            variant="primary" 
            size="lg"
          >
            Book Your Free Consultation
          </Button>
        </div>
      </Container>
    </Section>
  );
}
