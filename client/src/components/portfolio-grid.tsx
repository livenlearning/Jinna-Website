import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

// Import all show images
import myStrangeAddictionImg from "@assets/my strange addiction_1755202221931.jpg";
import ghostHuntersImg from "@assets/ghost hunters_1755202221931.jpg";
import chicagoTonightImg from "@assets/chicago tonight_1755202221932.jpg";
import americanGreedImg from "@assets/american greed_1755202221932.jpg";
import clashRoyaleLeagueImg from "@assets/clash-royale-league_1755202221932.png";
import bipSeason7Img from "@assets/BIP SEASON 7_1755202339799.png";
import bachelorette19Img from "@assets/bachelorette 19_1755202339800.png";
import bachelor29Img from "@assets/bachelor 29_1755202339800.png";
import bachelorette16ClaireImg from "@assets/bachelorette 16_Claire_1755202339800.png";
import listenToYourHeartImg from "@assets/listen to your heart_1755202339800.jpg";
import bachelor24Img from "@assets/bachelor 24_1755202339801.png";
import bachelor26Img from "@assets/bachelor 26_1755202339801.png";
import bachelorette21Img from "@assets/bachelorette 21_1755202339801.png";
import bipSeason8Img from "@assets/BIP SEASON 8_1755202339801.png";
import bachelorette20Img from "@assets/bachelorette 20_1755202339801.png";
import bachelorette17Img from "@assets/bachelorette 17_1755202339801.png";
import bachelor25Img from "@assets/bachelor 25_1755202339801.jpg";
import bachelor27Img from "@assets/bachelor 27_1755202339802.jpg";
import bachelorette16TayshiaImg from "@assets/Bachelorette 16_Tayshia_1755202339802.png";
import myMomYourDadImg from "@assets/my mom your dad_1755202339802.jpg";
import instantDreamHomeImg from "@assets/instant dream home_1755202461087.jpg";
import streetOutlawsImg from "@assets/street outlaws_1755202461088.jpg";
import candifiedImg from "@assets/candified_1755202461088.jpg";
import kingsOfBbqAltImg from "@assets/kings of bbq_ALT_1755202461088.jpg";
import kingsOfBbqImg from "@assets/kings of bbq_1755202461088.jpg";
import jayLenoGarageImg from "@assets/jay leno_s garage_1755202461089.webp";
import theLittleCoupleImg from "@assets/the little couple_1755202533307.jpg";
import axMenImg from "@assets/ax men_1755202533308.jpg";
import beringSeaGoldImg from "@assets/bering sea gold_1755202533308.jpg";
import appalachianOutlawsImg from "@assets/appalachian outlaws_1755202533308.jpg";
import theBooniesImg from "@assets/the boonies_1755202533308.jpg";
import bigFishTexasImg from "@assets/big fish texas_1755202533308.jpg";
import sonsOfWinterImg from "@assets/sons of winter_1755202533308.jpg";
import mississippiMenImg from "@assets/mississippi men_1755202533309.jpg";
import billionDollarWreckImg from "@assets/billion dollar wreck_1755202533309.jpg";
import swampPeopleImg from "@assets/swamp people_1755202533309.jpg";
import serpentInvasionImg from "@assets/serpent invasion_1755202533309.jpg";

interface Show {
  id: string;
  title: string;
  role: string;
  image: string;
}

// Shuffled array of all shows
const allShows: Show[] = [
  { id: "my-strange-addiction", title: "Show Title", role: "Producer", image: myStrangeAddictionImg },
  { id: "ghost-hunters", title: "Show Title", role: "Producer", image: ghostHuntersImg },
  { id: "chicago-tonight", title: "Show Title", role: "Producer", image: chicagoTonightImg },
  { id: "american-greed", title: "Show Title", role: "Producer", image: americanGreedImg },
  { id: "clash-royale-league", title: "Show Title", role: "Producer", image: clashRoyaleLeagueImg },
  { id: "bip-season-7", title: "Show Title", role: "Producer", image: bipSeason7Img },
  { id: "bachelorette-19", title: "Show Title", role: "Producer", image: bachelorette19Img },
  { id: "bachelor-29", title: "Show Title", role: "Producer", image: bachelor29Img },
  { id: "bachelorette-16-claire", title: "Show Title", role: "Producer", image: bachelorette16ClaireImg },
  { id: "listen-to-your-heart", title: "Show Title", role: "Producer", image: listenToYourHeartImg },
  { id: "bachelor-24", title: "Show Title", role: "Producer", image: bachelor24Img },
  { id: "bachelor-26", title: "Show Title", role: "Producer", image: bachelor26Img },
  { id: "bachelorette-21", title: "Show Title", role: "Producer", image: bachelorette21Img },
  { id: "bip-season-8", title: "Show Title", role: "Producer", image: bipSeason8Img },
  { id: "bachelorette-20", title: "Show Title", role: "Producer", image: bachelorette20Img },
  { id: "bachelorette-17", title: "Show Title", role: "Producer", image: bachelorette17Img },
  { id: "bachelor-25", title: "Show Title", role: "Producer", image: bachelor25Img },
  { id: "bachelor-27", title: "Show Title", role: "Producer", image: bachelor27Img },
  { id: "bachelorette-16-tayshia", title: "Show Title", role: "Producer", image: bachelorette16TayshiaImg },
  { id: "my-mom-your-dad", title: "Show Title", role: "Producer", image: myMomYourDadImg },
  { id: "instant-dream-home", title: "Show Title", role: "Producer", image: instantDreamHomeImg },
  { id: "street-outlaws", title: "Show Title", role: "Producer", image: streetOutlawsImg },
  { id: "candified", title: "Show Title", role: "Producer", image: candifiedImg },
  { id: "kings-of-bbq-alt", title: "Show Title", role: "Producer", image: kingsOfBbqAltImg },
  { id: "kings-of-bbq", title: "Show Title", role: "Producer", image: kingsOfBbqImg },
  { id: "jay-leno-garage", title: "Show Title", role: "Producer", image: jayLenoGarageImg },
  { id: "the-little-couple", title: "Show Title", role: "Producer", image: theLittleCoupleImg },
  { id: "ax-men", title: "Show Title", role: "Producer", image: axMenImg },
  { id: "bering-sea-gold", title: "Show Title", role: "Producer", image: beringSeaGoldImg },
  { id: "appalachian-outlaws", title: "Show Title", role: "Producer", image: appalachianOutlawsImg },
  { id: "the-boonies", title: "Show Title", role: "Producer", image: theBooniesImg },
  { id: "big-fish-texas", title: "Show Title", role: "Producer", image: bigFishTexasImg },
  { id: "sons-of-winter", title: "Show Title", role: "Producer", image: sonsOfWinterImg },
  { id: "mississippi-men", title: "Show Title", role: "Producer", image: mississippiMenImg },
  { id: "billion-dollar-wreck", title: "Show Title", role: "Producer", image: billionDollarWreckImg },
  { id: "swamp-people", title: "Show Title", role: "Producer", image: swampPeopleImg },
  { id: "serpent-invasion", title: "Show Title", role: "Producer", image: serpentInvasionImg }
];

interface PortfolioItemProps {
  show: Show;
  index: number;
}

function PortfolioItem({ show, index }: PortfolioItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [, setLocation] = useLocation();

  const handleClick = () => {
    setLocation(`/show/${show.id}`);
  };

  return (
    <motion.div
      className="relative aspect-square cursor-pointer overflow-hidden bg-gray-100"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      data-testid={`show-${show.id}`}
    >
      <img
        src={show.image}
        alt={show.title}
        className="w-full h-full object-cover"
      />
      
      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 bg-black/60 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <div className="text-center text-white px-4">
          <h3 className="text-lg font-bold mb-1">{show.title}</h3>
          <p className="text-sm text-gray-200">{show.role}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PortfolioGrid() {
  return (
    <div className="py-24 bg-off-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-charcoal mb-4">My Portfolio</h2>
          <div className="w-20 h-1 bg-media-red rounded mx-auto"></div>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {allShows.map((show, index) => (
            <PortfolioItem key={show.id} show={show} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}