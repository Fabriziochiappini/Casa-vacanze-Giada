import { motion } from "framer-motion";
import { SiWhatsapp } from "react-icons/si";

export function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Ciao! Sono interessato a Casa Vacanze Giada. Vorrei maggiori informazioni.");
    const phoneNumber = "393381234567"; // Replace with actual WhatsApp number
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50 flex items-center"
      animate={{ y: [0, -5, 0] }}
      transition={{ 
        y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
      }}
    >
      <motion.button
        onClick={handleWhatsAppClick}
        className="bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg flex items-center space-x-2 px-4 py-2"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <SiWhatsapp size={20} />
        <span className="text-sm font-semibold">WhatsApp</span>
      </motion.button>
    </motion.div>
  );
}