"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { FAQS, PROCESS_STEPS, SITE_CONFIG } from "@/data/site-config";
import { SectionHeader, textLink } from "./ui";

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
      <section id="process" className="bg-peach py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            title="A clear path from first call to launch."
            description="Every project follows the same four steps, with preview links along the way so you always know what is being built."
          />

          <ol className="mt-14 grid gap-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PROCESS_STEPS.map((item) => (
              <li key={item.step} className="border-t-2 border-black pt-5">
                <span className="text-4xl font-semibold tracking-[-0.03em] tabular-nums text-black/25">
                  {item.step}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-black">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-lilac py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader title="One person across design, code, and infrastructure." />

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <p className="text-base font-semibold text-black">{SITE_CONFIG.founder}</p>
              <p className="text-sm text-neutral-600">Founder and engineer</p>
              <p className="mt-3 text-sm text-neutral-600">{SITE_CONFIG.location}</p>
            </div>

            <div className="lg:col-span-8">
              <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-neutral-700">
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
                  <div key={p.title} className="border-t border-black/10 pt-5">
                    <h3 className="text-base font-semibold text-black">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-mint py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <h2 className="text-[2rem] leading-[1.08] font-semibold tracking-[-0.025em] text-black sm:text-5xl">
                Common questions
              </h2>
              <p className="mt-5 max-w-xs text-base leading-relaxed text-neutral-600">
                Something else on your mind?{" "}
                <a href={`mailto:${SITE_CONFIG.email}`} className={textLink}>
                  Email me
                </a>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="border-t border-black">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.question} className="border-b border-black/10">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
                      >
                        <span className="text-lg font-medium text-black">{faq.question}</span>
                        {isOpen ? (
                          <Minus className="h-4 w-4 shrink-0 text-black" />
                        ) : (
                          <Plus className="h-4 w-4 shrink-0 text-neutral-600" />
                        )}
                      </button>
                      <div className="accordion-content" data-open={isOpen}>
                        <div className="accordion-inner">
                          <p className="max-w-2xl pb-6 text-base leading-relaxed text-neutral-600">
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
