import type { ProposalConfig } from "./schema";

/**
 * Sample client proposal demonstrating the interactive `/p/[slug]` route.
 * Duplicate this file (e.g. `acme-clinic.ts`) and register it in `src/data/proposals/index.ts`.
 */
export const SAMPLE_CLIENT_PROPOSAL: ProposalConfig = {
  slug: "sample-client",
  clientName: "Elena Tan",
  clientCompany: "Harborview Dental Clinic",
  projectTitle: "Website Redesign & Online Appointment Request System",
  preparedDate: "January 2027",
  validUntil: "30 days from issue",
  summary:
    "Harborview Dental Clinic currently relies on manual Facebook DMs and phone calls to handle new patient inquiries. This proposal outlines a fast, mobile-first website with clear service pricing and a streamlined online appointment request flow designed to convert local Google search visitors into booked chairs.",
  goals: [
    "Give first-time patients a clear, trustworthy overview of treatments, starting fees, and clinic hours within 10 seconds on mobile.",
    "Capture structured appointment requests (treatment, preferred day/time, contact details) routed straight to reception.",
    "Set up technical SEO, fast Core Web Vitals loading, and clean Open Graph previews for Google Business Profile and social links.",
  ],
  tiers: [
    {
      id: "essential",
      name: "Essential Launch",
      price: "₱15,000 ($350)",
      timeline: "2 weeks",
      summary:
        "A crisp, conversion-focused single-page clinic website with service menu, clinic info, and instant appointment inquiry form.",
      deliverables: [
        "Mobile-first single-page site covering hero, treatments, clinic hours, and FAQ",
        "Validated appointment request form with instant reception email routing",
        "Sticky mobile Call & Book Now bar for high-intent phone visitors",
        "Custom domain connection, SSL, Google Search Console & sitemap setup",
      ],
    },
    {
      id: "recommended",
      name: "Recommended Growth",
      badge: "Recommended",
      recommended: true,
      price: "₱25,000 ($550)",
      timeline: "3 weeks",
      summary:
        "A full multi-page website with dedicated treatment landing pages for local Google search plus Google Workspace email setup.",
      deliverables: [
        "Everything in Essential Launch, expanded to 5 tailored pages (Home, Treatments, About Team, Pricing, Contact)",
        "Dedicated SEO metadata and structured LocalBusiness schema for Google Maps visibility",
        "Google Workspace business email setup (care@clinicdomain.com) + SPF/DKIM deliverability",
        "30 days of post-launch adjustments and copy tweaks included",
      ],
    },
    {
      id: "full",
      name: "Full System & Care",
      price: "₱45,000 ($900)",
      timeline: "5 weeks",
      summary:
        "Everything in Recommended Growth plus a custom live slot-booking dashboard for reception staff and automated patient reminders.",
      deliverables: [
        "Everything in Recommended Growth",
        "Live appointment slot picker with automatic booking holds to prevent double-booking",
        "Simple staff dashboard to confirm, reschedule, or export daily patient lists",
        "Automated email confirmation and 24-hour appointment reminders",
      ],
    },
  ],
  milestones: [
    {
      stage: "Milestone 1 — Kickoff & Design Approval",
      percentage: "50%",
      timing: "Upon proposal approval",
      details: "Reserves your build slot, finalizes page structure, and delivers interactive phone + desktop previews.",
    },
    {
      stage: "Milestone 2 — Final QA & Launch Handover",
      percentage: "50%",
      timing: "Prior to live domain cutover",
      details: "Covers full development, mobile & speed testing, live domain/email connection, and full code/account handover.",
    },
  ],
  clientInputs: [
    "Your logo files and any preferred clinic photos (or we can start with clean minimal layouts while photos are arranged).",
    "Confirmation of service list, starting prices, and clinic hours.",
    "Access to your domain registrar (e.g., Porkbun, GoDaddy, Namecheap) when ready to connect live.",
  ],
  nextSteps: [
    "Select your preferred option below and click “Approve Selected Option”.",
    "We send your fixed-scope invoice and kickoff checklist within one business day.",
    "Kickoff call (20 minutes) to confirm copy and launch date—first live preview arrives in Week 1.",
  ],
};
