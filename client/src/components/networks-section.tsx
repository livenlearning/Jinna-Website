import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { type Network } from "@shared/schema";

export default function NetworksSection() {
  const { data: networks, isLoading } = useQuery<Network[]>({
    queryKey: ["/api/networks"],
  });

  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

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

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;

    element.addEventListener('mouseleave', handleMouseLeave);
    return () => element.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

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
              <div key={i} className="flex-shrink-0 w-32 h-20 bg-gray-200 rounded-lg animate-pulse" />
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
            {networks.map((network, index) => (
              <motion.div
                key={network.id}
                className="flex-shrink-0 w-32 h-20 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                data-testid={`network-${network.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <img 
                  src={network.logoUrl} 
                  alt={`${network.name} Logo`} 
                  className="max-w-full max-h-full object-contain"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
