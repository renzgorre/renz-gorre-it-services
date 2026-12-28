import {
  PROJECTS,
  TESTIMONIALS,
  type ProjectItem,
  type StackSide,
  type TestimonialItem,
} from "./portfolio";

export { PROJECTS, TESTIMONIALS, type ProjectItem, type StackSide, type TestimonialItem };

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  deliverables: string[];
  turnaround: string;
}

export interface ExpectationItem {
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  /** The live address, with no slash at the end. */
  url: "https://renzgorre.com",
  companyName: "Renz Gorre Information Technology Services",
  shortName: "Renz Gorre",
  alternateNames: ["Renz Gorre IT Services", "Renz Gorre"],
  founder: "Renz Gorre",
  /**
   * TODO: Add a real founder headshot to /public/founder-headshot.jpg and set the path below
   * (e.g. "/founder-headshot.jpg") to render the photo instead of the R mark avatar slot.
   */
  founderAvatar: undefined as string | undefined,
  tagline: "Websites and online systems that bring customers in.",
  heroDescription:
    "When customers look for what you offer, your site should make it easy to trust you and take action. We design and build business websites, online stores, and custom booking or operations tools—plus domain, email, and ongoing support after launch.",
  /** The heading and text shown in search results and link previews. */
  searchTitle: "Websites & Booking Systems in Laguna, Philippines | Renz Gorre",
  searchDescription:
    "Business websites from ₱15,000, online stores, and booking systems. Based in Calamba, Laguna, working with clients across the Philippines and abroad.",
  location: "Calamba, Laguna, Philippines",
  address: { addressLocality: "Calamba", addressRegion: "Laguna", addressCountry: "PH" },
  /** Shown on the site. Cloudflare Email Routing forwards it to `inbox`. */
  email: "hello@renzgorre.com",
  /** Where website inquiries are delivered. Has to match `send_email` in wrangler.jsonc. */
  inbox: "the.renzgorre@gmail.com",
  phoneDisplay: "+63 917 700 3602",
  phoneHref: "tel:+639177003602",
  /**
   * Chat links, each shown only once it is filled in.
   * messenger: the page name in m.me/yourpage. whatsapp and viber: the number, digits only, such as "639177003602".
   */
  chat: { messenger: "", whatsapp: "", viber: "" },
  availability: "Monday to Saturday, 9:00 AM – 6:00 PM (UTC+8)",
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
      "A clear, credible website that shows customers what you offer, builds trust quickly, and makes it easy to inquire on any phone or computer.",
    deliverables: [
      "Easy to read and use on every screen size",
      "Set up for Google search and quick loading",
      "Your own web address, such as yourbusiness.com",
      "Easy to update when your details change",
    ],
    turnaround: "2 to 3 weeks",
  },
  {
    id: "web-applications",
    title: "Custom booking & internal web systems",
    shortTitle: "Custom booking / system",
    description:
      "Custom web applications for bookings, reservations, approvals, and daily operations that have outgrown spreadsheets or manual tracking.",
    deliverables: [
      "Live booking, scheduling, or approval workflows",
      "Role-based sign-in for customers, staff, and managers",
      "Records and status reports kept together in one place",
      "Built around your rules with room to grow",
    ],
    turnaround: "4 to 8 weeks",
  },
  {
    id: "ecommerce-solutions",
    title: "Online stores",
    shortTitle: "Online store",
    description:
      "Customers browse, order, and pay from their phones with local or international cards and wallets, while you track orders and stock in one place.",
    deliverables: [
      "A page for each product or package you sell",
      "Online card and wallet payments set up for you",
      "One place to manage orders and inventory",
      "Promo codes and automatic order emails",
    ],
    turnaround: "3 to 5 weeks",
  },
  {
    id: "it-infrastructure",
    title: "Business email and IT setup",
    shortTitle: "Email and IT setup",
    description:
      "We set up the essentials your team relies on: custom domain email, DNS and SSL protection, reliable hosting, and automated backups.",
    deliverables: [
      "Email through Google Workspace or Microsoft 365",
      "Protection for your website and yourbusiness.com domain",
      "Moving your existing site or tools online cleanly",
      "Simpler ways to organize daily IT tasks",
    ],
    turnaround: "2 to 7 days",
  },
  {
    id: "ui-ux-redesign",
    title: "Website redesigns",
    shortTitle: "Redesign",
    description:
      "For an older website that no longer matches the quality of your business. Review the new layout on phone and desktop before we build it.",
    deliverables: [
      "Previews for both phones and computers",
      "Clearer structure, copy flow, and calls to action",
      "Faster loading and mobile usability fixes",
      "Your content and search links moved cleanly from the old site",
    ],
    turnaround: "1 to 2 weeks",
  },
  {
    id: "maintenance-support",
    title: "Maintenance and support",
    shortTitle: "Maintenance",
    description:
      "Ongoing care after launch: uptime checks, backups, security updates, and content or feature changes whenever your business needs them.",
    deliverables: [
      "Checks that your site stays online and secure",
      "Regular updates and automatic backup copies",
      "Updates to pages, pricing, and features",
      "Direct access to us when you need help",
    ],
    turnaround: "Monthly",
  },
];

export const EXPECTATIONS: ExpectationItem[] = [
  {
    title: "Clear upfront pricing",
    description:
      "Written scope, deliverables, and fixed project pricing agreed before work starts—no surprise add-ons midway.",
  },
  {
    title: "Predictable launch timelines",
    description:
      "Typical launch in 2–3 weeks for business websites and 4–8 weeks for custom booking or operations systems.",
  },
  {
    title: "Direct communication from kickoff to launch",
    description:
      "Work directly with the builder designing and shipping your project, with live preview links at every milestone.",
  },
];

export const PROCESS_STEPS = [
  {
    title: "Discovery",
    description:
      "We review your goals and workflow, then put the exact scope, timeline, and fixed price in writing.",
  },
  {
    title: "Design",
    description:
      "You preview how the site or system looks and works on phone and desktop before full development starts.",
  },
  {
    title: "Build and test",
    description:
      "We build the pages or workflows, share live preview links, and test speed, mobile layout, and reliability.",
  },
  {
    title: "Launch and support",
    description:
      "We connect your domain and email, hand over full account ownership, and stay available for ongoing support.",
  },
];

export const FAQS = [
  {
    question: "How long does a project take?",
    answer:
      "Most business websites launch within 2 to 3 weeks once content and design direction are confirmed. Online stores take 3 to 5 weeks, and custom booking or operations systems take 4 to 8 weeks depending on how much they need to do. We share live preview links throughout so you can check progress anytime.",
  },
  {
    question: "Do you work with clients outside the Philippines?",
    answer:
      "Yes. Alongside local businesses, we work remotely with companies in Australia, Singapore, the US, the UK, and other markets—handling discovery, async updates, and milestone reviews over email and video calls.",
  },
  {
    question: "Can you set up our domain and business email too?",
    answer:
      "Yes. We can register or connect your domain (such as yourbusiness.com), set up hosting and SSL security, and configure Google Workspace or Microsoft 365 email for your team.",
  },
  {
    question: "Who owns the website or system after launch?",
    answer:
      "You do. Once the project is complete, you receive full ownership of the code, domain, database, and hosting accounts—with optional monthly support if you want us to keep managing technical updates.",
  },
];
