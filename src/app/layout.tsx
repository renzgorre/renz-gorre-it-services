import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site-config";

const mona = Mona_Sans({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-mona",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_CONFIG.searchTitle,
  description: SITE_CONFIG.searchDescription,
  metadataBase: new URL(SITE_CONFIG.url),
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_CONFIG.tagline,
    description: SITE_CONFIG.searchDescription,
    siteName: SITE_CONFIG.companyName,
    type: "website",
    locale: "en_PH",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-PH" className={mona.variable}>
      <body className="bg-page text-fg antialiased">{children}</body>
    </html>
  );
}
