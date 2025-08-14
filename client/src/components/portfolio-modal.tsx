import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { type Show } from "@shared/schema";
import { useEffect } from "react";

interface PortfolioModalProps {
  show: Show | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function PortfolioModal({ show, isOpen, onClose }: PortfolioModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!show) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={handleBackdropClick}
          data-testid="portfolio-modal"
        >
          <motion.div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-charcoal hover:text-media-red transition-colors z-10 p-2"
                data-testid="close-modal"
              >
                <X size={24} />
              </button>
              
              <div className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <img
                      src={show.mainImage}
                      alt={`${show.title} production`}
                      className="w-full h-64 object-cover rounded-lg mb-4"
                      data-testid="modal-main-image"
                    />
                    
                    <div className="grid grid-cols-2 gap-4">
                      {show.galleryImages.map((image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt={`${show.title} gallery ${index + 1}`}
                          className="w-full h-24 object-cover rounded"
                          data-testid={`modal-gallery-${index}`}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-3xl font-bold text-charcoal mb-4" data-testid="modal-title">
                      {show.title}
                    </h3>
                    <p className="text-lg text-media-red font-semibold mb-4" data-testid="modal-role">
                      {show.role}
                    </p>
                    
                    <div className="space-y-4 text-medium-gray mb-6" data-testid="modal-description">
                      {show.description.split('\n\n').map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>
                    
                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-charcoal mb-3">Key Responsibilities:</h4>
                      <ul className="list-disc list-inside text-medium-gray space-y-1" data-testid="modal-responsibilities">
                        {show.responsibilities.map((responsibility, index) => (
                          <li key={index}>{responsibility}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {show.tags.map((tag, index) => (
                        <span
                          key={tag}
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            index === 0
                              ? "bg-media-red text-white"
                              : index === 1
                              ? "bg-charcoal text-white"
                              : index === 2
                              ? "bg-medium-gray text-white"
                              : "bg-gray-200 text-charcoal"
                          }`}
                          data-testid={`modal-tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
