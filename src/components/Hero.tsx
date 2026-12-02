import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

export function Hero() {
  return (
    <section id="top" className="border-b border-neutral-200">
      <div className="mx-auto max-w-6xl px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
        <p className="animate-fade-up text-sm text-neutral-500">{SITE_CONFIG.companyName}</p>

        <h1 className="animate-fade-up-1 mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-neutral-950 sm:text-6xl sm:leading-[1.05] lg:text-7xl">
          {SITE_CONFIG.tagline}
        </h1>

        <p className="animate-fade-up-2 mt-8 max-w-2xl text-lg leading-relaxed text-neutral-600">
          {SITE_CONFIG.heroDescription}
        </p>

        <div className="animate-fade-up-2 mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href="#portfolio"
            className="inline-flex items-center gap-2 rounded-md border border-neutral-950 px-5 py-3 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-50"
          >
            View my work
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="text-sm font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-950"
          >
            Request a quote
          </a>
        </div>

        <p className="animate-fade-up-2 mt-16 text-sm text-neutral-500">
          Based in {SITE_CONFIG.location}. Working with clients locally and remotely.
        </p>
      </div>
    </section>
  );
}
