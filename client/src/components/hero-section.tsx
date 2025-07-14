import { motion } from "framer-motion";
import { Link } from "wouter";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-ocean-400 via-ocean-500 to-ocean-800 animate-gradient-shift z-10"></div>
      
      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0 z-15">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-60 right-20 w-24 h-24 bg-white/10 rounded-full blur-lg animate-float-delayed"></div>
        <div className="absolute bottom-40 left-20 w-16 h-16 bg-white/15 rounded-full blur-md animate-float-slow"></div>
        <div className="absolute bottom-20 right-40 w-40 h-40 bg-white/5 rounded-full blur-2xl animate-float-reverse"></div>
      </div>
      
      {/* Background Image with Modern Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed opacity-30"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`
        }}
      ></div>
      
      {/* Content */}
      <div className="relative z-20 text-center text-white px-4 max-w-5xl mx-auto">
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <div className="inline-block bg-white/10 backdrop-blur-md rounded-full px-6 py-3 mb-8 border border-white/20">
            <span className="text-sm font-medium">✨ Esperienza Premium dal 2019</span>
          </div>
        </motion.div>
        
        <motion.h1 
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Casa Vacanze
          <span className="block bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
            Giada
          </span>
        </motion.h1>
        
        <motion.p 
          className="text-xl md:text-2xl mb-8 font-light text-blue-100/90 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          La vostra oasi di relax a Reggio Calabria, dove il mare incontra il comfort moderno
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link href="/contatti">
            <motion.button 
              className="bg-gradient-to-r from-white to-blue-50 text-ocean-800 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Prenota Ora
            </motion.button>
          </Link>
          <Link href="/chi-siamo">
            <motion.button 
              className="border-2 border-white/50 text-white hover:bg-white/10 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 cursor-pointer backdrop-blur-sm"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Scopri di Più
            </motion.button>
          </Link>
        </motion.div>
        
        {/* Statistics Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="text-2xl font-bold text-cyan-300">500+</div>
            <div className="text-sm text-blue-100">Ospiti Felici</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="text-2xl font-bold text-cyan-300">5★</div>
            <div className="text-sm text-blue-100">Recensioni</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="text-2xl font-bold text-cyan-300">24/7</div>
            <div className="text-sm text-blue-100">Assistenza</div>
          </div>
        </motion.div>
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
