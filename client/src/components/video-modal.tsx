import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Show } from "@shared/schema";

interface VideoModalProps {
  show: Show | null;
  onClose: () => void;
}

// Convert YouTube URL to embeddable format
function getYouTubeEmbedUrl(url: string): string {
  // Handle different YouTube URL formats
  const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(regex);
  
  if (match && match[1]) {
    const videoId = match[1];
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  }
  
  // If it's not a YouTube URL, return the original URL (for other video sources)
  return url;
}

// Format show info with bold labels before colons
function formatShowInfo(showInfo: string): JSX.Element[] {
  const lines = showInfo.split('\n');
  
  return lines.map((line, index) => {
    // First line is the show name - keep it regular
    if (index === 0) {
      return (
        <div key={index} className="font-semibold text-charcoal">
          {line}
        </div>
      );
    }
    
    // For other lines, bold text before colon
    const colonIndex = line.indexOf(':');
    if (colonIndex > -1) {
      const beforeColon = line.substring(0, colonIndex);
      const afterColon = line.substring(colonIndex);
      
      return (
        <div key={index}>
          <span className="font-bold">{beforeColon}</span>
          <span>{afterColon}</span>
        </div>
      );
    }
    
    // If no colon, return line as is
    return (
      <div key={index}>
        {line}
      </div>
    );
  });
}

export default function VideoModal({ show, onClose }: VideoModalProps) {
  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (show) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [show, onClose]);

  if (!show) return null;

  const embedUrl = getYouTubeEmbedUrl(show.videoLink);
  const isYouTubeVideo = show.videoLink.includes('youtube.com') || show.videoLink.includes('youtu.be');

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ type: "spring", damping: 15, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gray-100">
            <h2 className="text-2xl font-bold text-charcoal whitespace-pre-line">
              {show.hoverText}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              data-testid="close-modal-button"
            >
              <X size={24} className="text-gray-600" />
            </button>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
            {/* Video Section */}
            <div className="lg:col-span-2">
              <div className="aspect-video bg-black rounded-lg overflow-hidden">
                {isYouTubeVideo ? (
                  <iframe
                    src={embedUrl}
                    title={`${show.hoverText} - Video`}
                    className="w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center text-white">
                      <p className="text-lg mb-4">External Video Link</p>
                      <a 
                        href={show.videoLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-media-red text-white rounded-lg hover:bg-red-700 transition-colors inline-block"
                      >
                        Watch Video
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Show Info Section */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-charcoal mb-4">Show Details</h3>
                <div className="text-sm text-gray-700 leading-relaxed space-y-1">
                  {formatShowInfo(show.showInfo)}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}