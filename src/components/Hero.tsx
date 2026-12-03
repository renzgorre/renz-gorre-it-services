"use client";

import { Fragment, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, SITE_CONFIG } from "@/data/site-config";
import { DeviceMockupStage } from "./DeviceMockups";

/** How long each project stays on screen before the carousel moves on. */
const SLIDE_MS = 6000;

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });
const pad = (n: number) => String(n).padStart(2, "0");

/** Headline that rises in word by word, with a marker sweeping under its last words. */
function Headline({ text, marked = 3 }: { text: string; marked?: number }) {
  const words = text.split(" ");
  const plain = words.slice(0, -marked);
  const tail = words.slice(-marked);

  // The clip box is padded so descenders (y, g) are not cut off while the word rises.
  const word = (w: string, i: number) => (
    <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
      <span className="animate-word inline-block" style={delay(120 + i * 70)}>
        {w}
      </span>
    </span>
  );

  return (
    <>
      {plain.map((w, i) => (
        <Fragment key={i}>{word(w, i)} </Fragment>
      ))}
      <span className="relative isolate inline-block whitespace-nowrap">
        <span
          aria-hidden
          className="animate-mark absolute inset-x-[-0.06em] bottom-[0.06em] -z-10 h-[0.32em] rounded-[0.08em] bg-[#f6c4a0]"
          style={delay(120 + words.length * 70 + 150)}
        />
        {tail.map((w, j) => (
          <Fragment key={j}>
            {word(w, plain.length + j)}
            {j < tail.length - 1 ? " " : ""}
          </Fragment>
        ))}
      </span>
    </>
  );
}

const arrowButton =
  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white text-black transition-colors hover:border-black hover:bg-black hover:text-white";

/** Every project, one at a time: arrows, swipe, arrow keys, or the progress segments. */
function ProjectCarousel() {
  const projects = PROJECTS.filter((p) => p.screenshotDesktop);
  const count = projects.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const go = (step: number) => setIndex((i) => (i + step + count) % count);
  const current = projects[index];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Recent projects"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      <div
        className="overflow-hidden"
        aria-live={paused ? "polite" : "off"}
        onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchStartX.current = null;
        }}
      >
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {projects.map((project, i) => {
            const active = i === index;
            return (
              <div
                key={project.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}: ${project.title}`}
                aria-hidden={!active}
                inert={!active}
                className="w-full shrink-0 px-3 pt-4 pb-10"
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} in a new tab`}
                  className={`block transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active ? "scale-100 opacity-100" : "scale-[0.92] opacity-0"
                  }`}
                >
                  <div className={active ? "animate-float" : ""}>
                    <DeviceMockupStage project={project} priority={i === 0} />
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-6 px-3">
        <a
          key={current.id}
          href={current.url}
          target="_blank"
          rel="noopener noreferrer"
          className="animate-fade-up group inline-flex min-w-0 items-center gap-1.5 text-2xl font-semibold tracking-[-0.02em] text-black sm:text-3xl"
        >
          <span className="truncate">{current.title}</span>
          <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
        <div className="flex shrink-0 items-center gap-2">
          <span className="mr-2 text-sm text-neutral-700 tabular-nums">
            {pad(index + 1)} / {pad(count)}
          </span>
          <button type="button" onClick={() => go(-1)} aria-label="Previous project" className={arrowButton}>
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next project" className={arrowButton}>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-3 flex gap-2 px-3">
        {projects.map((project, i) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show ${project.title}`}
            aria-current={i === index}
            className="flex-1 cursor-pointer py-2.5"
          >
            <span className="block h-1 overflow-hidden rounded-full bg-black/10">
              {i === index ? (
                // The fill's own animation drives autoplay: when it ends, the next project shows.
                <span
                  className="animate-progress block h-full rounded-full bg-black"
                  style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
                  onAnimationEnd={() => go(1)}
                />
              ) : (
                <span
                  className={`block h-full origin-left rounded-full bg-black transition-transform duration-500 ${
                    i < index ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pt-14 pb-16 sm:pt-20 sm:pb-20 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2 lg:gap-10 lg:py-16">
        <div>
          <h1 className="text-[2.9rem] leading-[0.98] font-bold tracking-[-0.045em] text-black sm:text-7xl lg:text-[4.4rem] xl:text-[4.9rem]">
            <Headline text={SITE_CONFIG.tagline} />
          </h1>

          <p
            className="animate-fade-up mt-8 max-w-lg text-lg leading-relaxed text-neutral-700 sm:text-xl"
            style={delay(650)}
          >
            {SITE_CONFIG.heroDescription}
          </p>

          <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-3" style={delay(800)}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-md bg-black px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-neutral-800"
            >
              Request a quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center rounded-md border border-black/15 bg-white px-6 py-3.5 text-[15px] font-medium text-black transition-colors hover:border-black"
            >
              View my work
            </a>
          </div>
        </div>

        <div className="animate-fade-up -mx-3 min-w-0" style={delay(350)}>
          <ProjectCarousel />
        </div>
      </div>
    </section>
  );
}
