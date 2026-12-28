"use client";

import { useState } from "react";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Services } from "./Services";
import { FeaturedWork, PortfolioShowcase } from "./PortfolioShowcase";
import { AboutAndProcess } from "./AboutAndProcess";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { ParticleField } from "./ParticleField";

export function PortfolioApp() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  return (
    <div className="relative isolate min-h-screen">
      <ParticleField />
      <Navbar />
      <main>
        <Hero />
        <FeaturedWork />
        <Services onSelectService={setSelectedService} />
        <PortfolioShowcase />
        <AboutAndProcess />
        <ContactSection preselectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}
