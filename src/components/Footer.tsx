
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Hypnosis", href: "/hypnosis" },
  { label: "Life Coaching", href: "/life-coaching" },
  { label: "Services & Pricing", href: "/services" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Book Now", href: "/book-now" },
];

export function Footer() {
  return (
    <footer className="bg-[#203d34] px-6 pb-8 pt-16 text-white">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">

          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9eee3] font-heading text-2xl text-[#24483d]">
                R
              </span>

              <span className="font-heading text-3xl tracking-wide text-white">
                REMAPPED
              </span>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-white/70">
              Hypnosis and life coaching to help you reconnect
              with yourself and explore new possibilities.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 font-heading text-2xl text-white">
              Explore
            </h3>

            <nav className="grid grid-cols-2 gap-x-6 gap-y-3">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-white/70 transition-colors hover:text-[#c5d6b9]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 font-heading text-2xl text-white">
              Get in touch
            </h3>

            <div className="space-y-5 text-sm text-white/75">

              <div>
                <p className="mb-1 text-xs uppercase tracking-widest text-[#b8c9a9]">
                  Phone
                </p>
                <a
                  href="tel:+12127814021"
                  className="hover:text-white"
                >
                  212-781-4021
                </a>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase tracking-widest text-[#b8c9a9]">
                  Email
                </p>
                <a
                  href="mailto:getremapped@gmail.com"
                  className="break-all hover:text-white"
                >
                  getremapped@gmail.com
                </a>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase tracking-widest text-[#b8c9a9]">
                  Live Chat
                </p>
                <p>11 AM – 8 PM ET</p>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase tracking-widest text-[#b8c9a9]">
                  Location
                </p>
                <p>New York, NY</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/55">
            © 2027 REMAPPED. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="mailto:getremapped@gmail.com"
              className="text-xs text-white/65 transition-colors hover:text-white"
            >
              Contact Jennifer
            </a>

            <Link
              href="/admin/login"
              className="text-xs text-white/45 transition-colors hover:text-[#c5d6b9]"
            >
              Staff Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
