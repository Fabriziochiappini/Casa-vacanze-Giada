import { motion } from "framer-motion";
import { Link } from "wouter";
import { MapPin, Home, Bell } from "lucide-react";
import { SEO } from "@/lib/seo";
import { HeroSection } from "@/components/hero-section";
import { Gallery } from "@/components/gallery";
import { Reviews } from "@/components/reviews";
import { FAQ } from "@/components/faq";

import ModernBookingSystem from "@/components/modern-booking-system";
import { ScrollReveal } from "@/components/scroll-reveal";
import { DynamicBackground } from "@/components/dynamic-background";
import { useLanguage } from "@/contexts/language-context";

export default function HomePage() {
  const { t } = useLanguage();
  
  return (
    <>
      <SEO 
        title="Casa Vacanze Giada Reggio Calabria | Le dee sullo Stretto"
        description="Scopri Casa Vacanze Giada a Reggio Calabria: tradizione calabrese, comfort moderno e ospitalità unica. Soggiorna nel cuore della città e vivi un'esperienza indimenticabile sullo Stretto."
        image="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630"
      />
      
      <HeroSection />

      {/* Features Section */}
      <div className="py-20 animate-gradient-wave relative">
        <DynamicBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold gradient-heading mb-4">{t('features.title')}</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {t('features.subtitle')}
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={0.1}>
              <motion.div 
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="bg-ocean-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <MapPin className="text-ocean-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">{t('features.location.title')}</h3>
                <p className="text-gray-600 text-center">
                  {t('features.location.desc')}
                </p>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2}>
              <motion.div 
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="bg-ocean-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <Home className="text-ocean-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">{t('features.comfort.title')}</h3>
                <p className="text-gray-600 text-center">
                  {t('features.comfort.desc')}
                </p>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.3}>
              <motion.div 
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <div className="bg-ocean-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <Bell className="text-ocean-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">{t('features.service.title')}</h3>
                <p className="text-gray-600 text-center">
                  {t('features.service.desc')}
                </p>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <Gallery />
      
      {/* Modern Booking System - Hidden for now */}
      {/* <ModernBookingSystem /> */}
      
      <Reviews />
      <FAQ />

      {/* CTA Section */}
      <div className="py-20 bg-ocean-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-4xl font-bold text-white mb-6">{t('cta.title')}</h2>
            <p className="text-xl text-ocean-100 mb-8">
              {t('cta.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contatti">
                <motion.button 
                  className="bg-ocean-600 hover:bg-ocean-700 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 cursor-pointer border-2 border-white"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {t('cta.book')}
                </motion.button>
              </Link>
              <Link href="/contatti">
                <motion.button 
                  className="border-2 border-white text-white hover:bg-white hover:text-ocean-600 px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {t('cta.contact')}
                </motion.button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
}
