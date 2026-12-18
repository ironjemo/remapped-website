
"use client";

import { useState } from "react";
import Link from "next/link";

const navigation = [
  { label: "About", href: "/about" },
  { label: "Hypnosis", href: "/hypnosis" },
  { label: "Life Coaching", href: "/life-coaching" },
  { label: "Services", href: "/services" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e9eee8] bg-[#fafaf6]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2"
          onClick={() => setMenuOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#24483d]">
            <span className="text-lg font-bold text-white">R</span>
          </div>

          <span className="font-heading text-2xl font-bold tracking-wide text-[#24483d]">
            REMAPPED
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#365448] transition-colors duration-300 hover:text-[#829b80]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/book-now"
          className="hidden rounded-full bg-[#24483d] px-6 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#365e4d] md:inline-flex"
        >
          Book a Free Consultation
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          className="rounded-lg p-2 text-[#24483d] lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M4 7h16M4 12h16M4 17h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav className="border-t border-[#e9eee8] bg-[#fafaf6] px-6 py-5 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-5">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-base font-medium text-[#365448]"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/book-now"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-full bg-[#24483d] px-6 py-3 text-center text-sm font-medium text-white"
            >
              Book a Free Consultation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
