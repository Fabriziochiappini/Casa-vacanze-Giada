import { SEO } from "@/lib/seo";
import { useLanguage } from "@/contexts/language-context";

export default function AdminPage() {
  const { language } = useLanguage();
  
  return (
    <>
      <SEO 
        title="Casa Vacanze Giada - Gestione Prenotazioni | Admin Panel"
        description="Pannello di controllo per gestire le prenotazioni di Casa Vacanze Giada con sincronizzazione Beds24"
      />
      
      <div className="min-h-screen bg-gradient-to-br from-ocean-50 to-jade-50 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-2xl border border-gray-200/50 text-center">
            <h1 className="text-3xl font-bold gradient-heading mb-4">
              {language === "it" ? "Area riservata" : "Restricted area"}
            </h1>
            <p className="text-gray-600 text-lg">
              {language === "it"
                ? "Questa versione del sito è completamente statica e non include gestione prenotazioni o integrazioni esterne."
                : "This version of the site is fully static and does not include booking management or external integrations."}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
