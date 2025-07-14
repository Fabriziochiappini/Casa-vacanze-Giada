import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CookiePopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const cookieConsent = localStorage.getItem('cookieConsent');
    if (!cookieConsent) {
      setIsVisible(true);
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
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 p-6"
        >
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Cookie className="text-ocean-600 flex-shrink-0" size={24} />
              <div className="text-sm text-gray-600">
                <p>
                  Utilizziamo i cookie per migliorare la tua esperienza di navigazione. 
                  Continuando a utilizzare il nostro sito web, accetti la nostra{" "}
                  <a href="#" className="text-ocean-600 hover:text-ocean-700 underline">
                    Privacy Policy
                  </a>{" "}
                  e{" "}
                  <a href="#" className="text-ocean-600 hover:text-ocean-700 underline">
                    Cookie Policy
                  </a>
                  .
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                onClick={handleDecline}
                variant="outline"
                className="text-gray-600 border-gray-300 hover:bg-gray-50"
              >
                Rifiuta
              </Button>
              <Button
                onClick={handleAccept}
                className="bg-ocean-600 hover:bg-ocean-700 text-white"
              >
                Accetta
              </Button>
              <button
                onClick={() => setIsVisible(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}