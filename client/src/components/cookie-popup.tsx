import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Cookie, Shield, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CookiePopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const cookieConsent = localStorage.getItem('cookieConsent');
    if (!cookieConsent) {
      // Mostra il popup solo dopo un breve delay per una UX migliore
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 100, opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-6 left-6 right-6 md:left-8 md:right-8 md:max-w-2xl md:mx-auto z-50"
        >
          <div className="bg-white/95 backdrop-blur-xl border border-ocean-200/50 rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-ocean-500 to-jade-500 p-1">
              <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <motion.div 
                    className="bg-gradient-to-br from-ocean-500 to-jade-500 p-3 rounded-full shadow-lg"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Cookie className="text-white" size={24} />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold gradient-heading mb-3">
                      Politica sui Cookie
                    </h3>
                    <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                      Per offrirti la migliore esperienza possibile, utilizziamo cookie essenziali per il funzionamento del sito e cookie analitici per migliorare i nostri servizi. I tuoi dati sono sempre protetti.
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Shield className="text-ocean-600" size={16} />
                        <span>Privacy protetta</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Eye className="text-ocean-600" size={16} />
                        <span>Esperienza personalizzata</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button
                        onClick={handleAccept}
                        className="bg-gradient-to-r from-ocean-600 to-jade-600 hover:from-ocean-700 hover:to-jade-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        Accetta e continua
                      </Button>
                      <Button
                        onClick={handleDecline}
                        variant="outline"
                        className="border-ocean-300 text-ocean-600 hover:bg-ocean-50 hover:border-ocean-400 transition-all duration-300"
                      >
                        Solo necessari
                      </Button>
                    </div>
                  </div>
                  <button
                    onClick={handleDecline}
                    className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}