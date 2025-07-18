import { SEO } from "@/lib/seo";
import AdminPanel from "@/components/admin-panel";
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
        <AdminPanel />
      </div>
    </>
  );
}