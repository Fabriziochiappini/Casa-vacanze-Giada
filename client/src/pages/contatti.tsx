import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Building, Waves, Plane, Facebook, Instagram, MessageCircle } from "lucide-react";
import { SEO } from "@/lib/seo";
import { ScrollReveal } from "@/components/scroll-reveal";


export default function Contatti() {
  return (
    <>
      <SEO 
        title="Contatti - Casa Vacanze Giada | Prenota la Tua Vacanza"
        description="Contatta Casa Vacanze Giada a Reggio Calabria. Via Nicola Manfroce 39 - Telefono, email e modulo di contatto per prenotazioni e informazioni."
      />
      
      <div className="pt-20 pb-16 bg-gradient-to-br from-ocean-50 to-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold gradient-heading mb-6">Contattaci</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Siamo qui per aiutarti a pianificare la tua vacanza perfetta a Reggio Calabria
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold gradient-heading mb-4">Informazioni di Contatto</h2>
              <p className="text-xl text-gray-600">Siamo qui per aiutarti, contattaci quando vuoi</p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <ScrollReveal delay={0.1}>
              <motion.div 
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center"
                whileHover={{ y: -5 }}
              >
                <div className="bg-ocean-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Indirizzo</h3>
                <p className="text-gray-600 text-sm">Via Nicola Manfroce 39<br />89125 Reggio Calabria</p>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2}>
              <motion.div 
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center"
                whileHover={{ y: -5 }}
              >
                <div className="bg-ocean-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Telefono</h3>
                <p className="text-gray-600 text-sm">+39 338 123 4567</p>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.3}>
              <motion.div 
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center"
                whileHover={{ y: -5 }}
              >
                <div className="bg-ocean-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Email</h3>
                <p className="text-gray-600 text-sm">info@casavacanzegiada.it</p>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.4}>
              <motion.div 
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center"
                whileHover={{ y: -5 }}
              >
                <div className="bg-ocean-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Orari</h3>
                <p className="text-gray-600 text-sm">Lun-Dom<br />8:00 - 20:00</p>
              </motion.div>
            </ScrollReveal>
          </div>
          
          <ScrollReveal delay={0.5}>
            <div className="bg-gradient-to-r from-ocean-50 to-jade-50 p-8 rounded-2xl text-center">
              <h3 className="text-2xl font-bold gradient-heading mb-6">Seguici sui Social</h3>
              <div className="flex justify-center space-x-6">
                <motion.a 
                  href="#" 
                  className="bg-ocean-600 hover:bg-ocean-700 text-white w-14 h-14 rounded-full flex items-center justify-center transition-colors shadow-lg"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Facebook size={24} />
                </motion.a>
                <motion.a 
                  href="#" 
                  className="bg-ocean-600 hover:bg-ocean-700 text-white w-14 h-14 rounded-full flex items-center justify-center transition-colors shadow-lg"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Instagram size={24} />
                </motion.a>
                <motion.a 
                  href="#" 
                  className="bg-ocean-600 hover:bg-ocean-700 text-white w-14 h-14 rounded-full flex items-center justify-center transition-colors shadow-lg"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <MessageCircle size={24} />
                </motion.a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Map Section */}
      <div className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold gradient-heading mb-4">Dove Siamo</h2>
              <p className="text-xl text-gray-600">Nel cuore di Reggio Calabria, vicino alle principali attrazioni</p>
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="aspect-video rounded-lg overflow-hidden mb-6">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3147.123456789!2d15.6599014!3d38.1156474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x131469b0c5b6a8b1%3A0x7f8f8f8f8f8f8f8f!2sVia%20Nicola%20Manfroce%2C%2039%2C%2089125%20Reggio%20Calabria%20RC%2C%20Italy!5e0!3m2!1sen!2sit!4v1640995200000!5m2!1sen!2sit"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Building className="text-white" size={24} />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">Centro Storico</h4>
                  <p className="text-gray-600 text-sm">5 minuti a piedi</p>
                </div>
                
                <div className="text-center">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Waves className="text-white" size={24} />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">Lungomare</h4>
                  <p className="text-gray-600 text-sm">3 minuti a piedi</p>
                </div>
                
                <div className="text-center">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Plane className="text-white" size={24} />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">Aeroporto</h4>
                  <p className="text-gray-600 text-sm">15 minuti in auto</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
}
