import { motion } from "framer-motion";
import { 
  Wifi, 
  Car, 
  Waves, 
  Utensils, 
  Wind, 
  Tv, 
  Bell, 
  CarTaxiFront, 
  Sparkles, 
  ShoppingCart, 
  Bike, 
  Baby 
} from "lucide-react";
import { SEO } from "@/lib/seo";
import { ScrollReveal } from "@/components/scroll-reveal";
import { DynamicBackground } from "@/components/dynamic-background";

const mainServices = [
  {
    icon: <Wifi className="text-white" size={24} />,
    title: "WiFi Gratuito",
    description: "Connessione internet ad alta velocità in tutti gli ambienti"
  },
  {
    icon: <Car className="text-white" size={24} />,
    title: "Parcheggio Privato",
    description: "Posto auto riservato per ogni appartamento"
  },
  {
    icon: <Waves className="text-white" size={24} />,
    title: "Piscina",
    description: "Piscina esterna con area relax e sdraio"
  },
  {
    icon: <Utensils className="text-white" size={24} />,
    title: "Cucina Completa",
    description: "Cucina attrezzata con tutti gli elettrodomestici moderni"
  },
  {
    icon: <Wind className="text-white" size={24} />,
    title: "Aria Condizionata",
    description: "Climatizzazione in tutti gli ambienti"
  },
  {
    icon: <Tv className="text-white" size={24} />,
    title: "TV Satellitare",
    description: "Televisore con canali satellitari e servizi streaming"
  }
];

const additionalServices = [
  {
    icon: <Bell className="text-white" size={32} />,
    title: "Servizio Concierge",
    description: "Assistenza per prenotazioni ristoranti, escursioni e attività",
    price: "€15/giorno"
  },
  {
    icon: <CarTaxiFront className="text-white" size={32} />,
    title: "Transfer Aeroporto",
    description: "Servizio di trasporto da/per l'aeroporto di Reggio Calabria",
    price: "€25/tratta"
  },
  {
    icon: <Sparkles className="text-white" size={32} />,
    title: "Pulizia Extra",
    description: "Servizio di pulizia aggiuntivo durante il soggiorno",
    price: "€30/servizio"
  },
  {
    icon: <ShoppingCart className="text-white" size={32} />,
    title: "Spesa a Domicilio",
    description: "Servizio di spesa e consegna prodotti alimentari",
    price: "€10 + spesa"
  },
  {
    icon: <Bike className="text-white" size={32} />,
    title: "Noleggio Biciclette",
    description: "Biciclette per esplorare la città e il lungomare",
    price: "€8/giorno"
  },
  {
    icon: <Baby className="text-white" size={32} />,
    title: "Attrezzature Bambini",
    description: "Lettino, seggiolone e altri accessori per bambini",
    price: "€5/giorno"
  }
];

export default function Servizi() {
  return (
    <>
      <SEO 
        title="Servizi - Casa Vacanze Giada | Comfort e Convenienza"
        description="Scopri tutti i servizi di Casa Vacanze Giada a Reggio Calabria: WiFi gratuito, piscina, parcheggio privato, cucina completa e molto altro."
      />
      
      <div className="pt-20 pb-16 bg-gradient-to-br from-ocean-50 to-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold gradient-heading mb-6">I Nostri Servizi</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Tutto ciò di cui hai bisogno per una vacanza perfetta, pensato per il tuo comfort e benessere
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="py-20 relative overflow-hidden bg-gradient-to-br from-ocean-500 via-ocean-600 to-jade-500">
        <DynamicBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <ScrollReveal>
              <div>
                <h2 className="text-3xl font-bold gradient-heading mb-8">Servizi Principali</h2>
                <div className="space-y-6">
                  {mainServices.map((service, index) => (
                    <motion.div 
                      key={index}
                      className="flex items-start"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center mr-4 mt-1">
                        {service.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                        <p className="text-gray-600">{service.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={0.2}>
              <img 
                src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Servizi Casa Vacanze" 
                className="rounded-2xl shadow-lg w-full h-96 object-cover"
              />
            </ScrollReveal>
          </div>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold gradient-heading mb-4">Servizi Aggiuntivi</h2>
              <p className="text-xl text-gray-600">Personalizza la tua esperienza con i nostri servizi extra</p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <motion.div 
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ y: -5 }}
                >
                  <div className="bg-ocean-600 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">{service.title}</h3>
                  <p className="text-gray-600 text-center mb-4">{service.description}</p>
                  <div className="text-center">
                    <span className="text-ocean-600 font-semibold">{service.price}</span>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
