"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Copy } from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/data/site-config";
import {
  CURRENCY_META,
  DEFAULT_CURRENCY,
  ESTIMATOR_BUILDS,
  ESTIMATOR_FEATURES,
  ESTIMATOR_TIMELINES,
  calculateEstimate,
  type CurrencyCode,
  type EstimatorBuildOption,
  type EstimatorTimelineOption,
} from "@/data/pricing";
import { ChatLinks } from "./ChatLinks";
import { QuickForm } from "./QuickForm";
import { visitSource } from "./Track";
import { inputClass, primaryButton } from "./ui";

const STEP_LABELS = ["1. Project", "2. Features", "3. Timeline", "4. Details"] as const;

interface ContactSectionProps {
  preselectedService?: string;
}

function mapServiceToBuild(serviceTitle?: string): EstimatorBuildOption["id"] | null {
  if (!serviceTitle) return null;
  const lower = serviceTitle.toLowerCase();
  if (lower.includes("store")) return "store";
  if (lower.includes("system") || lower.includes("booking")) return "system";
  if (lower.includes("redesign")) return "redesign";
  if (lower.includes("website")) return "website";
  return null;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [mode, setMode] = useState<"quick" | "estimate">("quick");
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [currency, setCurrency] = useState<CurrencyCode>(DEFAULT_CURRENCY);
  const [buildId, setBuildId] = useState<EstimatorBuildOption["id"]>("website");
  const [featureIds, setFeatureIds] = useState<string[]>([]);
  const [timelineId, setTimelineId] = useState<EstimatorTimelineOption["id"]>("standard");

  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!preselectedService) return;
    setSelectedServices((prev) =>
      prev.includes(preselectedService) ? prev : [...prev, preselectedService]
    );
    const mapped = mapServiceToBuild(preselectedService);
    if (mapped) setBuildId(mapped);
  }, [preselectedService]);

  const estimate = calculateEstimate(buildId, featureIds, timelineId, currency);

  const toggleFeature = (id: string) => {
    setFeatureIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleService = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setFeedback("Please add your name, email, and a short description of your project.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    const featureNames =
      estimate.chosenFeatures.length > 0
        ? estimate.chosenFeatures.map((f) => f.label).join(", ")
        : "Core scope only";

    const scopeSummary = [
      "--- Scope Estimator Summary ---",
      `Project type: ${estimate.build.label}`,
      `Key features: ${featureNames}`,
      `Target timeline: ${estimate.timeline.label}`,
      `Instant ballpark (${currency}): ${estimate.priceRangeText} (${estimate.weeksText})`,
      "-------------------------------",
      "",
      message.trim(),
    ].join("\n");

    const servicesPayload = Array.from(
      new Set([estimate.build.label, ...selectedServices])
    );

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          services: servicesPayload,
          budget: `${estimate.priceRangeText} (${currency} estimate · ${estimate.weeksText})`,
          message: scopeSummary,
          path: window.location.pathname,
          source: visitSource(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Unable to send your message right now.");

      setStatus("success");
      setFeedback("Thank you. Your scope summary and message have been received. Expect a reply within one business day.");
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
      setSelectedServices([]);
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Something went wrong. Please email us directly.");
    }
  };

  return (
    <section id="contact" className="py-20 text-fg sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
          {/* Left column: Details & live ballpark */}
          <div className="min-w-0 lg:col-span-5">
            <h2 className="text-4xl leading-[1.08] font-bold tracking-[-0.03em] text-fg sm:text-5xl">
              Tell us what you need
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-fg/80">
              Send a short message and we will reply within one business day. If you would rather see a price range
              first, use the estimate.
            </p>

            {/* Live Estimate Readout */}
            {mode === "estimate" && (
            <div className="mt-8 rounded-2xl border border-fg/25 bg-fg/[0.06] p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold tracking-wide text-fg/75 uppercase">
                  Instant ballpark
                </span>
                <div className="inline-flex rounded-md border border-fg/25 p-0.5 text-xs">
                  {(["PHP", "USD"] as CurrencyCode[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setCurrency(code)}
                      className={`cursor-pointer rounded px-2.5 py-1 font-semibold transition-colors ${
                        currency === code ? "bg-accent text-on-accent" : "text-fg/80 hover:text-fg"
                      }`}
                    >
                      {CURRENCY_META[code].symbol} {code}
                    </button>
                  ))}
                </div>
              </div>

              <p className="mt-3 text-2xl font-extrabold tracking-[-0.025em] text-fg sm:text-3xl">
                {estimate.priceRangeText}
              </p>
              <p className="mt-1 text-sm font-medium text-fg/80">
                Typical timeline: <span className="text-fg">{estimate.weeksText}</span>
              </p>
              <p className="mt-3 border-t border-fg/15 pt-3 text-xs leading-relaxed text-fg/75">
                Selected: <strong className="text-fg">{estimate.build.label}</strong>
                {estimate.chosenFeatures.length > 0
                  ? ` + ${estimate.chosenFeatures.length} add-on${estimate.chosenFeatures.length > 1 ? "s" : ""}`
                  : ""}
                {" · "}
                {estimate.timeline.label}
              </p>
            </div>
            )}
          </div>

          {/* Right column: 4-Step Interactive Scope Estimator & Form */}
          <div className="min-w-0 lg:col-span-7 lg:row-span-2">
            <div className="card-white rounded-2xl p-6 sm:p-9">
            <div role="group" aria-label="How to ask" className="mb-6 grid grid-cols-2 rounded-lg bg-fg/[0.07] p-1">
              {([["quick", "Send a message"], ["estimate", "Estimate the cost"]] as const).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={mode === key}
                  onClick={() => setMode(key)}
                  className={`cursor-pointer rounded-md px-3 py-2.5 text-sm font-semibold transition-colors ${
                    mode === key ? "bg-fg text-page" : "text-fg/75 hover:text-fg"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            {mode === "quick" ? (
              <QuickForm service={preselectedService} />
            ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Step Indicator Bar */}
              <div className="grid grid-cols-4 gap-2 border-b border-fg/15 pb-5">
                {STEP_LABELS.map((label, idx) => {
                  const num = (idx + 1) as 1 | 2 | 3 | 4;
                  const active = step === num;
                  const completed = step > num;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setStep(num)}
                      className={`cursor-pointer rounded-md px-2 py-2 text-left text-xs font-semibold transition-colors sm:text-sm ${
                        active
                          ? "bg-fg text-page"
                          : completed
                            ? "bg-fg/10 text-fg hover:bg-fg/15"
                            : "text-fg/60 hover:bg-fg/5 hover:text-fg"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Step 1: What are we building? */}
              {step === 1 && (
                <div className="mt-6">
                  <h3 className="text-xl font-bold text-fg">1. What are we building?</h3>
                  <p className="mt-1 text-sm text-fg/75">Pick the closest match—we can refine details later.</p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {ESTIMATOR_BUILDS.map((option) => {
                      const selected = buildId === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setBuildId(option.id)}
                          aria-pressed={selected}
                          className={`flex cursor-pointer flex-col rounded-xl border p-4 text-left transition-colors ${
                            selected
                              ? "border-accent bg-accent/10 ring-1 ring-accent"
                              : "border-fg/20 hover:border-fg/45"
                          }`}
                        >
                          <span className="font-bold text-fg">{option.label}</span>
                          <span className="mt-1 text-xs leading-relaxed text-fg/75">{option.subtitle}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-7 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className={`${primaryButton} cursor-pointer gap-2`}
                    >
                      <span>Next: Key features</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Key features needed? */}
              {step === 2 && (
                <div className="mt-6">
                  <h3 className="text-xl font-bold text-fg">2. Key features needed?</h3>
                  <p className="mt-1 text-sm text-fg/75">Select any that apply (optional).</p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {ESTIMATOR_FEATURES.map((feat) => {
                      const checked = featureIds.includes(feat.id);
                      return (
                        <label
                          key={feat.id}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm transition-colors ${
                            checked
                              ? "border-accent bg-accent/10"
                              : "border-fg/20 hover:border-fg/45"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleFeature(feat.id)}
                            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-accent"
                          />
                          <span className="font-medium text-fg">
                            {feat.label}
                            {feat.includedIn?.includes(buildId) && (
                              <span className="block text-xs font-normal text-fg/75">Already included</span>
                            )}
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-fg/75 hover:text-fg"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className={`${primaryButton} cursor-pointer gap-2`}
                    >
                      <span>Next: Target timeline</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Target timeline? */}
              {step === 3 && (
                <div className="mt-6">
                  <h3 className="text-xl font-bold text-fg">3. Target timeline?</h3>
                  <p className="mt-1 text-sm text-fg/75">When would you ideally like to launch?</p>

                  <div className="mt-5 space-y-3">
                    {ESTIMATOR_TIMELINES.map((option) => {
                      const selected = timelineId === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setTimelineId(option.id)}
                          aria-pressed={selected}
                          className={`flex w-full cursor-pointer flex-col rounded-xl border p-4 text-left transition-colors ${
                            selected
                              ? "border-accent bg-accent/10 ring-1 ring-accent"
                              : "border-fg/20 hover:border-fg/45"
                          }`}
                        >
                          <span className="font-bold text-fg">{option.label}</span>
                          <span className="mt-1 text-xs text-fg/75">{option.subtitle}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-fg/75 hover:text-fg"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className={`${primaryButton} cursor-pointer gap-2`}
                    >
                      <span>Next: Contact details</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Contact details */}
              {step === 4 && (
                <div className="mt-6">
                  <h3 className="text-xl font-bold text-fg">4. Where should we send your quote?</h3>
                  <p className="mt-1 text-sm text-fg/75">
                    Your estimate ({estimate.priceRangeText}, {estimate.weeksText}) will be attached automatically.
                  </p>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-fg">
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Rivera"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-fg">
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="contact-company" className="mb-1.5 block text-sm font-medium text-fg">
                        Company or website <span className="font-normal text-fg/70">(optional)</span>
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your business name or current URL"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <fieldset className="mt-5">
                    <legend className="text-xs font-semibold text-fg/75">Additional services (optional)</legend>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {SERVICES.map((service) => {
                        const checked = selectedServices.includes(service.shortTitle);
                        return (
                          <label
                            key={service.id}
                            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${
                              checked ? "border-accent bg-accent/10 text-fg" : "border-fg/20 text-fg/80"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleService(service.shortTitle)}
                              className="h-3.5 w-3.5 cursor-pointer accent-accent"
                            />
                            {service.shortTitle}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="mt-5">
                    <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-fg">
                      Project goals &amp; notes *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe what your business does, any reference sites you like, or key requirements."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {status === "success" && (
                    <p className="mt-5 rounded-md border border-emerald-700/30 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-950">
                      {feedback}
                    </p>
                  )}
                  {status === "error" && (
                    <p className="mt-5 rounded-md border border-red-400/50 bg-red-950 px-4 py-3 text-sm text-red-100">
                      {feedback}
                    </p>
                  )}

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-fg/75 hover:text-fg"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back</span>
                    </button>
                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-sm text-fg/80 underline decoration-fg/40 underline-offset-4 transition-colors hover:text-fg"
                      >
                        Email instead
                      </a>
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className={`${primaryButton} cursor-pointer`}
                      >
                        {status === "submitting" ? "Sending..." : "Send scope & request quote"}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </form>
            )}
            </div>
          </div>

          {/* Other ways to reach us: under the heading on wide screens, under the form on phones */}
          <div className="min-w-0 lg:col-span-5">
            <ChatLinks />

            <dl className="mt-10 space-y-5 border-t border-fg/20 pt-8">
              <div>
                <dt className="text-sm text-fg/70">Email</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="break-all text-base font-medium text-fg underline decoration-fg/40 underline-offset-4 transition-colors hover:decoration-fg"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex cursor-pointer items-center gap-1 text-xs text-fg/75 transition-colors hover:text-fg"
                  >
                    {copiedEmail ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedEmail ? "Copied" : "Copy"}
                  </button>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-fg/70">Phone</dt>
                <dd className="mt-1">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="break-all text-base font-medium text-fg underline decoration-fg/40 underline-offset-4 transition-colors hover:decoration-fg"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-fg/70">Location &amp; Hours</dt>
                <dd className="mt-1 text-base text-fg">
                  {SITE_CONFIG.location} · {SITE_CONFIG.availability}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
