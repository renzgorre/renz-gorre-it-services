"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

const LOGO_ORANGE = "#ef7d45";

/**
 * The RG mark, drawn on a 12-unit stroke: the R's counter and the G's crossbar are orange,
 * everything else takes the text colour so it works on light and dark backgrounds.
 * src/app/icon.svg is the same drawing in white on a black tile, for the browser tab.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 104 60" aria-hidden className={className}>
      {/* R: orange counter, stem, bowl, and a leg that starts at the bowl's end */}
      <path d="M12 12H22A6 6 0 0 1 22 24H12Z" fill={LOGO_ORANGE} />
      <rect width="12" height="60" fill="currentColor" />
      <path d="M6 6H22A12 12 0 0 1 22 30H6" fill="none" stroke="currentColor" strokeWidth="12" />
      <path d="M25 28L37 28L52 60L40 60Z" fill="currentColor" />
      {/* G: rounded square open at the upper right, orange crossbar attached to its right side */}
      <path
        d="M98 16A10 10 0 0 0 88 6H74A10 10 0 0 0 64 16V44A10 10 0 0 0 74 54H88A10 10 0 0 0 98 44V30"
        fill="none"
        stroke="currentColor"
        strokeWidth="12"
      />
      <rect x="80" y="30" width="13" height="12" fill={LOGO_ORANGE} />
    </svg>
  );
}

export function BrandLogo() {
  return (
    <a href="#top" className="group flex items-center gap-2.5 text-black">
      <LogoMark className="h-7 w-auto shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="text-base font-bold tracking-[-0.01em]">Renz Gorre</span>
        <span className="mt-1 text-[11px] text-neutral-600">Information Technology Services</span>
      </span>
    </a>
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
      // Blends into the hero at the top of the page, turns white once content scrolls under it
      className={`sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors duration-200 ${
        scrolled ? "border-neutral-200 bg-white/90" : "border-transparent bg-cream"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <BrandLogo />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-neutral-600 transition-colors hover:text-black"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-md border border-black px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-black hover:text-white"
          >
            Get in touch
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-black hover:bg-neutral-100 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col">
            {[...NAV_LINKS, { label: "Contact", href: "#contact" }].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm text-neutral-700 hover:text-black"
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
