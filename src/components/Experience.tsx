import { Section } from "./ui/Section";
import { Container } from "./ui/Container";

export function Experience() {
  const experiences = [
    {
      year: "10+",
      title: "Years of Experience",
      description: "Helping individuals find their path toward wellness and self-actualization."
    },
    {
      year: "500+",
      title: "Clients Transformed",
      description: "Hundreds of lives changed through clinical hypnosis and transformational coaching."
    }
  ];

  const credentials = [
    {
      title: "Certified Hypnotherapist (CHT)",
      issuer: "American Professional Hypnosis Federation",
      year: "2014 - Present"
    },
    {
      title: "Certified Life Coach",
      issuer: "Coach Training Institute",
      year: "2015 - 2017"
    }
  ];

  return (
    <>
      {/* Experience Stats */}
      <Section 
        id="experience" 
        variant="forest-green" 
        padding="expanded"
        className="text-white"
      >
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {experiences.map((item, index) => (
              <div key={index} className="space-y-2 animate-slide-up">
                <div className="text-5xl md:text-6xl font-heading font-bold text-white mb-2">
                  {item.year}
                </div>
                <h3 className="font-heading text-xl text-sage-green mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-white/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Credentials */}
      <Section 
        id="credentials" 
        variant="default" 
        padding="expanded"
      >
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-4xl md:text-5xl text-forest-green mb-6">
              Professional <span className="text-sage-green">Credentials</span>
            </h2>
            <p className="text-xl text-gray-600">
              Ongoing training and commitment to professional excellence
            </p>
          </div>

          <div className="max-w-2xl mx-auto space-y-4">
            {credentials.map((credential, index) => (
              <div 
                key={index} 
                className="bg-white border border-sand rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-start gap-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex-1">
                  <h3 className="font-heading text-xl text-forest-green mb-2">
                    {credential.title}
                  </h3>
                  <p className="text-sage-green font-medium mb-1">
                    {credential.issuer}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {credential.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
