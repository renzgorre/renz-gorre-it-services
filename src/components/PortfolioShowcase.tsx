import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem, type StackSide } from "@/data/site-config";
import { DeviceMockupStage } from "./DeviceMockups";
import { SectionHeader } from "./ui";

function StackColumn({ label, side }: { label: string; side: StackSide }) {
  return (
    <div className="rounded-xl border border-white/15 bg-black/15 p-4">
      <dt className="text-sm font-bold tracking-[-0.01em] text-white">{label}</dt>
      <dd className="mt-1 text-sm leading-relaxed text-white/85">{side.summary}</dd>
      {side.tools.length > 0 && (
        <dd className="mt-2 text-xs font-semibold tracking-tight text-white/70">{side.tools.join(" · ")}</dd>
      )}
    </div>
  );
}

/** `wide` puts the screenshots beside the copy on large screens. `lead` also gives the project a larger name. */
function ProjectCard({ project, wide = false, lead = false }: { project: ProjectItem; wide?: boolean; lead?: boolean }) {
  const isInternalLink = Boolean(project.url?.startsWith("/"));
  const PreviewWrapper = project.url ? "a" : "div";
  const linkProps = project.url
    ? isInternalLink
      ? { href: project.url }
      : { href: project.url, target: "_blank", rel: "noopener noreferrer" }
    : {};

  const stack = (
    <dl className="mt-6 hidden gap-3 sm:grid sm:grid-cols-2">
      <StackColumn label="Front end" side={project.frontEnd} />
      <StackColumn label="Back end" side={project.backEnd} />
    </dl>
  );

  return (
    <article
      id={`work-${project.id}`}
      className={`flex flex-col ${wide ? "lg:grid lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]" : ""} overflow-hidden rounded-2xl border border-white/25 text-white shadow-[0_14px_34px_rgba(3,9,46,0.28)]`}
      style={{ backgroundColor: project.color }}
    >
      <div
        className={`border-b border-white/15 bg-black/20 p-4 sm:p-6 ${
          wide ? "lg:flex lg:flex-col lg:justify-center lg:border-r lg:border-b-0 lg:p-8" : ""
        }`}
      >
        <PreviewWrapper
          {...linkProps}
          {...(project.url ? { "aria-label": `Open ${project.title}` } : {})}
          className="group block"
        >
          <div className="transition-transform duration-300 ease-out group-hover:scale-[1.01]">
            <DeviceMockupStage project={project} />
          </div>
        </PreviewWrapper>
        {wide && stack}
      </div>

      {/* Copy & outcomes */}
      <div className={`flex flex-1 flex-col p-6 sm:p-8 ${wide ? "lg:justify-center lg:p-10" : ""}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
            {project.category}
          </span>
        </div>

        <h3
          className={`mt-4 font-bold text-balance ${
            lead
              ? "text-5xl leading-none tracking-[-0.04em] sm:text-7xl"
              : "text-2xl leading-[1.14] tracking-[-0.025em] sm:text-3xl"
          }`}
        >
          {project.title}
        </h3>

        <p className="mt-3.5 text-base leading-relaxed text-white/90">{project.description}</p>

        <ul className="mt-5 list-disc space-y-2 pl-4 text-[15px] leading-snug text-white/90 marker:text-white/65">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {!wide && stack}

        {project.url && (
          <div className={wide ? "pt-8" : "mt-auto pt-6"}>
            <a
              {...linkProps}
              className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-[15px] font-semibold text-ink transition-colors hover:bg-white/90"
            >
              <span>{project.ctaLabel ?? "View live project"}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

/** The main projects, shown straight after the opening so proof comes before the pitch. */
export function FeaturedWork() {
  return (
    <section id="portfolio" className="pt-8 pb-20 sm:pt-16 sm:pb-28">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6">
        <div className="mx-auto max-w-6xl px-2 sm:px-6">
          <SectionHeader
            title="Built for real use"
            description="Sagot, our own study app, and the seat booking for a 250-guest event at City of Dreams Manila."
          />
        </div>
        <div className="mt-10 grid grid-cols-1 gap-7">
          {PROJECTS.filter((project) => project.featured).map((project, i) => (
            <ProjectCard key={project.id} project={project} wide lead={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function PortfolioShowcase() {
  return (
    <section id="more-work" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6">
        <div className="mx-auto max-w-6xl px-2 sm:px-6">
          <SectionHeader
            title="More work"
            description="A campaign site running across East Asia in eight languages, a working prototype, and a sample clinic site you can try."
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {PROJECTS.filter((project) => !project.featured).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
