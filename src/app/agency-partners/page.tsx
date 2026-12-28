import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock, Code2, ShieldCheck, Users } from "lucide-react";
import { AgencyPartnerForm } from "@/components/AgencyPartnerForm";
import { DeviceMockupStage } from "@/components/DeviceMockups";
import { Footer } from "@/components/Footer";
import { BrandLogo } from "@/components/Navbar";
import { outlineButton, primaryButton, SectionHeader } from "@/components/ui";
import { PROJECTS } from "@/data/portfolio";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "White-Label Web Development for Agencies | Renz Gorre IT Services",
  description:
    "Reliable white-label Next.js, React, and TypeScript development for marketing, SEO, and design agencies in Australia, Singapore, the US, and the UK.",
  alternates: { canonical: `${SITE_CONFIG.url}/agency-partners` },
  openGraph: {
    title: "Reliable white-label web development for busy agencies.",
    description:
      "Clean Next.js/React builds from Figma or specs, async-friendly AU/SG business-hour overlap, fixed-scope pricing, and strict zero client poaching.",
    url: `${SITE_CONFIG.url}/agency-partners`,
    siteName: SITE_CONFIG.companyName,
    type: "website",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reliable white-label web development for busy agencies.",
    description:
      "Clean Next.js/React builds from Figma or specs, async-friendly AU/SG business-hour overlap, fixed-scope pricing, and strict zero client poaching.",
    images: ["/opengraph-image.png"],
  },
};

const PARTNER_PILLARS = [
  {
    icon: Code2,
    title: "Clean Next.js & React builds from Figma or specs",
    description:
      "Pixel-accurate, Core Web Vitals-ready builds in Next.js, React, TypeScript, and Tailwind CSS—delivered in clean repositories your team can maintain.",
  },
  {
    icon: Clock,
    title: "Async-friendly with AU & SG business-hour overlap",
    description:
      "Operating in UTC+8 gives full-day overlap with Singapore and Australia, plus structured async Loom/staging handoffs for US and UK agencies.",
  },
  {
    icon: CheckCircle2,
    title: "Fixed-scope project pricing",
    description:
      "Send a Figma file or feature spec and get a clear fixed build price and milestone dates within 24 hours—protecting your agency margin.",
  },
  {
    icon: ShieldCheck,
    title: "Strict white-label · zero client poaching",
    description:
      "We operate invisibly under your agency banner and sign mutual NDAs and non-solicitation agreements. Your client relationships stay 100% yours.",
  },
  {
    icon: Users,
    title: "Direct access to the lead developer",
    description:
      "No layers of account managers or telephone games. Your creative director or PM talks directly in Slack, Linear, or email with the builder writing the code.",
  },
];

const FEATURED_PROOF_IDS = ["celestique", "amarra", "sagot", "solis-dental"];

export default function AgencyPartnersPage() {
  const proofProjects = FEATURED_PROOF_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <div className="min-h-screen bg-page text-fg">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-fg/15 bg-page/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-6">
          <BrandLogo />
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="hidden items-center gap-1.5 text-sm font-medium text-fg/80 transition-colors hover:text-fg sm:inline-flex"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Main site</span>
            </Link>
            <a
              href="#partner-inquiry"
              className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-light"
            >
              Send a test brief
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-3xl">
              <p className="inline-flex items-center rounded-full border border-fg/25 bg-fg/[0.08] px-3.5 py-1 text-xs font-semibold text-fg">
                For marketing, SEO &amp; design agencies · AU · SG · US · UK
              </p>
              <h1 className="mt-6 text-4xl leading-[1.04] font-extrabold tracking-[-0.035em] text-balance text-fg sm:text-6xl lg:text-[4.25rem]">
                Reliable white-label web development for busy agencies.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg/85 sm:text-xl">
                Turn approved Figma files and client briefs into fast, production Next.js websites and custom web
                applications—without hiring full-time engineers or risking missed launch dates.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#partner-inquiry" className={primaryButton}>
                  Book a 15-minute intro
                </a>
                <a href="#technical-proof" className={outlineButton}>
                  Inspect shipped work
                </a>
              </div>
            </div>

            {/* 5 Key Pillars */}
            <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {PARTNER_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <article key={pillar.title} className="card-white rounded-2xl p-6 sm:p-7">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="mt-4 text-xl leading-snug font-bold tracking-[-0.02em] text-fg">
                      {pillar.title}
                    </h2>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-fg/85">{pillar.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Technical Proof (Reused Portfolio Cards) */}
        <section id="technical-proof" className="border-t border-fg/15 py-16 sm:py-24">
          <div className="mx-auto max-w-[84rem] px-4 sm:px-6">
            <div className="mx-auto max-w-6xl px-2 sm:px-6">
              <SectionHeader
                title="Technical proof"
                description="Live applications, reservation systems, and commercial templates engineered with clean Next.js, TypeScript, and PostgreSQL architectures."
              />
            </div>

            <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
              {proofProjects.map((project) => {
                const isInternal = Boolean(project.url?.startsWith("/"));
                const linkProps = project.url
                  ? isInternal
                    ? { href: project.url }
                    : { href: project.url, target: "_blank", rel: "noopener noreferrer" }
                  : null;

                return (
                  <article
                    key={project.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-white/25 text-white"
                    style={{ backgroundColor: project.color }}
                  >
                    <div className="border-b border-white/15 bg-black/20 p-4 sm:p-6">
                      <DeviceMockupStage project={project} />
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <span className="inline-flex w-fit items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold">
                        {project.category}
                      </span>
                      <h3 className="mt-4 text-2xl leading-tight font-bold tracking-[-0.025em] sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-white/90">{project.description}</p>
                      <ul className="mt-4 list-disc space-y-1.5 pl-4 text-sm leading-snug text-white/90 marker:text-white/60">
                        {project.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <p className="mt-5 text-xs font-semibold text-white/75">
                        Stack: {[...project.frontEnd.tools, ...project.backEnd.tools].join(" · ")}
                      </p>
                      {linkProps && (
                        <div className="mt-auto pt-6">
                          <a
                            {...linkProps}
                            className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-white/90"
                          >
                            <span>{project.ctaLabel ?? "View live project"}</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Partner Inquiry Form */}
        <section id="partner-inquiry" className="border-t border-fg/15 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <h2 className="text-3xl leading-tight font-bold tracking-[-0.03em] text-fg sm:text-5xl">
                  Book a 15-minute intro or send a test brief
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-fg/80">
                  Have a Figma file waiting in your queue? Send it over for a fixed-scope turnaround quote, or book a
                  quick 15-minute intro to see how we plug into your delivery workflow.
                </p>
                <ul className="mt-8 space-y-3 border-t border-fg/20 pt-6 text-sm text-fg/85">
                  <li>• Standard quotes returned within 24 hours</li>
                  <li>• Staging URLs on Vercel or Cloudflare for easy client QA</li>
                  <li>• Mutual NDA &amp; non-solicitation ready on request</li>
                </ul>
              </div>
              <div className="lg:col-span-7">
                <AgencyPartnerForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
