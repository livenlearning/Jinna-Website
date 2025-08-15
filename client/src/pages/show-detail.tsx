import { useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function ShowDetail() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const showId = params.id;

  const handleBack = () => {
    setLocation("/?tab=portfolio");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header with back button */}
      <div className="bg-charcoal text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors"
            data-testid="back-button"
          >
            <ArrowLeft size={20} />
            Back to Portfolio
          </button>
        </div>
      </div>

      <main>
        {/* Video placeholder section */}
        <section className="w-full bg-gray-900">
          <div className="aspect-video bg-gray-800 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="w-24 h-24 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-gray-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <p className="text-lg font-medium">Video Promo Placeholder</p>
              <p className="text-sm text-gray-400">Full-width video will be placed here</p>
            </div>
          </div>
        </section>

        {/* Content section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Left side - Studio icons */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                <div>
                  <h3 className="text-2xl font-bold text-charcoal mb-6">Production Studio</h3>
                  <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <div className="w-32 h-16 bg-gray-300 rounded mb-4 mx-auto flex items-center justify-center">
                        <span className="text-sm font-medium">Studio Logo</span>
                      </div>
                      <p className="text-sm">Studio icon placeholder</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right side - Show details */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-4xl font-bold text-charcoal mb-4">Show Title</h1>
                  <div className="w-20 h-1 bg-media-red rounded mb-6"></div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-semibold text-charcoal mb-2">My Role</h4>
                    <p className="text-medium-gray">
                      Producer - Led production team and managed all aspects of show development, 
                      from pre-production planning through post-production delivery.
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-charcoal mb-2">Key Collaborators</h4>
                    <ul className="text-medium-gray space-y-1">
                      <li>• Executive Producer: [Name]</li>
                      <li>• Director: [Name]</li>
                      <li>• Show Runner: [Name]</li>
                      <li>• Network Executive: [Name]</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-charcoal mb-2">Project Overview</h4>
                    <p className="text-medium-gray">
                      This project involved comprehensive production management, 
                      coordinating with talent, crew, and network stakeholders to deliver 
                      compelling content that resonated with audiences. My responsibilities 
                      included budget management, scheduling, and ensuring creative vision 
                      alignment throughout the production process.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}