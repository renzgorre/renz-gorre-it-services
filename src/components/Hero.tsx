import { SITE_CONFIG } from "@/data/site-config";
import { outlineButton, primaryButton } from "./ui";

export function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-6xl px-6 pt-14 lg:flex lg:min-h-[calc(100svh-5rem)] lg:items-center lg:py-14">
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-[2.9rem] leading-[1.02] font-extrabold tracking-[-0.035em] text-fg sm:text-7xl lg:max-w-[10ch] lg:text-[5.4rem] xl:text-[6.4rem]">
            {SITE_CONFIG.tagline}
          </h1>
          <p className="mt-7 max-w-lg text-lg lg:max-w-md xl:max-w-lg leading-relaxed text-fg/80">{SITE_CONFIG.heroDescription}</p>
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
      {/* The Philippines, drawn by ParticleField */}
      <div
        aria-hidden
        data-field="map"
        className="mx-auto mt-6 h-[34rem] w-full lg:absolute lg:-inset-y-2 lg:right-[max(0rem,calc(50vw-40rem))] lg:mt-0 lg:h-auto lg:w-[38rem]"
      />
    </section>
  );
}
