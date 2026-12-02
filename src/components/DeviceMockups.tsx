import Image from "next/image";
import { Lock } from "lucide-react";
import type { ProjectItem } from "@/data/site-config";

/** Light browser window + phone frames around real project screenshots. */
export function DeviceMockupStage({ project }: { project: ProjectItem }) {
  return (
    <div className="relative pr-10 pb-8 sm:pr-20 sm:pb-10">
      {/* Browser */}
      <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.12)]">
        <div className="flex items-center gap-3 border-b border-neutral-200 bg-neutral-50 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
            <span className="h-2 w-2 rounded-full bg-neutral-300" />
          </div>
          <div className="mx-auto flex min-w-0 items-center gap-1.5 rounded border border-neutral-200 bg-white px-3 py-0.5 text-[11px] text-neutral-500">
            <Lock className="h-2.5 w-2.5 shrink-0 text-neutral-400" />
            <span className="truncate">{project.domain}</span>
          </div>
          <div className="w-10" />
        </div>
        {project.screenshotDesktop && (
          <div className="relative aspect-[16/10] w-full bg-neutral-100">
            <Image
              src={project.screenshotDesktop}
              alt={`${project.title} on desktop`}
              fill
              sizes="(min-width: 1024px) 800px, 100vw"
              className="object-cover object-top"
            />
          </div>
        )}
      </div>

      {/* Phone */}
      {project.screenshotMobile && (
        <div className="absolute right-0 bottom-0 w-[28%] max-w-[190px] min-w-[96px] rounded-[22px] border border-neutral-200 bg-white p-1.5 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.25)] sm:rounded-[28px] sm:p-2">
          <div className="relative aspect-[390/844] w-full overflow-hidden rounded-[16px] bg-neutral-100 sm:rounded-[20px]">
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
