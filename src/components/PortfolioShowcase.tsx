import { Fragment } from "react";
import { PROJECTS, type StackSide } from "@/data/site-config";
import { DeviceMockupStage } from "./DeviceMockups";
import { SectionHeader } from "./ui";

function StackColumn({ label, side }: { label: string; side: StackSide }) {
  return (
    <div>
      <dt className="text-lg font-bold">{label}</dt>
      <dd className="mt-1.5 leading-relaxed">{side.summary}</dd>
      {side.tools.length > 0 && <dd className="mt-2 text-[15px] font-semibold">{side.tools.join(", ")}</dd>}
    </div>
  );
}

export function PortfolioShowcase() {
  return (
    <section id="portfolio" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6">
        <div className="mx-auto max-w-6xl px-2 sm:px-6">
          <SectionHeader
            title="Recent work"
            description="Websites and online systems we have designed, built, and launched. For each one, the front end is the part people see and use, and the back end is the part working behind it."
          />
        </div>

        {/* On large screens each panel sticks and the next one slides over it (see .stack-card) */}
        <div className="mt-14">
          {PROJECTS.map((project, i) => {
            const Stage = project.url ? "a" : "div";
            return (
              <Fragment key={project.id}>
                {/* Links land here: a stuck panel is not a reliable scroll target */}
                <span id={`work-${project.id}`} className="block" />
                <article
                  className="stack-card mb-6 grid grid-cols-1 gap-10 rounded-2xl border border-white/25 px-5 py-10 text-white sm:px-10 sm:py-14 lg:min-h-[600px] lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-16"
                  style={{ backgroundColor: project.color, top: `${6 + i * 0.75}rem` }}
                >
                  <div className="min-w-0 lg:col-span-5">
                    <h3
                      className={`leading-[1.05] font-bold tracking-[-0.03em] text-balance ${
                        project.title.length > 30 ? "text-3xl sm:text-4xl" : "text-4xl sm:text-6xl"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="mt-3">{project.category}</p>
                    <p className="mt-5 text-lg leading-relaxed">{project.description}</p>
                    <ul className="mt-5 list-disc space-y-1.5 pl-4 text-[15px] leading-relaxed marker:text-white/60">
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-7 inline-block max-w-full rounded-md bg-white px-5 py-3 text-[15px] font-medium break-all text-ink transition-colors hover:bg-white/85"
                      >
                        Visit {project.domain}
                      </a>
                    )}
                  </div>
                  <div className="min-w-0 lg:col-span-7">
                    <Stage
                      {...(project.url && {
                        href: project.url,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        "aria-label": `Open ${project.title} in a new tab`,
                      })}
                      className="block"
                    >
                      <DeviceMockupStage project={project} />
                    </Stage>
                    <dl className="mt-8 grid gap-6 sm:grid-cols-2 sm:gap-8">
                      <StackColumn label="Front end" side={project.frontEnd} />
                      <StackColumn label="Back end" side={project.backEnd} />
                    </dl>
                  </div>
                </article>
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
