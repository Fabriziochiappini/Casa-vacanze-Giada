import { motion } from "framer-motion";
import { ScrollReveal } from "./scroll-reveal";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Camera da letto moderna",
    title: "Camera da Letto"
  },
  {
    src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Soggiorno elegante",
    title: "Soggiorno"
  },
  {
    src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Vista mare dalla terrazza",
    title: "Vista Mare"
  },
  {
    src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Cucina moderna",
    title: "Cucina"
  },
  {
    src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Area esterna con piscina",
    title: "Area Piscina"
  },
  {
    src: "https://images.unsplash.com/photo-1620626011761-996317b8d101?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    alt: "Bagno di lusso",
    title: "Bagno"
  }
];

export function Gallery() {
  return (
    <div className="py-20 bg-gradient-to-br from-white via-blue-50/30 to-ocean-50/50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-br from-ocean-300 to-blue-400 rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-gradient-to-br from-cyan-300 to-ocean-400 rounded-full blur-2xl animate-float-delayed"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-block bg-gradient-to-r from-ocean-500 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium mb-4">
              🏡 La Nostra Casa
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-ocean-800 to-gray-900 bg-clip-text text-transparent mb-4">
              Scopri Casa Vacanze Giada
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Scopri gli spazi eleganti e confortevoli che ti aspettano nella nostra casa vacanze
            </p>
          </div>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map((image, index) => (
            <ScrollReveal key={index} delay={index * 0.1}>
              <motion.div 
                className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/50 backdrop-blur-sm border border-white/20"
                whileHover={{ scale: 1.03, y: -5 }}
              >
                <div className="relative overflow-hidden rounded-3xl">
                  <img 
                    src={image.src} 
                    alt={image.alt}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ocean-600/80 via-ocean-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-6 left-6 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <h4 className="text-lg font-semibold mb-1">{image.title}</h4>
                    <div className="w-12 h-1 bg-gradient-to-r from-cyan-300 to-blue-300 rounded-full"></div>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
