import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import { Track } from "@/components/Track";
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
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: SITE_CONFIG.tagline,
    description: SITE_CONFIG.searchDescription,
    siteName: SITE_CONFIG.companyName,
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.tagline} — ${SITE_CONFIG.companyName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.tagline,
    description: SITE_CONFIG.searchDescription,
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={mona.variable}>
      <body className="bg-page text-fg antialiased">
        {children}
        <Track />
      </body>
    </html>
  );
}
