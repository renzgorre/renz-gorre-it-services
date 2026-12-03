import Image from "next/image";
import { Lock } from "lucide-react";
import type { ProjectItem } from "@/data/site-config";

const frameShadow = "shadow-[0_1px_2px_rgba(0,0,0,0.05),0_18px_40px_-18px_rgba(0,0,0,0.22)]";

/** Light browser window around a project's desktop screenshot. */
export function BrowserFrame({
  project,
  sizes = "(min-width: 1024px) 800px, 100vw",
  priority = false,
  className = "",
}: {
  project: ProjectItem;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-lg border border-neutral-200 bg-white ${frameShadow} ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-neutral-200 bg-neutral-50 px-3 py-2">
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-neutral-300" />
          <span className="h-2 w-2 rounded-full bg-neutral-300" />
          <span className="h-2 w-2 rounded-full bg-neutral-300" />
        </div>
        <div className="mx-auto flex min-w-0 items-center gap-1.5 rounded border border-neutral-200 bg-white px-3 py-0.5 text-[11px] text-neutral-500">
          <Lock className="h-2.5 w-2.5 shrink-0 text-neutral-400" />
          <span className="truncate">{project.domain}</span>
        </div>
        <div className="w-10 shrink-0" />
      </div>
      {project.screenshotDesktop && (
        <div className="relative aspect-[16/10] w-full bg-neutral-100">
          <Image
            src={project.screenshotDesktop}
            alt={`${project.title} on desktop`}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover object-top"
          />
        </div>
      )}
    </div>
  );
}

/** Browser window with the phone view overlapping its lower-right corner. */
export function DeviceMockupStage({
  project,
  priority = false,
}: {
  project: ProjectItem;
  priority?: boolean;
}) {
  return (
    <div className="relative pr-10 pb-8 sm:pr-20 sm:pb-10">
      <BrowserFrame project={project} priority={priority} />

      {project.screenshotMobile && (
        <div
          className={`absolute right-0 bottom-0 w-[28%] max-w-[190px] min-w-[84px] rounded-[20px] border border-neutral-200 bg-white p-1.5 sm:rounded-[28px] sm:p-2 ${frameShadow}`}
        >
          <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[14px] bg-neutral-100 sm:rounded-[20px]">
            <Image
              src={project.screenshotMobile}
              alt={`${project.title} on mobile`}
              fill
              sizes="190px"
              className="object-cover object-top"
            />
          </div>
        </div>
      )}
    </div>
  );
}
