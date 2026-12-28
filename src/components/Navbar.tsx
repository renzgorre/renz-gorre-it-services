"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Packages", href: "#packages" },
  { label: "Work", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "For Agencies", href: "/agency-partners" },
];

/**
 * The R mark: stem, bowl and leg as three solid pieces with an even gap between them.
 * One colour, taken from the text colour, so it works on light and dark backgrounds.
 * The pieces slide together on load and again on hover (globals.css).
 * src/app/icon.svg is the same drawing in white on a cobalt tile, for the browser tab.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 58 60" aria-hidden className={className}>
      <g fill="currentColor">
        <path className="mark-stem" d="M0 0H16V60H0Z" />
        <path className="mark-bowl" d="M20 0H40A18 18 0 0 1 40 36H20Z" />
        <path className="mark-leg" d="M20 40H38L58 60H40Z" />
      </g>
    </svg>
  );
}

export function BrandLogo({ compactOnMobile = false }: { compactOnMobile?: boolean }) {
  return (
    <Link href="/#top" className="brand flex items-center gap-3 text-fg">
      <LogoMark className="h-9 w-auto shrink-0 text-fg sm:h-11" />
      <span className="flex flex-col leading-none">
        <span className="text-xl font-bold tracking-[-0.02em] [font-stretch:114%] sm:text-2xl">Renz Gorre</span>
        <span
          className={`mt-1 text-[13px] text-fg/75 sm:text-[15px] ${
            compactOnMobile ? "hidden sm:block" : ""
          }`}
        >
          Information Technology Services
        </span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      // The rule appears once content scrolls under the bar
      className={`sticky top-0 z-40 w-full border-b bg-page transition-colors duration-200 ${
        scrolled ? "border-fg/15" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <BrandLogo compactOnMobile />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] text-fg/75 transition-colors hover:text-fg"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-on-accent transition-colors hover:bg-accent-light"
          >
            Request a quote
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
        <a
          href="#contact"
          className="rounded-md bg-accent px-3 py-2 text-sm font-medium whitespace-nowrap text-on-accent transition-colors hover:bg-accent-light"
        >
          Get a quote
        </a>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-fg hover:bg-fg/15"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-fg/15 bg-page px-6 py-4 lg:hidden">
          <div className="flex flex-col">
            {[...NAV_LINKS, { label: "Contact", href: "#contact" }].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm text-fg/80 hover:text-fg"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
