
import Image from "next/image";
import Link from "next/link";

export function Bio() {
  return (
    <section className="bg-[#fafaf6] px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2 md:gap-20">

        {/* Image */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl bg-[#e9e8df]">
          <Image
            src="/images/jennifer-profile.svg"
            alt="Jennifer Alardo"
            fill
            className="object-cover object-center"
          />
        </div>

        {/* Content */}
        <div className="max-w-lg">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.25em] text-[#82977c]">
            A little about me
          </p>

          <h2 className="font-heading text-3xl leading-snug text-[#24483d] md:text-4xl lg:text-5xl">
            Meet Jennifer Alardo
          </h2>

          <p className="mt-5 text-sm font-medium tracking-wide text-[#82977c]">
            MPA, CHT
          </p>

          <p className="mt-8 text-base leading-8 text-[#626b61]">
            Jennifer is a Certified Hypnotist and Life Coach who helps
            individuals explore new perspectives and reconnect with
            their personal potential.
          </p>

          <p className="mt-5 text-base leading-8 text-[#626b61]">
            Her approach brings together hypnosis and life coaching
            to support personal reflection and growth.
          </p>

          <Link
            href="/about"
            className="mt-9 inline-flex items-center gap-3 border-b border-[#82977c] pb-2 text-sm font-semibold text-[#24483d] transition-colors hover:text-[#82977c]"
          >
            Discover Jennifer's story
            <span aria-hidden="true">→</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
