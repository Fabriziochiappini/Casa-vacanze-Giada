import { motion } from "framer-motion";
import { SiWhatsapp } from "react-icons/si";
import { useLanguage } from "@/contexts/language-context";

export function WhatsAppButton() {
  const { t } = useLanguage();
  
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(t('whatsapp.message'));
    const phoneNumber = "393279824261";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-50"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      animate={{ y: [0, -5, 0] }}
      transition={{ 
        y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        scale: { duration: 0.2 }
      }}
    >
      <SiWhatsapp size={24} />
    </motion.button>
  );
}