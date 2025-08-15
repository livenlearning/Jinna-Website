import { useState } from "react";
import HeroSection from "@/components/hero-section";
import NetworksSection from "@/components/networks-section";
import PortfolioSection from "@/components/new-portfolio-section";
// import ContactSection from "@/components/contact-section";
import PortfolioModal from "@/components/portfolio-modal";
import { type Show } from "@shared/schema";

export default function Home() {
  const [selectedShow, setSelectedShow] = useState<Show | null>(null);

  const handleShowSelect = (show: Show) => {
    setSelectedShow(show);
  };

  const handleCloseModal = () => {
    setSelectedShow(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <main>
        <HeroSection />
        <PortfolioSection />
        <NetworksSection />
        {/* <ContactSection /> */}
      </main>

      <PortfolioModal 
        show={selectedShow} 
        isOpen={!!selectedShow} 
        onClose={handleCloseModal} 
      />
    </div>
  );
}
