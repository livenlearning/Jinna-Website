import { useState } from "react";
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import NetworksSection from "@/components/networks-section";
import PortfolioSection from "@/components/portfolio-section";
import PortfolioModal from "@/components/portfolio-modal";
import { motion, AnimatePresence } from "framer-motion";
import { type Show } from "@shared/schema";

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");
  const [selectedShow, setSelectedShow] = useState<Show | null>(null);

  const handleShowSelect = (show: Show) => {
    setSelectedShow(show);
  };

  const handleCloseModal = () => {
    setSelectedShow(null);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main>
        <AnimatePresence mode="wait">
          {activeTab === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <HeroSection />
              <NetworksSection />
              <PortfolioSection onShowSelect={handleShowSelect} />
            </motion.div>
          )}

          {activeTab === "reel" && (
            <motion.div
              key="reel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="py-24 bg-off-white min-h-screen flex items-center justify-center"
            >
              <div className="text-center">
                <h2 className="text-4xl font-bold text-charcoal mb-4">My Reel</h2>
                <p className="text-lg text-medium-gray">Content coming soon...</p>
              </div>
            </motion.div>
          )}

          {activeTab === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="py-24 bg-off-white min-h-screen flex items-center justify-center"
            >
              <div className="text-center">
                <h2 className="text-4xl font-bold text-charcoal mb-4">About Me</h2>
                <p className="text-lg text-medium-gray">Content coming soon...</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <PortfolioModal 
        show={selectedShow} 
        isOpen={!!selectedShow} 
        onClose={handleCloseModal} 
      />
    </div>
  );
}
