import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { type Show } from "@shared/schema";

interface PortfolioSectionProps {
  onShowSelect: (show: Show) => void;
}

export default function PortfolioSection({ onShowSelect }: PortfolioSectionProps) {
  const { data: shows, isLoading } = useQuery<Show[]>({
    queryKey: ["/api/shows"],
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="h-8 bg-gray-200 rounded animate-pulse w-48 mx-auto mb-4" />
            <div className="h-6 bg-gray-200 rounded animate-pulse w-96 mx-auto" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-gray-200 rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!shows || shows.length === 0) {
    return (
      <section className="py-16 bg-off-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-lg text-medium-gray">Portfolio information is currently unavailable.</p>
          </div>
        </div>
      </section>
    );
  }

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
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {shows.map((show, index) => (
            <motion.div
              key={show.id}
              className="relative group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              onClick={() => onShowSelect(show)}
              data-testid={`portfolio-item-${show.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="aspect-[3/4] bg-gray-200 rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={show.coverUrl} 
                  alt={show.title} 
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <motion.div 
                  className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-75 flex items-center justify-center transition-all duration-300"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <div className="text-white text-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 p-4">
                    <h4 className="text-lg font-semibold mb-2">{show.title}</h4>
                    <p className="text-sm">{show.role}</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
