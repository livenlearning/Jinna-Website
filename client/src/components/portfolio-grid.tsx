import { useState } from "react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Show } from "@shared/schema";
import VideoModal from "./video-modal";

// Import all show images with new square assets
import bachelor29Img from "@assets/Bachelor_1757085138162.png";
import bachelorette21Img from "@assets/Bachelorette_1757085138159.png";
import bip9Img from "@assets/BIP SEASON 7_1755202339799.png"; // No new image provided yet
import listenToYourHeartImg from "@assets/Listen To Your Heart_1757085138162.png";
import myMomYourDadImg from "@assets/MyMomYourDad_1757085138162.png";
import kingsOfBbqAltImg from "@assets/kings of bbq_ALT_1755202461088.jpg"; // No new image provided yet
import instantDreamHomeImg from "@assets/Instant Dream Home_1757085138161.png";
import candifiedImg from "@assets/Candified_1757085138162.png";
import jayLenoGarageImg from "@assets/Jay Leno_s Garage_1757085138160.png";
import swampPeopleImg from "@assets/Swamp People_1757085138161.png";
import swampMysteriesImg from "@assets/Swamp Mysteries_1757085138160.png";
import serpentInvasionImg from "@assets/Serpent Invasion_1757085138159.png";
import axMenImg from "@assets/Ax Men_1757085138162.png";
import bigFishTexasImg from "@assets/Big Fish Texas_1757085138159.png";
import theBooniesImg from "@assets/the boonies_1755202533308.jpg"; // No new image provided yet
import billionDollarWreckImg from "@assets/billion dollar wreck_1755202533309.jpg"; // No new image provided yet
import sonsOfWinterImg from "@assets/Sons of Winter_1757085138161.png";
import appalachianOutlawsImg from "@assets/appalachian outlaws_1755202533308.jpg"; // No new image provided yet
import mississippiMenImg from "@assets/Mississippi Men_1757085138162.png";
import beringSeaGoldImg from "@assets/Bering Sea Gold_1757085138161.png";
import theLittleCoupleImg from "@assets/The Little Couple_1757085138160.png";
import ghostHuntersImg from "@assets/Ghost Hunters_1757085138160.png";
import americanGreedImg from "@assets/American Greed_1757085138160.png";
import chicagoTonightImg from "@assets/Chicago Tonight_1757085138162.png";
import clashRoyaleLeagueImg from "@assets/Clash Royale League_1757085138161.png";

// Map thumbnail names to imported images
const imageMap: Record<string, string> = {
  "Bachelor 29": bachelor29Img,
  "Bachelorette 21": bachelorette21Img,
  "bip9": bip9Img,
  "Listen to your heart": listenToYourHeartImg,
  "My mom your dad": myMomYourDadImg,
  "Kings of bbq_ALT": kingsOfBbqAltImg,
  "Instant dream home": instantDreamHomeImg,
  "candified": candifiedImg,
  "Jay leno's garage": jayLenoGarageImg,
  "Swamp people": swampPeopleImg,
  "Swamp mysteries": swampMysteriesImg,
  "Serpent invasion": serpentInvasionImg,
  "Ax men": axMenImg,
  "Big fish texas": bigFishTexasImg,
  "The boonies": theBooniesImg,
  "Billion dollar wreck": billionDollarWreckImg,
  "Sons of winter": sonsOfWinterImg,
  "Appalachian Outlaws": appalachianOutlawsImg,
  "Mississippi Men": mississippiMenImg,
  "Bering Sea Gold": beringSeaGoldImg,
  "The Little Couple": theLittleCoupleImg,
  "Ghost hunters": ghostHuntersImg,
  "My Strange Addiction": americanGreedImg, // Updated to use American Greed image
  "Chicago tonight": chicagoTonightImg,
  "clash-royale-league": clashRoyaleLeagueImg,
};

// Custom image positioning for specific shows (cleared since new images are square and should be centered)
const imagePositioning: Record<string, string> = {};

interface PortfolioItemProps {
  show: Show;
  index: number;
  onShowClick: (show: Show) => void;
}

function PortfolioItem({ show, index, onShowClick }: PortfolioItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    onShowClick(show);
  };

  // Get image from imageMap using thumbnail name
  const imageUrl = imageMap[show.thumbnail] || swampPeopleImg; // fallback image
  
  // Get custom positioning if it exists
  const customPosition = imagePositioning[show.thumbnail];
  const imageStyle = customPosition ? { objectPosition: customPosition } : {};

  return (
    <motion.div
      className="relative aspect-square cursor-pointer overflow-hidden bg-gray-100 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.02 }}
      data-testid={`show-tile-${show.id}`}
    >
      <img
        src={imageUrl}
        alt={show.thumbnail}
        className="w-full h-full object-cover"
        style={imageStyle}
      />
      
      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 bg-black/70 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="text-center text-white px-4">
          <div className="text-lg font-medium whitespace-pre-line">
            {show.hoverText}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PortfolioGrid() {
  const [selectedShow, setSelectedShow] = useState<Show | null>(null);

  const { data: shows = [], isLoading, error } = useQuery<Show[]>({
    queryKey: ['/api/shows'],
  });

  const handleShowClick = (show: Show) => {
    setSelectedShow(show);
  };

  const handleCloseModal = () => {
    setSelectedShow(null);
  };

  if (isLoading) {
    return (
      <div className="py-24 min-h-screen" style={{ backgroundColor: '#29304A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">
              <h2 className="text-4xl font-bold text-white mb-4">My Portfolio</h2>
              <div className="w-20 h-1 bg-media-red rounded mx-auto mb-12"></div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {[...Array(25)].map((_, i) => (
                  <div key={i} className="aspect-square bg-gray-200 rounded-lg animate-pulse"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-24 min-h-screen" style={{ backgroundColor: '#29304A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white mb-4">My Portfolio</h2>
            <div className="w-20 h-1 bg-media-red rounded mx-auto mb-12"></div>
            <p className="text-red-600">Error loading portfolio. Please try again later.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="py-24 min-h-screen" style={{ backgroundColor: '#29304A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">My Portfolio</h2>
            <div className="w-20 h-1 bg-media-red rounded mx-auto"></div>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {shows.map((show, index) => (
              <PortfolioItem 
                key={show.id} 
                show={show} 
                index={index} 
                onShowClick={handleShowClick}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      <VideoModal show={selectedShow} onClose={handleCloseModal} />
    </>
  );
}