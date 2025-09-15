import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import heroImage from "@assets/reggio-lungomare_1757954215510.jpg";
import mobileHeroImage from "@assets/porto-di-reggio-calabria-foto-dallalto-hd_1757955735541.webp";

export function HeroSection() {
  const { t } = useLanguage();
  
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-ocean-500/20 to-ocean-800/40 z-10"></div>
      {/* Mobile Background - Porto di Reggio Calabria dall'alto */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed md:hidden"
        style={{
          backgroundImage: `url(${mobileHeroImage})`
        }}
      ></div>
      
      {/* Desktop Background - Lungomare */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed hidden md:block"
        style={{
          backgroundImage: `url(${heroImage})`
        }}
      ></div>
      
      {/* Content */}
      <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
        {/* Transparent background for text - higher opacity on mobile, blur only on desktop */}
        <div className="absolute inset-0 bg-black/60 md:bg-black/30 md:backdrop-blur-sm rounded-3xl -z-10"></div>
        <div className="relative z-10 py-12 px-8">
        <motion.h1 
          className="text-4xl md:text-6xl font-bold mb-6 text-white"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {t('hero.title')}
        </motion.h1>
        
        <motion.p 
          className="text-xl md:text-2xl mb-2 font-light"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          "{t('hero.subtitle')}"
        </motion.p>
        
        <motion.p 
          className="text-lg md:text-xl mb-8 font-light opacity-90"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {t('hero.description')}
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link href="/contatti">
            <motion.button 
              className="bg-ocean-600 hover:bg-ocean-700 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('hero.cta.book')}
            </motion.button>
          </Link>
          <Link href="/chi-siamo">
            <motion.button 
              className="border-2 border-white text-white hover:bg-white hover:text-ocean-800 px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {t('hero.cta.discover')}
            </motion.button>
          </Link>
        </motion.div>
        </div>
      </div>
      
      {/* Floating scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={32} />
      </motion.div>
    </div>
  );
}
