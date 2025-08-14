import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { type Profile } from "@shared/schema";
import profileHeadshot from "@/assets/images/profile-headshot.jpg";

export default function HeroSection() {
  const { data: profile, isLoading } = useQuery<Profile>({
    queryKey: ["/api/profile"],
  });

  if (isLoading) {
    return (
      <section className="py-16 lg:py-24 bg-gradient-to-br from-off-white to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="w-full h-96 bg-gray-200 rounded-2xl animate-pulse" />
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <div className="h-12 bg-gray-200 rounded animate-pulse" />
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
      <section className="py-16 lg:py-24 bg-gradient-to-br from-off-white to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-lg text-medium-gray">Profile information is currently unavailable.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-off-white to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div 
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img 
              src={profileHeadshot}
              alt={`${profile.name} - Professional TV News Anchor`}
              className="w-full h-auto rounded-2xl shadow-2xl"
              data-testid="profile-image"
            />
          </motion.div>
          
          <motion.div 
            className="order-1 lg:order-2 space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-charcoal leading-tight mb-4">
                Bringing Stories to Life
              </h2>
              <div className="w-20 h-1 bg-media-red rounded"></div>
            </div>
            
            <div className="text-medium-gray leading-relaxed space-y-6" data-testid="profile-bio">
              {profile.bio.split('\n\n').map((section, index) => {
                const lines = section.split('\n');
                const isHeaderSection = lines[0] && lines[0].match(/^[A-Z\s&]+$/);
                
                if (isHeaderSection) {
                  return (
                    <div key={index} className="space-y-3">
                      <h3 className="text-lg font-bold text-charcoal tracking-wide">
                        {lines[0]}
                      </h3>
                      {lines.slice(1).map((line, lineIndex) => {
                        if (line.startsWith('"') && line.endsWith('"')) {
                          return (
                            <p key={lineIndex} className="text-base italic text-media-red font-medium">
                              {line}
                            </p>
                          );
                        }
                        return (
                          <p key={lineIndex} className="text-base">
                            {line}
                          </p>
                        );
                      })}
                    </div>
                  );
                }
                
                return (
                  <div key={index} className="space-y-2">
                    {lines.map((line, lineIndex) => (
                      <p key={lineIndex} className="text-base">
                        {line}
                      </p>
                    ))}
                  </div>
                );
              })}
            </div>
            
            <div className="flex flex-wrap gap-3">
              {profile.skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 + 0.8 }}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${
                    index === 0 
                      ? "bg-media-red text-white"
                      : index === 1 
                      ? "bg-charcoal text-white"
                      : index === 2
                      ? "bg-medium-gray text-white"
                      : "bg-gray-200 text-charcoal"
                  }`}
                  data-testid={`skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
