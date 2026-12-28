import type { Metadata } from "next";
import Link from "next/link";
import { ChatLinks } from "@/components/ChatLinks";
import { Footer } from "@/components/Footer";
import { BrandLogo } from "@/components/Navbar";
import { QuickForm } from "@/components/QuickForm";
import { ResortBooking } from "@/components/ResortBooking";
import { outlineButton, primaryButton, SectionHeader, textLink } from "@/components/ui";
import { getPreviewBySlug } from "@/data/previews";
import { PRODUCTIZED_PACKAGES } from "@/data/pricing";
import { SITE_CONFIG } from "@/data/site-config";

const title = "Resort Booking Websites in Laguna | Renz Gorre IT Services";
const description =
  "Websites for private and hot spring resorts in Pansol, Calamba and the rest of Laguna. Guests see free dates and full prices, then book online.";
const url = `${SITE_CONFIG.url}/resort-websites`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title: "Let guests check dates and book without messaging you.",
    description,
    url,
    siteName: SITE_CONFIG.companyName,
    type: "website",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
};

const price = (id: string) => PRODUCTIZED_PACKAGES.find((p) => p.id === id)!;
const website = price("business-website-launch");
const system = price("booking-or-custom-system");

const OPTIONS = [
  {
    name: "Resort website",
    price: website.priceAnchor.PHP,
    time: "2 to 3 weeks",
    text: "Your photos, prices, amenities, house rules and map in one link you can send to anyone. Guests ask for a date with a short form that goes to you.",
    className: "card-white",
  },
  {
    name: "Website with online booking",
    price: system.priceAnchor.PHP,
    time: "4 to 8 weeks",
    text: "Everything in the resort website, plus the live calendar above. A date closes once it is booked, and prices add up by themselves. Paying the down payment online can be added.",
    className: "card-accent",
  },
];

const QUESTIONS = [
  {
    question: "I already have a Facebook page. Why do I need this?",
    answer:
      "Keep it. It is a good place to be found. The website answers the questions that come after: is my date free, how much for 25 people, what is included. Put the link in your page and in your replies.",
  },
  {
    question: "Can I still take bookings by phone and Messenger?",
    answer: "Yes. You mark those dates as taken in the same calendar, so nobody can book them online.",
  },
  {
    question: "Who owns the website?",
    answer: "You do, including the web address and the guest records. You can take them to someone else at any time.",
  },
];

export default function ResortWebsitesPage() {
  const sample = getPreviewBySlug("hot-spring-resort");
  if (sample?.industry !== "resort") throw new Error("The sample resort is missing from src/data/previews.");

  return (
    <div className="min-h-screen">
      <header className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-6">
        <BrandLogo compactOnMobile />
        <a
          href="#contact"
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium whitespace-nowrap text-on-accent transition-colors hover:bg-accent-light"
        >
          Get a quote
        </a>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-6 pt-10 pb-14 sm:pt-16">
          <h1 className="max-w-[17ch] text-[2.65rem] leading-[1.03] font-extrabold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.5rem]">
            Guests book your resort without messaging first.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg/85">
            We build booking websites for private resorts in Laguna. Guests see which dates are free and what it costs
            for their group, at any hour, while you rest.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className={primaryButton}>
              Get a quote
            </a>
            <Link href="/preview/hot-spring-resort" className={outlineButton}>
              See a full sample site
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <h2 className="px-2 text-2xl font-bold tracking-[-0.02em] sm:px-0 sm:text-3xl">Try it: book a date</h2>
          <div className="mt-6">
            <ResortBooking config={sample} />
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 sm:pb-28">
          <div className="px-2 sm:px-0">
            <SectionHeader
              title="Two ways to start"
              description="You get the exact price in writing before any work begins."
            />
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {OPTIONS.map((option) => (
              <article key={option.name} className={`${option.className} rounded-2xl p-6 sm:p-9`}>
                <h3 className="text-2xl font-bold tracking-[-0.025em] sm:text-3xl">{option.name}</h3>
                <p className="mt-4 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">{option.price}</p>
                <p className="mt-1 font-medium">Ready in {option.time}</p>
                <p className="mt-5 text-lg leading-relaxed">{option.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-2xl px-2 text-lg leading-relaxed text-fg/85 sm:px-0">
            We built the same kind of booking for Celestique, an event at City of Dreams Manila: 250 seats, each held
            for five minutes while a guest decides, so no seat was given twice.{" "}
            <Link href="/#work-celestique" className={textLink}>
              See that project
            </Link>
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-6 pb-20 sm:pb-28">
          <SectionHeader title="Common questions" />
          <dl className="mt-10 divide-y divide-fg/20 border-y border-fg/20">
            {QUESTIONS.map((item) => (
              <div key={item.question} className="grid gap-x-10 gap-y-2 py-7 md:grid-cols-[2fr_3fr]">
                <dt className="text-xl leading-snug font-bold">{item.question}</dt>
                <dd className="max-w-xl text-lg leading-relaxed text-fg/85">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-6 pb-20 sm:pb-28">
          <div className="grid gap-10 lg:grid-cols-[5fr_7fr]">
            <div>
              <SectionHeader
                title="Ask about your resort"
                description="We are based in Calamba too. We reply within one business day."
              />
              <ChatLinks className="mt-8" />
            </div>
            <div className="card-white rounded-2xl p-6 sm:p-9">
              <QuickForm service="Resort website" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
