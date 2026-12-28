"use client";

import { useState, type FormEvent } from "react";
import { Check, CheckCircle2, Mail, Printer } from "lucide-react";
import type { ProposalConfig } from "@/data/proposals/schema";
import { SITE_CONFIG } from "@/data/site-config";
import { BrandLogo } from "./Navbar";
import { primaryButton } from "./ui";

export function InteractiveProposal({ proposal }: { proposal: ProposalConfig }) {
  const defaultTier =
    proposal.tiers.find((t) => t.recommended)?.id ?? proposal.tiers[0]?.id ?? "";

  const [selectedTierId, setSelectedTierId] = useState<string>(defaultTier);
  const [approverName, setApproverName] = useState(proposal.clientName);
  const [approverEmail, setApproverEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [showApprovalForm, setShowApprovalForm] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const selectedTier =
    proposal.tiers.find((t) => t.id === selectedTierId) ?? proposal.tiers[0];

  const mailtoSubject = encodeURIComponent(
    `Proposal Approved: ${proposal.projectTitle} — ${selectedTier.name} (${selectedTier.price})`
  );
  const mailtoBody = encodeURIComponent(
    [
      `Hi Renz,`,
      ``,
      `We would like to move forward with the "${selectedTier.name}" option (${selectedTier.price}, ${selectedTier.timeline}) for ${proposal.clientCompany}.`,
      notes.trim() ? `\nNotes: ${notes.trim()}` : "",
      ``,
      `Please send over the kickoff checklist and Milestone 1 invoice.`,
      ``,
      `Best,`,
      approverName || proposal.clientName,
    ].join("\n")
  );
  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  const handlePrint = () => {
    window.print();
  };

  const handleApproveSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!approverName.trim() || !approverEmail.trim()) {
      setStatus("error");
      setFeedback("Please enter your name and email address to confirm approval.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: approverName.trim(),
          email: approverEmail.trim(),
          company: proposal.clientCompany,
          services: [`Proposal Approval: ${proposal.slug}`, selectedTier.name],
          budget: `${selectedTier.price} (${selectedTier.timeline})`,
          message: [
            `Proposal approved via /p/${proposal.slug}`,
            `Project: ${proposal.projectTitle}`,
            `Selected Tier: ${selectedTier.name} — ${selectedTier.price} (${selectedTier.timeline})`,
            notes.trim() ? `Client notes: ${notes.trim()}` : "Client notes: None",
          ].join("\n"),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Could not submit automatically.");

      setStatus("success");
      setFeedback(
        `Approval recorded for "${selectedTier.name}". We will send your kickoff checklist and Milestone 1 invoice to ${approverEmail.trim()} within one business day.`
      );
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? `${err.message} You can also confirm instantly using the pre-filled email button below.`
          : "Could not send automatically. Use the pre-filled email button below."
      );
    }
  };

  return (
    <div className="proposal-shell min-h-screen bg-page text-fg">
      {/* Top Action Bar (hidden when printing) */}
      <header className="no-print sticky top-0 z-30 border-b border-fg/15 bg-page/95 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="min-w-0 shrink">
            <BrandLogo compactOnMobile />
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-fg/30 px-3 py-2 text-xs font-medium whitespace-nowrap text-fg transition-colors hover:border-fg sm:px-3.5 sm:text-sm"
            >
              <Printer className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Print / Save as PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>
            <a
              href="#approve-section"
              onClick={() => setShowApprovalForm(true)}
              className="rounded-md bg-accent px-3.5 py-2 text-xs font-semibold whitespace-nowrap text-on-accent transition-colors hover:bg-accent-light sm:px-4 sm:text-sm"
            >
              Approve
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-12 sm:px-6 sm:py-16">
        {/* Proposal Header */}
        <section className="proposal-card card-white rounded-2xl p-6 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-6 border-b border-fg/15 pb-7">
            <div>
              <p className="text-xs font-bold tracking-wider text-accent uppercase">
                Project Proposal · {SITE_CONFIG.companyName}
              </p>
              <h1 className="mt-2.5 text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] text-fg sm:text-4xl">
                {proposal.projectTitle}
              </h1>
              <p className="mt-3 text-base font-medium text-fg/80">
                Prepared for <strong className="text-fg">{proposal.clientName}</strong> · {proposal.clientCompany}
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:text-right">
              <div>
                <dt className="text-fg/65">Prepared</dt>
                <dd className="font-semibold text-fg">{proposal.preparedDate}</dd>
              </div>
              <div>
                <dt className="text-fg/65">Valid for</dt>
                <dd className="font-semibold text-fg">{proposal.validUntil}</dd>
              </div>
            </dl>
          </div>

          {/* Summary & Goals */}
          <div className="mt-7">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-fg sm:text-2xl">
              Project summary &amp; goals
            </h2>
            <p className="mt-3 text-base leading-relaxed text-fg/85">{proposal.summary}</p>
            <ul className="mt-5 space-y-2.5">
              {proposal.goals.map((goal) => (
                <li key={goal} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-fg/90">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Selectable Scope Tiers */}
        <section className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.025em] text-fg sm:text-3xl">
                Scope options
              </h2>
              <p className="mt-1.5 text-base text-fg/80">
                Select the tier that best fits your immediate goals and budget.
              </p>
            </div>
            <p className="no-print text-sm font-medium text-fg/85">
              Selected: <strong className="text-fg">{selectedTier.name} ({selectedTier.price})</strong>
            </p>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {proposal.tiers.map((tier) => {
              const isSelected = tier.id === selectedTier.id;
              return (
                <article
                  key={tier.id}
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`proposal-card flex cursor-pointer flex-col rounded-2xl p-6 transition-all ${
                    isSelected
                      ? "card-white ring-4 ring-accent"
                      : "card-white opacity-90 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-wide text-fg/70 uppercase">
                      {tier.timeline}
                    </span>
                    {tier.badge && (
                      <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-on-accent">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-fg">{tier.name}</h3>
                  <p className="mt-2 text-3xl font-extrabold tracking-[-0.03em] tabular-nums text-fg">
                    {tier.price}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-fg/80">{tier.summary}</p>

                  <ul className="mt-5 space-y-2 border-t border-fg/15 pt-4 text-sm leading-snug text-fg/90">
                    {tier.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="no-print mt-auto pt-6">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedTierId(tier.id);
                      }}
                      aria-pressed={isSelected}
                      className={`w-full cursor-pointer rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${
                        isSelected
                          ? "bg-accent text-on-accent"
                          : "border border-fg/30 text-fg hover:border-fg"
                      }`}
                    >
                      {isSelected ? "Selected option" : `Select ${tier.name}`}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Milestones & Payment Schedule + What We Need From You */}
        <section className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="proposal-card card-white rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-xl font-bold tracking-[-0.02em] text-fg sm:text-2xl">
              Milestone &amp; payment schedule
            </h2>
            <ol className="mt-5 space-y-4">
              {proposal.milestones.map((m) => (
                <li key={m.stage} className="rounded-xl border border-fg/15 p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-bold text-fg">{m.stage}</h3>
                    <span className="rounded-md bg-fg/10 px-2.5 py-0.5 text-sm font-extrabold tabular-nums text-fg">
                      {m.percentage}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-fg/65">{m.timing}</p>
                  <p className="mt-2 text-sm leading-relaxed text-fg/85">{m.details}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="proposal-card card-white flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <h2 className="text-xl font-bold tracking-[-0.02em] text-fg sm:text-2xl">
                What we need from you
              </h2>
              <p className="mt-2 text-sm text-fg/75">Kept intentionally light so your team stays focused on operations.</p>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-fg/90">
                {proposal.clientInputs.map((input) => (
                  <li key={input} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{input}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-fg/15 pt-5">
              <h3 className="text-base font-bold text-fg">Next steps</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-4 text-sm leading-relaxed text-fg/85">
                {proposal.nextSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Approval Action Section */}
        <section id="approve-section" className="no-print mt-10">
          <div className="card-white rounded-2xl p-6 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <p className="text-xs font-bold tracking-wide text-accent uppercase">Ready to start?</p>
                <h2 className="mt-1 text-2xl font-bold tracking-[-0.02em] text-fg sm:text-3xl">
                  Approve {selectedTier.name} — {selectedTier.price}
                </h2>
                <p className="mt-1.5 text-sm text-fg/80">
                  Estimated timeline: {selectedTier.timeline}. No payment is taken on this page—we will follow up with
                  your invoice and kickoff checklist.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setShowApprovalForm((prev) => !prev)}
                  className={`${primaryButton} cursor-pointer`}
                >
                  Approve Selected Option
                </button>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-md border border-fg/30 px-5 py-3.5 text-sm font-semibold text-fg transition-colors hover:border-fg"
                >
                  <Mail className="h-4 w-4" />
                  <span>Confirm via Email</span>
                </a>
              </div>
            </div>

            {showApprovalForm && (
              <form
                onSubmit={handleApproveSubmit}
                noValidate
                className="mt-7 border-t border-fg/15 pt-7"
              >
                {status === "success" ? (
                  <div className="flex items-start gap-3 rounded-xl border border-emerald-700/30 bg-emerald-50 p-5 text-emerald-950">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                    <p className="text-sm leading-relaxed font-medium">{feedback}</p>
                  </div>
                ) : (
                  <>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="approver-name" className="mb-1.5 block text-sm font-medium text-fg">
                          Your name *
                        </label>
                        <input
                          id="approver-name"
                          type="text"
                          required
                          value={approverName}
                          onChange={(e) => setApproverName(e.target.value)}
                          className="w-full rounded-md border border-fg/35 bg-page px-3.5 py-2.5 text-sm text-fg outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                        />
                      </div>
                      <div>
                        <label htmlFor="approver-email" className="mb-1.5 block text-sm font-medium text-fg">
                          Email for kickoff &amp; invoice *
                        </label>
                        <input
                          id="approver-email"
                          type="email"
                          required
                          value={approverEmail}
                          onChange={(e) => setApproverEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-md border border-fg/35 bg-page px-3.5 py-2.5 text-sm text-fg outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="approver-notes" className="mb-1.5 block text-sm font-medium text-fg">
                          Preferred kickoff date or notes <span className="font-normal text-fg/65">(optional)</span>
                        </label>
                        <input
                          id="approver-notes"
                          type="text"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="e.g., Ready to start Monday morning"
                          className="w-full rounded-md border border-fg/35 bg-page px-3.5 py-2.5 text-sm text-fg outline-none focus:border-accent focus:ring-1 focus:ring-accent"
                        />
                      </div>
                    </div>

                    {status === "error" && (
                      <p className="mt-4 rounded-md border border-red-400/50 bg-red-950 px-4 py-3 text-sm text-red-100">
                        {feedback}
                      </p>
                    )}

                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className={`${primaryButton} cursor-pointer`}
                      >
                        {status === "submitting" ? "Sending confirmation..." : `Confirm ${selectedTier.name}`}
                      </button>
                      <a
                        href={mailtoHref}
                        className="text-sm font-medium text-fg/80 underline underline-offset-4 hover:text-fg"
                      >
                        Or open pre-filled email instead
                      </a>
                    </div>
                  </>
                )}
              </form>
            )}
          </div>
        </section>

        {/* Footer note */}
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-fg/20 pt-6 text-xs text-fg/75">
          <span>
            {SITE_CONFIG.companyName} · {SITE_CONFIG.email} · {SITE_CONFIG.phoneDisplay}
          </span>
          <span>Confidential proposal prepared for {proposal.clientCompany}</span>
        </footer>
      </main>
    </div>
  );
}
