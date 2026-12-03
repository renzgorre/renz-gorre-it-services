export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  deliverables: string[];
  turnaround: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  url: string;
  domain: string;
  tagline: string;
  description: string;
  highlights: string[];
  /** Screenshots live in /public/projects/. */
  screenshotDesktop?: string;
  screenshotMobile?: string;
}

export const SITE_CONFIG = {
  companyName: "Renz Gorre Information Technology Services",
  shortName: "Renz Gorre",
  founder: "Renz Gorre",
  tagline: "Websites, software, and IT systems built to last.",
  heroDescription:
    "I help businesses, organizations, and individuals turn ideas into fast, secure websites, custom web applications, and dependable IT setups, with clean engineering and direct, hands-on support.",
  location: "Calamba, Laguna, Philippines",
  email: "the.renzgorre@gmail.com",
  phoneDisplay: "0917 700 3602",
  phoneHref: "tel:+639177003602",
  availability: "Monday to Saturday, 9:00 AM – 6:00 PM (PHT)",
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
      "Company websites, portfolios, and landing pages designed to build trust, rank on search engines, and work well on every screen size.",
    deliverables: [
      "Responsive desktop and mobile design",
      "Technical SEO and page speed tuning",
      "Hosting and custom domain setup",
      "Easy content updates",
    ],
    turnaround: "1 – 3 weeks",
  },
  {
    id: "web-applications",
    title: "Web applications and portals",
    shortTitle: "Web application",
    description:
      "Custom web apps such as client portals, booking systems, dashboards, and internal tools that replace manual spreadsheets.",
    deliverables: [
      "Secure sign-in and user roles",
      "Database and API development",
      "Reporting dashboards",
      "Scalable cloud deployment",
    ],
    turnaround: "3 – 8 weeks",
  },
  {
    id: "ecommerce-solutions",
    title: "E-commerce stores",
    shortTitle: "Online store",
    description:
      "Online stores with product management, local and international payments, inventory tracking, and a simple mobile checkout.",
    deliverables: [
      "Storefront and product catalog",
      "Payment gateway integration",
      "Order management",
      "Promo codes and email notifications",
    ],
    turnaround: "2 – 5 weeks",
  },
  {
    id: "it-infrastructure",
    title: "IT consulting and cloud setup",
    shortTitle: "IT and cloud setup",
    description:
      "Practical IT help for growing teams: business email, domain and DNS security, cloud hosting, and workflow automation.",
    deliverables: [
      "Google Workspace and Microsoft 365 setup",
      "DNS, SSL, and security hardening",
      "Cloud migration",
      "IT workflow organization",
    ],
    turnaround: "2 – 7 days",
  },
  {
    id: "ui-ux-redesign",
    title: "UI/UX design and redesigns",
    shortTitle: "Redesign",
    description:
      "Interactive mockups and full redesigns for websites that no longer reflect the quality of your work.",
    deliverables: [
      "Desktop and mobile mockups",
      "Typography and layout system",
      "Accessibility and usability review",
      "Migration from your old site",
    ],
    turnaround: "1 – 2 weeks",
  },
  {
    id: "maintenance-support",
    title: "Maintenance and support",
    shortTitle: "Maintenance",
    description:
      "Ongoing care after launch: uptime monitoring, updates, bug fixes, new features, and priority technical help.",
    deliverables: [
      "Uptime and SSL monitoring",
      "Security updates and backups",
      "Content and feature updates",
      "Direct support channel",
    ],
    turnaround: "Monthly",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "sagot",
    title: "Sagot",
    category: "Web application",
    url: "https://sagot.app",
    domain: "sagot.app",
    tagline: "Reviewers, schedules, and grades for students.",
    description:
      "A study platform where students upload notes or past papers and turn them into quizzes their whole class can take from one link, alongside a weekly timetable and a grade calculator.",
    highlights: [
      "AI-generated reviewers with OMR quizzes, timed tests, flashcards, and spaced repetition",
      "Class schedules with Google and Apple Calendar sync",
      "Gradebook supporting DLSU, UP, Ateneo, and UST grading scales with a what-if mode",
      "Classmates take shared quizzes without creating an account",
    ],
    screenshotDesktop: "/projects/sagot-quiz-desktop.jpg",
    screenshotMobile: "/projects/sagot-mobile.jpg",
  },
  {
    id: "amarra",
    title: "Amarra",
    category: "Web application",
    url: "https://equipo-07-efficient.vercel.app",
    domain: "equipo-07-efficient.vercel.app",
    tagline: "Casual labour costing for port operations.",
    description:
      "Built by Equipo 07 for Hackatón La Salle 2026. Supervisors at Puerto Delta enter each day's work reports, see what every vessel call cost in piece rates and shift wages, and approve them before payroll.",
    highlights: [
      "Labour cost per port call from piece rates and shift wages",
      "Supervisor validation before payroll",
      "Google, Microsoft, and username sign-in",
      "English and Spanish interface",
    ],
    screenshotDesktop: "/projects/amarra-desktop.jpg",
    screenshotMobile: "/projects/equipo-mobile.jpg",
  },
  {
    id: "leadforearth",
    title: "LEADForEarth",
    category: "Website",
    url: "https://leadforearth.org",
    domain: "leadforearth.org",
    tagline: "Environmental campaign for Lasallian schools across East Asia.",
    description:
      "The campaign website of the Lasallian East Asia District. Each school picks its own environmental action, posts it under #LEADforEarth, and submits a report through the site, so every campus's work is recorded in one place.",
    highlights: [
      "Standardized report submissions from each participating school",
      "Community page of institutions, reports, and people reached, filterable by country",
      "Official campaign guidelines with a downloadable PDF",
      "Language switcher for the district's eight languages, plus dark mode",
    ],
    screenshotDesktop: "/projects/leadforearth-desktop.jpg",
    screenshotMobile: "/projects/leadforearth-mobile.jpg",
  },
  {
    id: "katha",
    title: "KATHÂ Coalition",
    category: "Website",
    url: "https://www.katha.info",
    domain: "katha.info",
    tagline: "Campaign website for the 81st ENG batch elections.",
    description:
      "A campaign website for the KATHÂ Coalition at the Gokongwei College of Engineering, De La Salle University, presenting each candidate's platforms, experience, and awards.",
    highlights: [
      "Candidate profiles with platforms, credentials, and recognition",
      "Custom domain on katha.info",
      "Responsive layout for students on mobile",
    ],
    screenshotDesktop: "/projects/katha-desktop.jpg",
    screenshotMobile: "/projects/katha-mobile.jpg",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We talk through your goals, users, and required features, then agree on a clear scope, timeline, and price.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "You review desktop and mobile mockups before development starts, so the layout and flow are right from the beginning.",
  },
  {
    step: "03",
    title: "Build and test",
    description:
      "Development with modern, maintainable tools, tested for speed, responsiveness, and search visibility.",
  },
  {
    step: "04",
    title: "Launch and support",
    description:
      "Deployment with your custom domain and SSL, plus optional ongoing maintenance after launch.",
  },
];

export const FAQS = [
  {
    question: "How long does a project take?",
    answer:
      "Most business websites launch within 1 to 3 weeks once content and design are approved. Web applications and online stores usually take 3 to 8 weeks, with preview links shared throughout so you can follow progress.",
  },
  {
    question: "Can you handle hosting, domain, and email?",
    answer:
      "Yes. I can set up hosting, domain and SSL configuration, and business email through Google Workspace or Microsoft 365, and maintain them after launch.",
  },
  {
    question: "Do I own the code and the website?",
    answer:
      "Yes. When the project is complete you receive the source code, design files, and access to all accounts.",
  },
  {
    question: "Can you improve or redesign my existing website?",
    answer:
      "Yes. I can modernize an older site, fix slow pages or broken features, and add new functionality to an existing system.",
  },
];
