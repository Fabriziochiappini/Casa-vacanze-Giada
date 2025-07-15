import { motion } from "framer-motion";
import { 
  Wifi, 
  Utensils, 
  Wind, 
  Tv, 
  Bell, 
  Sparkles, 
  Bike, 
  Baby 
} from "lucide-react";
import { SEO } from "@/lib/seo";
import { ScrollReveal } from "@/components/scroll-reveal";
import { DynamicBackground } from "@/components/dynamic-background";
import { useLanguage } from "@/contexts/language-context";

const getMainServices = (t: any) => [
  {
    icon: <Wifi className="text-white" size={24} />,
    title: t('services.wifi.title'),
    description: t('services.wifi.desc')
  },
  {
    icon: <Utensils className="text-white" size={24} />,
    title: t('services.kitchen.title'),
    description: t('services.kitchen.desc')
  },
  {
    icon: <Wind className="text-white" size={24} />,
    title: t('services.aircon.title'),
    description: t('services.aircon.desc')
  },
  {
    icon: <Tv className="text-white" size={24} />,
    title: t('services.tv.title'),
    description: t('services.tv.desc')
  }
];

const getAdditionalServices = (t: any) => [
  {
    icon: <Bell className="text-white" size={32} />,
    title: t('services.concierge.title'),
    description: t('services.concierge.desc')
  },
  {
    icon: <Sparkles className="text-white" size={32} />,
    title: t('services.cleaning.title'),
    description: t('services.cleaning.desc')
  },
  {
    icon: <Bike className="text-white" size={32} />,
    title: t('services.bikes.title'),
    description: t('services.bikes.desc')
  },
  {
    icon: <Baby className="text-white" size={32} />,
    title: t('services.baby.title'),
    description: t('services.baby.desc')
  }
];

export default function Servizi() {
  const { t } = useLanguage();
  const mainServices = getMainServices(t);
  const additionalServices = getAdditionalServices(t);
  
  return (
    <>
      <SEO 
        title={`${t('services.title')} - Casa Vacanze Giada | Comfort e Convenienza`}
        description={t('services.subtitle')}
      />
      
      <div className="pt-32 pb-16 bg-gradient-to-br from-ocean-50 to-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold gradient-heading mb-6">{t('services.title')}</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t('services.subtitle')}</p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="py-20 animate-gradient-wave relative">
        <DynamicBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <ScrollReveal>
              <div>
                <h2 className="text-3xl font-bold gradient-heading mb-8">{t('services.main.title')}</h2>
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
              <h2 className="text-3xl font-bold gradient-heading mb-4">{t('services.additional.title')}</h2>
              <p className="text-xl text-gray-600">Personalizza la tua esperienza con i nostri servizi extra</p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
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
                  <p className="text-gray-600 text-center">{service.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
