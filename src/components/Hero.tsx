import { SITE_CONFIG } from "@/data/site-config";
import { outlineButton, primaryButton } from "./ui";

export function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-6xl px-6 pt-14 lg:flex lg:min-h-[calc(100svh-5rem)] lg:items-center lg:py-14">
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-[2.65rem] leading-[1.03] font-extrabold tracking-[-0.035em] text-balance text-fg sm:text-6xl lg:max-w-[14ch] lg:text-[4.5rem] xl:text-[5.25rem]">
            {SITE_CONFIG.tagline}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-fg/85 lg:max-w-lg xl:max-w-xl">
            {SITE_CONFIG.heroDescription}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className={primaryButton}>
              Request a quote
            </a>
            <a href="#portfolio" className={outlineButton}>
              View our work
            </a>
          </div>
        </div>
      </div>
      {/* Network point-field anchor, drawn by ParticleField */}
      <div
        aria-hidden
        data-field="map"
        className="mx-auto mt-2 h-[19rem] w-full sm:h-[30rem] lg:absolute lg:-inset-y-2 lg:right-[max(0rem,calc(50vw-41rem))] lg:mt-0 lg:h-auto lg:w-[36rem]"
      />
    </section>
  );
}
