import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Mail, Linkedin } from "lucide-react";
import { type Profile } from "@shared/schema";
import profileHeadshot from "@assets/wife profile pic small_1757529626455.png";

export default function HeroSection() {
  const { data: profile, isLoading } = useQuery<Profile>({
    queryKey: ["/api/profile"],
  });

  if (isLoading) {
    return (
      <section style={{ backgroundColor: '#29304A' }}>
        {/* Sticky Hero Header */}
        <div className="sticky top-16 z-40 py-8" style={{ backgroundColor: '#29304A' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="h-12 bg-gray-200 rounded animate-pulse mb-2 mx-auto w-80" />
            <div className="h-6 bg-gray-200 rounded animate-pulse w-32 mx-auto" />
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Photo */}
            <div className="pt-16">
              <div className="w-full max-w-md mx-auto lg:mx-0 h-96 bg-gray-200 rounded-2xl animate-pulse" />
            </div>
            <div className="py-16 lg:py-16 space-y-6">
              <div className="space-y-4">
                <div className="h-4 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
                <div className="h-4 bg-gray-200 rounded animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!profile) {
    return (
      <section style={{ backgroundColor: '#29304A' }}>
        {/* Sticky Hero Header */}
        <div className="sticky top-16 z-40 py-8" style={{ backgroundColor: '#29304A' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-2">
              JINNA YUN MOYER
            </h1>
            <p className="text-3xl lg:text-4xl text-white">PRODUCER</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-24">
            <p className="text-lg text-white">Profile information is currently unavailable.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section style={{ backgroundColor: '#29304A' }}>
      {/* Sticky Hero Header */}
      <div className="sticky top-16 z-40 py-8" style={{ backgroundColor: '#29304A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-2"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            JINNA YUN MOYER
          </motion.h1>
          <motion.p 
            className="text-3xl lg:text-4xl text-white"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            PRODUCER
          </motion.p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Photo - no longer sticky */}
          <motion.div 
            className="pt-16"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <img 
              src={profileHeadshot}
              alt={`${profile.name} - Professional TV Producer`}
              className="w-full max-w-md mx-auto lg:mx-0 h-auto rounded-2xl shadow-2xl"
              data-testid="profile-image"
            />
          </motion.div>
          
          {/* Scrollable content */}
          <motion.div 
            className="py-16 lg:py-16 space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >            
            <div className="text-white leading-relaxed space-y-6" data-testid="profile-bio">
              {profile.bio.split('\n\n').map((section, index) => {
                const lines = section.split('\n');
                const isHeaderSection = lines[0] && lines[0].match(/^[A-Z\s&]+$/);
                
                // Check if this section should have a pink line after it
                const shouldHavePinkLine = section.includes("That's what I do.") || 
                                         section.includes('it was meant to all along.') || 
                                         section.includes('not the people making it.');
                
                if (isHeaderSection) {
                  return (
                    <div key={index} className="space-y-1.5">
                      <h3 className="text-lg font-bold text-white tracking-wide">
                        {lines[0]}
                      </h3>
                      {lines.slice(1).map((line, lineIndex) => {
                        // Check for quotes with any combination of straight and curly quotes
                        const startsWithQuote = line.startsWith('"') || line.startsWith('"');
                        const hasQuoteAttribution = line.includes('" —') || line.includes('" -') || 
                                                   line.includes('\\" —') || line.includes('\\" -') ||
                                                   line.includes('" —') || line.includes('" -') ||
                                                   line.includes('." —') || line.includes('." -') ||
                                                   line.endsWith('"') || line.endsWith('"');
                        const isQuote = startsWithQuote && hasQuoteAttribution;
                        
                        // Only apply red italics to Brené Brown quote
                        if (isQuote && line.includes('Brené Brown')) {
                          return (
                            <p key={lineIndex} className="text-base italic text-media-red font-medium">
                              {line}
                            </p>
                          );
                        }
                        
                        // Other quotes remain regular text
                        if (isQuote) {
                          return (
                            <p key={lineIndex} className="text-base text-white">
                              {line}
                            </p>
                          );
                        }
                        
                        // Regular paragraph
                        return (
                          <p key={lineIndex} className="text-base text-white">
                            {line}
                          </p>
                        );
                      })}
                      {/* Add pink line after the entire section if it contains target phrases */}
                      {shouldHavePinkLine && (
                        <div className="w-3/4 h-0.5 bg-media-red mt-6"></div>
                      )}
                    </div>
                  );
                }
                
                return (
                  <div key={index} className="space-y-2">
                    {lines.map((line, lineIndex) => (
                      <p key={lineIndex} className="text-base text-white">
                        {line}
                      </p>
                    ))}
                    {/* Add pink line after the entire section if it contains target phrases */}
                    {shouldHavePinkLine && (
                      <div className="w-3/4 h-0.5 bg-media-red mt-6"></div>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Contact Section */}
      <div className="py-16" style={{ backgroundColor: '#29304A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              CONTACT
            </h2>
            <div className="w-20 h-1 bg-media-red rounded mx-auto mb-12"></div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 max-w-md mx-auto">
              {/* LinkedIn */}
              <motion.a
                href="https://www.linkedin.com/in/jinnamoyer/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white hover:text-media-red transition-colors group"
                data-testid="linkedin-link"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="p-3 rounded-full bg-white shadow-md group-hover:shadow-lg transition-shadow">
                  <Linkedin size={24} color="#29304A" />
                </div>
                <span className="text-lg font-medium">LinkedIn</span>
              </motion.a>
              
              {/* Email */}
              <motion.a
                href="mailto:jinna.moyer@gmail.com"
                className="flex items-center gap-3 text-white hover:text-media-red transition-colors group"
                data-testid="email-link"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="p-3 rounded-full bg-white shadow-md group-hover:shadow-lg transition-shadow">
                  <Mail size={24} color="#29304A" />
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
