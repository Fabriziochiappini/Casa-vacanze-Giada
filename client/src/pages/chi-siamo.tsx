import { motion } from "framer-motion";
import { Heart, Gem, Handshake } from "lucide-react";
import { SEO } from "@/lib/seo";
import { ScrollReveal } from "@/components/scroll-reveal";

export default function ChiSiamo() {
  return (
    <>
      <SEO 
        title="Chi Siamo - Casa Vacanze Giada | La Nostra Storia"
        description="Scopri la storia di Casa Vacanze Giada a Reggio Calabria. La nostra passione per l'ospitalità e l'amore per la Calabria al servizio dei nostri ospiti."
      />
      
      <div className="pt-20 pb-16 bg-gradient-to-br from-ocean-50 to-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold gradient-heading mb-6">Chi Siamo</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                La storia di Casa Vacanze Giada nasce dalla passione per l'ospitalità e dall'amore per la nostra terra
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <img 
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Casa Vacanze Giada" 
                className="rounded-2xl shadow-lg w-full h-96 object-cover"
              />
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div>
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
                  <div className="text-center">
                    <div className="text-3xl font-bold text-ocean-600 mb-2">500+</div>
                    <div className="text-gray-600">Ospiti Soddisfatti</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-ocean-600 mb-2">5</div>
                    <div className="text-gray-600">Anni di Esperienza</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <div className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold gradient-heading mb-4">I Nostri Valori</h2>
              <p className="text-xl text-gray-600">Ciò che ci guida ogni giorno nel nostro lavoro</p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal delay={0.1}>
              <motion.div 
                className="bg-white p-8 rounded-2xl shadow-lg text-center"
                whileHover={{ y: -5 }}
              >
                <div className="bg-ocean-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <Heart className="text-ocean-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Passione</h3>
                <p className="text-gray-600">L'amore per la nostra terra e per l'ospitalità guida ogni nostro gesto</p>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2}>
              <motion.div 
                className="bg-white p-8 rounded-2xl shadow-lg text-center"
                whileHover={{ y: -5 }}
              >
                <div className="bg-ocean-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <Gem className="text-ocean-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Qualità</h3>
                <p className="text-gray-600">Standard elevati in ogni aspetto del servizio e della struttura</p>
              </motion.div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.3}>
              <motion.div 
                className="bg-white p-8 rounded-2xl shadow-lg text-center"
                whileHover={{ y: -5 }}
              >
                <div className="bg-ocean-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <Handshake className="text-ocean-600" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Fiducia</h3>
                <p className="text-gray-600">Costruiamo relazioni durature basate sulla trasparenza e l'affidabilità</p>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </>
  );
}
