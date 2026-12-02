import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/site-config";
import { DeviceMockupStage } from "./DeviceMockups";
import { SectionHeader } from "./ui";

export function PortfolioShowcase() {
  return (
    <section id="portfolio" className="border-b border-neutral-200 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Selected work"
          title="Recent projects."
          description="Websites and web applications I have designed, built, and deployed."
        />

        <div className="mt-16 space-y-24">
          {PROJECTS.map((project, i) => (
            <article
              key={project.id}
              className="grid gap-10 border-t border-neutral-200 pt-12 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-4">
                <p className="text-sm tabular-nums text-neutral-400">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-6 text-sm text-neutral-500">{project.category}</p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight text-neutral-950">
                  {project.title}
                </h3>
                <p className="mt-2 text-base text-neutral-700">{project.tagline}</p>
                <p className="mt-5 text-sm leading-relaxed text-neutral-600">
                  {project.description}
                </p>

                {project.highlights.length > 0 && (
                  <ul className="mt-6 space-y-2.5">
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
                  className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-950"
                >
                  Visit {project.domain}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title}`}
                className="group block rounded-lg border border-neutral-200 bg-neutral-50 p-6 transition-colors hover:border-neutral-300 sm:p-10 lg:col-span-8"
              >
                <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
                  <DeviceMockupStage project={project} />
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
