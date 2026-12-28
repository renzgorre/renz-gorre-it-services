"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { EXPECTATIONS, FAQS, PROCESS_STEPS, SITE_CONFIG, TESTIMONIALS } from "@/data/site-config";
import { LogoMark } from "./Navbar";
import { Testimonials } from "./Testimonials";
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
      { threshold: 0.5 }
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-arrived={arrived} className="process relative mt-14">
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
      {/* About & What to Expect */}
      <section id="about" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <SectionHeader title="About & what to expect" />

              <p className="mt-7 max-w-2xl text-xl leading-[1.35] font-semibold tracking-[-0.015em] text-fg sm:text-2xl">
                {SITE_CONFIG.companyName} is a registered web and software studio working directly with
                business owners and operations teams—locally and across Australia, Singapore, the US, and the UK.
              </p>

              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fg/85">
                There are no handoffs to junior account managers. From scoping your website or booking system to
                setting up your domain, business email, and launch support, you talk directly with the builder
                shipping the work.
              </p>

              {/* Founder / Studio Avatar Slot */}
              <div className="mt-8 inline-flex items-center gap-4 rounded-xl border border-fg/20 bg-fg/[0.06] px-4 py-3.5">
                {SITE_CONFIG.founderAvatar ? (
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-fg/30 bg-ink">
                    <Image
                      src={SITE_CONFIG.founderAvatar}
                      alt={SITE_CONFIG.founder}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  // TODO: Set `SITE_CONFIG.founderAvatar` in src/data/site-config.ts (e.g. "/founder-headshot.jpg") to display a real founder photo here.
                  <div
                    aria-hidden
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-fg/30 bg-page text-fg"
                  >
                    <LogoMark className="h-7 w-auto" />
                  </div>
                )}
                <div>
                  <p className="font-bold text-fg">{SITE_CONFIG.founder}</p>
                  <p className="text-sm text-fg/75">
                    Founder · {SITE_CONFIG.companyName}
                  </p>
                </div>
              </div>
            </div>

            {/* The R mark, drawn by ParticleField */}
            <div
              aria-hidden
              data-field="logo"
              className="h-64 sm:h-80 lg:col-span-5 lg:h-[24rem]"
            />
          </div>

          {/* 3-item Expectations Strip */}
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {EXPECTATIONS.map((item) => (
              <div
                key={item.title}
                className="card-white rounded-2xl p-6 sm:p-7"
              >
                <h3 className="text-xl leading-snug font-bold tracking-[-0.02em] text-fg">{item.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-fg/85">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Conditionally rendered client testimonials (hidden while TESTIMONIALS is empty) */}
          <Testimonials items={TESTIMONIALS} />
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            title="How a project runs"
            description="Every engagement follows four clear steps, with live preview links along the way so you always see progress in real time."
          />
          <ProcessSteps />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader title="Common questions" />
            <p className="mt-4 max-w-xs leading-relaxed text-fg/75">
              For anything not covered here,{" "}
              <a href={`mailto:${SITE_CONFIG.email}`} className={textLink}>
                email us directly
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
