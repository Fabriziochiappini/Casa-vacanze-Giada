import { motion } from "framer-motion";
import { Link } from "wouter";
import { MapPin, Home, Bell } from "lucide-react";
import { SEO } from "@/lib/seo";
import { HeroSection } from "@/components/hero-section";
import { Gallery } from "@/components/gallery";
import { Reviews } from "@/components/reviews";
import { FAQ } from "@/components/faq";
import { ScrollReveal } from "@/components/scroll-reveal";
import { DynamicBackground } from "@/components/dynamic-background";

export default function HomePage() {
  return (
    <>
      <SEO 
        title="Casa Vacanze Giada - Reggio Calabria | Vacanze da Sogno"
        description="Casa Vacanze Giada a Reggio Calabria - La tua oasi di relax dove il mare incontra il comfort. Prenota ora la tua vacanza da sogno in Calabria."
        image="https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630"
      />
      
      <HeroSection />

      {/* Features Section */}
      <div className="py-20 animate-gradient-wave relative">
        <DynamicBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold gradient-heading mb-4">Perché Scegliere Casa Vacanze Giada</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Un'esperienza unica nel cuore della Calabria, dove ogni dettaglio è pensato per il vostro benessere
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
                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Posizione Strategica</h3>
                <p className="text-gray-600 text-center">
                  Nel cuore di Reggio Calabria, a pochi passi dal mare e dalle principali attrazioni della città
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
                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Comfort Moderno</h3>
                <p className="text-gray-600 text-center">
                  Arredamento contemporaneo e servizi di alta qualità per una vacanza indimenticabile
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
                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Servizio Personalizzato</h3>
                <p className="text-gray-600 text-center">
                  Assistenza dedicata per rendere il vostro soggiorno perfetto sotto ogni aspetto
                </p>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <Gallery />
      <Reviews />
      <FAQ />

      {/* CTA Section */}
      <div className="py-20 bg-ocean-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="text-4xl font-bold gradient-heading-white mb-6">Pronto per la Tua Vacanza da Sogno?</h2>
            <p className="text-xl text-ocean-100 mb-8">
              Prenota ora e scopri l'esperienza unica di Casa Vacanze Giada
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contatti">
                <motion.button 
                  className="bg-ocean-600 hover:bg-ocean-700 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 cursor-pointer border-2 border-white"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Prenota Ora
                </motion.button>
              </Link>
              <Link href="/contatti">
                <motion.button 
                  className="border-2 border-white text-white hover:bg-white hover:text-ocean-600 px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contattaci
                </motion.button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
}
