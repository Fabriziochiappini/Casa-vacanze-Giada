import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logoPath from "@assets/Progetto_senza_titolo_-_2025-07-14T151733.857-removebg-preview_1752505961554.png";
import { LanguageSelector } from "./language-selector";
import { useLanguage } from "@/contexts/language-context";

export function Navigation() {
  const [location] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        const currentScrollY = window.scrollY;
        
        // Mostra navbar se scroll up o se siamo in cima
        if (currentScrollY < lastScrollY || currentScrollY < 10) {
          setIsVisible(true);
        } else {
          // Nascondi navbar se scroll down
          setIsVisible(false);
        }
        
        setLastScrollY(currentScrollY);
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', controlNavbar);
      return () => window.removeEventListener('scroll', controlNavbar);
    }
  }, [lastScrollY]);

  const navItems = [
    { href: "/", label: t('nav.home') },
    { href: "/chi-siamo", label: t('nav.about') },
    { href: "/servizi", label: t('nav.services') },
    { href: "/contatti", label: t('nav.contact') },
    { href: "/#booking", label: t('booking.title') },
  ];

  const isActive = (href: string) => {
    if (href === "/" && location === "/") return true;
    if (href !== "/" && location.startsWith(href)) return true;
    return false;
  };

  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/70 border-b border-gray-200/30 shadow-lg"
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : "-100%" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <motion.div 
                className="flex items-center space-x-4 cursor-pointer"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-ocean-400 to-jade-400 rounded-full flex items-center justify-center p-3">
                  <img src={logoPath} alt="Casa Vacanze Giada" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h1 className="text-xl font-bold gradient-heading">{t('hero.title')}</h1>
                  <p className="text-xs text-gray-500 -mt-1 italic">{t('hero.subtitle')}</p>
                </div>
              </motion.div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              item.href.startsWith("/#") ? (
                <a key={item.href} href={item.href}>
                  <motion.span
                    className={`px-6 py-3 text-sm font-semibold rounded-xl transition-all duration-300 cursor-pointer relative overflow-hidden text-gray-700 hover:text-ocean-600 bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-ocean-300 hover:shadow-md`}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {item.label}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-ocean-50 to-jade-50 -z-10"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.span>
                </a>
              ) : (
                <Link key={item.href} href={item.href}>
                  <motion.span
                    className={`px-6 py-3 text-sm font-semibold rounded-xl transition-all duration-300 cursor-pointer relative overflow-hidden ${
                      isActive(item.href)
                        ? "nav-active-gradient text-white shadow-lg"
                        : "text-gray-700 hover:text-ocean-600 bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-ocean-300 hover:shadow-md"
                    }`}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {item.label}
                    {!isActive(item.href) && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-ocean-50 to-jade-50 -z-10"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </motion.span>
                </Link>
              )
            ))}
            <LanguageSelector />
          </div>

          {/* Mobile Menu Button & Language Selector */}
          <div className="md:hidden flex items-center space-x-2">
            <LanguageSelector />
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-ocean-600 p-3 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200/50 hover:border-ocean-300 hover:shadow-md"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200/50 overflow-hidden"
            >
              <div className="px-4 pt-4 pb-6 space-y-2">
                {navItems.map((item) => (
                  item.href.startsWith("/#") ? (
                    <a key={item.href} href={item.href}>
                      <motion.span
                        className={`block px-6 py-4 text-base font-semibold rounded-xl cursor-pointer transition-all duration-300 text-gray-700 hover:bg-gradient-to-r hover:from-ocean-50 hover:to-jade-50 hover:text-ocean-600 bg-gray-50/80 border border-gray-200/50`}
                        onClick={() => setIsMenuOpen(false)}
                        whileHover={{ scale: 1.02, x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {item.label}
                      </motion.span>
                    </a>
                  ) : (
                    <Link key={item.href} href={item.href}>
                      <motion.span
                        className={`block px-6 py-4 text-base font-semibold rounded-xl cursor-pointer transition-all duration-300 ${
                          isActive(item.href)
                            ? "nav-active-gradient text-white shadow-lg"
                            : "text-gray-700 hover:bg-gradient-to-r hover:from-ocean-50 hover:to-jade-50 hover:text-ocean-600 bg-gray-50/80 border border-gray-200/50"
                        }`}
                        onClick={() => setIsMenuOpen(false)}
                        whileHover={{ scale: 1.02, x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        {item.label}
                      </motion.span>
                    </Link>
                  )
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}