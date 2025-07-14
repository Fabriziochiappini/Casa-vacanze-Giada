import { motion } from "framer-motion";
import { Cookie, Settings, BarChart3, Shield, Globe, Trash2 } from "lucide-react";
import { SEO } from "@/lib/seo";
import { ScrollReveal } from "@/components/scroll-reveal";

export default function CookiePolicy() {
  return (
    <>
      <SEO 
        title="Cookie Policy - Casa Vacanze Giada | Gestione Cookie"
        description="Cookie Policy di Casa Vacanze Giada. Informazioni sui cookie utilizzati, finalità e come gestire le tue preferenze in conformità alle normative."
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
                <Cookie className="text-ocean-600" size={20} />
                <span className="text-ocean-800 font-semibold">Trasparenza</span>
              </motion.div>
              <h1 className="text-4xl md:text-5xl font-bold gradient-heading mb-6">Cookie Policy</h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Informazioni complete sui cookie utilizzati sul nostro sito web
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
                    <Cookie className="text-white" size={20} />
                  </div>
                  <h2 className="text-2xl font-bold gradient-heading">1. Cosa sono i Cookie</h2>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-700 mb-4">
                    I cookie sono piccoli file di testo che vengono memorizzati sul tuo dispositivo quando visiti un sito web. Ci permettono di riconoscerti quando torni sul nostro sito e di ricordare le tue preferenze.
                  </p>
                  <p className="text-gray-700">
                    Utilizziamo i cookie per migliorare la tua esperienza di navigazione, analizzare il traffico del sito e personalizzare i contenuti in base alle tue preferenze.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center">
                    <Settings className="text-white" size={20} />
                  </div>
                  <h2 className="text-2xl font-bold gradient-heading">2. Tipologie di Cookie Utilizzati</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-bold text-ocean-800 mb-3">Cookie Tecnici</h3>
                    <p className="text-gray-700 mb-3">
                      Essenziali per il funzionamento del sito web. Non richiedono consenso.
                    </p>
                    <ul className="text-gray-700 space-y-1 text-sm">
                      <li>• Gestione sessioni utente</li>
                      <li>• Sicurezza del sito</li>
                      <li>• Funzionalità di base</li>
                    </ul>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-bold text-ocean-800 mb-3">Cookie di Preferenze</h3>
                    <p className="text-gray-700 mb-3">
                      Memorizzano le tue preferenze e impostazioni personali.
                    </p>
                    <ul className="text-gray-700 space-y-1 text-sm">
                      <li>• Lingua preferita</li>
                      <li>• Impostazioni tema</li>
                      <li>• Consenso cookie</li>
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center">
                    <BarChart3 className="text-white" size={20} />
                  </div>
                  <h2 className="text-2xl font-bold gradient-heading">3. Cookie di Terze Parti</h2>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-700 mb-4">
                    Il nostro sito web utilizza alcuni servizi di terze parti che possono installare cookie sul tuo dispositivo:
                  </p>
                  
                  <div className="space-y-4">
                    <div className="border border-gray-200 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-800 mb-2">Google Maps</h4>
                      <p className="text-gray-700 text-sm mb-2">
                        Utilizzato per mostrare la mappa interattiva nella pagina contatti.
                      </p>
                      <p className="text-gray-600 text-xs">
                        Privacy Policy: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-ocean-600 hover:text-ocean-700">Google Privacy Policy</a>
                      </p>
                    </div>
                    
                    <div className="border border-gray-200 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-800 mb-2">WhatsApp</h4>
                      <p className="text-gray-700 text-sm mb-2">
                        Servizio di messaggistica per contatti diretti.
                      </p>
                      <p className="text-gray-600 text-xs">
                        Privacy Policy: <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-ocean-600 hover:text-ocean-700">WhatsApp Privacy Policy</a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center">
                    <Shield className="text-white" size={20} />
                  </div>
                  <h2 className="text-2xl font-bold gradient-heading">4. Base Giuridica</h2>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-700 mb-4">
                    Il trattamento dei dati tramite cookie si basa su:
                  </p>
                  <ul className="text-gray-700 space-y-2">
                    <li><strong>Consenso:</strong> per cookie non essenziali (preferenze, analisi)</li>
                    <li><strong>Interesse legittimo:</strong> per cookie tecnici necessari al funzionamento del sito</li>
                    <li><strong>Esecuzione contrattuale:</strong> per cookie relativi ai servizi richiesti</li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center">
                    <Globe className="text-white" size={20} />
                  </div>
                  <h2 className="text-2xl font-bold gradient-heading">5. Durata dei Cookie</h2>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Cookie di Sessione</h4>
                      <p className="text-gray-700 text-sm">
                        Vengono cancellati automaticamente quando chiudi il browser.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Cookie Persistenti</h4>
                      <p className="text-gray-700 text-sm">
                        Rimangono sul tuo dispositivo per un periodo predefinito (massimo 12 mesi).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-ocean-600 w-12 h-12 rounded-full flex items-center justify-center">
                    <Trash2 className="text-white" size={20} />
                  </div>
                  <h2 className="text-2xl font-bold gradient-heading">6. Come Gestire i Cookie</h2>
                </div>
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-gray-700 mb-4">
                    Puoi gestire le tue preferenze sui cookie in diversi modi:
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Popup di Consenso</h4>
                      <p className="text-gray-700 text-sm">
                        Alla prima visita, ti viene mostrato un popup dove puoi accettare o rifiutare i cookie non essenziali.
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Impostazioni del Browser</h4>
                      <p className="text-gray-700 text-sm mb-2">
                        Puoi modificare le impostazioni del tuo browser per gestire i cookie:
                      </p>
                      <ul className="text-gray-700 text-sm space-y-1">
                        <li>• <strong>Chrome:</strong> Impostazioni &gt; Privacy e sicurezza &gt; Cookie</li>
                        <li>• <strong>Firefox:</strong> Opzioni &gt; Privacy e sicurezza &gt; Cookie</li>
                        <li>• <strong>Safari:</strong> Preferenze &gt; Privacy &gt; Cookie</li>
                        <li>• <strong>Edge:</strong> Impostazioni &gt; Privacy, ricerca e servizi &gt; Cookie</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mb-12">
                <div className="bg-ocean-50 rounded-lg p-6 border border-ocean-200">
                  <h3 className="text-xl font-bold text-ocean-800 mb-4">Contatti</h3>
                  <p className="text-gray-700 mb-2">
                    Per qualsiasi domanda riguardante questa Cookie Policy, contattaci:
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