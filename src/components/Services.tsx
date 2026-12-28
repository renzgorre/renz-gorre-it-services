"use client";

import { useState, type ReactNode } from "react";
import { PROJECTS, SERVICES, SITE_CONFIG, type ServiceItem } from "@/data/site-config";
import {
  CURRENCY_META,
  DEFAULT_CURRENCY,
  PRODUCTIZED_PACKAGES,
  type CurrencyCode,
} from "@/data/pricing";
import { DeviceMockupStage } from "./DeviceMockups";
import { BookingSystemPreview, CheckoutPreview, SystemsPreview } from "./ServicePreviews";
import { SectionHeader, bulletList, outlineButton, primaryButton, textLink } from "./ui";

const ENGAGEMENTS = [
  {
    title: "Project-based",
    desc: "One agreed plan, clear milestones, and a fixed upfront budget for launching a website, online store, or custom web system.",
  },
  {
    title: "Monthly support",
    desc: "A set number of hours each month for improvements, security updates, backups, and direct help when you need it.",
  },
  {
    title: "Check-up and setup",
    desc: "Focused engagements such as connecting yourbusiness.com, setting up Google Workspace or Microsoft 365 email, or speeding up a slow site.",
  },
];

const byId = (id: string) => SERVICES.find((s) => s.id === id)!;

const WEBSITE = byId("custom-websites");
const CUSTOM_SYSTEMS = byId("web-applications");
const STORE = byId("ecommerce-solutions");
const IT_SETUP = byId("it-infrastructure");
/** A finished website, shown beside the website service as proof. */
const WEBSITE_EXAMPLE = PROJECTS.find((p) => p.id === "leadforearth")!;
/** Ongoing improvements and care once a business is already live. */
const LATER = SERVICES.filter((s) => ![WEBSITE, CUSTOM_SYSTEMS, STORE, IT_SETUP].includes(s));

const subheading = "text-2xl font-bold tracking-[-0.02em] text-fg sm:text-3xl";

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const [currency, setCurrency] = useState<CurrencyCode>(DEFAULT_CURRENCY);

  const footer = (service: ServiceItem, button = outlineButton) => (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <a
        href="#contact"
        onClick={() => onSelectService?.(service.shortTitle)}
        aria-label={`Inquire about ${service.title}`}
        className={button}
      >
        Inquire
      </a>
      <span className="font-medium text-fg">
        <span className="sr-only">Typical turnaround: </span>
        {service.turnaround}
      </span>
    </div>
  );

  const deliverables = (service: ServiceItem) => (
    <ul className={`mt-5 ${bulletList}`}>
      {service.deliverables.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );

  const serviceCard = (service: ServiceItem, preview: ReactNode) => (
    <article key={service.id} className="flex flex-col card-white rounded-2xl p-6 sm:p-8 xl:p-9">
      {preview}
      <h4 className="mt-8 text-2xl leading-tight font-bold tracking-[-0.025em] sm:text-3xl">{service.title}</h4>
      <p className="mt-3 text-base leading-relaxed text-fg/85 sm:text-lg">{service.description}</p>
      {deliverables(service)}
      <div className="mt-auto pt-8">{footer(service)}</div>
    </article>
  );

  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          title="Services"
          description="Whether you need a customer-facing website, an online store, or a custom booking and operations tool, we agree on the scope and fixed price before work begins."
        />
        <h3 className={`mt-16 ${subheading}`}>Getting your business online</h3>
      </div>

      {/* Same width as the panels in Recent work */}
      <div className="mx-auto mt-7 max-w-[84rem] space-y-5 px-4 sm:px-6">
        <article className="grid grid-cols-1 items-center gap-10 card-accent overflow-hidden rounded-2xl p-6 sm:p-10 lg:grid-cols-[5fr_7fr] lg:gap-12 lg:p-14">
          <div>
            <h4 className="text-3xl leading-[1.06] font-bold tracking-[-0.03em] sm:text-5xl">{WEBSITE.title}</h4>
            <p className="mt-5 text-lg leading-relaxed text-fg">{WEBSITE.description}</p>
            {deliverables(WEBSITE)}
            <div className="mt-8">{footer(WEBSITE, primaryButton)}</div>
          </div>
          <div>
            <div className="stand-up">
              <DeviceMockupStage project={WEBSITE_EXAMPLE} showMobileOnSmallScreens />
            </div>
            <p className="mt-6 text-[15px] text-fg">
              <a href={`#work-${WEBSITE_EXAMPLE.id}`} className={textLink}>
                {WEBSITE_EXAMPLE.shortTitle ?? WEBSITE_EXAMPLE.title}
              </a>
              , a multilingual campaign website and reporting portal we built.
            </p>
          </div>
        </article>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {serviceCard(CUSTOM_SYSTEMS, <BookingSystemPreview />)}
          {serviceCard(STORE, <CheckoutPreview />)}
          {serviceCard(IT_SETUP, <SystemsPreview />)}
        </div>
      </div>

      <div className="mx-auto mt-20 max-w-[84rem] px-4 sm:px-6">
        <div className="mx-auto max-w-6xl px-2 sm:px-6">
          <h3 className={subheading}>Improving and looking after what you run</h3>
        </div>
        <div className="mt-7 grid gap-5 lg:grid-cols-2">
          {LATER.map((service) => (
            <article key={service.id} className="flex flex-col card-white rounded-2xl p-6 sm:p-9">
              <h4 className="text-2xl leading-tight font-bold tracking-[-0.02em] sm:text-3xl">{service.title}</h4>
              <p className="mt-3 text-base leading-relaxed text-fg/85 sm:text-lg">{service.description}</p>
              {deliverables(service)}
              <div className="mt-auto pt-8">{footer(service)}</div>
            </article>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-[84rem] px-4 sm:px-6" id="packages">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-2 sm:px-6">
          <div className="max-w-2xl">
            <h3 className={subheading}>Clear starting packages</h3>
            <p className="mt-3 text-base leading-relaxed text-fg/80 sm:text-lg">
              Starting price anchors so you know what to budget before we talk. Switch currency below—every project
              still gets a written fixed quote after a short scope check.
            </p>
          </div>
          <div
            role="group"
            aria-label="Select display currency"
            className="inline-flex rounded-lg border border-fg/25 bg-page p-1"
          >
            {(["PHP", "USD"] as CurrencyCode[]).map((code) => {
              const active = currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  aria-pressed={active}
                  className={`cursor-pointer rounded-md px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                    active ? "bg-accent text-on-accent" : "text-fg/80 hover:text-fg"
                  }`}
                >
                  {CURRENCY_META[code].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {PRODUCTIZED_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`flex flex-col rounded-2xl p-6 sm:p-8 ${
                pkg.featured ? "card-accent" : "card-white"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                {pkg.badge && (
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      pkg.featured ? "bg-on-accent/12 text-fg" : "bg-fg/10 text-fg"
                    }`}
                  >
                    {pkg.badge}
                  </span>
                )}
                <span className="text-sm font-semibold text-fg/80">{pkg.timeline}</span>
              </div>

              <h4 className="mt-5 text-2xl leading-tight font-bold tracking-[-0.025em] sm:text-3xl">
                {pkg.name}
              </h4>

              <div className="mt-4">
                <p className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                  {pkg.priceAnchor[currency]}
                </p>
                <p className={`mt-1 text-xs font-medium ${pkg.featured ? "text-fg/85" : "text-fg/70"}`}>
                  {pkg.priceNote}
                </p>
              </div>

              <p className={`mt-4 text-base leading-relaxed ${pkg.featured ? "text-fg" : "text-fg/85"}`}>
                {pkg.summary}
              </p>

              <ul
                className={`mt-5 list-disc space-y-2 pl-4 text-[15px] leading-snug ${
                  pkg.featured ? "text-fg marker:text-fg/70" : "text-fg/85 marker:text-accent"
                }`}
              >
                {pkg.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <a
                  href="#contact"
                  onClick={() => onSelectService?.(pkg.serviceTag)}
                  className={pkg.featured ? primaryButton : outlineButton}
                >
                  Scope this package
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-24 max-w-6xl px-6">
        <h3 className={subheading}>Ways to work together</h3>
        <dl className="mt-8 divide-y divide-fg/20 border-y border-fg/20">
          {ENGAGEMENTS.map((model) => (
            <div key={model.title} className="grid gap-x-10 gap-y-2 py-7 md:grid-cols-[2fr_3fr] md:items-baseline">
              <dt className="text-3xl leading-tight font-bold tracking-[-0.025em] text-fg sm:text-4xl">{model.title}</dt>
              <dd className="max-w-xl text-lg leading-relaxed text-fg/85">{model.desc}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 leading-relaxed text-fg/75">
          <span className="font-medium text-fg">For your technical team, we work with: </span>
          {SITE_CONFIG.techStack.join(", ")}.
        </p>
      </div>
    </section>
  );
}
