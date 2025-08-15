import { useRef } from "react";
import { motion } from "framer-motion";
import { Heart, Medal, Axe, Search, ChevronLeft, ChevronRight } from "lucide-react";

// True Crime images
import myStrangeAddictionImg from "@assets/my strange addiction_1755202221931.jpg";
import ghostHuntersImg from "@assets/ghost hunters_1755202221931.jpg";
import chicagoTonightImg from "@assets/chicago tonight_1755202221932.jpg";
import americanGreedImg from "@assets/american greed_1755202221932.jpg";
import clashRoyaleLeagueImg from "@assets/clash-royale-league_1755202221932.png";

// Reality Dating & Relationship images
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

// Competition, Lifestyle & Makeover images
import instantDreamHomeImg from "@assets/instant dream home_1755202461087.jpg";
import streetOutlawsImg from "@assets/street outlaws_1755202461088.jpg";
import candifiedImg from "@assets/candified_1755202461088.jpg";
import kingsOfBbqAltImg from "@assets/kings of bbq_ALT_1755202461088.jpg";
import kingsOfBbqImg from "@assets/kings of bbq_1755202461088.jpg";
import jayLenoGarageImg from "@assets/jay leno_s garage_1755202461089.webp";

// Character-Driven Documentary & Docu-Series images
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

interface Category {
  id: string;
  title: string;
  icon: any;
  bgColor: string;
  images: string[];
}

const categories: Category[] = [
  {
    id: "reality-dating",
    title: "Reality Dating & Relationship",
    icon: Heart,
    bgColor: "bg-pink-500",
    images: [
      bipSeason7Img,
      bachelorette19Img,
      bachelor29Img,
      bachelorette16ClaireImg,
      listenToYourHeartImg,
      bachelor24Img,
      bachelor26Img,
      bachelorette21Img,
      bipSeason8Img,
      bachelorette20Img,
      bachelorette17Img,
      bachelor25Img,
      bachelor27Img,
      bachelorette16TayshiaImg,
      myMomYourDadImg
    ]
  },
  {
    id: "competition-lifestyle",
    title: "Competition, Lifestyle & Makeover",
    icon: Medal,
    bgColor: "bg-yellow-500",
    images: [
      instantDreamHomeImg,
      streetOutlawsImg,
      candifiedImg,
      kingsOfBbqAltImg,
      kingsOfBbqImg,
      jayLenoGarageImg
    ]
  },
  {
    id: "documentary-series",
    title: "Character-Driven Documentary & Docu-Series",
    icon: Axe,
    bgColor: "bg-green-600",
    images: [
      theLittleCoupleImg,
      axMenImg,
      beringSeaGoldImg,
      appalachianOutlawsImg,
      theBooniesImg,
      bigFishTexasImg,
      sonsOfWinterImg,
      mississippiMenImg,
      billionDollarWreckImg,
      swampPeopleImg,
      serpentInvasionImg
    ]
  },
  {
    id: "true-crime",
    title: "True Crime, Investigative & Specialty Projects",
    icon: Search,
    bgColor: "bg-blue-600",
    images: [
      myStrangeAddictionImg,
      ghostHuntersImg,
      chicagoTonightImg,
      americanGreedImg,
      clashRoyaleLeagueImg
    ]
  }
];

interface PortfolioRowProps {
  category: Category;
}

function PortfolioRow({ category }: PortfolioRowProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const IconComponent = category.icon;

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320; // Width of image + gap
      const currentScroll = scrollContainerRef.current.scrollLeft;
      const targetScroll = direction === 'left' 
        ? currentScroll - scrollAmount 
        : currentScroll + scrollAmount;
      
      scrollContainerRef.current.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="w-full bg-white border-b border-gray-100 hover:bg-gray-100 transition-colors duration-200 group">
      <div className="flex">
        {/* Left side - Icon only */}
        <div className="w-24 flex-shrink-0 bg-gray-50 group-hover:bg-gray-200 flex items-center justify-center transition-colors duration-200">
          <div className="text-center p-4">
            <IconComponent size={32} className="mx-auto text-charcoal" />
          </div>
        </div>
        
        {/* Right side - Scrollable images */}
        <div className="flex-1 relative group-hover:bg-gray-100 transition-colors duration-200">
          <div 
            ref={scrollContainerRef}
            className="flex gap-4 p-6 overflow-x-auto scrollbar-hide cursor-pointer"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onClick={() => scroll('right')}
          >
            {category.images.map((image, index) => (
              <div key={index} className="flex-shrink-0">
                <img
                  src={image}
                  alt={`${category.title} show ${index + 1}`}
                  className="w-72 h-40 object-cover rounded-lg shadow-md"
                />
              </div>
            ))}
          </div>
          
          {/* Navigation arrows */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all z-10"
            data-testid={`scroll-left-${category.id}`}
          >
            <ChevronLeft size={20} className="text-charcoal" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all z-10"
            data-testid={`scroll-right-${category.id}`}
          >
            <ChevronRight size={20} className="text-charcoal" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PortfolioSection() {
  return (
    <section className="py-16 bg-white" data-testid="portfolio-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-charcoal mb-4">
            My Portfolio
          </h2>
          <div className="w-20 h-1 bg-media-red rounded mx-auto mb-8"></div>
          <p className="text-lg text-medium-gray max-w-2xl mx-auto">
            Explore my diverse work across different content categories, from reality shows to documentaries
          </p>
        </motion.div>
      </div>

      <div className="space-y-0">
        {categories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <PortfolioRow category={category} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}