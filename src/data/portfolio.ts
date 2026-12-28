/** One side of a project: what it does in plain words, then the tools used. */
export interface StackSide {
  summary: string;
  tools: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  /** Used where the full title is too long, such as the footer. */
  shortTitle?: string;
  /** Short category/type label displayed on the project card. */
  category: string;
  /** Leave out for an event or internal project that is not publicly accessible. */
  url?: string;
  /** Clean button copy (e.g., "View live demo", "Visit sagot.app"). */
  ctaLabel?: string;
  /** Compact 2-sentence overview focused on business context and outcome. */
  description: string;
  /** Up to 3 concise, outcome-focused bullet points. */
  highlights: [string, string, string];
  frontEnd: StackSide;
  backEnd: StackSide;
  /** Built for an outside organization. These are shown straight after the opening of the homepage. */
  featured?: boolean;
  /** The project's own brand colour, shown on its showcase card. */
  color: string;
  /** Primary UI screenshot mounted at the top of the card (/public/projects/...). */
  screenshotDesktop?: string;
  /** Optional companion mobile screenshot (/public/projects/...). */
  screenshotMobile?: string;
  /** Shown inside a clean placeholder frame if screenshotDesktop is not provided yet. */
  screenshotPlaceholderNote?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
  projectLabel?: string;
}

export const AMARRA_DEMO_URL = "https://equipo-07-efficient.vercel.app";

export const PROJECTS: ProjectItem[] = [
  {
    id: "celestique",
    title: "Celestique — Event Website & Seat Reservation System",
    shortTitle: "Celestique",
    category: "Event platform & live booking",
    featured: true,
    color: "#3f3678",
    description:
      "Event website and live seat-booking system built for Celestique, a 250-guest formal event at City of Dreams Manila. Guests sign in, choose seats on an interactive ballroom map, and confirm bookings without manual spreadsheet tracking.",
    highlights: [
      "Interactive map covering 25 tables and 250 seats",
      "Automatic 5-minute seat holds to prevent double-booking",
      "Plus-one pairing plus venue, attire, and menu details in one place",
    ],
    frontEnd: {
      summary: "Event information pages and the interactive ballroom seat picker.",
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    backEnd: {
      summary: "Guest sign-in, live 5-minute seat locks, and confirmed table records.",
      tools: ["Next.js", "NextAuth", "Prisma", "PostgreSQL"],
    },
    screenshotDesktop: "/projects/gradball-desktop.jpg",
    screenshotMobile: "/projects/gradball-mobile.jpg",
  },
  {
    id: "leadforearth",
    title: "LEADForEarth — Multi-Country Campaign & Reporting Site",
    shortTitle: "LEADForEarth",
    category: "Organization website & reporting portal",
    url: "https://leadforearth.org",
    ctaLabel: "Visit leadforearth.org",
    featured: true,
    color: "#165b37",
    description:
      "Regional campaign website and action-reporting portal built for the Lasallian East Asia District. Participating institutions read guidelines in eight languages and submit impact reports into one public community directory.",
    highlights: [
      "Standardized online reporting form replacing scattered email submissions",
      "Live directory tracking participating campuses and people reached by country",
      "Multilingual experience across eight languages with downloadable guides",
    ],
    frontEnd: {
      summary: "Multilingual campaign pages, downloadable guides, and impact directory.",
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    backEnd: {
      summary: "Authenticated report submissions and regional activity database.",
      tools: ["Next.js", "Auth.js", "Prisma", "Neon PostgreSQL"],
    },
    screenshotDesktop: "/projects/leadforearth-desktop.jpg",
    screenshotMobile: "/projects/leadforearth-mobile.jpg",
  },
  {
    id: "amarra",
    title: "Amarra — Port Labor & Payroll Approval System",
    shortTitle: "Amarra",
    category: "Operations web app (concept build)",
    url: AMARRA_DEMO_URL,
    ctaLabel: "View live demo",
    color: "#1e3a8a",
    description:
      "A bilingual web application modeled on port operations rules for tracking casual labor costs per vessel visit. Supervisors log daily shift reports, review live labor costs, and approve records before payroll.",
    highlights: [
      "Tracks labor cost per ship visit by shift and output",
      "Supervisor review and approval workflow before payroll",
      "English and Spanish interface with Google and Microsoft sign-in",
    ],
    frontEnd: {
      summary: "Shift report forms, cost breakdowns, and supervisor review queue.",
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Recharts"],
    },
    backEnd: {
      summary: "Calculates shift and piece-rate pay, flags anomalies, and stores records.",
      tools: ["Next.js", "Neon PostgreSQL", "Google Gemini"],
    },
    screenshotDesktop: "/projects/amarra-desktop.jpg",
    screenshotMobile: "/projects/equipo-mobile.jpg",
  },
  {
    id: "sagot",
    title: "Sagot",
    shortTitle: "Sagot",
    category: "AI web application",
    url: "https://sagot.app",
    ctaLabel: "Visit sagot.app",
    color: "#1d4ed8",
    description:
      "A live study web app that turns uploaded notes and past papers into interactive quizzes, flashcards, and timed practice tests. Users sync schedules to their calendars and share review sets via a single link with no sign-up required for recipients.",
    highlights: [
      "Generates AI quizzes, flashcards, and timed tests from uploaded notes",
      "Syncs weekly schedules directly with Google and Apple Calendar",
      "Instant link-based quiz sharing with no account required to take a test",
    ],
    frontEnd: {
      summary: "Interactive quiz runner, flashcard deck, and schedule planner.",
      tools: ["Next.js", "React", "TypeScript"],
    },
    backEnd: {
      summary: "Processes uploaded documents, generates questions, and saves progress.",
      tools: ["Next.js", "PostgreSQL", "Google Gemini", "Vercel Blob"],
    },
    // Existing product screenshot in /public/projects/sagot-desktop.jpg (or swap with /projects/sagot-quiz-desktop.jpg).
    // TODO: Replace with an updated in-app workspace screenshot if desired; leave undefined to show the built-in placeholder frame.
    screenshotDesktop: "/projects/sagot-desktop.jpg",
    screenshotMobile: "/projects/sagot-mobile.jpg",
  },
  {
    id: "solis-dental",
    title: "Solis Dental Studio — Clinic Website & Online Booking Flow",
    shortTitle: "Solis Dental (Showcase)",
    category: "Concept showcase",
    url: "/preview/solis-dental",
    ctaLabel: "Explore live preview",
    color: "#0f5e59",
    description:
      "A conversion-focused commercial clinic showcase demonstrating how local service businesses turn search visitors into booked appointments. Includes upfront treatment pricing, mobile call/book action bars, and instant inquiry capture.",
    highlights: [
      "Above-the-fold trust metrics, transparent service pricing, and 1-tap booking",
      "Mobile-first sticky Call & Book bar built for high-intent phone visitors",
      "Configurable architecture ready to tailor and launch for service businesses in 2 weeks",
    ],
    frontEnd: {
      summary: "Light-mode service showcase, rate cards, and mobile action bar.",
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    backEnd: {
      summary: "Validated appointment & estimate capture ready for email or CRM routing.",
      tools: ["Cloudflare Workers", "Email Routing"],
    },
    screenshotDesktop: "/projects/solis-desktop.png",
    screenshotMobile: "/projects/solis-mobile.png",
  },

  /*
   * TODO: Drop in your next client Business Website case study by uncommenting and filling out this template:
   *
   * {
   *   id: "client-business-website",
   *   title: "Client Name — Business Website & Lead Capture",
   *   shortTitle: "Client Name",
   *   category: "Business website",
   *   url: "https://clientdomain.com",
   *   ctaLabel: "Visit live site",
   *   color: "#0f3d5e",
   *   description:
   *     "Conversion-focused business website built for [Client Name], presenting core services, pricing packages, and direct inquiry routing. Designed for fast mobile browsing and local search visibility.",
   *   highlights: [
   *     "Clear service pages structured around buyer questions and fast quote requests",
   *     "Mobile-first layout tuned for Core Web Vitals and Google search indexing",
   *     "Custom domain, business email routing, and easy content updates",
   *   ],
   *   frontEnd: {
   *     summary: "Responsive service pages, proof blocks, and inquiry flow.",
   *     tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
   *   },
   *   backEnd: {
   *     summary: "Instant email inquiry delivery and spam protection.",
   *     tools: ["Cloudflare Workers", "Email Routing"],
   *   },
   *   // TODO: Place desktop (16:10) and optional mobile (390x844) screenshots in /public/projects/
   *   screenshotDesktop: "/projects/client-desktop.jpg",
   *   screenshotMobile: "/projects/client-mobile.jpg",
   * },
   */
];

/**
 * Client testimonials remain empty so no fabricated quotes ever appear on the live site.
 * The Testimonials component renders automatically as soon as at least one real entry is added below.
 *
 * TODO: Add verified client testimonials using the TestimonialItem schema:
 * {
 *   id: "client-slug",
 *   quote: "Exact approved client quote about the project outcome and working experience.",
 *   authorName: "Full Name",
 *   authorRole: "Owner / Managing Director",
 *   company: "Company Name (Country)",
 *   projectLabel: "Business website",
 * }
 */
export const TESTIMONIALS: TestimonialItem[] = [
  // Example template (keep commented out until replaced with a real client quote):
  // {
  //   id: "sample-client",
  //   quote: "TODO: Paste verified client feedback here.",
  //   authorName: "TODO: Client Name",
  //   authorRole: "TODO: Role / Title",
  //   company: "TODO: Company Name",
  //   projectLabel: "Business website",
  // },
];
