
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function HypnosisPage() {
  return (
    <div className="min-h-screen bg-[#faf8f2] text-[#303b34]">
      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#24483d] px-6 py-28 text-center md:py-36">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#78947a]/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#b8c9a9]/15 blur-3xl" />

          <div className="relative mx-auto max-w-4xl">
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-[#c5d6b9]">
              Discover hypnosis
            </p>

            <h1 className="font-heading text-5xl leading-tight text-white md:text-7xl">
              Make space for
              <br />
              <span className="text-[#c5d6b9]">a new perspective.</span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
              Explore a different way to focus your attention,
              reflect on your experiences, and connect with
              your personal goals.
            </p>

            <Link
              href="/book-now"
              className="mt-10 inline-flex rounded-full bg-[#f4efe4] px-9 py-4 text-sm font-semibold text-[#24483d] transition-all hover:bg-white hover:shadow-lg"
            >
              Book a Free Consultation
            </Link>
          </div>
        </section>

        {/* Introduction */}
        <section className="px-6 py-24 md:py-32">
          <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2 md:gap-20">
            <div>
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
                Understanding hypnosis
              </p>

              <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
                A focused state of awareness.
              </h2>

              <div className="mt-8 space-y-5 text-base leading-8 text-[#68736b]">
                <p>
                  Hypnosis is commonly described as a state of
                  focused attention and increased responsiveness
                  to suggestion.
                </p>

                <p>
                  It can offer an opportunity to turn your attention
                  inward, explore thoughts and experiences, and
                  reflect on perspectives that may be meaningful
                  to you.
                </p>

                <p>
                  Every person's experience is different. Hypnosis
                  is not about losing control or being unconscious.
                </p>
              </div>
            </div>

            <div className="flex min-h-[420px] items-center justify-center rounded-2xl bg-[#e5dac8] p-10 md:min-h-[520px]">
              <div className="max-w-sm text-center">
                <span className="font-heading text-7xl text-[#78947a]">
                  Breathe.
                </span>
                <p className="mt-6 text-sm leading-7 text-[#68736b]">
                  Pause for a moment.
                  <br />
                  Give yourself room to reflect.
                </p>
                <div className="mx-auto mt-8 h-px w-20 bg-[#78947a]/50" />
              </div>
            </div>
          </div>
        </section>

        {/* Benefits and exploration */}
        <section className="bg-[#f0eee5] px-6 py-24 md:py-28">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
              What you can explore
            </p>

            <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
              A personal experience, centered on you.
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#68736b]">
              Your reasons for exploring hypnosis are personal.
              The process begins by understanding what matters
              to you and what you hope to explore.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-3">
            <article className="rounded-2xl bg-[#faf8f2] p-8 md:p-10">
              <span className="font-heading text-4xl text-[#78947a]">
                01
              </span>
              <h3 className="mt-6 font-heading text-2xl text-[#24483d]">
                Self-awareness
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#68736b]">
                Create space to reflect on your thoughts,
                experiences, and personal perspectives.
              </p>
            </article>

            <article className="rounded-2xl bg-[#faf8f2] p-8 md:p-10">
              <span className="font-heading text-4xl text-[#78947a]">
                02
              </span>
              <h3 className="mt-6 font-heading text-2xl text-[#24483d]">
                Personal goals
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#68736b]">
                Explore what you would like to focus on
                and what personal growth means to you.
              </p>
            </article>

            <article className="rounded-2xl bg-[#faf8f2] p-8 md:p-10">
              <span className="font-heading text-4xl text-[#78947a]">
                03
              </span>
              <h3 className="mt-6 font-heading text-2xl text-[#24483d]">
                New perspectives
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#68736b]">
                Consider different ways of looking at
                experiences and approaching change.
              </p>
            </article>
          </div>
        </section>

        {/* Session process */}
        <section className="px-6 py-24 md:py-32">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
                Getting started
              </p>

              <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
                Begin with a conversation.
              </h2>

              <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#68736b]">
                Before deciding whether hypnosis is right for you,
                take the opportunity to discuss your interests,
                questions, and expectations.
              </p>
            </div>

            <div className="mt-16 space-y-0">
              <div className="flex gap-6 border-b border-[#e5dac8] py-8">
                <span className="font-heading text-3xl text-[#78947a]">
                  01
                </span>
                <div>
                  <h3 className="font-heading text-2xl text-[#24483d]">
                    Initial conversation
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#68736b]">
                    Share what brings you here and ask any
                    questions you may have.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 border-b border-[#e5dac8] py-8">
                <span className="font-heading text-3xl text-[#78947a]">
                  02
                </span>
                <div>
                  <h3 className="font-heading text-2xl text-[#24483d]">
                    Explore your intentions
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#68736b]">
                    Discuss what you would like to focus on
                    and whether the approach aligns with
                    your expectations.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 py-8">
                <span className="font-heading text-3xl text-[#78947a]">
                  03
                </span>
                <div>
                  <h3 className="font-heading text-2xl text-[#24483d]">
                    Decide on your next step
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#68736b]">
                    If you feel comfortable moving forward,
                    you can discuss the next steps with Jennifer.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#24483d] px-6 py-24 text-center md:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#c5d6b9]">
              Take the first step
            </p>

            <h2 className="font-heading text-4xl leading-tight text-white md:text-6xl">
              Your journey starts with a conversation.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/75">
              Book a complimentary 20-minute consultation
              to explore your questions and options.
            </p>

            <Link
              href="/book-now"
              className="mt-9 inline-flex rounded-full bg-[#f4efe4] px-9 py-4 text-sm font-semibold text-[#24483d] transition-all hover:bg-white hover:shadow-lg"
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
