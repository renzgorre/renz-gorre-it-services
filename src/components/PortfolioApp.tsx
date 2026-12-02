"use client";

import { useState } from "react";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Services } from "./Services";
import { PortfolioShowcase } from "./PortfolioShowcase";
import { AboutAndProcess } from "./AboutAndProcess";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";

export function PortfolioApp() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Services onSelectService={setSelectedService} />
        <PortfolioShowcase />
        <AboutAndProcess />
        <ContactSection preselectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}
