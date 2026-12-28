export type CurrencyCode = "USD" | "PHP";

export interface ProductizedPackage {
  id: string;
  name: string;
  badge?: string;
  featured?: boolean;
  timeline: string;
  summary: string;
  priceAnchor: Record<CurrencyCode, string>;
  priceNote: string;
  deliverables: string[];
  serviceTag: string;
}

export interface EstimatorBuildOption {
  id: "website" | "store" | "system" | "redesign";
  label: string;
  subtitle: string;
  baseRange: Record<CurrencyCode, [number, number]>;
  baseWeeks: [number, number];
}

export interface EstimatorFeatureOption {
  id: string;
  label: string;
  addRange: Record<CurrencyCode, [number, number]>;
  /** Builds whose starting price already covers this. */
  includedIn?: EstimatorBuildOption["id"][];
  addWeeks: number;
}

export interface EstimatorTimelineOption {
  id: "rush" | "standard" | "flexible";
  label: string;
  subtitle: string;
  multiplier: number;
}

export const DEFAULT_CURRENCY: CurrencyCode = "PHP";

export const CURRENCY_META: Record<CurrencyCode, { symbol: string; label: string }> = {
  PHP: { symbol: "₱", label: "PHP (₱)" },
  USD: { symbol: "$", label: "USD ($)" },
};

/**
 * Single centralized pricing & package config.
 * Edit PHP or USD figures here to update both the Productized Packages cards and the 4-step Scope Estimator.
 */
export const PRODUCTIZED_PACKAGES: ProductizedPackage[] = [
  {
    id: "business-website-launch",
    name: "Business Website Launch",
    badge: "Best for small businesses",
    featured: true,
    timeline: "2–3 week launch",
    summary:
      "A complete, conversion-ready website that makes it easy for customers to trust your business and inquire on any phone or computer.",
    priceAnchor: {
      PHP: "Starts at ₱15,000",
      USD: "Starts at $350",
    },
    priceNote: "One-time fixed project fee · 50% kickoff / 50% launch",
    deliverables: [
      "1–5 custom mobile-first pages tailored to your services",
      "Technical SEO, Open Graph link previews, and fast page load setup",
      "Custom domain (yourbusiness.com) + Google Workspace or M365 email setup",
      "Direct lead/quote form routed to your inbox + full account handover",
    ],
    serviceTag: "Business website",
  },
  {
    id: "booking-or-custom-system",
    name: "Booking or Custom Web System",
    badge: "Operations & apps",
    timeline: "4–8 week launch",
    summary:
      "A tailored web application for live bookings, seat reservations, client portals, approvals, or internal operations replacing spreadsheets.",
    priceAnchor: {
      PHP: "Starts at ₱45,000",
      USD: "Starts at $900",
    },
    priceNote: "Scoped & fixed after discovery · milestone-based billing",
    deliverables: [
      "Tailored booking, scheduling, approval, or customer portal workflow",
      "Role-based sign-in (Google, Microsoft, or email) for staff & clients",
      "Central PostgreSQL database with live dashboards or exportable reports",
      "Staging previews at every milestone + deployment & launch support",
    ],
    serviceTag: "Custom booking / system",
  },
  {
    id: "monthly-care-support",
    name: "Monthly Care & Support",
    badge: "Post-launch peace of mind",
    timeline: "Ongoing monthly",
    summary:
      "Hands-off technical upkeep after launch so your site or web app stays online, backed up, secure, and updated as your business evolves.",
    priceAnchor: {
      PHP: "From ₱1,500 / mo",
      USD: "From $35 / mo",
    },
    priceNote: "Month-to-month · cancel anytime",
    deliverables: [
      "Uptime monitoring, automated nightly backups, and SSL/security updates",
      "Dedicated monthly hours for copy edits, new pages, or small feature tweaks",
      "Domain, DNS, and hosting health checks",
      "Direct priority support line with the builder who shipped your system",
    ],
    serviceTag: "Maintenance",
  },
];

export const ESTIMATOR_BUILDS: EstimatorBuildOption[] = [
  {
    id: "website",
    label: "Business Website (1–5 pages)",
    subtitle: "Lead generation, service showcase, and trust building",
    baseRange: { PHP: [15000, 30000], USD: [350, 700] },
    baseWeeks: [2, 3],
  },
  {
    id: "store",
    label: "Online Store / E-Commerce",
    subtitle: "Product catalog, cart, card/wallet checkout, and order tracking",
    baseRange: { PHP: [30000, 60000], USD: [700, 1300] },
    baseWeeks: [3, 5],
  },
  {
    id: "system",
    label: "Custom Booking or Web System",
    subtitle: "Reservations, client portal, approvals, or internal workflow app",
    baseRange: { PHP: [45000, 110000], USD: [900, 2200] },
    baseWeeks: [4, 8],
  },
  {
    id: "redesign",
    label: "Website Redesign & Speed Upgrade",
    subtitle: "Modernize an outdated site while keeping search rankings intact",
    baseRange: { PHP: [12000, 25000], USD: [300, 600] },
    baseWeeks: [1, 2],
  },
];

export const ESTIMATOR_FEATURES: EstimatorFeatureOption[] = [
  {
    id: "domain-email",
    label: "Domain & Business Email setup",
    addRange: { PHP: [2500, 5000], USD: [50, 100] },
    includedIn: ["website"],
    addWeeks: 0,
  },
  {
    id: "booking-payments",
    label: "Online booking slots or card payments",
    addRange: { PHP: [10000, 22000], USD: [200, 450] },
    addWeeks: 1,
  },
  {
    id: "accounts-roles",
    label: "Staff / customer sign-in & roles",
    addRange: { PHP: [10000, 25000], USD: [200, 500] },
    addWeeks: 1,
  },
  {
    id: "dashboard-reports",
    label: "Admin dashboard & CSV/PDF reports",
    addRange: { PHP: [12000, 28000], USD: [250, 550] },
    addWeeks: 1,
  },
  {
    id: "multilingual",
    label: "Multi-language support",
    addRange: { PHP: [5000, 12000], USD: [100, 250] },
    addWeeks: 1,
  },
  {
    id: "copy-polish",
    label: "Page structure & conversion copy polish",
    addRange: { PHP: [3500, 8000], USD: [75, 175] },
    addWeeks: 0,
  },
];

export const ESTIMATOR_TIMELINES: EstimatorTimelineOption[] = [
  {
    id: "rush",
    label: "Priority launch (within 2–3 weeks)",
    subtitle: "Fast-tracked schedule if scope fits",
    multiplier: 1.15,
  },
  {
    id: "standard",
    label: "Standard timeline (1–2 months)",
    subtitle: "Balanced pace for design review and testing",
    multiplier: 1,
  },
  {
    id: "flexible",
    label: "Planning ahead (2+ months / exploring)",
    subtitle: "Scoping now for an upcoming quarter",
    multiplier: 1,
  },
];

export function formatMoney(amount: number, currency: CurrencyCode): string {
  const rounded = currency === "USD" ? Math.round(amount / 25) * 25 : Math.round(amount / 500) * 500;
  return `${CURRENCY_META[currency].symbol}${rounded.toLocaleString("en-US")}`;
}

export function calculateEstimate(
  buildId: EstimatorBuildOption["id"],
  featureIds: string[],
  timelineId: EstimatorTimelineOption["id"],
  currency: CurrencyCode
) {
  const build = ESTIMATOR_BUILDS.find((b) => b.id === buildId) ?? ESTIMATOR_BUILDS[0];
  const timeline = ESTIMATOR_TIMELINES.find((t) => t.id === timelineId) ?? ESTIMATOR_TIMELINES[1];
  const chosenFeatures = ESTIMATOR_FEATURES.filter((f) => featureIds.includes(f.id));

  let minCost = build.baseRange[currency][0];
  let maxCost = build.baseRange[currency][1];
  let minWeeks = build.baseWeeks[0];
  let maxWeeks = build.baseWeeks[1];

  for (const feat of chosenFeatures) {
    if (feat.includedIn?.includes(build.id)) continue;
    minCost += feat.addRange[currency][0];
    maxCost += feat.addRange[currency][1];
    maxWeeks += feat.addWeeks;
  }

  minCost *= timeline.multiplier;
  maxCost *= timeline.multiplier;

  if (chosenFeatures.length >= 3) {
    minWeeks += 1;
  }

  const priceRangeText = `${formatMoney(minCost, currency)} – ${formatMoney(maxCost, currency)}`;
  const weeksText = minWeeks === maxWeeks ? `${minWeeks} weeks` : `${minWeeks}–${maxWeeks} weeks`;

  return {
    build,
    chosenFeatures,
    timeline,
    priceRangeText,
    weeksText,
  };
}
