import { Link } from "wouter";
import { Facebook, Instagram, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ocean-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Casa Vacanze Giada</h3>
            <p className="text-ocean-200 mb-4">La tua casa vacanze ideale nel cuore di Reggio Calabria</p>
            <div className="flex space-x-4">
              <a href="#" className="text-ocean-200 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-ocean-200 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-ocean-200 hover:text-white transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Link Utili</h4>
            <ul className="space-y-2">
              <li><Link href="/"><span className="text-ocean-200 hover:text-white transition-colors cursor-pointer">Home</span></Link></li>
              <li><Link href="/chi-siamo"><span className="text-ocean-200 hover:text-white transition-colors cursor-pointer">Chi Siamo</span></Link></li>
              <li><Link href="/servizi"><span className="text-ocean-200 hover:text-white transition-colors cursor-pointer">Servizi</span></Link></li>
              <li><Link href="/contatti"><span className="text-ocean-200 hover:text-white transition-colors cursor-pointer">Contatti</span></Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contatti</h4>
            <ul className="space-y-2 text-ocean-200">
              <li>Via Nicola Manfroce 39</li>
              <li>89125 Reggio Calabria</li>
              <li>+39 338 123 4567</li>
              <li>info@casavacanzegiada.it</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Orari</h4>
            <ul className="space-y-2 text-ocean-200">
              <li>Lunedì - Domenica</li>
              <li>8:00 - 20:00</li>
              <li className="mt-4">Check-in: 15:00</li>
              <li>Check-out: 11:00</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-ocean-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-6">
            <Link href="#"><span className="text-ocean-200 hover:text-white text-sm transition-colors cursor-pointer">Privacy Policy</span></Link>
            <span className="text-ocean-800 hidden md:block">•</span>
            <Link href="#"><span className="text-ocean-200 hover:text-white text-sm transition-colors cursor-pointer">Cookie Policy</span></Link>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center text-ocean-200 text-sm">
            <p>&copy; 2024 Casa Vacanze Giada. Tutti i diritti riservati.</p>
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
