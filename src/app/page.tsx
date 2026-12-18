
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf8f2] text-[#303b34]">
      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#24483d] px-6 py-28 text-center md:py-40">
          <div className="mx-auto max-w-4xl">
            <p className="mb-7 text-sm font-medium uppercase tracking-[0.3em] text-[#c5d6b9]">
              REMAPPED · Hypnosis & Life Coaching
            </p>

            <h1 className="font-heading text-5xl leading-tight text-white md:text-7xl">
              A new way to
              <br />
              <span className="text-[#c5d6b9]">
                reconnect with yourself.
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
              Discover a more meaningful connection with yourself
              through hypnosis and life coaching.
            </p>

            <div className="mt-11 flex flex-col items-center justify-center gap-5 sm:flex-row">
              <Link
                href="/book-now"
                className="inline-flex rounded-full bg-[#f4efe4] px-9 py-4 text-sm font-semibold text-[#24483d] transition-all hover:bg-white hover:shadow-lg"
              >
                Book a Free Consultation
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center gap-3 border-b border-[#b8c9a9] pb-2 text-sm font-semibold text-white transition-colors hover:text-[#c5d6b9]"
              >
                Discover REMAPPED
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Brief introduction */}
        <section className="px-6 py-24 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
              A personal approach to growth
            </p>

            <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
              Make space for a different perspective.
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#68736b]">
              Sometimes moving forward begins with taking a moment
              to pause, reflect, and understand what matters most.
              REMAPPED brings together hypnosis and life coaching
              to offer different paths for personal exploration
              and growth.
            </p>
          </div>

          <div className="mx-auto mt-20 grid max-w-5xl items-center gap-12 md:grid-cols-2 md:gap-20">
            <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-[#e5dac8] p-10">
              <div className="text-center">
                <span className="font-heading text-7xl text-[#78947a]">
                  R
                </span>
                <p className="mt-4 text-xs uppercase tracking-[0.25em] text-[#68736b]">
                  REMAPPED
                </p>
              </div>
            </div>

            <div>
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
                Meet your practitioner
              </p>

              <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
                Jennifer Alardo
              </h2>

              <p className="mt-3 text-sm font-semibold tracking-widest text-[#78947a]">
                MPA, CHT
              </p>

              <p className="mt-7 text-base leading-8 text-[#68736b]">
                Jennifer is a Certified Hypnotist and Certified
                Life Coach based in New York. Through REMAPPED,
                she creates a space for personal reflection,
                self-discovery, and growth.
              </p>

              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-3 border-b border-[#78947a] pb-2 text-sm font-semibold text-[#24483d] transition-colors hover:text-[#78947a]"
              >
                Get to know Jennifer
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Closing invitation */}
        <section className="bg-[#f0eee5] px-6 py-24 text-center md:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
              Begin with a conversation
            </p>

            <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
              Your next chapter starts with a first step.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#68736b]">
              Explore whether hypnosis or life coaching may
              be a meaningful approach for your personal journey.
            </p>

            <Link
              href="/book-now"
              className="mt-9 inline-flex rounded-full bg-[#24483d] px-9 py-4 text-sm font-semibold text-white transition-all hover:bg-[#78947a] hover:shadow-lg"
            >
              Schedule a Free 20-Minute Consultation
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
