import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface PortfolioSectionProps {
  onShowSelect?: (show: any) => void;
}

interface Category {
  id: string;
  title: string;
  images: string[];
}

const categories: Category[] = [
  {
    id: "reality-dating",
    title: "Reality Dating & Relationship",
    images: [
      "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1494790108755-2616c4f0ac57?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
    ]
  },
  {
    id: "competition-lifestyle",
    title: "Competition, Lifestyle & Makeover",
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
    ]
  },
  {
    id: "documentary-series",
    title: "Character-Driven Documentary & Docu-Series",
    images: [
      "https://images.unsplash.com/photo-1478720568477-b311d1dcb92f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
    ]
  },
  {
    id: "true-crime",
    title: "True Crime, Investigative & Specialty Projects",
    images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1553729459-efe14ef6055d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1520637836862-4d197d17c98a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1553921355-6acf6fa3c4ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1591845919361-6c8c47c6b1b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1560472355-536de3962603?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1486312338219-ce68e2c6b981?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600",
      "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=600"
    ]
  }
];

export default function PortfolioSection({ onShowSelect }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [scrollPosition, setScrollPosition] = useState<{[key: string]: number}>({});

  const handleCategoryClick = (categoryId: string) => {
    if (activeCategory === categoryId) {
      setActiveCategory(null);
    } else {
      setActiveCategory(categoryId);
    }
  };

  const handleScroll = (categoryId: string, direction: 'left' | 'right') => {
    const category = categories.find(c => c.id === categoryId);
    if (!category) return;
    
    const currentScroll = scrollPosition[categoryId] || 0;
    const imageWidth = 300; // Width of each image + gap
    const totalWidth = category.images.length * imageWidth;
    
    let newScroll;
    if (direction === 'right') {
      newScroll = currentScroll + imageWidth;
      // Reset to beginning when reaching the end for infinite scroll
      if (newScroll >= totalWidth) {
        newScroll = 0;
      }
    } else {
      newScroll = currentScroll - imageWidth;
      // Go to end when scrolling past the beginning for infinite scroll
      if (newScroll < 0) {
        newScroll = totalWidth - imageWidth;
      }
    }
    
    setScrollPosition(prev => ({
      ...prev,
      [categoryId]: newScroll
    }));
  };

  return (
    <section className="py-16 bg-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-charcoal mb-4">Portfolio</h3>
          <p className="text-lg text-medium-gray">A showcase of shows and productions I've contributed to</p>
        </motion.div>
        
        <div className="space-y-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              className="relative rounded-lg overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              data-testid={`category-row-${category.id}`}
            >
              {/* Category Header */}
              <div 
                className="relative h-64 cursor-pointer group"
                onClick={() => handleCategoryClick(category.id)}
              >
                {/* Background images */}
                <div className="absolute inset-0 grid grid-cols-10 gap-0">
                  {category.images.slice(0, 10).map((image, imageIndex) => (
                    <div key={imageIndex} className="relative overflow-hidden">
                      <img
                        src={image}
                        alt={`${category.title} ${imageIndex + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                
                {/* Semi-transparent overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-60 group-hover:bg-opacity-50 transition-all duration-300" />
                
                {/* Category title */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <h4 className="text-white text-2xl md:text-3xl font-bold text-center px-4">
                    {category.title}
                  </h4>
                </div>
              </div>

              {/* Expandable Carousel */}
              <AnimatePresence>
                {activeCategory === category.id && (
                  <motion.div
                    className="bg-white border-t border-gray-200"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative py-6 px-4">
                      {/* Navigation buttons */}
                      <button
                        onClick={() => handleScroll(category.id, 'left')}
                        className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-all"
                        data-testid="scroll-left"
                      >
                        <ChevronLeft size={24} />
                      </button>
                      
                      <button
                        onClick={() => handleScroll(category.id, 'right')}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition-all"
                        data-testid="scroll-right"
                      >
                        <ChevronRight size={24} />
                      </button>

                      {/* Scrollable image container */}
                      <div className="overflow-hidden px-12">
                        <motion.div
                          className="flex space-x-4"
                          animate={{ 
                            transform: `translateX(-${scrollPosition[category.id] || 0}px)`
                          }}
                          transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        >
                          {/* Create triple set for smooth infinite scrolling */}
                          {[...category.images, ...category.images, ...category.images].map((image, imageIndex) => (
                            <div
                              key={`${category.id}-${imageIndex}`}
                              className="flex-shrink-0 w-72 h-80 rounded-lg overflow-hidden shadow-lg"
                            >
                              <img
                                src={image}
                                alt={`${category.title} ${(imageIndex % category.images.length) + 1}`}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          ))}
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>


    </section>
  );
}
