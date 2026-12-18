
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function LifeCoachingPage() {
  return (
    <div className="min-h-screen bg-[#faf8f2] text-[#303b34]">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-[#e5dac8] px-6 py-28 text-center md:py-36">
          <div className="mx-auto max-w-4xl">
            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-[#71866d]">
              Life Coaching
            </p>

            <h1 className="font-heading text-5xl leading-tight text-[#24483d] md:text-7xl">
              Move forward
              <br />
              <span className="text-[#78947a]">with intention.</span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#68736b] md:text-lg">
              Create space to understand what matters to you,
              explore your goals, and consider the next steps
              toward the life you want to build.
            </p>

            <Link
              href="/book-now"
              className="mt-10 inline-flex rounded-full bg-[#24483d] px-9 py-4 text-sm font-semibold text-white transition-all hover:bg-[#365b4d] hover:shadow-lg"
            >
              Book a Free Consultation
            </Link>
          </div>
        </section>

        {/* Introduction */}
        <section className="px-6 py-24 md:py-32">
          <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2 md:gap-20">
            <div className="flex min-h-[420px] items-center justify-center rounded-2xl bg-[#dce3d4] p-10 md:min-h-[520px]">
              <div className="max-w-sm text-center">
                <span className="font-heading text-6xl leading-tight text-[#24483d]">
                  Your path.
                  <br />
                  Your pace.
                </span>
                <div className="mx-auto mt-8 h-px w-20 bg-[#78947a]" />
                <p className="mt-6 text-sm leading-7 text-[#68736b]">
                  Personal growth begins with understanding
                  where you are and where you want to go.
                </p>
              </div>
            </div>

            <div>
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
                Understanding life coaching
              </p>

              <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
                Clarity for the path ahead.
              </h2>

              <div className="mt-8 space-y-5 text-base leading-8 text-[#68736b]">
                <p>
                  Life coaching is a collaborative process
                  focused on personal reflection, goal setting,
                  and exploring possibilities for moving forward.
                </p>

                <p>
                  It offers an opportunity to step back,
                  identify what is important to you, and
                  consider the choices and actions that
                  align with your intentions.
                </p>

                <p>
                  Rather than providing a one-size-fits-all
                  solution, coaching creates space for a
                  conversation centered on your individual goals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Areas of exploration */}
        <section className="bg-[#f0eee5] px-6 py-24 md:py-28">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
              Areas of exploration
            </p>

            <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
              What would you like to work toward?
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#68736b]">
              Every coaching conversation begins with you.
              These are examples of topics you may wish to explore.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-6xl gap-6 md:grid-cols-2">
            <article className="rounded-2xl bg-[#faf8f2] p-9 md:p-11">
              <span className="font-heading text-4xl text-[#78947a]">01</span>
              <h3 className="mt-5 font-heading text-3xl text-[#24483d]">
                Personal direction
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#68736b]">
                Reflect on your priorities, values, and what
                you would like your next chapter to look like.
              </p>
            </article>

            <article className="rounded-2xl bg-[#faf8f2] p-9 md:p-11">
              <span className="font-heading text-4xl text-[#78947a]">02</span>
              <h3 className="mt-5 font-heading text-3xl text-[#24483d]">
                Goal setting
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#68736b]">
                Give shape to your intentions and identify
                realistic steps toward the goals that matter to you.
              </p>
            </article>

            <article className="rounded-2xl bg-[#faf8f2] p-9 md:p-11">
              <span className="font-heading text-4xl text-[#78947a]">03</span>
              <h3 className="mt-5 font-heading text-3xl text-[#24483d]">
                Life transitions
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#68736b]">
                Explore changes in your life and consider
                how you would like to approach what comes next.
              </p>
            </article>

            <article className="rounded-2xl bg-[#faf8f2] p-9 md:p-11">
              <span className="font-heading text-4xl text-[#78947a]">04</span>
              <h3 className="mt-5 font-heading text-3xl text-[#24483d]">
                Personal growth
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#68736b]">
                Develop greater awareness of your choices
                and explore possibilities for continued growth.
              </p>
            </article>
          </div>
        </section>

        {/* How coaching works */}
        <section className="px-6 py-24 md:py-32">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
                The coaching experience
              </p>

              <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
                A conversation that moves you forward.
              </h2>

              <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#68736b]">
                Coaching is a process of exploration and
                reflection. The conversation evolves around
                your interests, questions, and goals.
              </p>
            </div>

            <div className="mt-16 grid gap-10 md:grid-cols-3">
              <div className="border-t border-[#b8c9a9] pt-7">
                <span className="font-heading text-3xl text-[#78947a]">01</span>
                <h3 className="mt-5 font-heading text-2xl text-[#24483d]">
                  Understand
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#68736b]">
                  Explore where you are today and what
                  you would like to change or understand.
                </p>
              </div>

              <div className="border-t border-[#b8c9a9] pt-7">
                <span className="font-heading text-3xl text-[#78947a]">02</span>
                <h3 className="mt-5 font-heading text-2xl text-[#24483d]">
                  Clarify
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#68736b]">
                  Identify your priorities and bring
                  greater clarity to your personal goals.
                </p>
              </div>

              <div className="border-t border-[#b8c9a9] pt-7">
                <span className="font-heading text-3xl text-[#78947a]">03</span>
                <h3 className="mt-5 font-heading text-2xl text-[#24483d]">
                  Explore
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#68736b]">
                  Consider practical next steps that
                  reflect your intentions and priorities.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Hypnosis connection */}
        <section className="bg-[#dce3d4] px-6 py-20 md:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#71866d]">
                Explore another approach
              </p>
              <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
                Interested in hypnosis too?
              </h2>
              <p className="mt-5 text-base leading-8 text-[#68736b]">
                Discover how hypnosis offers a different
                approach to focused attention and personal reflection.
              </p>
            </div>

            <Link
              href="/hypnosis"
              className="inline-flex w-fit rounded-full border border-[#24483d] px-8 py-4 text-sm font-semibold text-[#24483d] transition-colors hover:bg-[#24483d] hover:text-white"
            >
              Explore Hypnosis
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#24483d] px-6 py-24 text-center md:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#c5d6b9]">
              Start your conversation
            </p>

            <h2 className="font-heading text-4xl leading-tight text-white md:text-6xl">
              Make room for what comes next.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/75">
              Begin with a complimentary 20-minute consultation
              to discuss your interests and goals.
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
