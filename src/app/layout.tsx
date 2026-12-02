import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site-config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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
    <html lang="en" className={inter.variable}>
      <body className="bg-white text-neutral-950 antialiased">{children}</body>
    </html>
  );
}
