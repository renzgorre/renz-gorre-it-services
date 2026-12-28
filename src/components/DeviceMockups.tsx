import Image from "next/image";
import type { ProjectItem } from "@/data/site-config";

/**
 * A project's desktop and optional phone screenshots side by side, neither covering the other.
 * On small phones when `compactMobile` is false, the desktop frame fills the card width cleanly
 * so screenshots are never clipped awkwardly; from `sm:` upward both sit side by side at matching height.
 */
export function DeviceMockupStage({
  project,
  showMobileOnSmallScreens = false,
}: {
  project: ProjectItem;
  showMobileOnSmallScreens?: boolean;
}) {
  const hasDesktop = Boolean(project.screenshotDesktop);
  const hasMobile = Boolean(project.screenshotMobile);

  if (!hasDesktop) {
    return (
      // TODO: Drop a 16:10 UI screenshot into /public/projects/ and set `screenshotDesktop` in src/data/portfolio.ts
      <div className="flex aspect-[16/10] w-full flex-col items-center justify-center rounded-xl border border-white/25 bg-ink/80 p-6 text-center">
        <span className="text-sm font-semibold tracking-tight text-white/90">{project.title}</span>
        <span className="mt-1.5 max-w-sm text-xs leading-relaxed text-white/65">
          {project.screenshotPlaceholderNote ?? "UI preview slot — add screenshot in /public/projects/"}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`grid items-center gap-3 sm:gap-4 ${
        hasMobile
          ? showMobileOnSmallScreens
            ? "grid-cols-[minmax(0,1.6fr)_minmax(0,0.462fr)]"
            : "grid-cols-1 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,0.462fr)]"
          : "grid-cols-1"
      }`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/20 bg-ink">
        <Image
          src={project.screenshotDesktop!}
          alt={`${project.title} desktop interface preview`}
          fill
          className="object-cover object-top"
        />
      </div>

      {hasMobile && (
        <div
          className={`${
            showMobileOnSmallScreens ? "block" : "hidden sm:block"
          } overflow-hidden rounded-[12px] border-2 border-ink bg-ink ring-1 ring-white/20 sm:rounded-[18px] sm:border-4`}
        >
          <div className="relative aspect-[390/844] overflow-hidden rounded-[10px] bg-ink sm:rounded-[14px]">
            <Image
              src={project.screenshotMobile!}
              alt={`${project.title} mobile interface preview`}
              fill
              className="object-cover object-top"
            />
          </div>
        </div>
      )}
    </div>
  );
}
