import Link from "next/link";
import { PROJECTS, SERVICES, SITE_CONFIG } from "@/data/site-config";
import { BrandLogo } from "./Navbar";

const NAV = [
  { label: "Services", href: "/#services" },
  { label: "Packages", href: "/#packages" },
  { label: "Work", href: "/#portfolio" },
  { label: "About", href: "/#about" },
  { label: "For Resorts", href: "/resort-websites" },
  { label: "For Agencies", href: "/agency-partners" },
  { label: "Contact", href: "/#contact" },
];

const linkClass = "text-sm text-fg/75 transition-colors hover:text-fg";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-fg/15 bg-page">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <BrandLogo />
            <div className="mt-6 space-y-1.5">
              <a href={`mailto:${SITE_CONFIG.email}`} className={`block ${linkClass}`}>
                {SITE_CONFIG.email}
              </a>
              <a href={SITE_CONFIG.phoneHref} className={`block ${linkClass}`}>
                {SITE_CONFIG.phoneDisplay}
              </a>
              <p className="text-sm text-fg/75">{SITE_CONFIG.location}</p>
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-medium text-fg">Navigate</h2>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-medium text-fg">Services</h2>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link href="/#services" className={linkClass}>
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-medium text-fg">Projects</h2>
            <ul className="mt-4 space-y-2.5">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <Link href={`/#work-${project.id}`} className={linkClass}>
                    {project.shortTitle ?? project.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-fg/15 pt-8 text-sm text-fg/75">
          © {year} {SITE_CONFIG.companyName}
        </div>
      </div>
    </footer>
  );
}
