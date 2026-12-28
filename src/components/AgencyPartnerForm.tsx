"use client";

import { useState, type FormEvent } from "react";
import { SITE_CONFIG } from "@/data/site-config";
import { visitSource } from "./Track";
import { inputClass, primaryButton } from "./ui";

export function AgencyPartnerForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agencyName, setAgencyName] = useState("");
  const [region, setRegion] = useState("Australia / New Zealand");
  const [engagementType, setEngagementType] = useState("Book a 15-minute intro call");
  const [brief, setBrief] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !brief.trim()) {
      setStatus("error");
      setFeedback("Please add your name, work email, and a quick note or test brief.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    const formattedMessage = [
      "--- White-Label Agency Partner Inquiry ---",
      `Request type: ${engagementType}`,
      `Agency region: ${region}`,
      "------------------------------------------",
      "",
      brief.trim(),
    ].join("\n");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company: agencyName || "Agency Partner",
          services: ["White-Label Agency Partnership", engagementType],
          budget: `Agency inquiry (${region})`,
          message: formattedMessage,
          path: window.location.pathname,
          source: visitSource(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Unable to send your inquiry right now.");

      setStatus("success");
      setFeedback("Received. We will reply within one business day with intro call times or fixed-scope feedback.");
      setName("");
      setEmail("");
      setAgencyName("");
      setBrief("");
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Something went wrong. Please email us directly.");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="card-white rounded-2xl p-6 sm:p-9">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="partner-name" className="mb-1.5 block text-sm font-medium text-fg">
            Your name *
          </label>
          <input
            id="partner-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Sam Taylor"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="partner-email" className="mb-1.5 block text-sm font-medium text-fg">
            Work email *
          </label>
          <input
            id="partner-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="sam@youragency.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="partner-agency" className="mb-1.5 block text-sm font-medium text-fg">
            Agency name
          </label>
          <input
            id="partner-agency"
            type="text"
            value={agencyName}
            onChange={(e) => setAgencyName(e.target.value)}
            placeholder="Studio / Agency Co."
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="partner-region" className="mb-1.5 block text-sm font-medium text-fg">
            Primary time zone
          </label>
          <select
            id="partner-region"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className={`${inputClass} cursor-pointer`}
          >
            <option value="Australia / New Zealand">Australia / New Zealand (AEST / NZST)</option>
            <option value="Singapore / APAC">Singapore / APAC (SGT / UTC+8)</option>
            <option value="United Kingdom / Europe">United Kingdom / Europe (GMT / CET)</option>
            <option value="United States / Canada">United States / Canada (ET / PT)</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="partner-type" className="mb-1.5 block text-sm font-medium text-fg">
            How would you like to start?
          </label>
          <select
            id="partner-type"
            value={engagementType}
            onChange={(e) => setEngagementType(e.target.value)}
            className={`${inputClass} cursor-pointer`}
          >
            <option value="Book a 15-minute intro call">Book a 15-minute intro call</option>
            <option value="Send a Figma link / test brief for a fixed quote">
              Send a Figma link / test brief for a fixed quote
            </option>
            <option value="Discuss ongoing overflow / white-label capacity">
              Discuss ongoing overflow / white-label capacity
            </option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="partner-brief" className="mb-1.5 block text-sm font-medium text-fg">
            Brief, Figma link, or preferred call times *
          </label>
          <textarea
            id="partner-brief"
            rows={4}
            required
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder="Share a quick overview of the client builds you handle, a Figma/spec link to price, or two time slots that work for a 15-minute intro."
            className={`${inputClass} resize-none`}
          />
        </div>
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
          type="submit"
          disabled={status === "submitting"}
          className={`${primaryButton} cursor-pointer`}
        >
          {status === "submitting" ? "Sending..." : "Send partner inquiry"}
        </button>
        <a
          href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent("White-Label Partner Intro / Test Brief")}`}
          className="text-sm text-fg/80 underline decoration-fg/40 underline-offset-4 transition-colors hover:text-fg"
        >
          Or email {SITE_CONFIG.email}
        </a>
      </div>
    </form>
  );
}
