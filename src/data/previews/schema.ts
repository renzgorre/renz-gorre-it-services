export type PreviewIndustry = "clinic" | "contractor" | "b2b";

export interface PreviewBrandColors {
  /** Primary brand tone used for accents, badges, and key headings (hex, e.g. "#0f766e"). */
  primary: string;
  /** High-contrast CTA button fill (hex, e.g. "#ea580c"). */
  accent: string;
  /** Light surface background tint (hex, e.g. "#f8fafc"). */
  surface: string;
}

export interface PreviewServiceItem {
  title: string;
  description: string;
  startingPrice?: string;
}

export interface PreviewTrustStat {
  value: string;
  label: string;
}

export interface PreviewTestimonial {
  quote: string;
  author: string;
  roleOrContext?: string;
}

export interface PreviewProcessStep {
  title: string;
  description: string;
}

export interface PreviewConfig {
  slug: string;
  businessName: string;
  industry: PreviewIndustry;
  tagline: string;
  subheadline: string;
  brandColors: PreviewBrandColors;
  location: string;
  phone: string;
  email: string;
  hours: string;
  services: PreviewServiceItem[];
  trustStats: [PreviewTrustStat, PreviewTrustStat, PreviewTrustStat];
  testimonials?: PreviewTestimonial[];
  processSteps?: [PreviewProcessStep, PreviewProcessStep, PreviewProcessStep];
  ctaLabel: string;
  isConceptDemo: boolean;
}

export interface ResortStay {
  /** "full" needs both the day and the night of a date to be free. */
  id: "day" | "night" | "full";
  name: string;
  hours: string;
  weekday: number;
  weekend: number;
}

/** A private resort, booked whole by one group at a time. Shown by ResortPreview.tsx. */
export interface ResortConfig {
  slug: string;
  businessName: string;
  industry: "resort";
  tagline: string;
  subheadline: string;
  location: string;
  phone: string;
  includedGuests: number;
  maxGuests: number;
  extraGuestFee: number;
  stays: ResortStay[];
  amenities: { title: string; detail: string }[];
  isConceptDemo: boolean;
}
