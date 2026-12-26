import Image from "next/image";
import type { ProjectItem } from "@/data/site-config";

/**
 * A project's desktop and phone screenshots side by side, neither covering the other.
 * The column widths match the two aspect ratios (16:10 and 390:844), so both end up the same height.
 */
export function DeviceMockupStage({ project }: { project: ProjectItem }) {
  return (
    <div
      className={`grid items-center gap-2.5 sm:gap-4 ${
        project.screenshotMobile ? "grid-cols-[minmax(0,1.6fr)_minmax(0,0.462fr)]" : "grid-cols-1"
      }`}
    >
      {project.screenshotDesktop && (
        <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-white/25 bg-ink">
          <Image
            src={project.screenshotDesktop}
            alt={`${project.title} on desktop`}
            fill
            className="object-cover object-top"
          />
        </div>
      )}

      {project.screenshotMobile && (
        <div className="overflow-hidden rounded-[10px] border-2 border-ink bg-ink ring-1 ring-white/25 sm:rounded-[18px] sm:border-4">
          <div className="relative aspect-[390/844] overflow-hidden rounded-[8px] bg-ink sm:rounded-[14px]">
            <Image
              src={project.screenshotMobile}
              alt={`${project.title} on mobile`}
              fill
              className="object-cover object-top"
            />
          </div>
        </div>
      )}
    </div>
  );
}
