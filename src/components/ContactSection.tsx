"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { SERVICES, SITE_CONFIG } from "@/data/site-config";

const BUDGET_RANGES = [
  "Not sure yet",
  "Under ₱50,000",
  "₱50,000 – ₱150,000",
  "₱150,000 – ₱400,000",
  "₱400,000+",
];

const inputClass =
  "w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-950 outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-950";

interface ContactSectionProps {
  preselectedService?: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [budget, setBudget] = useState<string>(BUDGET_RANGES[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setSelectedServices((prev) =>
        prev.includes(preselectedService) ? prev : [...prev, preselectedService]
      );
    }
  }, [preselectedService]);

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
      setFeedback("Please add your name, email, and a short description of the project.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, services: selectedServices, budget, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to send your message right now.");

      setStatus("success");
      setFeedback("Thank you. Your message has been received. Expect a reply within one business day.");
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
      setSelectedServices([]);
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Something went wrong. Please email me directly.");
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-16 md:grid-cols-12 md:gap-8">
          {/* Details */}
          <div className="md:col-span-5">
            <p className="text-sm font-medium text-neutral-500">Contact</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl sm:leading-[1.15]">
              Let&apos;s talk about your project.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-600">
              Share your goals, timeline, or technical problem. You&apos;ll get a clear recommendation
              and estimate within one business day.
            </p>

            <dl className="mt-12 space-y-6">
              <div>
                <dt className="text-sm text-neutral-500">Email</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-base font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-950"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex cursor-pointer items-center gap-1 text-xs text-neutral-500 transition-colors hover:text-neutral-950"
                  >
                    {copiedEmail ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedEmail ? "Copied" : "Copy"}
                  </button>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-neutral-500">Phone</dt>
                <dd className="mt-1">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="text-base font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-950"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-neutral-500">Location</dt>
                <dd className="mt-1 text-base text-neutral-950">{SITE_CONFIG.location}</dd>
              </div>
              <div>
                <dt className="text-sm text-neutral-500">Hours</dt>
                <dd className="mt-1 text-base text-neutral-950">{SITE_CONFIG.availability}</dd>
              </div>
            </dl>
          </div>

          {/* Form */}
          <div className="md:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="rounded-lg border border-neutral-200 p-6 sm:p-8">
              <fieldset>
                <legend className="text-sm font-medium text-neutral-950">What can I help with?</legend>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {SERVICES.map((service) => {
                    const checked = selectedServices.includes(service.shortTitle);
                    return (
                      <label
                        key={service.id}
                        className="flex cursor-pointer items-center gap-3 text-sm text-neutral-700"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleService(service.shortTitle)}
                          className="h-4 w-4 cursor-pointer rounded border-neutral-300 accent-neutral-600"
                        />
                        {service.shortTitle}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-neutral-950">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Juan Dela Cruz"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-neutral-950">
                    Email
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
                <div>
                  <label htmlFor="contact-company" className="mb-1.5 block text-sm font-medium text-neutral-950">
                    Company <span className="font-normal text-neutral-400">(optional)</span>
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your business or organization"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-budget" className="mb-1.5 block text-sm font-medium text-neutral-950">
                    Budget
                  </label>
                  <select
                    id="contact-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className={`${inputClass} cursor-pointer`}
                  >
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-neutral-950">
                  Project details
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="What would you like to build? Include a target launch date or an existing website if you have one."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {status === "success" && (
                <p className="mt-5 rounded-md border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-800">
                  {feedback}
                </p>
              )}
              {status === "error" && (
                <p className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {feedback}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-neutral-950 px-5 py-3 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {status === "submitting" ? "Sending..." : "Send message"}
                  {status !== "submitting" && <ArrowRight className="h-4 w-4" />}
                </button>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-sm text-neutral-500 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950"
                >
                  Or email me directly
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
