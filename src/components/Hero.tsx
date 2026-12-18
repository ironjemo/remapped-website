
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-[#24483d] px-6 py-24 md:min-h-[90vh]">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#24483d] via-[#365b4d] to-[#718b72]" />

      {/* Decorative overlay */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-[#d9e2d5]">
            REMAPPED · Hypnosis & Life Coaching
          </p>

          <h1 className="font-heading text-4xl leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            A new way to
            <br />
            <span className="text-[#d6dfc9]">reconnect</span> with yourself.
          </h1>

          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            Discover a more meaningful connection with yourself through
            hypnosis and life coaching.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/book-now"
              className="rounded-full bg-[#f5f3eb] px-8 py-4 text-sm font-semibold text-[#24483d] transition-all duration-300 hover:bg-white hover:shadow-lg"
            >
              Book a Free Consultation
            </Link>

            <Link
              href="/about"
              className="rounded-full border border-white/70 px-8 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-white/10"
            >
              Meet Jennifer
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
