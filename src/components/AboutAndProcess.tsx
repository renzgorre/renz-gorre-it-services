"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { FAQS, PROCESS_STEPS, SITE_CONFIG } from "@/data/site-config";
import { SectionHeader } from "./ui";

const PRINCIPLES = [
  {
    title: "Clean, maintainable code",
    desc: "Modern TypeScript and Next.js that stays fast, documented, and easy to extend. You own all of it.",
  },
  {
    title: "Performance and SEO built in",
    desc: "Optimized images, semantic markup, and edge caching so pages load quickly, even on mobile data.",
  },
  {
    title: "Security and uptime",
    desc: "Proper SSL, DNS hygiene, secure sign-in, and dependable backups from day one.",
  },
  {
    title: "Direct communication",
    desc: "You talk to the person building your project, with plain-language updates at every milestone.",
  },
];

export function AboutAndProcess() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Process */}
      <section id="process" className="border-b border-neutral-200 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Process"
            title="A clear path from first call to launch."
            description="Every project follows the same four steps, with preview links along the way so you always know what is being built."
          />

          <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PROCESS_STEPS.map((item) => (
              <li key={item.step} className="border-t border-neutral-300 pt-6">
                <span className="text-sm tabular-nums text-neutral-400">{item.step}</span>
                <h3 className="mt-4 text-base font-semibold text-neutral-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-b border-neutral-200 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader eyebrow="About" title="One person across design, code, and infrastructure." />

          <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <p className="text-sm font-semibold text-neutral-950">{SITE_CONFIG.founder}</p>
              <p className="text-sm text-neutral-500">Founder and engineer</p>
              <p className="mt-4 text-sm text-neutral-500">{SITE_CONFIG.location}</p>
            </div>

            <div className="md:col-span-9">
              <div className="max-w-2xl space-y-5 text-base leading-relaxed text-neutral-600">
                <p>
                  I started {SITE_CONFIG.companyName} to give businesses and organizations access to
                  well-built websites and software without agency overhead.
                </p>
                <p>
                  Instead of coordinating separate people for design, development, hosting, and IT,
                  you work directly with me from the first call through launch and support.
                </p>
              </div>

              <div className="mt-12 grid gap-8 sm:grid-cols-2">
                {PRINCIPLES.map((p) => (
                  <div key={p.title} className="border-t border-neutral-200 pt-5">
                    <h3 className="text-base font-semibold text-neutral-950">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-b border-neutral-200 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <p className="text-sm font-medium text-neutral-500 md:pt-2">FAQ</p>
            </div>
            <div className="md:col-span-9">
              <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
                Common questions
              </h2>

              <div className="mt-10 border-t border-neutral-200">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.question} className="border-b border-neutral-200">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
                      >
                        <span className="text-base font-medium text-neutral-950">{faq.question}</span>
                        {isOpen ? (
                          <Minus className="h-4 w-4 shrink-0 text-neutral-950" />
                        ) : (
                          <Plus className="h-4 w-4 shrink-0 text-neutral-500" />
                        )}
                      </button>
                      <div className="accordion-content" data-open={isOpen}>
                        <div className="accordion-inner">
                          <p className="max-w-2xl pb-6 text-sm leading-relaxed text-neutral-600">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
