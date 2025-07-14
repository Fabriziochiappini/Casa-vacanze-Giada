import { motion } from "framer-motion";
import { Heart, Gem, Handshake, Star, Users, Award, UserCheck, Sparkles, Headphones } from "lucide-react";
import { SEO } from "@/lib/seo";
import { ScrollReveal } from "@/components/scroll-reveal";
import { DynamicBackground } from "@/components/dynamic-background";

export default function ChiSiamo() {
  return (
    <>
      <SEO 
        title="Chi Siamo - Casa Vacanze Giada | La Nostra Storia"
        description="Scopri la storia di Casa Vacanze Giada a Reggio Calabria. La nostra passione per l'ospitalità e l'amore per la Calabria al servizio dei nostri ospiti."
      />
      
      <div className="pt-20 pb-16 animate-gradient-wave relative">
        <DynamicBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-white/30"
              >
                <Star className="text-ocean-600" size={20} />
                <span className="text-ocean-800 font-semibold">La Nostra Missione</span>
              </motion.div>
              <h1 className="text-4xl md:text-5xl font-bold gradient-heading mb-6">Chi Siamo</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                La storia di Casa Vacanze Giada nasce dalla passione per l'ospitalità e dall'amore per la nostra terra
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="py-20 animate-gradient-wave relative">
        <DynamicBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <motion.div
                className="relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-ocean-500/20 to-jade-500/20 rounded-2xl blur-xl"></div>
                <img 
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Casa Vacanze Giada" 
                  className="relative rounded-2xl shadow-2xl w-full h-96 object-cover border border-white/20"
                />
              </motion.div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
                <h2 className="text-3xl font-bold gradient-heading mb-6">La Nostra Storia</h2>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  Casa Vacanze Giada è nata dal sogno di condividere con i nostri ospiti la bellezza unica di Reggio Calabria. 
                  Situata in Via Nicola Manfroce 39, la nostra struttura rappresenta il perfetto equilibrio tra tradizione 
                  calabrese e comfort moderno.
                </p>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  Con anni di esperienza nel settore dell'ospitalità, ci dedichiamo a offrire un servizio personalizzato 
                  e attento ai dettagli, garantendo a ogni ospite un'esperienza indimenticabile nella nostra splendida Calabria.
                </p>
                <div className="grid grid-cols-2 gap-6 mt-8">
                  <motion.div 
                    className="text-center bg-ocean-50/80 rounded-2xl p-6 border border-ocean-200"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-3xl font-bold gradient-heading mb-2">500+</div>
                    <div className="text-gray-600">Ospiti Soddisfatti</div>
                  </motion.div>
                  <motion.div 
                    className="text-center bg-ocean-50/80 rounded-2xl p-6 border border-ocean-200"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-3xl font-bold gradient-heading mb-2">5</div>
                    <div className="text-gray-600">Anni di Esperienza</div>
                  </motion.div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <div className="py-20 animate-gradient-wave relative">
        <DynamicBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-white/30"
              >
                <Award className="text-ocean-600" size={20} />
                <span className="text-ocean-800 font-semibold">I Nostri Principi</span>
              </motion.div>
              <h2 className="text-3xl font-bold gradient-heading mb-4">I Nostri Valori</h2>
              <p className="text-xl text-gray-600">Ciò che ci guida ogni giorno nel nostro lavoro</p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={0.1}>
              <motion.div 
                className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl text-center border border-white/20 hover:bg-white/95 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="bg-gradient-to-br from-ocean-500 to-jade-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Heart className="text-white" size={32} />
                </motion.div>
                <h3 className="text-xl font-semibold gradient-heading mb-4">Passione</h3>
                <p className="text-gray-600">L'amore per la nostra terra e per l'ospitalità guida ogni nostro gesto</p>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2}>
              <motion.div 
                className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl text-center border border-white/20 hover:bg-white/95 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="bg-gradient-to-br from-ocean-500 to-jade-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Gem className="text-white" size={32} />
                </motion.div>
                <h3 className="text-xl font-semibold gradient-heading mb-4">Qualità</h3>
                <p className="text-gray-600">Standard elevati in ogni aspetto del servizio e della struttura</p>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.3}>
              <motion.div 
                className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl text-center border border-white/20 hover:bg-white/95 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="bg-gradient-to-br from-ocean-500 to-jade-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Handshake className="text-white" size={32} />
                </motion.div>
                <h3 className="text-xl font-semibold gradient-heading mb-4">Fiducia</h3>
                <p className="text-gray-600">Costruiamo relazioni durature basate sulla trasparenza e l'affidabilità</p>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-20 animate-gradient-wave relative">
        <DynamicBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-white/30"
              >
                <Users className="text-ocean-600" size={20} />
                <span className="text-ocean-800 font-semibold">Il Nostro Team</span>
              </motion.div>
              <h2 className="text-3xl font-bold gradient-heading mb-4">Esperienza e Dedizione</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Il nostro team è composto da professionisti appassionati che lavorano insieme per offrirti un'esperienza unica
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ScrollReveal delay={0.1}>
              <motion.div 
                className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl text-center border border-white/20 hover:bg-white/95 transition-all duration-300"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="w-20 h-20 bg-gradient-to-br from-ocean-500 to-jade-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <UserCheck className="text-white" size={32} />
                </motion.div>
                <h3 className="text-xl font-semibold gradient-heading mb-3">Gestione & Accoglienza</h3>
                <p className="text-gray-600">
                  Il nostro team di accoglienza è sempre disponibile per assistere gli ospiti e garantire un soggiorno perfetto
                </p>
              </motion.div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <motion.div 
                className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl text-center border border-white/20 hover:bg-white/95 transition-all duration-300"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="w-20 h-20 bg-gradient-to-br from-ocean-500 to-jade-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Sparkles className="text-white" size={32} />
                </motion.div>
                <h3 className="text-xl font-semibold gradient-heading mb-3">Pulizie & Manutenzione</h3>
                <p className="text-gray-600">
                  Staff specializzato nella cura e manutenzione degli spazi, garantendo sempre la massima igiene e comfort
                </p>
              </motion.div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <motion.div 
                className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl text-center border border-white/20 hover:bg-white/95 transition-all duration-300"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="w-20 h-20 bg-gradient-to-br from-ocean-500 to-jade-500 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Headphones className="text-white" size={32} />
                </motion.div>
                <h3 className="text-xl font-semibold gradient-heading mb-3">Concierge Service</h3>
                <p className="text-gray-600">
                  Servizio personalizzato per consigli, prenotazioni e tutto ciò che può rendere speciale il vostro soggiorno
                </p>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </>
  );
}
