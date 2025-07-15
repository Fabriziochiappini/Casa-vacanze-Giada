import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { ScrollReveal } from "./scroll-reveal";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useLanguage, useTranslatedReviews } from "@/contexts/language-context";

const reviews = [
  {
    id: 1,
    name: "Marco Rossi",
    location: "Milano",
    rating: 5,
    text: "Un soggiorno fantastico! La casa è moderna, pulita e la posizione è perfetta. Ideale per una vacanza rilassante con la famiglia.",
    initials: "MR",
    type: "Famiglia"
  },
  {
    id: 2,
    name: "Laura Bianchi",
    location: "Roma", 
    rating: 5,
    text: "Struttura eccellente per viaggi di lavoro. WiFi veloce, spazi confortevoli e ottima posizione. Servizio impeccabile.",
    initials: "LB",
    type: "Business"
  },
  {
    id: 3,
    name: "Andrea Greco",
    location: "Napoli",
    rating: 5,
    text: "Esperienza indimenticabile! Casa Vacanze Giada offre il perfetto equilibrio tra comfort moderno e atmosfera mediterranea.",
    initials: "AG",
    type: "Turista"
  },
  {
    id: 4,
    name: "Francesca Moretti",
    location: "Firenze",
    rating: 5,
    text: "Perfetto per una vacanza in famiglia! I bambini si sono divertiti tantissimo e noi genitori abbiamo finalmente trovato il relax che cercavamo.",
    initials: "FM",
    type: "Famiglia"
  },
  {
    id: 5,
    name: "Giovanni De Luca",
    location: "Torino",
    rating: 5,
    text: "Ottima soluzione per i miei viaggi di lavoro a Reggio Calabria. Comodo, pulito e ben collegato. Prenotazione facile e staff disponibile.",
    initials: "GD",
    type: "Business"
  },
  {
    id: 6,
    name: "Silvia Conti",
    location: "Bologna",
    rating: 5,
    text: "Scoprire la Calabria da questa base è stato fantastico! Posizione strategica per visitare la regione e rientrare in un ambiente accogliente.",
    initials: "SC",
    type: "Turista"
  },
  {
    id: 7,
    name: "Roberto Martinelli",
    location: "Venezia",
    rating: 5,
    text: "Casa perfetta per le vacanze familiari. I bambini hanno adorato gli spazi e la vicinanza al mare. Esperienza da ripetere!",
    initials: "RM",
    type: "Famiglia"
  },
  {
    id: 8,
    name: "Claudia Ferretti",
    location: "Palermo",
    rating: 5,
    text: "Trasferta di lavoro diventata un piacere grazie a questa sistemazione. Tutto perfetto, dalla pulizia all'organizzazione degli spazi.",
    initials: "CF",
    type: "Business"
  },
  {
    id: 9,
    name: "Matteo Santoro",
    location: "Bari",
    rating: 5,
    text: "Viaggio turistico meraviglioso! Casa Vacanze Giada è il punto di partenza perfetto per esplorare le bellezze della Calabria.",
    initials: "MS",
    type: "Turista"
  },
  {
    id: 10,
    name: "Alessandra Ricci",
    location: "Genova",
    rating: 5,
    text: "Vacanza in famiglia indimenticabile! Struttura accogliente, servizi eccellenti e un'ospitalità che ti fa sentire a casa.",
    initials: "AR",
    type: "Famiglia"
  }
];

export function Reviews() {
  const { t } = useLanguage();
  const translatedReviews = useTranslatedReviews();
  const [currentSlide, setCurrentSlide] = useState(0);
  const reviewsPerSlide = 3;
  const totalSlides = Math.ceil(translatedReviews.length / reviewsPerSlide);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(timer);
  }, [totalSlides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const getCurrentReviews = () => {
    const start = currentSlide * reviewsPerSlide;
    return translatedReviews.slice(start, start + reviewsPerSlide);
  };

  return (
    <div className="py-20 animate-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold gradient-heading mb-4">{t('reviews.title')}</h2>
            <p className="text-xl text-gray-600">{t('reviews.subtitle')}</p>
          </div>
        </ScrollReveal>
        
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white shadow-lg rounded-full p-3 transition-all duration-300 hover:shadow-xl"
          >
            <ChevronLeft className="text-ocean-600" size={24} />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white shadow-lg rounded-full p-3 transition-all duration-300 hover:shadow-xl"
          >
            <ChevronRight className="text-ocean-600" size={24} />
          </button>

          {/* Reviews Slider */}
          <div className="mx-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {getCurrentReviews().map((review) => (
                  <motion.div
                    key={review.id}
                    className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ y: -5 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <div className="flex text-yellow-400 mr-2">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} size={20} fill="currentColor" />
                          ))}
                        </div>
                        <span className="text-gray-600 text-sm">{review.rating}.0</span>
                      </div>
                      <span className="text-xs bg-ocean-100 text-ocean-600 px-2 py-1 rounded-full">
                        {review.type}
                      </span>
                    </div>
                    
                    <p className="text-gray-700 mb-6 italic min-h-[80px]">"{review.text}"</p>
                    
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-ocean-100 rounded-full flex items-center justify-center mr-4">
                        <span className="text-ocean-600 font-semibold">{review.initials}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{review.name}</h4>
                        <p className="text-gray-600 text-sm">{review.location}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {[...Array(totalSlides)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-ocean-600 scale-125' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
