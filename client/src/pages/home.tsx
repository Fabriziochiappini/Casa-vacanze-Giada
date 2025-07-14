import { motion } from "framer-motion";
import { Link } from "wouter";
import { MapPin, Home, Bell } from "lucide-react";
import { SEO } from "@/lib/seo";
import { HeroSection } from "@/components/hero-section";
import { Gallery } from "@/components/gallery";
import { Reviews } from "@/components/reviews";
import { ScrollReveal } from "@/components/scroll-reveal";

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
      <div className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-ocean-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-br from-ocean-200 to-blue-300 rounded-full blur-3xl animate-float-slow"></div>
          <div className="absolute bottom-10 left-10 w-48 h-48 bg-gradient-to-br from-cyan-200 to-ocean-300 rounded-full blur-2xl animate-float-delayed"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal>
            <div className="text-center mb-16">
              <div className="inline-block bg-gradient-to-r from-ocean-500 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium mb-4">
                ✨ Esperienza Premium
              </div>
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-ocean-800 to-gray-900 bg-clip-text text-transparent mb-4">
                Perché Scegliere Casa Vacanze Giada
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Un'esperienza unica nel cuore della Calabria, dove ogni dettaglio è pensato per il vostro benessere
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={0.1}>
              <motion.div 
                className="group relative bg-gradient-to-br from-white to-blue-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/50 backdrop-blur-sm"
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-ocean-500/5 to-blue-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative">
                  <div className="bg-gradient-to-br from-ocean-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg">
                    <MapPin className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Posizione Strategica</h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    Nel cuore di Reggio Calabria, a pochi passi dal mare e dalle principali attrazioni della città
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2}>
              <motion.div 
                className="group relative bg-gradient-to-br from-white to-cyan-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/50 backdrop-blur-sm"
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-ocean-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative">
                  <div className="bg-gradient-to-br from-cyan-500 to-ocean-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg">
                    <Home className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Comfort Moderno</h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    Arredamento contemporaneo e servizi di alta qualità per una vacanza indimenticabile
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.3}>
              <motion.div 
                className="group relative bg-gradient-to-br from-white to-blue-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/50 backdrop-blur-sm"
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-ocean-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative">
                  <div className="bg-gradient-to-br from-blue-500 to-ocean-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg">
                    <Bell className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Servizio Personalizzato</h3>
                  <p className="text-gray-600 text-center leading-relaxed">
                    Assistenza dedicata per rendere il vostro soggiorno perfetto sotto ogni aspetto
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <Gallery />
      <Reviews />

      {/* CTA Section */}
      <div className="py-20 bg-gradient-to-br from-ocean-600 via-blue-600 to-ocean-700 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-ocean-500/20 to-blue-600/20 animate-gradient-shift"></div>
          <div className="absolute top-20 right-20 w-32 h-32 bg-white/5 rounded-full blur-2xl animate-float"></div>
          <div className="absolute bottom-20 left-20 w-24 h-24 bg-white/10 rounded-full blur-xl animate-float-delayed"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal>
            <div className="bg-white/10 backdrop-blur-md rounded-full px-6 py-3 inline-block mb-6 border border-white/20">
              <span className="text-white text-sm font-medium">🏖️ Prenota Ora</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Pronto per la Tua 
              <span className="block bg-gradient-to-r from-cyan-300 to-blue-200 bg-clip-text text-transparent">
                Vacanza da Sogno?
              </span>
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
              Prenota ora e scopri l'esperienza unica di Casa Vacanze Giada nel cuore della Calabria
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contatti">
                <motion.button 
                  className="bg-gradient-to-r from-white to-blue-50 text-ocean-800 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Prenota Ora
                </motion.button>
              </Link>
              <Link href="/contatti">
                <motion.button 
                  className="border-2 border-white/50 text-white hover:bg-white/10 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 cursor-pointer backdrop-blur-sm"
                  whileHover={{ scale: 1.05, y: -2 }}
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
