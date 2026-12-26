import type { ReactNode } from "react";
import { PROJECTS, SERVICES, SITE_CONFIG, type ServiceItem } from "@/data/site-config";
import { DeviceMockupStage } from "./DeviceMockups";
import { CheckoutPreview, SystemsPreview } from "./ServicePreviews";
import { SectionHeader, bulletList, outlineButton, primaryButton, textLink } from "./ui";

const ENGAGEMENTS = [
  {
    title: "Project-based",
    desc: "One agreed plan, clear steps, and a predictable budget for launching a website or online system.",
  },
  {
    title: "Monthly support",
    desc: "A set number of hours each month for improvements, security updates, and help when you need it.",
  },
  {
    title: "Check-up and setup",
    desc: "Short jobs, such as setting up your web address and email, moving your systems online, or speeding up a slow website.",
  },
];

const byId = (id: string) => SERVICES.find((s) => s.id === id)!;

const WEBSITE = byId("custom-websites");
const STORE = byId("ecommerce-solutions");
const IT_SETUP = byId("it-infrastructure");
/** A finished website, shown beside the website service as proof. */
const WEBSITE_EXAMPLE = PROJECTS.find((p) => p.id === "leadforearth")!;
/** Everything else is offered once a business is already online. */
const LATER = SERVICES.filter((s) => ![WEBSITE, STORE, IT_SETUP].includes(s));

const subheading = "text-2xl font-bold tracking-[-0.02em] text-fg sm:text-3xl";

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const footer = (service: ServiceItem, button = outlineButton) => (
    <div className="flex items-center gap-5">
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

  const halfPanel = (service: ServiceItem, preview: ReactNode) => (
    <article className="flex flex-col card-white rounded-2xl p-6 sm:p-10">
      {preview}
      <h4 className="mt-9 text-3xl leading-tight font-bold tracking-[-0.025em]">{service.title}</h4>
      <p className="mt-3 text-lg leading-relaxed text-fg/85">{service.description}</p>
      {deliverables(service)}
      <div className="mt-auto pt-8">{footer(service)}</div>
    </article>
  );

  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          title="Services"
          description="Start with what brings customers in, then add more as the business grows. We agree on the work and the price before we begin."
        />
        <h3 className={`mt-16 ${subheading}`}>Getting your business online</h3>
      </div>

      {/* Same width as the panels in Recent work */}
      <div className="mx-auto mt-7 grid max-w-[84rem] grid-cols-1 gap-5 px-4 sm:px-6 lg:grid-cols-2">
        <article className="grid grid-cols-1 items-center gap-12 card-accent overflow-hidden rounded-2xl p-6 sm:p-10 lg:col-span-2 lg:grid-cols-[5fr_7fr] lg:p-16">
          <div>
            <h4 className="text-4xl leading-[1.06] font-bold tracking-[-0.03em] sm:text-5xl">{WEBSITE.title}</h4>
            <p className="mt-5 text-lg leading-relaxed text-fg">{WEBSITE.description}</p>
            {deliverables(WEBSITE)}
            <div className="mt-8">{footer(WEBSITE, primaryButton)}</div>
          </div>
          <div>
            <div className="stand-up">
              <DeviceMockupStage project={WEBSITE_EXAMPLE} />
            </div>
            <p className="mt-6 text-[15px] text-fg">
              <a href={`#work-${WEBSITE_EXAMPLE.id}`} className={textLink}>
                {WEBSITE_EXAMPLE.title}
              </a>
              , a campaign website we built.
            </p>
          </div>
        </article>

        {halfPanel(STORE, <CheckoutPreview />)}
        {halfPanel(IT_SETUP, <SystemsPreview />)}
      </div>

      <div className="mx-auto mt-24 max-w-[84rem] px-4 sm:px-6">
        <div className="mx-auto max-w-6xl px-2 sm:px-6">
          <h3 className={subheading}>As the business grows</h3>
        </div>
        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          {LATER.map((service) => (
            <article key={service.id} className="flex flex-col card-white rounded-2xl p-6 sm:p-9">
              <h4 className="text-2xl leading-tight font-bold tracking-[-0.02em]">{service.title}</h4>
              <p className="mt-3 leading-relaxed text-fg/85">{service.description}</p>
              {deliverables(service)}
              <div className="mt-auto pt-8">{footer(service)}</div>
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
