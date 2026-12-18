
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const faqs = [
  {
    category: "Understanding the approach",
    questions: [
      {
        question: "What is hypnosis?",
        answer:
          "Hypnosis is a state of focused attention and increased responsiveness to suggestion. It can provide an opportunity to explore thoughts, perspectives, and personal goals in a calm and intentional setting.",
      },
      {
        question: "Will I lose control during hypnosis?",
        answer:
          "No. Hypnosis does not mean giving up control or becoming unconscious. You remain aware of your experience and can choose how you respond throughout the process.",
      },
      {
        question: "What is the difference between hypnosis and life coaching?",
        answer:
          "Hypnosis focuses on guided attention and personal exploration. Life coaching is a collaborative process centered on reflection, goals, and identifying meaningful next steps. Both approaches can support personal development in different ways.",
      },
    ],
  },
  {
    category: "The experience",
    questions: [
      {
        question: "What happens during a session?",
        answer:
          "The experience begins with a conversation about what matters to you. The approach and session focus depend on your goals and the service you choose. Jennifer can help you understand what to expect before getting started.",
      },
      {
        question: "Do I need previous experience with hypnosis?",
        answer:
          "No previous experience is necessary. You can begin by asking questions and discussing what you hope to explore during your complimentary consultation.",
      },
      {
        question: "How do I know which service is right for me?",
        answer:
          "The best starting point depends on your interests and personal goals. A complimentary 20-minute conversation provides an opportunity to discuss your needs and explore the available options.",
      },
    ],
  },
  {
    category: "Sessions and pricing",
    questions: [
      {
        question: "Is the initial consultation free?",
        answer:
          "Yes. Jennifer offers a complimentary 20-minute consultation so you can ask questions, discuss your goals, and learn more about the approach.",
      },
      {
        question: "How much do sessions and packages cost?",
        answer:
          "The introductory one-hour session is $175. Hypnosis packages are available at $450 for three sessions and $750 for six sessions. Life coaching packages are $1,350 for six sessions and $2,400 for twelve sessions. A $250 Tune Up session is available for returning clients.",
      },
      {
        question: "Can I book a Tune Up session?",
        answer:
          "Yes. The Tune Up option is intended for returning clients and is priced at $250.",
      },
    ],
  },
  {
    category: "Getting started",
    questions: [
      {
        question: "Where is REMAPPED located?",
        answer:
          "REMAPPED is based in New York, NY. For details about meeting arrangements and availability, please contact Jennifer directly.",
      },
      {
        question: "How can I contact Jennifer?",
        answer:
          "You can reach Jennifer by email at getremapped@gmail.com or by phone at 212-781-4021. Live Chat is also listed as available from 11am to 8pm Eastern Time.",
      },
      {
        question: "What if I have a question that is not listed here?",
        answer:
          "Every person's situation is different. If you have a question about a service, session arrangements, or anything else, Jennifer will be happy to discuss it with you.",
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-[#faf8f2] text-[#303b34]">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-[#24483d] px-6 py-28 text-center md:py-36">
          <div className="mx-auto max-w-4xl">
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-[#c5d6b9]">
              Frequently Asked Questions
            </p>

            <h1 className="font-heading text-5xl leading-tight text-white md:text-7xl">
              A little more
              <br />
              <span className="text-[#c5d6b9]">clarity.</span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
              Find answers to common questions about hypnosis,
              life coaching, and getting started with REMAPPED.
            </p>
          </div>
        </section>

        {/* Introduction */}
        <section className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
              Before you begin
            </p>

            <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
              It's natural to have questions.
            </h2>

            <p className="mt-7 text-base leading-8 text-[#68736b]">
              Exploring something new starts with understanding
              what to expect. Here are some helpful answers to
              guide your first steps.
            </p>
          </div>
        </section>

        {/* FAQ sections */}
        <section className="px-6 pb-24 md:pb-32">
          <div className="mx-auto max-w-4xl space-y-16">
            {faqs.map((group, groupIndex) => (
              <div key={group.category}>
                <div className="mb-8 flex items-center gap-5">
                  <span className="font-heading text-3xl text-[#78947a]">
                    0{groupIndex + 1}
                  </span>

                  <h2 className="font-heading text-2xl text-[#24483d] md:text-3xl">
                    {group.category}
                  </h2>
                </div>

                <div className="space-y-4">
                  {group.questions.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-2xl border border-[#e5dac8] bg-white/60 p-6 transition-colors open:bg-white md:p-8"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-heading text-xl text-[#24483d] marker:hidden md:text-2xl [&::-webkit-details-marker]:hidden">
                        <span>{faq.question}</span>

                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e8eee3] text-lg text-[#24483d] transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>

                      <p className="mt-6 max-w-3xl border-t border-[#e5dac8] pt-5 text-sm leading-7 text-[#68736b]">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#e5dac8] px-6 py-24 text-center md:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#71866d]">
              Still curious?
            </p>

            <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-6xl">
              Your questions deserve a conversation.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#68736b]">
              Connect with Jennifer and take the first step
              with a complimentary 20-minute consultation.
            </p>

            <Link
              href="/book-now"
              className="mt-9 inline-flex rounded-full bg-[#24483d] px-9 py-4 text-sm font-semibold text-white transition-all hover:bg-[#365d4f] hover:shadow-lg"
            >
              Book a Free Consultation
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
