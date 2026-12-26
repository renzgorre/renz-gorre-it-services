"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { FAQS, PROCESS_STEPS, SITE_CONFIG } from "@/data/site-config";
import { SectionHeader, textLink } from "./ui";

/** A line of light that runs through the four steps once they are on screen. */
function ProcessSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setArrived(true);
        observer.disconnect();
      },
      { threshold: 0.6 }
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-arrived={arrived} className="process relative mt-16">
      <div aria-hidden className="absolute top-[9px] left-0 hidden h-0.5 w-[calc(50%+50vw)] bg-fg/20 lg:block">
        <div className="process-line h-full bg-accent" />
      </div>
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {PROCESS_STEPS.map((step, i) => (
          <li key={step.title}>
            <span
              aria-hidden
              className="process-step relative block h-5 w-5 rounded-full border-2 border-accent"
              style={{ transitionDelay: `${i * 480}ms` }}
            />
            <h3 className="mt-6 text-2xl font-bold tracking-[-0.02em] text-fg">
              <span className="sr-only">{i + 1}. </span>
              {step.title}
            </h3>
            <p className="mt-2.5 leading-relaxed text-fg/80">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function AboutAndProcess() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Process */}
      <section id="process" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            title="How a project runs"
            description="Every project follows the same four steps, with preview links along the way so you can see what is being built."
          />
          <ProcessSteps />
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:min-h-[44rem] lg:grid-cols-12 lg:gap-8">
          {/* The R mark, drawn by ParticleField */}
          <div aria-hidden data-field="logo" className="h-80 sm:h-[28rem] lg:order-2 lg:col-span-5 lg:h-[27rem] xl:h-[34rem]" />
          <div className="lg:col-span-7 lg:pr-10">
            <SectionHeader title="About" />
            <p className="mt-7 max-w-2xl text-2xl leading-[1.3] font-semibold tracking-[-0.02em] text-fg sm:text-[1.9rem]">
              {SITE_CONFIG.companyName} helps Filipino businesses start and grow their online presence,
              so more customers can find them, see what they offer, and get in touch.
            </p>
            <div className="mt-6 max-w-2xl space-y-5 text-lg leading-relaxed text-fg/80">
              <p>
                We take care of the technical side, from the website and web address to business
                email and online selling. Owners can start with the essentials and add more as the business
                grows, with one point of contact from the first call through launch and support.
              </p>
              <p>
                We also build online systems for schools, organizations, and growing
                teams.
              </p>
            </div>
            <p className="mt-8 font-semibold">{SITE_CONFIG.founder}</p>
            <p className="text-[15px] text-fg/75">Founder, {SITE_CONFIG.location}</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader title="Common questions" />
            <p className="mt-4 max-w-xs leading-relaxed text-fg/75">
              For anything not covered here,{" "}
              <a href={`mailto:${SITE_CONFIG.email}`} className={textLink}>
                email us
              </a>
              .
            </p>
          </div>
          <div className="divide-y divide-fg/20 border-y border-fg/20 lg:col-span-8">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              const Icon = isOpen ? Minus : Plus;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className="text-lg font-medium text-fg">{faq.question}</span>
                    <Icon className="h-4 w-4 shrink-0 text-fg/75" />
                  </button>
                  <div className="accordion-content" data-open={isOpen}>
                    <div className="accordion-inner">
                      <p className="max-w-2xl pb-6 leading-relaxed text-fg/80">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
