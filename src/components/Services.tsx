"use client";

import { ArrowUpRight } from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/data/site-config";
import { SectionHeader, textLink } from "./ui";

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const handleInquire = (shortTitle: string) => {
    onSelectService?.(shortTitle);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="bg-sky py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          title="Practical technology for growing businesses."
          description="From a company website to internal software and the IT setup behind it, each engagement is scoped clearly, priced upfront, and built to be maintained."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-lg border border-neutral-200 bg-neutral-200 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article key={service.id} className="flex flex-col bg-white p-7 sm:p-8">
              <h3 className="text-xl font-semibold tracking-[-0.015em] text-black">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">{service.description}</p>

              <ul className="mt-6 space-y-2.5">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-neutral-600">
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-neutral-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <div className="flex items-center justify-between border-t border-neutral-200 pt-5 text-sm">
                  <span className="text-neutral-600">
                    <span className="sr-only">Typical turnaround: </span>
                    {service.turnaround}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleInquire(service.shortTitle)}
                    className={`inline-flex cursor-pointer items-center gap-1 ${textLink}`}
                  >
                    Inquire
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-12">
          <h3 className="text-2xl font-semibold tracking-[-0.02em] text-black lg:col-span-4">
            Ways to work together
          </h3>
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
          {[
            {
              title: "Project-based",
              desc: "Fixed scope, clear milestones, and a predictable budget for websites and software launches.",
            },
            {
              title: "Monthly retainer",
              desc: "Dedicated hours each month for improvements, hosting care, security updates, and priority support.",
            },
            {
              title: "Audit and setup",
              desc: "Short engagements for cloud migration, domain and email configuration, or performance fixes.",
            },
          ].map((model) => (
            <div key={model.title} className="border-t border-black pt-4">
              <h4 className="text-base font-semibold text-black">{model.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{model.desc}</p>
            </div>
          ))}
          </div>
        </div>

        <p className="mt-14 text-sm leading-relaxed text-neutral-600">
          <span className="font-medium text-black">Tools I work with: </span>
          {SITE_CONFIG.techStack.join(", ")}.
        </p>
      </div>
    </section>
  );
}
