import type { Metadata } from "next";
import { BusinessDetails } from "@/components/BusinessDetails";
import { PortfolioApp } from "@/components/PortfolioApp";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  alternates: { canonical: SITE_CONFIG.url },
};

export default function HomePage() {
  return (
    <>
      <BusinessDetails />
      <PortfolioApp />
    </>
  );
}
