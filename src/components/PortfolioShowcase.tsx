import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/site-config";
import { DeviceMockupStage } from "./DeviceMockups";
import { SectionHeader, textLink } from "./ui";

export function PortfolioShowcase() {
  return (
    <section id="portfolio" className="bg-sage py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          title="Recent projects."
          description="Websites and web applications I have designed, built, and deployed."
        />

        <div className="mt-14 space-y-20 sm:mt-16 sm:space-y-28">
          {PROJECTS.map((project, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={project.id}
                // grid-cols-1 = minmax(0,1fr): long domains can't widen the column past the screen
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} in a new tab`}
                  className={`group block min-w-0 rounded-lg border border-black/10 bg-white p-5 transition-colors hover:border-black/30 sm:p-10 lg:col-span-7 ${
                    flip ? "lg:order-2" : ""
                  }`}
                >
                  <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
                    <DeviceMockupStage project={project} />
                  </div>
                </a>

                <div className={`min-w-0 lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                  <p className="text-sm text-neutral-600">{project.category}</p>
                  <h3 className="mt-1 text-3xl font-semibold tracking-[-0.025em] text-black">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-lg leading-snug text-neutral-800">{project.tagline}</p>
                  <p className="mt-5 text-[15px] leading-relaxed text-neutral-600">
                    {project.description}
                  </p>

                  {project.highlights.length > 0 && (
                    <ul className="mt-6 space-y-2.5 border-t border-black/10 pt-6">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-neutral-600">
                          <span className="mt-2.5 h-px w-3 shrink-0 bg-neutral-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-7 inline-flex max-w-full items-center gap-1 text-sm ${textLink}`}
                  >
                    <span className="break-all">Visit {project.domain}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
