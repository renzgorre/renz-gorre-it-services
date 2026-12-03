import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site-config";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.companyName} | Web Development, Software & IT Solutions`,
  description: SITE_CONFIG.heroDescription,
  keywords: [
    "Renz Gorre Information Technology Services",
    "Web Development",
    "Custom Software",
    "IT Consulting",
    "E-Commerce Development",
    "Next.js Developer",
    "Website Portfolio",
  ],
  openGraph: {
    title: SITE_CONFIG.companyName,
    description: SITE_CONFIG.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={schibsted.variable}>
      <body className="bg-white text-black antialiased">{children}</body>
    </html>
  );
}
