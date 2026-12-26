export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  deliverables: string[];
  turnaround: string;
}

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
  category: string;
  /** Leave both out for a project that is no longer online. */
  url?: string;
  domain?: string;
  tagline: string;
  description: string;
  highlights: string[];
  frontEnd: StackSide;
  backEnd: StackSide;
  /** The project's own brand colour, shown behind its screenshots. */
  color: string;
  /** Screenshots live in /public/projects/. */
  screenshotDesktop?: string;
  screenshotMobile?: string;
}

export const SITE_CONFIG = {
  /** The live address, with no slash at the end. */
  url: "https://renzgorre.com",
  companyName: "Renz Gorre Information Technology Services",
  shortName: "Renz Gorre",
  alternateNames: ["Renz Gorre IT Services", "Renz Gorre"],
  founder: "Renz Gorre",
  tagline: "We bring Filipino businesses online.",
  heroDescription:
    "When customers look for what you sell, they should be able to find you. We build your website or online store, set up your web address and business email, and can look after it all once you launch.",
  /** The heading and text shown in search results. */
  searchTitle: "Website Design in the Philippines | Renz Gorre IT Services",
  searchDescription:
    "We build websites and online stores for Filipino businesses, and set up web addresses and business email. Based in Calamba, Laguna. Request a quote.",
  location: "Calamba, Laguna, Philippines",
  address: { addressLocality: "Calamba", addressRegion: "Laguna", addressCountry: "PH" },
  email: "the.renzgorre@gmail.com",
  phoneDisplay: "0917 700 3602",
  phoneHref: "tel:+639177003602",
  availability: "Monday to Saturday, 9:00 AM – 6:00 PM (PHT)",
  /** The same hours, in the form search engines read. */
  openingHours: {
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
  techStack: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "PostgreSQL",
    "Supabase",
    "Vercel",
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: "custom-websites",
    title: "Website design and development",
    shortTitle: "Business website",
    description:
      "A website that shows customers who you are, what you offer, and how to reach you, on any phone or computer.",
    deliverables: [
      "Easy to read and use on every screen size",
      "Set up for Google search and quick loading",
      "Your own web address, such as yourbusiness.ph",
      "Easy to update when your details change",
    ],
    turnaround: "1 to 3 weeks",
  },
  {
    id: "web-applications",
    title: "Custom online systems",
    shortTitle: "Online system",
    description:
      "For work you now do on paper or in spreadsheets, such as bookings, client accounts, and reports.",
    deliverables: [
      "Each person signs in and sees what they need",
      "Your records kept together in one place",
      "Reports that show how things are going",
      "Room to grow as more people use it",
    ],
    turnaround: "3 to 8 weeks",
  },
  {
    id: "ecommerce-solutions",
    title: "Online stores",
    shortTitle: "Online store",
    description:
      "Customers browse, order, and pay from their phones, with local or international payments. You keep track of every order and what is left in stock.",
    deliverables: [
      "A page for each product you sell",
      "Online payments set up for you",
      "One place to manage your orders",
      "Promo codes and automatic order emails",
    ],
    turnaround: "2 to 5 weeks",
  },
  {
    id: "it-infrastructure",
    title: "Business email and IT setup",
    shortTitle: "Email and IT setup",
    description:
      "We set up the technology your team relies on: professional email, a protected web address, online hosting, and tools that handle repetitive tasks.",
    deliverables: [
      "Email through Google Workspace or Microsoft 365",
      "Protection for your website and web address",
      "Moving your existing systems online",
      "Simpler ways to organize daily IT tasks",
    ],
    turnaround: "2 to 7 days",
  },
  {
    id: "ui-ux-redesign",
    title: "Website redesigns",
    shortTitle: "Redesign",
    description:
      "For a website that no longer matches the quality of your work. You can click through the new design before we build it.",
    deliverables: [
      "Previews for both phones and computers",
      "Matching text styles and layout on every page",
      "A check that everyone can use it easily",
      "Your content moved from the old site",
    ],
    turnaround: "1 to 2 weeks",
  },
  {
    id: "maintenance-support",
    title: "Maintenance and support",
    shortTitle: "Maintenance",
    description:
      "We look after your website once it is live: checking that it stays online, keeping it updated, and fixing problems.",
    deliverables: [
      "Checks that your site is online and secure",
      "Security updates and backup copies",
      "Changes to your content and features",
      "A direct line to us when you need help",
    ],
    turnaround: "Monthly",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "sagot",
    title: "Sagot",
    category: "Online system",
    url: "https://sagot.app",
    domain: "sagot.app",
    color: "#2563eb",
    tagline: "Reviewers, schedules, and grades for students.",
    description:
      "A study platform where students upload notes or past papers and turn them into quizzes their whole class can take from one link, alongside a weekly timetable and a grade calculator.",
    highlights: [
      "Turns notes into quizzes, timed tests, and flashcards with AI",
      "Class schedules that also appear in Google and Apple Calendar",
      "Grade calculator for DLSU, UP, Ateneo, and UST that shows how a future score would change the result",
      "Classmates take shared quizzes without creating an account",
    ],
    frontEnd: {
      summary: "The quizzes, timetable, and grade calculator students use.",
      tools: ["Next.js", "React", "TypeScript"],
    },
    backEnd: {
      summary: "Saves each student's work and uses AI to turn notes into quizzes.",
      tools: ["Next.js", "PostgreSQL", "Google Gemini", "Vercel Blob"],
    },
    screenshotDesktop: "/projects/sagot-desktop.jpg",
    screenshotMobile: "/projects/sagot-mobile.jpg",
  },
  {
    id: "gradball",
    title: "De La Salle University Senior High School Graduation Ball Reservation System",
    shortTitle: "Celestique",
    category: "Online system",
    color: "#4a3f86",
    tagline: "Seat reservations for the DLSU SHS graduation ball.",
    description:
      "The event website and seat reservation system for Celestique, the 2026 graduation ball at City of Dreams Manila. Students sign in, pick a seat on a map of the ballroom, and confirm it themselves.",
    highlights: [
      "A map of 25 tables and 250 seats to choose from",
      "Five-minute seat holds, so two students cannot take the same seat",
      "Plus-one guests seated beside the student who invited them",
      "Venue, attire, menu, and hotel information in one place",
    ],
    frontEnd: {
      summary: "The event pages and the ballroom map students pick a seat from.",
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    backEnd: {
      summary: "Checks who is signed in, holds seats, and records each reservation.",
      tools: ["Next.js", "NextAuth", "Prisma", "PostgreSQL"],
    },
    screenshotDesktop: "/projects/gradball-desktop.jpg",
    screenshotMobile: "/projects/gradball-mobile.jpg",
  },
  {
    id: "amarra",
    title: "Amarra",
    category: "Online system prototype",
    url: "https://equipo-07-efficient.vercel.app",
    domain: "equipo-07-efficient.vercel.app",
    color: "#1e40af",
    tagline: "Casual labour costing for port operations.",
    description:
      "A prototype for a port company, designed around its rules for tracking the cost of casual labour. Supervisors enter each day's work reports, see what the labour for each ship's visit cost, and approve the reports before payroll.",
    highlights: [
      "Labour cost of each ship's visit, by output and by shift",
      "Every report checked by a supervisor before payroll",
      "Sign in with Google, Microsoft, or a username",
      "Available in English and Spanish",
    ],
    frontEnd: {
      summary: "The report forms, dashboards, and charts supervisors use.",
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Recharts"],
    },
    backEnd: {
      summary: "Works out labour costs, stores every work report, and keeps backups.",
      tools: ["Next.js", "Neon PostgreSQL", "Google Gemini"],
    },
    screenshotDesktop: "/projects/amarra-desktop.jpg",
    screenshotMobile: "/projects/equipo-mobile.jpg",
  },
  {
    id: "leadforearth",
    title: "LEADForEarth",
    category: "Website",
    url: "https://leadforearth.org",
    domain: "leadforearth.org",
    color: "#17603a",
    tagline: "Environmental campaign for Lasallian schools across East Asia.",
    description:
      "The campaign website of the Lasallian East Asia District. Each school picks its own environmental action, posts it under #LEADforEarth, and submits a report through the site, so every campus's work is recorded in one place.",
    highlights: [
      "The same simple report form for every school",
      "Community page showing schools, reports, and people reached in each country",
      "Campaign guidelines to read online or download",
      "Eight languages to choose from, plus dark mode",
    ],
    frontEnd: {
      summary: "The campaign pages, report form, and community page.",
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    backEnd: {
      summary: "Collects each school's report and keeps them all on record.",
      tools: ["Next.js", "Auth.js", "Prisma", "Neon PostgreSQL"],
    },
    screenshotDesktop: "/projects/leadforearth-desktop.jpg",
    screenshotMobile: "/projects/leadforearth-mobile.jpg",
  },
  {
    id: "katha",
    title: "KATHÂ Coalition",
    category: "Website",
    url: "https://www.katha.info",
    domain: "katha.info",
    color: "#b3470a",
    tagline: "Campaign website for the 81st ENG batch elections.",
    description:
      "A campaign website for the KATHÂ Coalition at the Gokongwei College of Engineering, De La Salle University, presenting each candidate's platforms, experience, and awards.",
    highlights: [
      "A profile for each candidate, with platforms, experience, and awards",
      "Its own web address, katha.info",
      "Easy to read on a phone",
    ],
    frontEnd: {
      summary: "The candidate profiles and campaign pages.",
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    backEnd: {
      summary: "None needed. The pages never change by themselves, so there is no database to look after.",
      tools: [],
    },
    screenshotDesktop: "/projects/katha-desktop.jpg",
    screenshotMobile: "/projects/katha-mobile.jpg",
  },
];

export const PROCESS_STEPS = [
  {
    title: "Discovery",
    description:
      "We talk about your goals and what you need, then agree on what will be built, when, and for how much.",
  },
  {
    title: "Design",
    description:
      "You see how it will look on phones and computers before we build it, so it is right from the beginning.",
  },
  {
    title: "Build and test",
    description:
      "We build it, then test that it loads quickly, fits every screen, and is ready for search engines.",
  },
  {
    title: "Launch and support",
    description:
      "We put it online at your own web address with a secure connection, and can keep looking after it.",
  },
];

export const FAQS = [
  {
    question: "How long does a project take?",
    answer:
      "Most business websites launch within 1 to 3 weeks once content and design are approved. Online systems and online stores usually take longer, up to 8 weeks. We share preview links throughout, so you can follow the progress.",
  },
  {
    question: "Can you set up our web address and email too?",
    answer:
      "Yes. We can set up your web address, the service that keeps your site online, a secure connection, and business email through Google Workspace or Microsoft 365. We can also look after them once your site is live.",
  },
  {
    question: "Who owns the website?",
    answer:
      "You do. When the project is complete, we hand over the website's code, the design files, and access to all accounts.",
  },
  {
    question: "Can you improve or redesign an existing website?",
    answer:
      "Yes. We can refresh an older site, fix slow pages or parts that no longer work, and add new features to a system you already use.",
  },
];
