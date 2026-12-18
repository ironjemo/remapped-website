
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#faf8f2] text-[#303b34]">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-[#24483d] px-6 py-28 text-center md:py-36">
          <div className="mx-auto max-w-4xl">
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-[#c5d6b9]">
              About REMAPPED
            </p>

            <h1 className="font-heading text-5xl leading-tight text-white md:text-7xl">
              A more personal path
              <br />
              <span className="text-[#c5d6b9]">
                to meaningful change.
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
              A space to reconnect with yourself, explore new
              perspectives, and move forward with intention.
            </p>
          </div>
        </section>

        {/* Jennifer */}
        <section className="px-6 py-24 md:py-32">
          <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
            <div className="relative mx-auto flex aspect-[4/5] w-full max-w-md items-center justify-center overflow-hidden rounded-[2rem] bg-[#dce3d4]">
              <div className="absolute inset-8 rounded-full border border-[#78947a]/40" />
              <div className="absolute inset-16 rounded-full border border-[#78947a]/30" />

              <span className="relative font-heading text-9xl text-[#24483d]">
                R
              </span>

              <span className="absolute bottom-8 text-xs uppercase tracking-[0.3em] text-[#71866d]">
                REMAPPED
              </span>
            </div>

            <div>
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
                Meet Jennifer
              </p>

              <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
                Jennifer Alardo, MPA, CHT
              </h2>

              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#78947a]">
                Certified Hypnotist & Life Coach
              </p>

              <p className="mt-8 text-base leading-8 text-[#68736b]">
                Jennifer created REMAPPED as a space for people
                to explore personal growth through hypnosis and
                life coaching.
              </p>

              <p className="mt-5 text-base leading-8 text-[#68736b]">
                Her approach begins with listening, understanding
                what matters to each person, and creating room
                for thoughtful exploration.
              </p>

              <p className="mt-5 text-base leading-8 text-[#68736b]">
                Every journey is different. The experience is
                centered on your interests, your goals, and
                the direction you would like to explore.
              </p>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="bg-[#e5dac8] px-6 py-24 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#71866d]">
              The REMAPPED philosophy
            </p>

            <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-6xl">
              Change begins with the space to see things differently.
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#68736b]">
              Sometimes moving forward starts by pausing,
              reflecting, and becoming more aware of the
              possibilities in front of you.
            </p>
          </div>
        </section>

        {/* Approach */}
        <section className="px-6 py-24 md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
                A thoughtful approach
              </p>

              <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
                A space to explore, at your own pace.
              </h2>
            </div>

            <div className="mt-16 grid gap-8 md:grid-cols-2">
              <article className="rounded-3xl bg-[#dce3d4] p-9 md:p-12">
                <span className="font-heading text-5xl text-[#78947a]">
                  01
                </span>

                <h3 className="mt-7 font-heading text-3xl text-[#24483d]">
                  A space to explore
                </h3>

                <p className="mt-5 text-sm leading-7 text-[#68736b]">
                  An opportunity to reflect on your experiences,
                  consider different perspectives, and better
                  understand what matters to you.
                </p>
              </article>

              <article className="rounded-3xl bg-[#e5dac8] p-9 md:p-12">
                <span className="font-heading text-5xl text-[#78947a]">
                  02
                </span>

                <h3 className="mt-7 font-heading text-3xl text-[#24483d]">
                  A path with intention
                </h3>

                <p className="mt-5 text-sm leading-7 text-[#68736b]">
                  Explore personal goals and meaningful next
                  steps through an approach shaped around
                  your individual interests.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="bg-[#f0eee5] px-6 py-24 md:py-28">
          <div className="mx-auto max-w-5xl text-center">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
              Explore the possibilities
            </p>

            <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
              Different approaches. A shared intention.
            </h2>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <Link
                href="/hypnosis"
                className="rounded-2xl bg-[#dce3d4] p-9 text-left transition-transform hover:-translate-y-1"
              >
                <h3 className="font-heading text-3xl text-[#24483d]">
                  Hypnosis
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#68736b]">
                  Explore focused attention, personal reflection,
                  and new perspectives.
                </p>

                <span className="mt-7 inline-block text-sm font-semibold text-[#24483d]">
                  Discover Hypnosis →
                </span>
              </Link>

              <Link
                href="/life-coaching"
                className="rounded-2xl bg-[#e5dac8] p-9 text-left transition-transform hover:-translate-y-1"
              >
                <h3 className="font-heading text-3xl text-[#24483d]">
                  Life Coaching
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#68736b]">
                  Explore personal goals, direction, and
                  meaningful next steps.
                </p>

                <span className="mt-7 inline-block text-sm font-semibold text-[#24483d]">
                  Discover Life Coaching →
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#24483d] px-6 py-24 text-center md:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#c5d6b9]">
              Begin your journey
            </p>

            <h2 className="font-heading text-4xl leading-tight text-white md:text-6xl">
              Make space for what matters.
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
