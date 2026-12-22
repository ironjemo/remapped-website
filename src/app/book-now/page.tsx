
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookingAvailability } from "@/components/BookingAvailability";

/**
 * Book Now Page
 *
 * Main booking page for REMAPPED.
 *
 * Includes:
 * - Introductory hero section.
 * - Complimentary consultation information.
 * - Live availability lookup.
 * - Explanation of the booking process.
 * - Contact information.
 * - Closing call to action.
 *
 * Note:
 * Selecting an available time currently previews availability only.
 * It does not create or confirm a booking.
 */
export default function BookNowPage() {
  return (
    <div className="min-h-screen bg-[#faf8f2] text-[#303b34]">
      {/* Global website navigation */}
      <Header />

      <main>
        {/* =====================================================
            1. HERO
            Main introduction and consultation call to action.
        ====================================================== */}
        <section className="relative overflow-hidden bg-[#24483d] px-6 py-28 text-center md:py-40">
          {/* Decorative background circles */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-4xl">
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-[#c5d6b9]">
              Begin with a conversation
            </p>

            <h1 className="font-heading text-5xl leading-tight text-white md:text-7xl">
              Your next chapter
              <br />
              <span className="text-[#c5d6b9]">starts here.</span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
              Take a moment to explore what matters to you.
              Your first step is a complimentary conversation
              with Jennifer.
            </p>

            {/* Opens the visitor's email application */}
            <div className="mt-10">
              <a
                href="mailto:getremapped@gmail.com?subject=Free%20Consultation%20Request"
                className="inline-flex rounded-full bg-[#f4efe4] px-9 py-4 text-sm font-semibold text-[#24483d] transition-all hover:bg-white hover:shadow-lg"
              >
                Request Your Free Consultation
              </a>
            </div>

            <p className="mt-5 text-xs tracking-wide text-white/60">
              Complimentary · 20 minutes · No obligation
            </p>
          </div>
        </section>

        {/* =====================================================
            2. FREE CONSULTATION
            Explains the complimentary introductory conversation.
        ====================================================== */}
        <section className="px-6 py-24 md:py-32">
          <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
            <div>
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
                The first step
              </p>

              <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
                Start with a conversation, not a commitment.
              </h2>

              <p className="mt-7 text-base leading-8 text-[#68736b]">
                The complimentary 20-minute consultation is
                an opportunity to connect with Jennifer, share
                what brings you here, and learn more about
                hypnosis and life coaching.
              </p>

              <p className="mt-5 text-base leading-8 text-[#68736b]">
                You can ask questions, explore the available
                services, and consider what feels like the
                right next step for you.
              </p>
            </div>

            {/* Consultation information card */}
            <div className="rounded-[2rem] bg-[#e5dac8] p-9 md:p-12">
              <span className="font-heading text-6xl text-[#78947a]">
                20
              </span>

              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.25em] text-[#71866d]">
                Minutes
              </p>

              <h3 className="mt-8 font-heading text-3xl text-[#24483d]">
                A little time for clarity.
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#68736b]">
                A complimentary introduction to help you
                understand the approach and decide how
                you would like to move forward.
              </p>

              <div className="mt-9 h-px bg-[#78947a]/40" />

              <p className="mt-6 text-sm font-medium text-[#24483d]">
                Jennifer Alardo, MPA, CHT
              </p>

              <p className="mt-1 text-sm text-[#68736b]">
                Certified Hypnotist & Life Coach
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================
            3. BOOKING AVAILABILITY
            Client component that:
            - Allows visitors to select a service.
            - Allows visitors to choose a date.
            - Requests availability from /api/availability.
            - Displays available time slots from the database.
            - Allows visitors to preview a selected time.

            Important:
            This section does not submit or confirm bookings yet.
        ====================================================== */}
        <section
          id="availability"
          className="bg-white/50 px-6 py-24 md:py-32"
        >
          <div className="mx-auto max-w-6xl">
            <BookingAvailability />
          </div>
        </section>

        {/* =====================================================
            4. WHAT TO EXPECT
            Explains the three basic steps for getting started.
        ====================================================== */}
        <section className="bg-[#f0eee5] px-6 py-24 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
                A simple beginning
              </p>

              <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
                What happens next?
              </h2>

              <p className="mt-6 text-base leading-8 text-[#68736b]">
                Getting started does not need to be complicated.
              </p>
            </div>

            {/* Three-step introduction process */}
            <div className="mt-16 grid gap-8 md:grid-cols-3">
              <article className="rounded-2xl bg-white/70 p-9">
                <span className="font-heading text-4xl text-[#78947a]">
                  01
                </span>

                <h3 className="mt-7 font-heading text-2xl text-[#24483d]">
                  Reach out
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#68736b]">
                  Send Jennifer a message to express your
                  interest in a complimentary consultation.
                </p>
              </article>

              <article className="rounded-2xl bg-white/70 p-9">
                <span className="font-heading text-4xl text-[#78947a]">
                  02
                </span>

                <h3 className="mt-7 font-heading text-2xl text-[#24483d]">
                  Connect
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#68736b]">
                  Have a conversation about your interests,
                  questions, and what you hope to explore.
                </p>
              </article>

              <article className="rounded-2xl bg-white/70 p-9">
                <span className="font-heading text-4xl text-[#24483d]">
                  03
                </span>

                <h3 className="mt-7 font-heading text-2xl text-[#24483d]">
                  Explore your options
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#68736b]">
                  Learn about the available services and
                  consider the next step that feels right.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* =====================================================
            5. CONTACT
            Email, telephone and live chat information.
        ====================================================== */}
        <section className="px-6 py-24 md:py-32">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-[#78947a]">
                Get in touch
              </p>

              <h2 className="font-heading text-4xl leading-tight text-[#24483d] md:text-5xl">
                Connect with Jennifer.
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#68736b]">
                Choose the contact method that works best
                for you. Jennifer looks forward to hearing
                from you.
              </p>
            </div>

            {/* Email and telephone contact cards */}
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <a
                href="mailto:getremapped@gmail.com"
                className="group rounded-2xl border border-[#e5dac8] bg-white/60 p-9 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-lg"
              >
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#78947a]">
                  Email
                </span>

                <h3 className="mt-5 break-all font-heading text-2xl text-[#24483d] md:text-3xl">
                  getremapped@gmail.com
                </h3>

                <p className="mt-5 text-sm text-[#68736b] transition-colors group-hover:text-[#24483d]">
                  Send an email →
                </p>
              </a>

              <a
                href="tel:+12127814021"
                className="group rounded-2xl border border-[#e5dac8] bg-white/60 p-9 transition-all hover:-translate-y-1 hover:bg-white hover:shadow-lg"
              >
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#78947a]">
                  Phone
                </span>

                <h3 className="mt-5 font-heading text-2xl text-[#24483d] md:text-3xl">
                  212-781-4021
                </h3>

                <p className="mt-5 text-sm text-[#68736b] transition-colors group-hover:text-[#24483d]">
                  Call Jennifer →
                </p>
              </a>
            </div>

            {/* Live chat availability information */}
            <div className="mt-10 rounded-2xl bg-[#dce3d4] p-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#71866d]">
                Live Chat
              </p>

              <p className="mt-3 font-heading text-2xl text-[#24483d]">
                11am – 8pm ET
              </p>

              <p className="mt-2 text-sm text-[#68736b]">
                Available through the REMAPPED website.
              </p>
            </div>
          </div>
        </section>

        {/* =====================================================
            6. CLOSING CALL TO ACTION
            Final invitation to contact Jennifer.
        ====================================================== */}
        <section className="bg-[#24483d] px-6 py-24 text-center md:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#c5d6b9]">
              REMAPPED
            </p>

            <h2 className="font-heading text-4xl leading-tight text-white md:text-6xl">
              Make room for what comes next.
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-white/75">
              Every meaningful journey begins somewhere.
              Yours can begin with a conversation.
            </p>

            <a
              href="mailto:getremapped@gmail.com?subject=Free%20Consultation%20Request"
              className="mt-9 inline-flex rounded-full bg-[#f4efe4] px-9 py-4 text-sm font-semibold text-[#24483d] transition-all hover:bg-white hover:shadow-lg"
            >
              Get in Touch
            </a>

            {/* Return to the homepage */}
            <div className="mt-8">
              <Link
                href="/"
                className="text-sm text-white/70 transition-colors hover:text-white"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Global website footer */}
      <Footer />
    </div>
  );
}
