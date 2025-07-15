import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { ScrollReveal } from "./scroll-reveal";
import { useLanguage, useTranslatedFAQ } from "@/contexts/language-context";

const faqs = [
  {
    id: 1,
    question: "Come posso prenotare la casa vacanze?",
    answer: "Puoi prenotare contattandoci direttamente tramite WhatsApp al +39 327 982 4261, via email a info@casavacanzegiada.it o utilizzando il modulo di contatto sul nostro sito. Ti risponderemo rapidamente per confermare la disponibilità e fornirti tutte le informazioni necessarie."
  },
  {
    id: 2,
    question: "Quali servizi sono inclusi nella tariffa?",
    answer: "La tariffa include: WiFi gratuito, aria condizionata, cucina completamente attrezzata, biancheria da letto e da bagno, pulizie finali, e accesso a tutti i servizi della struttura. Sono esclusi solo i consumi energetici eccedenti e eventuali servizi extra richiesti."
  },
  {
    id: 3,
    question: "È possibile cancellare la prenotazione?",
    answer: "Sì, offriamo condizioni di cancellazione flessibili. Per cancellazioni effettuate fino a 7 giorni prima dell'arrivo, è previsto un rimborso del 90%. Per cancellazioni entro 7 giorni, il rimborso è del 50%. In caso di emergenze documentate, valutiamo caso per caso."
  },
  {
    id: 4,
    question: "La casa vacanze è adatta alle famiglie con bambini?",
    answer: "Assolutamente sì! La nostra casa vacanze è perfetta per le famiglie. Disponiamo di spazi sicuri, aree giochi, e possiamo fornire su richiesta lettini per bambini, seggioloni e altri accessori necessari. La posizione è ideale per visitare attrazioni family-friendly della zona."
  },
  {
    id: 5,
    question: "Quanto dista la casa vacanze dal centro di Reggio Calabria?",
    answer: "Casa Vacanze Giada si trova in Via Nicola Manfroce 39, a circa 10 minuti di auto dal centro storico di Reggio Calabria. La posizione è strategica: vicina ai principali servizi e attrazioni, ma in zona tranquilla. I mezzi pubblici sono facilmente accessibili e c'è disponibilità di parcheggio."
  }
];

export function FAQ() {
  const { t } = useLanguage();
  const translatedFAQs = useTranslatedFAQ();
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 bg-ocean-50 rounded-full px-6 py-3 mb-6 border border-ocean-200"
            >
              <HelpCircle className="text-ocean-600" size={20} />
              <span className="text-ocean-800 font-semibold">{t('faq.badge')}</span>
            </motion.div>
            <h2 className="text-4xl font-bold gradient-heading mb-4">{t('faq.title')}</h2>
            <p className="text-xl text-gray-600">{t('faq.subtitle')}</p>
          </div>
        </ScrollReveal>

        <div className="space-y-4">
          {translatedFAQs.map((faq, index) => (
            <ScrollReveal key={faq.id} delay={index * 0.1}>
              <motion.div
                className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                whileHover={{ scale: 1.01 }}
              >
                <button
                  onClick={() => toggleItem(faq.id)}
                  className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-100 transition-colors duration-200"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <motion.div
                    animate={{ rotate: openItems.includes(faq.id) ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="text-ocean-600 flex-shrink-0" size={24} />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {openItems.includes(faq.id) && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-gray-200"
                    >
                      <div className="px-6 py-6">
                        <p className="text-gray-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="mt-12 text-center">
            <div className="bg-ocean-50 rounded-2xl p-8 border border-ocean-200">
              <h3 className="text-xl font-bold text-ocean-800 mb-4">
                {t('faq.contact.title')}
              </h3>
              <p className="text-gray-700 mb-6">
                {t('faq.contact.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/393279824261"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-ocean-600 hover:bg-ocean-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-300"
                >
                  {t('faq.contact.whatsapp')}
                </a>
                <a
                  href="mailto:info@casavacanzegiada.it"
                  className="bg-white hover:bg-gray-50 text-ocean-600 px-6 py-3 rounded-xl font-semibold border border-ocean-600 transition-colors duration-300"
                >
                  {t('faq.contact.email')}
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}