
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const reflections = [
  {
    number: "01",
    title: "Every journey is personal",
    description:
      "Each person arrives with different experiences, questions, and hopes. The starting point is understanding what matters to you.",
  },
  {
    number: "02",
    title: "There is room to explore",
    description:
      "Personal reflection can open space to consider new perspectives and better understand the direction you want to take.",
  },
  {
    number: "03",
    title: "Progress has its own pace",
    description:
      "Meaningful personal growth does not need to follow someone else's timeline. Your experiences and goals are unique to you.",
  },
];

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-[#faf8f2] text-[#303b34]">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-[#24483d] px-6 py-28 text-center md:py-36">
          <div className="mx-auto max-w-4xl">
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-[#c5d6b9]">
              Testimonials
            </p>

            <h1 className="font-heading text-5xl leading-tight text-white md:text-7xl">
              Every journey
              <br />
              <span className="text-[#c5d6b9]">has a story.</span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
              Personal growth is a unique experience.
              Discover the values that shape the REMAPPED approach.
            </p>
          </div>
        </section>

        {/* Intro */}
        <section className="px-6 py-24 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
              Your experience matters
            </p>

            <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-6xl">
              No two personal journeys are exactly alike.
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#68736b]">
              Hypnosis and life coaching offer different ways
              to explore personal goals, reflect on experiences,
              and consider new perspectives. The experience
              begins with an understanding of what matters to you.
            </p>
          </div>
        </section>

        {/* Editorial quote */}
        <section className="bg-[#e5dac8] px-6 py-24 md:py-32">
          <div className="mx-auto max-w-5xl text-center">
            <span className="font-heading text-8xl leading-none text-[#78947a]">
              “
            </span>

            <blockquote className="mx-auto max-w-4xl font-heading text-4xl leading-tight text-[#24483d] md:text-6xl">
              Your next chapter does not have to look like your last.
            </blockquote>

            <div className="mx-auto mt-10 h-px w-20 bg-[#78947a]" />

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#71866d]">
              A REMAPPED perspective
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="px-6 py-24 md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
                The experience
              </p>

              <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
                A personal approach, built around you.
              </h2>
            </div>

            <div className="mt-16 grid gap-7 md:grid-cols-3">
              {reflections.map((item) => (
                <article
                  key={item.number}
                  className="rounded-2xl border border-[#e5dac8] bg-white/50 p-9 md:p-10"
                >
                  <span className="font-heading text-4xl text-[#78947a]">
                    {item.number}
                  </span>

                  <h3 className="mt-7 font-heading text-2xl text-[#24483d]">
                    {item.title}
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-[#68736b]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Hypnosis and coaching */}
        <section className="bg-[#f0eee5] px-6 py-24 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
            <div className="rounded-3xl bg-[#dce3d4] p-9 md:p-12">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#71866d]">
                Hypnosis
              </p>

              <h2 className="mt-5 font-heading text-3xl text-[#24483d] md:text-4xl">
                Explore a different perspective.
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#68736b]">
                Learn more about focused attention and the
                opportunity for personal reflection.
              </p>

              <Link
                href="/hypnosis"
                className="mt-8 inline-flex border-b border-[#78947a] pb-2 text-sm font-semibold text-[#24483d] transition-colors hover:text-[#78947a]"
              >
                Discover Hypnosis →
              </Link>
            </div>

            <div className="rounded-3xl bg-[#e5dac8] p-9 md:p-12">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#71866d]">
                Life Coaching
              </p>

              <h2 className="mt-5 font-heading text-3xl text-[#24483d] md:text-4xl">
                Find clarity in your next steps.
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#68736b]">
                Explore a collaborative approach to personal
                goals, reflection, and direction.
              </p>

              <Link
                href="/life-coaching"
                className="mt-8 inline-flex border-b border-[#78947a] pb-2 text-sm font-semibold text-[#24483d] transition-colors hover:text-[#78947a]"
              >
                Discover Life Coaching →
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#24483d] px-6 py-24 text-center md:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#c5d6b9]">
              Your story starts here
            </p>

            <h2 className="font-heading text-4xl leading-tight text-white md:text-6xl">
              Take the time to explore what matters to you.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/75">
              Start with a complimentary 20-minute conversation
              with Jennifer.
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
