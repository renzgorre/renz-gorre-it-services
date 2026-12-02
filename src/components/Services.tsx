"use client";

import { ArrowUpRight } from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/data/site-config";
import { SectionHeader } from "./ui";

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const handleInquire = (shortTitle: string) => {
    onSelectService?.(shortTitle);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="border-b border-neutral-200 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Services"
          title="Practical technology for growing businesses."
          description="From a company website to internal software and the IT setup behind it, each engagement is scoped clearly, priced upfront, and built to be maintained."
        />

        <div className="mt-16 grid gap-px overflow-hidden rounded-lg border border-neutral-200 bg-neutral-200 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <article key={service.id} className="flex flex-col bg-white p-8">
              <span className="text-sm tabular-nums text-neutral-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 text-lg font-semibold tracking-tight text-neutral-950">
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

              <div className="mt-auto flex items-center justify-between pt-10 text-sm">
                <span className="text-neutral-500">{service.turnaround}</span>
                <button
                  type="button"
                  onClick={() => handleInquire(service.shortTitle)}
                  className="inline-flex cursor-pointer items-center gap-1 font-medium text-neutral-950 transition-opacity hover:opacity-60"
                >
                  Inquire
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-10 border-t border-neutral-200 pt-12 md:grid-cols-3">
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
            <div key={model.title}>
              <h3 className="text-base font-semibold text-neutral-950">{model.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{model.desc}</p>
            </div>
          ))}
        </div>

        <p className="mt-16 text-sm leading-relaxed text-neutral-500">
          <span className="font-medium text-neutral-950">Tools I work with: </span>
          {SITE_CONFIG.techStack.join(", ")}.
        </p>
      </div>
    </section>
  );
}
