import { Section } from "./ui/Section";
import { Container } from "./ui/Container";
import { Button } from "./ui/Button";

export function About() {
  return (
    <Section 
      id="about" 
      variant="ivory" 
      padding="expanded"
    >
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-4xl md:text-5xl text-forest-green mb-6">
            The Art of <span className="text-sage-green">Transformation</span>
          </h2>
          <p className="text-xl text-gray-600">
            Hypnosis and Life Coaching: Two powerful tools for personal change
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Hypnosis Section */}
          <div className="space-y-6 animate-slide-up">
            <div className="w-16 h-16 rounded-full bg-sage-green/20 flex items-center justify-center mb-6">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-8 w-8 text-sage-green" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" 
                />
              </svg>
            </div>
            
            <h3 className="font-heading text-3xl text-forest-green">
              Clinical Hypnosis
            </h3>
            
            <p className="text-lg leading-relaxed text-gray-700">
              Clinical hypnosis is a therapeutic technique that uses positive suggestion to help individuals change behaviors, overcome phobias, and find relief from various physical and mental health issues.
            </p>
            
            <ul className="space-y-3 pl-6">
              {[
                "Stress and anxiety reduction",
                "Overcoming unwanted habits",
                "Improved sleep and self-confidence"
              ].map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="text-sage-green mt-1">✓</span>
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Life Coaching Section */}
          <div className="space-y-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="w-16 h-16 rounded-full bg-forest-green/20 flex items-center justify-center mb-6">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-8 w-8 text-forest-green" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" 
                />
              </svg>
            </div>
            
            <h3 className="font-heading text-3xl text-forest-green">
              Life Coaching
            </h3>
            
            <p className="text-lg leading-relaxed text-gray-700">
              Life coaching is a collaborative process that helps you identify your values, discover your purpose, and take concrete action toward the changes you want in your life.
            </p>
            
            <ul className="space-y-3 pl-6">
              {[
                "Professional clarity and focus",
                "Setting and achieving meaningful goals",
                "Improved relationships and communication"
              ].map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="text-forest-green mt-1">✓</span>
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 text-center animate-slide-up">
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Both disciplines complement each other perfectly, creating a holistic and effective approach to personal growth and transformative change.
          </p>
          
          <Button 
            href="#contact" 
            variant="primary" 
            size="lg"
          >
            Start Your Transformation
          </Button>
        </div>
      </Container>
    </Section>
  );
}
