import { motion } from "framer-motion";
import { Mail, Linkedin } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-off-white to-white" data-testid="contact-section">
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
    </section>
  );
}