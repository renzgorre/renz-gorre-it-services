"use client";

import { useState, type FormEvent } from "react";
import { SITE_CONFIG } from "@/data/site-config";
import { visitSource } from "./Track";
import { inputClass, primaryButton } from "./ui";

const TOPICS = {
  quote: {
    label: "I want a quote",
    question: "What do you need?",
    placeholder: "For example: a website for my resort, with online booking.",
    button: "Send",
    thanks: "Thank you. We have your message and will reply within one business day.",
  },
  review: {
    label: "Free review of my page",
    question: "Link to your website or Facebook page",
    placeholder: "facebook.com/yourbusiness",
    button: "Get my free review",
    thanks: "Thank you. We will look at your page and send back a short list of what to fix first.",
  },
} as const;

type Topic = keyof typeof TOPICS;

/** The short way to reach us: a name, one way to reply, and one question. */
export function QuickForm({ service, startWith = "quote" }: { service?: string; startWith?: Topic }) {
  const [topic, setTopic] = useState<Topic>(startWith);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const { question, placeholder, button, thanks } = TOPICS[topic];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setStatus("error");
      setFeedback("Please fill in all three boxes so we can reply.");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          contact,
          services: [topic === "review" ? "Free page review" : service].filter(Boolean),
          message,
          path: window.location.pathname,
          source: visitSource(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Your message was not sent. Please email ${SITE_CONFIG.email}.`);
      setStatus("success");
      setFeedback(thanks);
      setMessage("");
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : `Your message was not sent. Please email ${SITE_CONFIG.email}.`);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div role="group" aria-label="What would you like?" className="grid grid-cols-2 gap-2">
        {(Object.keys(TOPICS) as Topic[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={topic === key}
            onClick={() => {
              setTopic(key);
              setMessage("");
              setStatus("idle");
            }}
            className={`cursor-pointer rounded-lg border px-3 py-3 text-sm font-semibold transition-colors ${
              topic === key ? "border-accent bg-accent/10 ring-1 ring-accent" : "border-fg/20 hover:border-fg/45"
            }`}
          >
            {TOPICS[key].label}
          </button>
        ))}
      </div>

      {topic === "quote" && service && (
        <p className="mt-5 text-sm text-fg/75">
          Asking about: <strong className="text-fg">{service}</strong>
        </p>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="quick-name" className="mb-1.5 block text-sm font-medium text-fg">
            Your name
          </label>
          <input
            id="quick-name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="quick-contact" className="mb-1.5 block text-sm font-medium text-fg">
            Email or mobile number
          </label>
          <input
            id="quick-contact"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className={inputClass}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="quick-message" className="mb-1.5 block text-sm font-medium text-fg">
            {question}
          </label>
          <textarea
            id="quick-message"
            rows={topic === "review" ? 1 : 3}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={placeholder}
            className={`${inputClass} resize-none`}
          />
        </div>
      </div>

      <div role="status">
        {(status === "success" || status === "error") && (
          <p
            className={`mt-5 rounded-md border px-4 py-3 text-sm font-medium ${
              status === "success"
                ? "border-emerald-700/30 bg-emerald-50 text-emerald-950"
                : "border-red-700/30 bg-red-50 text-red-900"
            }`}
          >
            {feedback}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className={`${primaryButton} mt-6 w-full cursor-pointer sm:w-auto`}
      >
        {status === "submitting" ? "Sending..." : button}
      </button>
    </form>
  );
}
