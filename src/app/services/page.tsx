
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const hypnosisPackages = [
  {
    name: "3 Hypnosis Sessions",
    description:
      "A package for those interested in exploring hypnosis across multiple sessions.",
    price: "$450",
    detail: "3 sessions",
  },
  {
    name: "6 Hypnosis Sessions",
    description:
      "More opportunities to continue exploring personal goals through hypnosis.",
    price: "$750",
    detail: "6 sessions",
    featured: true,
  },
];

const coachingPackages = [
  {
    name: "6 Coaching Sessions",
    description:
      "A series of conversations focused on reflection, personal goals, and next steps.",
    price: "$1,350",
    detail: "6 sessions",
  },
  {
    name: "12 Coaching Sessions",
    description:
      "An extended coaching package for continued exploration of your personal goals.",
    price: "$2,400",
    detail: "12 sessions",
    featured: true,
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#faf8f2] text-[#303b34]">
      <Header />

      <main>
        {/* Hero */}
        <section className="bg-[#24483d] px-6 py-28 text-center md:py-36">
          <div className="mx-auto max-w-4xl">
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-[#c5d6b9]">
              Services & Pricing
            </p>

            <h1 className="font-heading text-5xl leading-tight text-white md:text-7xl">
              Find the approach
              <br />
              <span className="text-[#c5d6b9]">that feels right for you.</span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
              Explore the available hypnosis and life coaching
              sessions and choose a starting point that aligns
              with your interests.
            </p>
          </div>
        </section>

        {/* Intro session */}
        <section className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-[#e5dac8] md:grid md:grid-cols-[1fr_auto] md:items-center">
            <div className="p-9 md:p-14">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#71866d]">
                A place to begin
              </p>

              <h2 className="mt-5 font-heading text-4xl text-[#24483d] md:text-5xl">
                Intro Session
              </h2>

              <p className="mt-5 max-w-xl text-base leading-8 text-[#68736b]">
                An opportunity to start with an individual session
                and explore what brings you to REMAPPED.
              </p>

              <p className="mt-5 text-sm font-medium text-[#68736b]">
                1-hour session
              </p>
            </div>

            <div className="border-t border-[#24483d]/15 p-9 text-center md:border-l md:border-t-0 md:px-14">
              <p className="text-sm uppercase tracking-widest text-[#71866d]">
                Session price
              </p>
              <p className="mt-3 font-heading text-6xl text-[#24483d]">
                $175
              </p>
              <p className="mt-2 text-xs text-[#68736b]">USD</p>

              <Link
                href="/book-now"
                className="mt-7 inline-flex rounded-full bg-[#24483d] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#365b4d]"
              >
                Book a Session
              </Link>
            </div>
          </div>
        </section>

        {/* Hypnosis packages */}
        <section className="bg-[#f0eee5] px-6 py-24 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
                Focused attention
              </p>

              <h2 className="font-heading text-4xl text-[#24483d] md:text-5xl">
                Hypnosis Packages
              </h2>

              <p className="mt-6 text-base leading-8 text-[#68736b]">
                Explore the available session packages and
                find an option that suits your personal interests.
              </p>
            </div>

            <div className="mt-14 grid gap-7 md:grid-cols-2">
              {hypnosisPackages.map((item) => (
                <article
                  key={item.name}
                  className={`relative rounded-3xl p-9 md:p-12 ${
                    item.featured
                      ? "bg-[#24483d] text-white"
                      : "bg-[#faf8f2] text-[#303b34]"
                  }`}
                >
                  {item.featured && (
                    <span className="mb-6 inline-block rounded-full bg-[#b8c9a9] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#24483d]">
                      Extended package
                    </span>
                  )}

                  <p
                    className={`text-sm uppercase tracking-widest ${
                      item.featured ? "text-[#c5d6b9]" : "text-[#78947a]"
                    }`}
                  >
                    {item.detail}
                  </p>

                  <h3 className="mt-4 font-heading text-3xl md:text-4xl">
                    {item.name}
                  </h3>

                  <p
                    className={`mt-5 min-h-20 text-sm leading-7 ${
                      item.featured ? "text-white/75" : "text-[#68736b]"
                    }`}
                  >
                    {item.description}
                  </p>

                  <div
                    className={`mt-8 border-t pt-7 ${
                      item.featured
                        ? "border-white/20"
                        : "border-[#e5dac8]"
                    }`}
                  >
                    <p className="font-heading text-6xl">{item.price}</p>
                    <p
                      className={`mt-2 text-xs ${
                        item.featured ? "text-white/60" : "text-[#68736b]"
                      }`}
                    >
                      USD · Package price
                    </p>
                  </div>

                  <Link
                    href="/book-now"
                    className={`mt-8 inline-flex rounded-full px-7 py-3.5 text-sm font-semibold transition-colors ${
                      item.featured
                        ? "bg-[#f4efe4] text-[#24483d] hover:bg-white"
                        : "bg-[#24483d] text-white hover:bg-[#365b4d]"
                    }`}
                  >
                    Book a Consultation
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Life coaching packages */}
        <section className="px-6 py-24 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
                Personal growth
              </p>

              <h2 className="font-heading text-4xl text-[#24483d] md:text-5xl">
                Life Coaching Packages
              </h2>

              <p className="mt-6 text-base leading-8 text-[#68736b]">
                Coaching packages designed around personal
                reflection, goals, and meaningful next steps.
              </p>
            </div>

            <div className="mt-14 grid gap-7 md:grid-cols-2">
              {coachingPackages.map((item) => (
                <article
                  key={item.name}
                  className={`relative rounded-3xl p-9 md:p-12 ${
                    item.featured
                      ? "bg-[#dce3d4] text-[#24483d]"
                      : "bg-[#f0eee5] text-[#303b34]"
                  }`}
                >
                  {item.featured && (
                    <span className="mb-6 inline-block rounded-full bg-[#24483d] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white">
                      Extended package
                    </span>
                  )}

                  <p className="text-sm uppercase tracking-widest text-[#78947a]">
                    {item.detail}
                  </p>

                  <h3 className="mt-4 font-heading text-3xl md:text-4xl">
                    {item.name}
                  </h3>

                  <p className="mt-5 min-h-20 text-sm leading-7 text-[#68736b]">
                    {item.description}
                  </p>

                  <div className="mt-8 border-t border-[#24483d]/15 pt-7">
                    <p className="font-heading text-6xl">{item.price}</p>
                    <p className="mt-2 text-xs text-[#68736b]">
                      USD · Package price
                    </p>
                  </div>

                  <Link
                    href="/book-now"
                    className="mt-8 inline-flex rounded-full bg-[#24483d] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#365b4d]"
                  >
                    Book a Consultation
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Returning clients */}
        <section className="bg-[#e5dac8] px-6 py-20 md:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#71866d]">
                For returning clients
              </p>

              <h2 className="font-heading text-4xl text-[#24483d] md:text-5xl">
                The Tune Up Session
              </h2>

              <p className="mt-5 text-base leading-8 text-[#68736b]">
                An option reserved exclusively for returning
                REMAPPED clients.
              </p>
            </div>

            <div className="rounded-2xl bg-[#faf8f2] p-8 text-center md:min-w-64">
              <p className="font-heading text-5xl text-[#24483d]">
                $250
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-[#68736b]">
                USD
              </p>
              <p className="mt-3 text-xs text-[#78947a]">
                Returning clients only
              </p>
            </div>
          </div>
        </section>

        {/* Questions and CTA */}
        <section className="bg-[#24483d] px-6 py-24 text-center md:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#c5d6b9]">
              Not sure where to start?
            </p>

            <h2 className="font-heading text-4xl leading-tight text-white md:text-6xl">
              Let's find the right starting point.
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/75">
              Schedule a complimentary 20-minute consultation
              to discuss your interests and available options.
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
