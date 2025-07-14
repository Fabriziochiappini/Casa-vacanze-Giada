import { motion } from "framer-motion";
import { Shield, Eye, Lock, UserCheck, FileText, Mail } from "lucide-react";
import { SEO } from "@/lib/seo";
import { ScrollReveal } from "@/components/scroll-reveal";

export default function PrivacyPolicy() {
  return (
    <>
      <SEO 
        title="Privacy Policy - Casa Vacanze Giada | Protezione dei Dati"
        description="Informativa sulla privacy di Casa Vacanze Giada. Scopri come proteggiamo i tuoi dati personali in conformità al GDPR e alle normative italiane."
      />
      
      <div className="pt-20 pb-16 bg-gradient-to-br from-ocean-50 to-sky-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center gap-2 bg-ocean-50 rounded-full px-6 py-3 mb-6 border border-ocean-200"
              >
                <Shield className="text-ocean-600" size={20} />
                <span className="text-ocean-800 font-semibold">GDPR Compliant</span>
              </motion.div>
              <h1 className="text-4xl md:text-5xl font-bold gradient-heading mb-6">Privacy Policy</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                La protezione dei tuoi dati personali è la nostra priorità
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            
            <ScrollReveal>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center">
                    <FileText className="text-white" size={20} />
                  </div>
                  <h2 className="text-2xl font-bold gradient-heading">1. Titolare del Trattamento</h2>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-700 mb-4">
                    Il titolare del trattamento dei dati personali è <strong>Casa Vacanze Giada</strong>, con sede in Via Nicola Manfroce 39, 89125 Reggio Calabria.
                  </p>
                  <p className="text-gray-700">
                    Per qualsiasi comunicazione relativa al trattamento dei dati personali, è possibile contattarci all'indirizzo email: <a href="mailto:info@casavacanzegiada.it" className="text-ocean-600 hover:text-ocean-700">info@casavacanzegiada.it</a> o al numero <a href="https://wa.me/393279824261" className="text-ocean-600 hover:text-ocean-700">+39 327 982 4261</a>.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center">
                    <Eye className="text-white" size={20} />
                  </div>
                  <h2 className="text-2xl font-bold gradient-heading">2. Dati Raccolti</h2>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-700 mb-4">I dati personali che raccogliamo includono:</p>
                  <ul className="text-gray-700 space-y-2">
                    <li><strong>Dati di contatto:</strong> nome, cognome, indirizzo email, numero di telefono</li>
                    <li><strong>Dati di comunicazione:</strong> messaggi inviati tramite il form di contatto</li>
                    <li><strong>Dati tecnici:</strong> indirizzo IP, tipo di browser, sistema operativo</li>
                    <li><strong>Cookie:</strong> dati di navigazione e preferenze utente</li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center">
                    <UserCheck className="text-white" size={20} />
                  </div>
                  <h2 className="text-2xl font-bold gradient-heading">3. Finalità del Trattamento</h2>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-700 mb-4">I tuoi dati personali vengono trattati per le seguenti finalità:</p>
                  <ul className="text-gray-700 space-y-2">
                    <li><strong>Gestione prenotazioni:</strong> elaborazione richieste di prenotazione e comunicazioni relative</li>
                    <li><strong>Assistenza clienti:</strong> risposta a domande e richieste di supporto</li>
                    <li><strong>Miglioramento servizi:</strong> analisi statistiche per ottimizzare l'esperienza utente</li>
                    <li><strong>Obblighi di legge:</strong> adempimento di obblighi contrattuali e normativi</li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center">
                    <Lock className="text-white" size={20} />
                  </div>
                  <h2 className="text-2xl font-bold gradient-heading">4. Base Giuridica</h2>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-700 mb-4">Il trattamento dei dati personali si basa su:</p>
                  <ul className="text-gray-700 space-y-2">
                    <li><strong>Consenso:</strong> per l'invio di comunicazioni commerciali e newsletter</li>
                    <li><strong>Esecuzione contrattuale:</strong> per la gestione delle prenotazioni</li>
                    <li><strong>Interesse legittimo:</strong> per il miglioramento dei servizi offerti</li>
                    <li><strong>Obblighi di legge:</strong> per adempimenti fiscali e contabili</li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center">
                    <Shield className="text-white" size={20} />
                  </div>
                  <h2 className="text-2xl font-bold gradient-heading">5. I Tuoi Diritti</h2>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-700 mb-4">In conformità al GDPR, hai diritto a:</p>
                  <ul className="text-gray-700 space-y-2">
                    <li><strong>Accesso:</strong> ottenere informazioni sui dati che ti riguardano</li>
                    <li><strong>Rettifica:</strong> correggere dati inesatti o incompleti</li>
                    <li><strong>Cancellazione:</strong> richiedere la cancellazione dei tuoi dati</li>
                    <li><strong>Portabilità:</strong> ricevere i tuoi dati in formato strutturato</li>
                    <li><strong>Opposizione:</strong> opporti al trattamento per motivi legittimi</li>
                    <li><strong>Limitazione:</strong> limitare il trattamento in determinate circostanze</li>
                  </ul>
                  <p className="text-gray-700 mt-4">
                    Per esercitare questi diritti, contattaci all'indirizzo: <a href="mailto:info@casavacanzegiada.it" className="text-ocean-600 hover:text-ocean-700">info@casavacanzegiada.it</a>
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center">
                    <Mail className="text-white" size={20} />
                  </div>
                  <h2 className="text-2xl font-bold gradient-heading">6. Conservazione dei Dati</h2>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-700 mb-4">I dati personali vengono conservati per il tempo necessario alle finalità per cui sono stati raccolti:</p>
                  <ul className="text-gray-700 space-y-2">
                    <li><strong>Dati di contatto:</strong> fino a revoca del consenso o cessazione del rapporto</li>
                    <li><strong>Dati contrattuali:</strong> 10 anni per obblighi fiscali e contabili</li>
                    <li><strong>Cookie tecnici:</strong> durata della sessione di navigazione</li>
                    <li><strong>Cookie di preferenze:</strong> fino a 12 mesi</li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mb-12">
                <div className="bg-ocean-50 rounded-lg p-6 border border-ocean-200">
                  <h3 className="text-xl font-bold text-ocean-800 mb-4">Contatti</h3>
                  <p className="text-gray-700 mb-2">
                    Per qualsiasi domanda riguardante questa Privacy Policy, contattaci:
                  </p>
                  <ul className="text-gray-700 space-y-1">
                    <li><strong>Email:</strong> <a href="mailto:info@casavacanzegiada.it" className="text-ocean-600 hover:text-ocean-700">info@casavacanzegiada.it</a></li>
                    <li><strong>Telefono:</strong> <a href="https://wa.me/393279824261" className="text-ocean-600 hover:text-ocean-700">+39 327 982 4261</a></li>
                    <li><strong>Indirizzo:</strong> Via Nicola Manfroce 39, 89125 Reggio Calabria</li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="text-center text-gray-500 text-sm">
                <p>Ultimo aggiornamento: 14 Luglio 2025</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </>
  );
}