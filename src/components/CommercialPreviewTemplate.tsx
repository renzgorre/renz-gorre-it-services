"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Hammer,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
  X,
  Building2,
} from "lucide-react";
import type { PreviewConfig, PreviewIndustry } from "@/data/previews/schema";

const DEFAULT_STEPS: Record<
  PreviewIndustry,
  [{ title: string; description: string }, { title: string; description: string }, { title: string; description: string }]
> = {
  clinic: [
    {
      title: "Choose your visit online",
      description: "Select a service and preferred time window. Our front desk confirms your exact slot promptly.",
    },
    {
      title: "Clear diagnosis & upfront plan",
      description: "We walk through findings in plain language and confirm fees before starting any treatment.",
    },
    {
      title: "Comfortable care & follow-up",
      description: "Receive attentive care on schedule along with clear aftercare notes and reminders.",
    },
  ],
  contractor: [
    {
      title: "Share your project scope",
      description: "Tell us your property type, approximate size, and target timeline to book a site inspection.",
    },
    {
      title: "Receive an itemized fixed quote",
      description: "Review a transparent breakdown of materials, labor milestones, and completion dates.",
    },
    {
      title: "Managed build & warranty handover",
      description: "Track weekly site progress through final punch-list sign-off and workmanship coverage.",
    },
  ],
  b2b: [
    {
      title: "Request a scoping call",
      description: "Share your current operational bottleneck, volume, and target timeline.",
    },
    {
      title: "Review tailored service plan",
      description: "Get a clear proposal covering deliverables, SLAs, and transparent fixed pricing.",
    },
    {
      title: "Fast onboarding & reporting",
      description: "Kick off with dedicated point-of-contact accountability and measurable milestones.",
    },
  ],
};

function IndustryIcon({ industry }: { industry: PreviewIndustry }) {
  if (industry === "clinic") return <Stethoscope className="h-5 w-5" />;
  if (industry === "contractor") return <Hammer className="h-5 w-5" />;
  return <Building2 className="h-5 w-5" />;
}

export function CommercialPreviewTemplate({ config }: { config: PreviewConfig }) {
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [selectedService, setSelectedService] = useState(config.services[0]?.title ?? "");
  const [preferredTiming, setPreferredTiming] = useState("");
  const [fullName, setFullName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const steps = config.processSteps ?? DEFAULT_STEPS[config.industry];
  const phoneHref = `tel:${config.phone.replace(/[^+\d]/g, "")}`;

  const cssVars = {
    "--preview-primary": config.brandColors.primary,
    "--preview-accent": config.brandColors.accent,
    "--preview-surface": config.brandColors.surface,
  } as CSSProperties;

  const isClinic = config.industry === "clinic";
  const formHeading = isClinic
    ? "Book your appointment online"
    : config.industry === "contractor"
      ? "Request a site visit & itemized estimate"
      : "Request a consultation";

  const timingLabel = isClinic ? "Preferred day & time window" : "Target start or completion date";
  const timingPlaceholder = isClinic ? "e.g., Thursday afternoon or Saturday morning" : "e.g., Starting next month / Q2";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setFormError("Please enter your full name.");
      return;
    }
    if (!contactPhone.trim() && !contactEmail.trim()) {
      setFormError("Please enter a phone number or email address so we can confirm your request.");
      return;
    }
    if (contactEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setFormError("Please check your email address format.");
      return;
    }
    setFormError("");
    setSubmitted(true);
  };

  return (
    <div
      style={cssVars}
      className="min-h-screen overflow-x-clip bg-white pb-20 text-slate-900 selection:bg-[var(--preview-accent)] selection:text-white md:pb-0"
    >
      {/* Concept Demo Top Banner */}
      {config.isConceptDemo && !bannerDismissed && (
        <div className="border-b border-slate-800 bg-slate-950 px-4 py-2.5 text-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 text-xs sm:text-sm">
            <p className="leading-snug text-slate-200">
              <span className="mr-2 inline-block rounded bg-amber-500/20 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                Concept Showcase
              </span>
              Custom preview prepared by <strong className="font-semibold text-white">Renz Gorre IT Services</strong> — Ready to launch in 14 days.{" "}
              <a
                href="https://renzgorre.com/#contact"
                className="font-semibold text-amber-300 underline decoration-amber-300/60 underline-offset-4 hover:text-white"
              >
                Claim or customize this site →
              </a>
            </p>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              aria-label="Dismiss preview banner"
              className="shrink-0 cursor-pointer rounded p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
              style={{ backgroundColor: "var(--preview-primary)" }}
            >
              <IndustryIcon industry={config.industry} />
            </span>
            <span className="truncate text-lg font-bold tracking-[-0.02em] text-slate-900 sm:text-xl">
              {config.businessName}
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex" aria-label="Site navigation">
            <a href="#services" className="transition-colors hover:text-slate-950">
              Services
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-slate-950">
              How It Works
            </a>
            <a href="#location" className="transition-colors hover:text-slate-950">
              Hours &amp; Location
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={phoneHref}
              className="hidden items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-slate-950 lg:inline-flex"
            >
              <Phone className="h-4 w-4" style={{ color: "var(--preview-primary)" }} />
              <span>{config.phone}</span>
            </a>
            <a
              href="#inquire"
              className="inline-flex shrink-0 items-center justify-center rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-white shadow-sm transition-opacity hover:opacity-90 sm:px-4 sm:py-2.5 sm:text-sm"
              style={{ backgroundColor: "var(--preview-accent)" }}
            >
              {config.ctaLabel}
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main id="top">
        <section
          className="border-b border-slate-200/80 py-14 sm:py-20 lg:py-24"
          style={{ backgroundColor: "var(--preview-surface)" }}
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="min-w-0 lg:col-span-7">
                <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-slate-300/80 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs">
                  <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--preview-primary)" }} />
                  <span className="truncate">{config.location}</span>
                </div>

                <h1 className="mt-5 text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] text-balance text-slate-950 sm:text-5xl lg:text-[3.35rem]">
                  {config.tagline}
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
                  {config.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#inquire"
                    className="inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
                    style={{ backgroundColor: "var(--preview-accent)" }}
                  >
                    <span>{config.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-base font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
                  >
                    View services &amp; rates
                  </a>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4" style={{ color: "var(--preview-primary)" }} />
                    {config.hours}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4" style={{ color: "var(--preview-primary)" }} />
                    Direct response within 2 business hours
                  </span>
                </div>
              </div>

              {/* Hero Quick Info & Trust Card */}
              <div className="min-w-0 lg:col-span-5">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_14px_34px_rgba(15,23,42,0.07)] sm:p-8">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Direct Scheduling &amp; Inquiries</p>
                      <p className="mt-1 text-lg font-bold text-slate-900">{config.businessName}</p>
                    </div>
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: "var(--preview-primary)" }}
                    >
                      <Calendar className="h-5 w-5" />
                    </span>
                  </div>

                  {/* 3 Concrete Trust Metrics */}
                  <dl className="mt-6 grid grid-cols-3 gap-3 border-b border-slate-100 pb-6">
                    {config.trustStats.map((stat) => (
                      <div key={stat.label} className="rounded-xl bg-slate-50 p-3 text-center">
                        <dd
                          className="text-lg leading-tight font-extrabold tracking-tight sm:text-xl"
                          style={{ color: "var(--preview-primary)" }}
                        >
                          {stat.value}
                        </dd>
                        <dt className="mt-1 text-[11px] leading-snug font-medium text-slate-600 sm:text-xs">
                          {stat.label}
                        </dt>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-5 space-y-3 text-sm text-slate-700">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                      <span>{config.location}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="h-4 w-4 shrink-0 text-slate-500" />
                      <a href={phoneHref} className="font-semibold text-slate-900 hover:underline">
                        {config.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 shrink-0 text-slate-500" />
                      <span>{config.hours}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services" className="py-16 sm:py-22">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl leading-tight font-extrabold tracking-[-0.025em] text-slate-950 sm:text-4xl">
                Services &amp; transparent scope
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Select any service below to pre-fill your booking or estimate request.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {config.services.map((service) => (
                <article
                  key={service.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg leading-snug font-bold text-slate-950">{service.title}</h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{service.description}</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    {service.startingPrice ? (
                      <span
                        className="text-sm font-bold"
                        style={{ color: "var(--preview-primary)" }}
                      >
                        {service.startingPrice}
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-slate-500">Custom scope</span>
                    )}
                    <a
                      href="#inquire"
                      onClick={() => setSelectedService(service.title)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 hover:underline"
                    >
                      <span>Select</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3-Step How It Works */}
        <section
          id="how-it-works"
          className="border-y border-slate-200/80 py-16 sm:py-20"
          style={{ backgroundColor: "var(--preview-surface)" }}
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl leading-tight font-extrabold tracking-[-0.025em] text-slate-950 sm:text-4xl">
                How it works
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
                Simple, predictable steps from first inquiry to completion.
              </p>
            </div>

            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs"
                >
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-extrabold text-white"
                    style={{ backgroundColor: "var(--preview-primary)" }}
                  >
                    {index + 1}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-slate-950">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Optional Testimonials (omitted cleanly when empty) */}
        {config.testimonials && config.testimonials.length > 0 && (
          <section className="border-b border-slate-200/80 py-16 sm:py-20">
            <div className="mx-auto max-w-6xl px-5 sm:px-6">
              <h2 className="text-3xl leading-tight font-extrabold tracking-[-0.025em] text-slate-950 sm:text-4xl">
                Client feedback
              </h2>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {config.testimonials.map((t) => (
                  <figure key={t.author} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                    <blockquote className="text-base leading-relaxed text-slate-800">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-4 text-sm font-semibold text-slate-900">
                      {t.author}
                      {t.roleOrContext ? <span className="font-normal text-slate-600"> · {t.roleOrContext}</span> : null}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Interactive Booking / Estimate Form */}
        <section id="inquire" className="py-16 sm:py-22">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div id="location" className="lg:col-span-5">
                <h2 className="text-3xl leading-tight font-extrabold tracking-[-0.025em] text-slate-950 sm:text-4xl">
                  {formHeading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Fill out the short form and our coordinator will follow up with confirmation and next steps.
                </p>

                <dl className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm">
                  <div>
                    <dt className="font-semibold text-slate-900">Address</dt>
                    <dd className="mt-1 text-slate-600">{config.location}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-900">Phone</dt>
                    <dd className="mt-1">
                      <a href={phoneHref} className="font-medium text-slate-800 underline underline-offset-4">
                        {config.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-900">Email</dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${config.email}`}
                        className="inline-flex items-center gap-1.5 font-medium text-slate-800 underline underline-offset-4"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        {config.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-900">Operating Hours</dt>
                    <dd className="mt-1 text-slate-600">{config.hours}</dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7">
                {submitted ? (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-slate-900">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-7 w-7 shrink-0 text-emerald-700" />
                      <h3 className="text-2xl font-bold">
                        {config.isConceptDemo ? "Sample only: nothing was sent" : "Request received"}
                      </h3>
                    </div>
                    <p className="mt-3 leading-relaxed text-slate-700">
                      {config.isConceptDemo && "On the finished site, your customer would see: "}
                      Thank you, <strong>{fullName}</strong>. We have logged your inquiry for{" "}
                      <strong>{selectedService || "General consultation"}</strong>
                      {preferredTiming ? ` (${preferredTiming})` : ""}. Our team at {config.businessName} will reach out
                      via {contactPhone || contactEmail} within 2 business hours.
                    </p>
                    {config.isConceptDemo && (
                      <p className="mt-4 rounded-lg border border-emerald-300/80 bg-white px-4 py-3 text-xs text-slate-600">
                        Demo note: This is an interactive concept preview built by{" "}
                        <a href="https://renzgorre.com/#contact" className="font-semibold text-slate-900 underline">
                          Renz Gorre IT Services
                        </a>
                        . On launch, submissions route straight to your reception inbox, CRM, or WhatsApp/SMS alert.
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setNotes("");
                      }}
                      className="mt-6 cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      Send another request
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.06)] sm:p-8"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label htmlFor="preview-service" className="mb-1.5 block text-sm font-semibold text-slate-800">
                          Service needed
                        </label>
                        <select
                          id="preview-service"
                          value={selectedService}
                          onChange={(e) => setSelectedService(e.target.value)}
                          className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                        >
                          {config.services.map((s) => (
                            <option key={s.title} value={s.title}>
                              {s.title} {s.startingPrice ? `(${s.startingPrice})` : ""}
                            </option>
                          ))}
                          <option value="General Inquiry / Not Sure Yet">General Inquiry / Not Sure Yet</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="preview-name" className="mb-1.5 block text-sm font-semibold text-slate-800">
                          Full name *
                        </label>
                        <input
                          id="preview-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Jordan Cruz"
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                        />
                      </div>

                      <div>
                        <label htmlFor="preview-phone" className="mb-1.5 block text-sm font-semibold text-slate-800">
                          Mobile or phone *
                        </label>
                        <input
                          id="preview-phone"
                          type="tel"
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          placeholder="+63 917 000 0000"
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                        />
                      </div>

                      <div>
                        <label htmlFor="preview-email" className="mb-1.5 block text-sm font-semibold text-slate-800">
                          Email address
                        </label>
                        <input
                          id="preview-email"
                          type="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                        />
                      </div>

                      <div>
                        <label htmlFor="preview-timing" className="mb-1.5 block text-sm font-semibold text-slate-800">
                          {timingLabel}
                        </label>
                        <input
                          id="preview-timing"
                          type="text"
                          value={preferredTiming}
                          onChange={(e) => setPreferredTiming(e.target.value)}
                          placeholder={timingPlaceholder}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="preview-notes" className="mb-1.5 block text-sm font-semibold text-slate-800">
                          Notes or questions <span className="font-normal text-slate-500">(optional)</span>
                        </label>
                        <textarea
                          id="preview-notes"
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={
                            isClinic
                              ? "Share any specific concern, sensitivity, or insurance question."
                              : "Approximate floor area, location, or scope details."
                          }
                          className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900"
                        />
                      </div>
                    </div>

                    {formError && (
                      <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                        {formError}
                      </p>
                    )}

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
                        style={{ backgroundColor: "var(--preview-accent)" }}
                      >
                        <span>{config.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <span className="text-xs text-slate-500">No obligation · Direct confirmation</span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-950 py-10 text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 text-sm sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-bold text-white">{config.businessName}</p>
            <p className="mt-1 text-slate-400">
              {config.location} · {config.hours}
            </p>
          </div>
          <div className="text-xs text-slate-400">
            {config.isConceptDemo ? (
              <span>
                Concept website showcase engineered by{" "}
                <a href="https://renzgorre.com" className="font-semibold text-white underline underline-offset-4">
                  Renz Gorre IT Services
                </a>
              </span>
            ) : (
              <span>
                © {new Date().getFullYear()} {config.businessName}
              </span>
            )}
          </div>
        </div>
      </footer>

      {/* Mobile-First Sticky Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 backdrop-blur md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white py-2.5 text-sm font-semibold text-slate-900"
          >
            <Phone className="h-4 w-4" style={{ color: "var(--preview-primary)" }} />
            <span>Call Now</span>
          </a>
          <a
            href="#inquire"
            className="inline-flex items-center justify-center rounded-lg py-2.5 text-sm font-semibold text-white shadow-xs"
            style={{ backgroundColor: "var(--preview-accent)" }}
          >
            {config.ctaLabel}
          </a>
        </div>
      </div>
    </div>
  );
}
