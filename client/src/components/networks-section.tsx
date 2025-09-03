import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Mail, Linkedin } from "lucide-react";
import { type Network } from "@shared/schema";

export default function NetworksSection() {
  const { data: networks, isLoading } = useQuery<Network[]>({
    queryKey: ["/api/networks"],
  });

  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (scrollRef.current?.offsetLeft || 0));
    setScrollLeft(scrollRef.current?.scrollLeft || 0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - (scrollRef.current.offsetLeft || 0);
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // Infinite scroll logic
  useEffect(() => {
    const element = scrollRef.current;
    if (!element || !networks) return;

    const handleScroll = () => {
      if (isDragging || isScrolling) return;
      
      const scrollWidth = element.scrollWidth;
      const clientWidth = element.clientWidth;
      const scrollLeft = element.scrollLeft;
      
      // Each logo is ~160px (128px + 32px margin), so halfway point is scrollWidth / 4
      const halfwayPoint = scrollWidth / 4;
      
      if (scrollLeft >= halfwayPoint * 2 - clientWidth) {
        // Near end, reset to beginning
        setIsScrolling(true);
        element.scrollTo({ left: halfwayPoint, behavior: 'auto' });
        setTimeout(() => setIsScrolling(false), 50);
      } else if (scrollLeft <= 0) {
        // At beginning, jump to middle
        setIsScrolling(true);
        element.scrollTo({ left: halfwayPoint, behavior: 'auto' });
        setTimeout(() => setIsScrolling(false), 50);
      }
    };

    element.addEventListener('scroll', handleScroll);
    element.addEventListener('mouseleave', handleMouseLeave);
    
    // Start at middle position for seamless infinite scroll
    const halfwayPoint = element.scrollWidth / 4;
    element.scrollTo({ left: halfwayPoint, behavior: 'auto' });
    
    return () => {
      element.removeEventListener('scroll', handleScroll);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [networks, isDragging, isScrolling]);

  if (isLoading) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="h-8 bg-gray-200 rounded animate-pulse w-64 mx-auto mb-4" />
            <div className="h-6 bg-gray-200 rounded animate-pulse w-96 mx-auto" />
          </div>
          <div className="flex overflow-x-auto space-x-8 pb-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex-shrink-0 w-32 h-20 bg-white rounded-lg animate-pulse shadow-sm" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!networks || networks.length === 0) {
    return (
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-lg text-medium-gray">Network information is currently unavailable.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-charcoal mb-4">I've Worked With</h3>
          <p className="text-lg text-medium-gray">Trusted by leading networks and media organizations</p>
        </motion.div>
        
        <div className="relative">
          <div 
            ref={scrollRef}
            className="flex overflow-x-auto space-x-8 pb-4 scrollbar-hide cursor-grab select-none"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            data-testid="networks-scroll"
          >
            {/* Render networks 3 times for seamless infinite scroll */}
            {[...networks, ...networks, ...networks].map((network, index) => {
              const originalIndex = index % networks.length;
              return (
                <motion.div
                  key={`${network.id}-${Math.floor(index / networks.length)}`}
                  className="flex-shrink-0 w-32 h-20 bg-white rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: originalIndex * 0.1 }}
                  data-testid={`network-${network.name.toLowerCase().replace(/\s+/g, '-')}-${Math.floor(index / networks.length)}`}
                >
                  <img 
                    src={network.logoUrl} 
                    alt={`${network.name} Logo`} 
                    className="max-w-full max-h-full object-contain"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Contact Section */}
      <div className="py-16 bg-gradient-to-br from-off-white to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-charcoal mb-4">
              Get in Touch
            </h2>
            <div className="w-20 h-1 bg-media-red rounded mx-auto mb-12"></div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 max-w-md mx-auto">
              {/* LinkedIn */}
              <motion.a
                href="https://www.linkedin.com/in/jinnamoyer/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-charcoal hover:text-media-red transition-colors group"
                data-testid="linkedin-link"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="p-3 rounded-full bg-white shadow-md group-hover:shadow-lg transition-shadow">
                  <Linkedin size={24} />
                </div>
                <span className="text-lg font-medium">LinkedIn</span>
              </motion.a>
              
              {/* Email */}
              <motion.a
                href="mailto:jinna.moyer@gmail.com"
                className="flex items-center gap-3 text-charcoal hover:text-media-red transition-colors group"
                data-testid="email-link"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="p-3 rounded-full bg-white shadow-md group-hover:shadow-lg transition-shadow">
                  <Mail size={24} />
                </div>
                <span className="text-lg font-medium">jinna.moyer@gmail.com</span>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
