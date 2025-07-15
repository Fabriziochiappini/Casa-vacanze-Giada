import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Building, Waves, Plane } from "lucide-react";
import { SEO } from "@/lib/seo";
import { ScrollReveal } from "@/components/scroll-reveal";
import { DynamicBackground } from "@/components/dynamic-background";
import { useLanguage } from "@/contexts/language-context";


export default function Contatti() {
  const { t } = useLanguage();
  
  return (
    <>
      <SEO 
        title={`${t('contact.title')} - Casa Vacanze Giada | Prenota la Tua Vacanza`}
        description={t('contact.subtitle')}
      />
      
      <div className="pt-32 pb-16 bg-gradient-to-br from-ocean-50 to-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold gradient-heading mb-6">{t('contact.title')}</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {t('contact.subtitle')}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="py-20 animate-gradient-wave relative">
        <DynamicBackground />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold gradient-heading mb-4">{t('contact.info.title')}</h2>
              <p className="text-xl text-gray-600">{t('contact.info.subtitle')}</p>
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
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('contact.info.address')}</h3>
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
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('contact.info.phone')}</h3>
                <a 
                  href="https://wa.me/393279824261" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-ocean-600 hover:text-ocean-700 transition-colors cursor-pointer text-sm font-medium"
                >
                  +39 327 982 4261
                </a>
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
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('contact.info.email')}</h3>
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
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{t('contact.info.hours')}</h3>
                <p className="text-gray-600 text-sm">{t('contact.info.hours.value')}</p>
              </motion.div>
            </ScrollReveal>
          </div>
          

        </div>
      </div>

      {/* Map Section */}
      <div className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold gradient-heading mb-4">{t('contact.location.title')}</h2>
              <p className="text-xl text-gray-600">{t('contact.location.subtitle')}</p>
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
                  <h4 className="font-semibold text-gray-900 mb-1">{t('contact.location.historic')}</h4>
                  <p className="text-gray-600 text-sm">{t('contact.location.historic.desc')}</p>
                </div>
                
                <div className="text-center">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Waves className="text-white" size={24} />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{t('contact.location.seafront')}</h4>
                  <p className="text-gray-600 text-sm">{t('contact.location.seafront.desc')}</p>
                </div>
                
                <div className="text-center">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Plane className="text-white" size={24} />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{t('contact.location.airport')}</h4>
                  <p className="text-gray-600 text-sm">{t('contact.location.airport.desc')}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </>
  );
}
