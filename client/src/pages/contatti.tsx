import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Building, Waves, Plane, Facebook, Instagram, MessageCircle } from "lucide-react";
import { SEO } from "@/lib/seo";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ContactForm } from "@/components/contact-form";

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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ScrollReveal>
              <div>
                <h2 className="text-3xl font-bold gradient-heading mb-8">Informazioni di Contatto</h2>
                
                <div className="space-y-6 mb-8">
                  <div className="flex items-start">
                    <div className="bg-ocean-100 w-12 h-12 rounded-full flex items-center justify-center mr-4 mt-1">
                      <MapPin className="text-ocean-600" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">Indirizzo</h3>
                      <p className="text-gray-600">Via Nicola Manfroce 39<br />89125 Reggio Calabria, Italia</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-ocean-100 w-12 h-12 rounded-full flex items-center justify-center mr-4 mt-1">
                      <Phone className="text-ocean-600" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">Telefono</h3>
                      <p className="text-gray-600">+39 338 123 4567</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-ocean-100 w-12 h-12 rounded-full flex items-center justify-center mr-4 mt-1">
                      <Mail className="text-ocean-600" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">Email</h3>
                      <p className="text-gray-600">info@casavacanzegiada.it</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-ocean-100 w-12 h-12 rounded-full flex items-center justify-center mr-4 mt-1">
                      <Clock className="text-ocean-600" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">Orari</h3>
                      <p className="text-gray-600">Lun-Dom: 8:00 - 20:00</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-slate-50 p-6 rounded-2xl">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Seguici sui Social</h3>
                  <div className="flex space-x-4">
                    <motion.a 
                      href="#" 
                      className="bg-ocean-600 hover:bg-ocean-700 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Facebook size={20} />
                    </motion.a>
                    <motion.a 
                      href="#" 
                      className="bg-ocean-600 hover:bg-ocean-700 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Instagram size={20} />
                    </motion.a>
                    <motion.a 
                      href="#" 
                      className="bg-ocean-600 hover:bg-ocean-700 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <MessageCircle size={20} />
                    </motion.a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2}>
              <ContactForm />
            </ScrollReveal>
          </div>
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
              <div className="aspect-video bg-gradient-to-br from-ocean-100 to-ocean-200 rounded-lg flex items-center justify-center mb-6">
                <div className="text-center">
                  <MapPin className="text-ocean-600 mx-auto mb-4" size={48} />
                  <p className="text-ocean-800 font-semibold">Mappa interattiva</p>
                  <p className="text-ocean-600">Via Nicola Manfroce 39, 89125 Reggio Calabria</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-ocean-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Building className="text-ocean-600" size={24} />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">Centro Storico</h4>
                  <p className="text-gray-600 text-sm">5 minuti a piedi</p>
                </div>
                
                <div className="text-center">
                  <div className="bg-ocean-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Waves className="text-ocean-600" size={24} />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">Lungomare</h4>
                  <p className="text-gray-600 text-sm">3 minuti a piedi</p>
                </div>
                
                <div className="text-center">
                  <div className="bg-ocean-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Plane className="text-ocean-600" size={24} />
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
