import { Link } from "wouter";
import { useLanguage } from "@/contexts/language-context";
import logoPath from "@assets/Progetto_senza_titolo_-_2025-07-14T151733.857-removebg-preview_1752505961554.png";

export function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="bg-ocean-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-ocean-400 to-jade-400 rounded-full flex items-center justify-center p-3">
                <img src={logoPath} alt="Casa Vacanze Giada" className="w-full h-full object-contain" />
              </div>
              <h3 className="text-2xl font-bold">Casa Vacanze Giada</h3>
            </div>
            <p className="text-ocean-200 mb-4">"{t('footer.tagline')}"</p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.links')}</h4>
            <ul className="space-y-2">
              <li><Link href="/"><span className="text-ocean-200 hover:text-white transition-colors cursor-pointer">{t('nav.home')}</span></Link></li>
              <li><Link href="/chi-siamo"><span className="text-ocean-200 hover:text-white transition-colors cursor-pointer">{t('nav.about')}</span></Link></li>
              <li><Link href="/servizi"><span className="text-ocean-200 hover:text-white transition-colors cursor-pointer">{t('nav.services')}</span></Link></li>
              <li><Link href="/contatti"><span className="text-ocean-200 hover:text-white transition-colors cursor-pointer">{t('nav.contact')}</span></Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('nav.contact')}</h4>
            <ul className="space-y-2 text-ocean-200">
              <li>Via Nicola Manfroce 39</li>
              <li>89125 Reggio Calabria</li>
              <li>
                <a 
                  href="https://wa.me/393279824261" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  +39 327 982 4261
                </a>
              </li>
              <li>info@casavacanzegiada.it</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('contact.info.hours')}</h4>
            <ul className="space-y-2 text-ocean-200">
              <li>{t('contact.info.hours.value')}</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-ocean-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-6">
            <Link href="/privacy-policy"><span className="text-ocean-200 hover:text-white text-sm transition-colors cursor-pointer">Privacy Policy</span></Link>
            <span className="text-ocean-800 hidden md:block">•</span>
            <Link href="/cookie-policy"><span className="text-ocean-200 hover:text-white text-sm transition-colors cursor-pointer">Cookie Policy</span></Link>
            <span className="text-ocean-800 hidden md:block">•</span>
            <a 
              href="/download/complete-booking-system-source.md" 
              className="text-yellow-400 hover:text-yellow-300 text-sm transition-colors cursor-pointer font-semibold"
              download
            >
              📥 Download Source Code
            </a>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center text-ocean-200 text-sm">
            <p>&copy; 2024 Casa Vacanze Giada. {t('footer.rights')}</p>
            <p>
              Powered by{" "}
              <a 
                href="https://webproitalia.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-ocean-300 hover:text-white transition-colors"
              >
                WEBPROITALIA
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
