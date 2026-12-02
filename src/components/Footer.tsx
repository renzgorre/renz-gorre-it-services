import { PROJECTS, SERVICES, SITE_CONFIG } from "@/data/site-config";
import { BrandLogo } from "./Navbar";

const NAV = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const linkClass = "text-sm text-neutral-500 transition-colors hover:text-neutral-950";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200">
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
              <p className="text-sm text-neutral-500">{SITE_CONFIG.location}</p>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-sm font-medium text-neutral-950">Navigate</h4>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-sm font-medium text-neutral-950">Services</h4>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#services" className={linkClass}>
                    {service.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-sm font-medium text-neutral-950">Projects</h4>
            <ul className="mt-4 space-y-2.5">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <a href={project.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {project.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-neutral-200 pt-8 text-sm text-neutral-500">
          © {year} {SITE_CONFIG.companyName}
        </div>
      </div>
    </footer>
  );
}
