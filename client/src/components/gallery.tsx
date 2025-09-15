import { motion } from "framer-motion";
import { Link } from "wouter";
import { ScrollReveal } from "./scroll-reveal";
import { useLanguage } from "@/contexts/language-context";
import atenaImage from "@assets/IMG-20250825-WA0047_1757952957277.jpg";
import artemideImage from "@assets/WhatsApp Image 2025-09-13 at 15.50.04 (4)_1757952970354.jpeg";
import perseforeImage from "@assets/WhatsApp Image 2025-09-12 at 19.17.05 (4)_1757952983142.jpeg";

const galleryImages = [
  {
    src: atenaImage,
    alt: "Camera Atena",
    titleKey: "rooms.atena.name"
  },
  {
    src: artemideImage,
    alt: "Camera Artemide",
    titleKey: "rooms.artemide.name"
  },
  {
    src: perseforeImage,
    alt: "Camera Persefone",
    titleKey: "rooms.persefone.name"
  }
];

export function Gallery() {
  const { t } = useLanguage();
  
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold gradient-heading mb-4">{t('gallery.title')}</h2>
            <p className="text-xl text-gray-600">{t('gallery.subtitle')}</p>
          </div>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <Link href="/camere">
                <motion.div 
                  className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                  whileHover={{ scale: 1.05 }}
                  data-testid={`room-gallery-${image.alt.toLowerCase().replace(' ', '-')}`}
                >
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h4 className="text-lg font-semibold">{t(image.titleKey)}</h4>
                  </div>
                </motion.div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
