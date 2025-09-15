import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'it' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  it: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'Chi Siamo',
    'nav.services': 'Servizi',
    'nav.rooms': 'Camere',
    'nav.contact': 'Contatti',
    'nav.privacy': 'Privacy Policy',
    'nav.cookies': 'Cookie Policy',
    
    // Hero Section
    'hero.title': 'Casa Vacanze Giada',
    'hero.subtitle': 'Le dee sullo Stretto',
    'hero.description': 'La tua oasi di relax nel cuore della Calabria, dove il mare incontra il comfort',
    'hero.cta.book': 'Prenota Ora',
    'hero.cta.discover': 'Scopri di Più',
    
    // Features Section
    'features.title': 'Perché Scegliere Casa Vacanze Giada',
    'features.subtitle': 'Un\'esperienza unica nel cuore della Calabria, dove ogni dettaglio è pensato per il vostro benessere',
    'features.location.title': 'Posizione Strategica',
    'features.location.desc': 'Nel cuore di Reggio Calabria, a pochi passi dal mare e dalle principali attrazioni della città',
    'features.comfort.title': 'Comfort Moderno',
    'features.comfort.desc': 'Arredamento contemporaneo e servizi di alta qualità per una vacanza indimenticabile',
    'features.service.title': 'Servizio Personalizzato',
    'features.service.desc': 'Assistenza dedicata per rendere il vostro soggiorno perfetto sotto ogni aspetto',
    
    // Gallery Section
    'gallery.title': 'La Nostra Casa Vacanze',
    'gallery.subtitle': 'Scopri gli spazi eleganti e confortevoli che ti aspettano',
    
    // Reviews Section
    'reviews.title': 'Cosa Dicono i Nostri Ospiti',
    'reviews.subtitle': 'Le recensioni di chi ha già vissuto l\'esperienza Casa Vacanze Giada',
    'reviews.family': 'Famiglia',
    'reviews.business': 'Business',
    'reviews.tourist': 'Turista',
    
    // FAQ Section
    'faq.title': 'FAQ',
    'faq.subtitle': 'Le risposte alle domande più comuni sui nostri servizi',
    'faq.badge': 'Domande Frequenti',
    'faq.contact.title': 'Non hai trovato la risposta che cercavi?',
    'faq.contact.subtitle': 'Contattaci direttamente e saremo felici di aiutarti con qualsiasi domanda o dubbio.',
    'faq.contact.whatsapp': 'Contatta su WhatsApp',
    'faq.contact.email': 'Invia Email',
    
    // CTA Section
    'cta.title': 'Pronto per la Tua Vacanza da Sogno?',
    'cta.subtitle': 'Prenota ora e scopri l\'esperienza unica di Casa Vacanze Giada',
    'cta.book': 'Prenota Ora',
    'cta.contact': 'Contattaci',
    
    // Footer
    'footer.tagline': 'Le dee sullo Stretto',
    'footer.address': 'Via Nicola Manfroce 39, Reggio Calabria',
    'footer.phone': 'Telefono',
    'footer.email': 'Email',
    'footer.links': 'Link Utili',
    'footer.policies': 'Politiche',
    'footer.powered': 'Powered by WEBPROITALIA',
    'footer.rights': 'Tutti i diritti riservati',
    
    // Contact Page
    'contact.title': 'Contattaci',
    'contact.subtitle': 'Siamo qui per aiutarti a pianificare la tua vacanza perfetta a Reggio Calabria',
    'contact.info.title': 'Informazioni di Contatto',
    'contact.info.subtitle': 'Siamo qui per aiutarti, contattaci quando vuoi',
    'contact.info.address': 'Indirizzo',
    'contact.info.phone': 'Telefono',
    'contact.info.email': 'Email',
    'contact.info.hours': 'Orari',
    'contact.info.hours.value': 'Lun-Dom: 9:00 - 20:00',
    'contact.location.title': 'Dove Siamo',
    'contact.location.subtitle': 'Nel cuore di Reggio Calabria, vicino alle principali attrazioni',
    'contact.location.directions': 'Facile da raggiungere',
    'contact.location.directions.desc': 'Situati in una posizione strategica, facilmente accessibile con tutti i mezzi di trasporto',
    'contact.location.attractions': 'Attrazioni Vicine',
    'contact.location.attractions.desc': 'A pochi passi dalle principali attrazioni turistiche e dal lungomare',
    'contact.location.transport': 'Trasporti',
    'contact.location.transport.desc': 'Vicino a stazioni ferroviarie e collegamenti per l\'aeroporto',
    'contact.location.historic': 'Centro Storico',
    'contact.location.historic.desc': '5 minuti a piedi',
    'contact.location.seafront': 'Lungomare',
    'contact.location.seafront.desc': '3 minuti a piedi',
    'contact.location.airport': 'Aeroporto',
    'contact.location.airport.desc': '15 minuti in auto',
    
    // About Page
    'about.title': 'Chi Siamo',
    'about.subtitle': 'La storia di Casa Vacanze Giada nasce dalla passione per l\'ospitalità e dall\'amore per la nostra terra',
    'about.story.title': 'La Nostra Storia',
    'about.story.content1': 'Casa Vacanze Giada - "Le dee sullo Stretto" - è nata dal sogno di condividere con i nostri ospiti la bellezza unica di Reggio Calabria. Situata in Via Nicola Manfroce 39, la nostra struttura rappresenta il perfetto equilibrio tra tradizione calabrese e comfort moderno.',
    'about.story.content2': 'Con anni di esperienza nel settore dell\'ospitalità, ci dedichiamo a offrire un servizio personalizzato e attento ai dettagli, garantendo a ogni ospite un\'esperienza indimenticabile nella nostra splendida Calabria.',
    'about.stats.guests': 'Ospiti Soddisfatti',
    'about.stats.experience': 'Anni di Esperienza',
    'about.values.title': 'I Nostri Valori',
    'about.values.subtitle': 'I principi che guidano la nostra ospitalità',
    'about.values.badge': 'I Nostri Principi',
    'about.values.experience': 'Esperienza',
    'about.values.experience.desc': 'Anni di esperienza nel settore dell\'ospitalità',
    'about.values.dedication': 'Dedizione',
    'about.values.dedication.desc': 'Dedizione completa al vostro benessere e comfort',
    'about.values.passion': 'Passione',
    'about.values.passion.desc': 'L\'amore per la nostra terra e per l\'ospitalità guida ogni nostro gesto',
    'about.values.quality': 'Qualità',
    'about.values.quality.desc': 'Standard elevati in ogni aspetto del servizio e della struttura',
    'about.values.trust': 'Fiducia',
    'about.values.trust.desc': 'Costruiamo relazioni durature basate sulla trasparenza e l\'affidabilità',
    
    // Team Section
    'about.team.badge': 'Il Nostro Team',
    'about.team.subtitle': 'Il nostro team è composto da professionisti appassionati che lavorano insieme per offrirti un\'esperienza unica',
    'about.team.management.title': 'Gestione & Accoglienza',
    'about.team.management.desc': 'Il nostro team di accoglienza è sempre disponibile per assistere gli ospiti e garantire un soggiorno perfetto',
    'about.team.cleaning.title': 'Pulizie & Manutenzione',
    'about.team.cleaning.desc': 'Staff specializzato nella cura e manutenzione degli spazi, garantendo sempre la massima igiene e comfort',
    'about.team.concierge.title': 'Concierge Service',
    'about.team.concierge.desc': 'Servizio personalizzato per consigli, prenotazioni e tutto ciò che può rendere speciale il vostro soggiorno',
    
    // Booking Section
    'booking.badge': 'Prenotazione Online',
    'booking.calendar.title': 'Scegli le date',
    'booking.calendar.checkin': 'Arrivo',
    'booking.calendar.checkout': 'Partenza',
    'booking.calendar.available': 'Disponibile',
    'booking.calendar.unavailable': 'Non disponibile',
    'booking.calendar.price': 'Prezzo per notte',
    'booking.form.title': 'Dettagli prenotazione',
    'booking.form.name': 'Nome completo',
    'booking.form.email': 'Email',
    'booking.form.phone': 'Telefono',
    'booking.form.guests': 'Numero ospiti',
    'booking.form.requests': 'Richieste speciali',
    'booking.form.total': 'Totale',
    'booking.form.submit': 'Prenota ora',
    'booking.form.loading': 'Prenotazione in corso...',
    'booking.success.title': 'Prenotazione confermata!',
    'booking.success.message': 'La tua prenotazione è stata ricevuta. Ti contatteremo presto per la conferma.',
    'booking.error.title': 'Errore nella prenotazione',
    'booking.error.message': 'Si è verificato un errore. Riprova o contattaci direttamente.',
    'booking.validation.dates': 'Seleziona le date di arrivo e partenza',
    'booking.validation.guests': 'Seleziona il numero di ospiti',
    'booking.validation.name': 'Inserisci il nome completo',
    'booking.validation.email': 'Inserisci un indirizzo email valido',
    
    // Services Page
    'services.title': 'I Nostri Servizi',
    'services.subtitle': 'Tutto quello che serve per una vacanza perfetta',
    'services.wifi.title': 'WiFi Gratuito',
    'services.wifi.desc': 'Connessione internet ad alta velocità in tutti gli ambienti',
    'services.kitchen.title': 'Cucina Completa',
    'services.kitchen.desc': 'Cucina attrezzata con tutti gli elettrodomestici moderni',
    'services.aircon.title': 'Aria Condizionata',
    'services.aircon.desc': 'Climatizzazione in tutti gli ambienti',
    'services.tv.title': 'TV Satellitare',
    'services.tv.desc': 'Televisore con canali satellitari',
    'services.concierge.title': 'Servizio Concierge',
    'services.concierge.desc': 'Assistenza per prenotazioni ristoranti, escursioni e attività',
    'services.cleaning.title': 'Pulizia Extra',
    'services.cleaning.desc': 'Servizio di pulizia aggiuntivo durante il soggiorno',
    'services.bikes.title': 'Noleggio Biciclette',
    'services.bikes.desc': 'Biciclette per esplorare la città e il lungomare',
    'services.baby.title': 'Attrezzature Bambini',
    'services.baby.desc': 'Lettino, seggiolone e altri accessori per bambini',
    'services.main.title': 'Servizi Principali',
    'services.additional.title': 'Servizi Aggiuntivi',
    
    // Rooms Page
    'rooms.title': 'Le Nostre Camere',
    'rooms.subtitle': 'Scopri le nostre eleganti camere ispirate alle dee della mitologia greca, ognuna con caratteristiche uniche per il tuo comfort',
    'rooms.cta.title': 'Prenota la Tua Camera Ideale',
    'rooms.cta.description': 'Ogni camera è stata progettata per offrirti il massimo comfort durante il tuo soggiorno a Reggio Calabria',
    'rooms.cta.button': 'Contattaci per Prenotare',
    
    // Room Details
    'rooms.artemide.name': 'Camera Artemide',
    'rooms.artemide.description': 'Camera confortevole con due letti singoli, perfetta per amici o colleghi in viaggio.',
    'rooms.artemide.bedType': '2 Letti Singoli',
    'rooms.artemide.bathroom': 'Bagno Condiviso',
    
    'rooms.atena.name': 'Camera Atena',
    'rooms.atena.description': 'Camera elegante con letto matrimoniale e balcone con vista panoramica.',
    'rooms.atena.bedType': 'Letto Matrimoniale',
    'rooms.atena.bathroom': 'Bagno Condiviso',
    
    'rooms.persefone.name': 'Camera Persefone',
    'rooms.persefone.description': 'Camera premium con tutti i comfort: bagno privato, balcone e angolo cucina per la massima indipendenza.',
    'rooms.persefone.bedType': 'Letto Matrimoniale',
    'rooms.persefone.bathroom': 'Bagno Privato',
    
    // Room Features
    'rooms.features.wifi': 'Wi-Fi',
    'rooms.features.singleBeds': '2 Letti Singoli',
    'rooms.features.doubleBed': 'Letto Matrimoniale',
    'rooms.features.tvInternet': 'TV Internet',
    'rooms.features.tv': 'TV',
    'rooms.features.balcony': 'Balcone',
    'rooms.features.sharedBathroom': 'Bagno Condiviso',
    'rooms.features.privateBathroom': 'Bagno Privato',
    'rooms.features.kitchenette': 'Angolo Cucina',
    
    // Lightbox
    'rooms.lightbox.imageGallery': 'Galleria Immagini',
    'rooms.lightbox.viewing': 'Visualizzazione immagine',
    'rooms.lightbox.of': 'di',
    'rooms.lightbox.goToImage': 'Vai all\'immagine',
    
    // Room Action Buttons
    'rooms.actions.book': 'Prenota Ora',
    'rooms.actions.whatsapp': 'Contatta WhatsApp',
    
    // Common
    'common.loading': 'Caricamento...',
    'common.error': 'Errore',
    'common.success': 'Successo',
    'common.close': 'Chiudi',
    'common.open': 'Apri',
    'common.read.more': 'Leggi di più',
    'common.read.less': 'Leggi meno',
    
    // Booking System
    'booking.title': 'Prenota il tuo soggiorno',
    'booking.subtitle': 'Scegli le tue date e scopri la magia di Casa Vacanze Giada',
    'booking.selectRoom': 'Seleziona la tua camera',
    'booking.summary': 'Riepilogo prenotazione',
    'booking.book': 'Prenota ora',
    'booking.guestDetails': 'Dati ospite',
    
    // Cookie Popup
    'cookie.title': 'Utilizziamo i Cookie',
    'cookie.message': 'Utilizziamo i cookie per migliorare la tua esperienza sul nostro sito. Continuando a navigare accetti la nostra Cookie Policy.',
    'cookie.accept': 'Accetta',
    'cookie.decline': 'Rifiuta',
    'cookie.settings': 'Impostazioni',
    
    // WhatsApp
    'whatsapp.message': 'Ciao! Sono interessato a Casa Vacanze Giada. Potresti darmi maggiori informazioni?',
    
    // Not Found
    'notfound.title': '404 - Pagina Non Trovata',
    'notfound.message': 'La pagina che stai cercando non esiste.',
    'notfound.home': 'Torna alla Home'
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Services',
    'nav.rooms': 'Rooms',
    'nav.contact': 'Contact',
    'nav.privacy': 'Privacy Policy',
    'nav.cookies': 'Cookie Policy',
    
    // Hero Section
    'hero.title': 'Casa Vacanze Giada',
    'hero.subtitle': 'Goddesses on the Strait',
    'hero.description': 'Your oasis of relaxation in the heart of Calabria, where the sea meets comfort',
    'hero.cta.book': 'Book Now',
    'hero.cta.discover': 'Discover More',
    
    // Features Section
    'features.title': 'Why Choose Casa Vacanze Giada',
    'features.subtitle': 'A unique experience in the heart of Calabria, where every detail is designed for your wellbeing',
    'features.location.title': 'Strategic Location',
    'features.location.desc': 'In the heart of Reggio Calabria, steps away from the sea and main city attractions',
    'features.comfort.title': 'Modern Comfort',
    'features.comfort.desc': 'Contemporary furnishing and high-quality services for an unforgettable vacation',
    'features.service.title': 'Personalized Service',
    'features.service.desc': 'Dedicated assistance to make your stay perfect in every aspect',
    
    // Gallery Section
    'gallery.title': 'Our Holiday Home',
    'gallery.subtitle': 'Discover the elegant and comfortable spaces that await you',
    
    // Reviews Section
    'reviews.title': 'What Our Guests Say',
    'reviews.subtitle': 'Reviews from those who have already experienced Casa Vacanze Giada',
    'reviews.family': 'Family',
    'reviews.business': 'Business',
    'reviews.tourist': 'Tourist',
    
    // FAQ Section
    'faq.title': 'FAQ',
    'faq.subtitle': 'Answers to the most common questions about our services',
    'faq.badge': 'Frequently Asked Questions',
    'faq.contact.title': 'Couldn\'t find the answer you were looking for?',
    'faq.contact.subtitle': 'Contact us directly and we\'ll be happy to help with any questions or concerns.',
    'faq.contact.whatsapp': 'Contact via WhatsApp',
    'faq.contact.email': 'Send Email',
    
    // CTA Section
    'cta.title': 'Ready for Your Dream Vacation?',
    'cta.subtitle': 'Book now and discover the unique experience of Casa Vacanze Giada',
    'cta.book': 'Book Now',
    'cta.contact': 'Contact Us',
    
    // Footer
    'footer.tagline': 'Goddesses on the Strait',
    'footer.address': 'Via Nicola Manfroce 39, Reggio Calabria',
    'footer.phone': 'Phone',
    'footer.email': 'Email',
    'footer.links': 'Useful Links',
    'footer.policies': 'Policies',
    'footer.powered': 'Powered by WEBPROITALIA',
    'footer.rights': 'All rights reserved',
    
    // Contact Page
    'contact.title': 'Contact Us',
    'contact.subtitle': 'We\'re here to help you plan your perfect vacation in Reggio Calabria',
    'contact.info.title': 'Contact Information',
    'contact.info.subtitle': 'We\'re here to help, contact us anytime',
    'contact.info.address': 'Address',
    'contact.info.phone': 'Phone',
    'contact.info.email': 'Email',
    'contact.info.hours': 'Hours',
    'contact.info.hours.value': 'Mon-Sun: 9:00 AM - 8:00 PM',
    'contact.location.title': 'Where We Are',
    'contact.location.subtitle': 'In the heart of Reggio Calabria, near the main attractions',
    'contact.location.directions': 'Easy to Reach',
    'contact.location.directions.desc': 'Located in a strategic position, easily accessible by all means of transport',
    'contact.location.attractions': 'Nearby Attractions',
    'contact.location.attractions.desc': 'Just steps away from the main tourist attractions and waterfront',
    'contact.location.transport': 'Transportation',
    'contact.location.transport.desc': 'Close to train stations and airport connections',
    'contact.location.historic': 'Historic Center',
    'contact.location.historic.desc': '5 minutes walk',
    'contact.location.seafront': 'Seafront',
    'contact.location.seafront.desc': '3 minutes walk',
    'contact.location.airport': 'Airport',
    'contact.location.airport.desc': '15 minutes by car',
    
    // About Page
    'about.title': 'About Us',
    'about.subtitle': 'The story of Casa Vacanze Giada was born from a passion for hospitality and love for our land',
    'about.story.title': 'Our Story',
    'about.story.content1': 'Casa Vacanze Giada - "The goddesses on the Strait" - was born from the dream of sharing with our guests the unique beauty of Reggio Calabria. Located in Via Nicola Manfroce 39, our structure represents the perfect balance between Calabrian tradition and modern comfort.',
    'about.story.content2': 'With years of experience in the hospitality sector, we dedicate ourselves to offering personalized service and attention to detail, ensuring every guest has an unforgettable experience in our beautiful Calabria.',
    'about.stats.guests': 'Satisfied Guests',
    'about.stats.experience': 'Years of Experience',
    'about.values.title': 'Our Values',
    'about.values.subtitle': 'The principles that guide our hospitality',
    'about.values.badge': 'Our Principles',
    'about.values.experience': 'Experience',
    'about.values.experience.desc': 'Years of experience in the hospitality industry',
    'about.values.dedication': 'Dedication',
    'about.values.dedication.desc': 'Complete dedication to your wellbeing and comfort',
    'about.values.passion': 'Passion',
    'about.values.passion.desc': 'The love for our land and hospitality guides every gesture',
    'about.values.quality': 'Quality',
    'about.values.quality.desc': 'High standards in every aspect of service and structure',
    'about.values.trust': 'Trust',
    'about.values.trust.desc': 'We build lasting relationships based on transparency and reliability',
    
    // Team Section
    'about.team.badge': 'Our Team',
    'about.team.subtitle': 'Our team is composed of passionate professionals who work together to offer you a unique experience',
    'about.team.management.title': 'Management & Reception',
    'about.team.management.desc': 'Our reception team is always available to assist guests and ensure a perfect stay',
    'about.team.cleaning.title': 'Cleaning & Maintenance',
    'about.team.cleaning.desc': 'Specialized staff in space care and maintenance, always ensuring maximum hygiene and comfort',
    'about.team.concierge.title': 'Concierge Service',
    'about.team.concierge.desc': 'Personalized service for advice, reservations and everything that can make your stay special',
    
    // Booking Section
    'booking.badge': 'Online Booking',
    'booking.calendar.title': 'Choose dates',
    'booking.calendar.checkin': 'Check-in',
    'booking.calendar.checkout': 'Check-out',
    'booking.calendar.available': 'Available',
    'booking.calendar.unavailable': 'Unavailable',
    'booking.calendar.price': 'Price per night',
    'booking.form.title': 'Booking details',
    'booking.form.name': 'Full name',
    'booking.form.email': 'Email',
    'booking.form.phone': 'Phone',
    'booking.form.guests': 'Number of guests',
    'booking.form.requests': 'Special requests',
    'booking.form.total': 'Total',
    'booking.form.submit': 'Book now',
    'booking.form.loading': 'Booking in progress...',
    'booking.success.title': 'Booking confirmed!',
    'booking.success.message': 'Your booking has been received. We will contact you soon for confirmation.',
    'booking.error.title': 'Booking error',
    'booking.error.message': 'An error occurred. Please try again or contact us directly.',
    'booking.validation.dates': 'Select check-in and check-out dates',
    'booking.validation.guests': 'Select number of guests',
    'booking.validation.name': 'Enter full name',
    'booking.validation.email': 'Enter a valid email address',
    
    // Services Page
    'services.title': 'Our Services',
    'services.subtitle': 'Everything you need for a perfect vacation',
    'services.wifi.title': 'Free WiFi',
    'services.wifi.desc': 'High-speed internet connection in all areas',
    'services.kitchen.title': 'Complete Kitchen',
    'services.kitchen.desc': 'Kitchen equipped with all modern appliances',
    'services.aircon.title': 'Air Conditioning',
    'services.aircon.desc': 'Climate control in all rooms',
    'services.tv.title': 'Satellite TV',
    'services.tv.desc': 'Television with satellite channels',
    'services.concierge.title': 'Concierge Service',
    'services.concierge.desc': 'Assistance for restaurant reservations, tours and activities',
    'services.cleaning.title': 'Extra Cleaning',
    'services.cleaning.desc': 'Additional cleaning service during your stay',
    'services.bikes.title': 'Bike Rental',
    'services.bikes.desc': 'Bicycles to explore the city and seafront',
    'services.baby.title': 'Baby Equipment',
    'services.baby.desc': 'Crib, high chair and other baby accessories',
    'services.main.title': 'Main Services',
    'services.additional.title': 'Additional Services',
    
    // Rooms Page
    'rooms.title': 'Our Rooms',
    'rooms.subtitle': 'Discover our elegant rooms inspired by Greek mythology goddesses, each with unique features for your comfort',
    'rooms.cta.title': 'Book Your Ideal Room',
    'rooms.cta.description': 'Each room has been designed to offer you maximum comfort during your stay in Reggio Calabria',
    'rooms.cta.button': 'Contact Us to Book',
    
    // Room Details
    'rooms.artemide.name': 'Artemide Room',
    'rooms.artemide.description': 'Comfortable room with two single beds, perfect for friends or colleagues traveling together.',
    'rooms.artemide.bedType': '2 Single Beds',
    'rooms.artemide.bathroom': 'Shared Bathroom',
    
    'rooms.atena.name': 'Atena Room',
    'rooms.atena.description': 'Elegant room with double bed and balcony with panoramic view.',
    'rooms.atena.bedType': 'Double Bed',
    'rooms.atena.bathroom': 'Shared Bathroom',
    
    'rooms.persefone.name': 'Persefone Room',
    'rooms.persefone.description': 'Premium room with all comforts: private bathroom, balcony and kitchenette for maximum independence.',
    'rooms.persefone.bedType': 'Double Bed',
    'rooms.persefone.bathroom': 'Private Bathroom',
    
    // Room Features
    'rooms.features.wifi': 'Wi-Fi',
    'rooms.features.singleBeds': '2 Single Beds',
    'rooms.features.doubleBed': 'Double Bed',
    'rooms.features.tvInternet': 'Internet TV',
    'rooms.features.tv': 'TV',
    'rooms.features.balcony': 'Balcony',
    'rooms.features.sharedBathroom': 'Shared Bathroom',
    'rooms.features.privateBathroom': 'Private Bathroom',
    'rooms.features.kitchenette': 'Kitchenette',
    
    // Lightbox
    'rooms.lightbox.imageGallery': 'Image Gallery',
    'rooms.lightbox.viewing': 'Viewing image',
    'rooms.lightbox.of': 'of',
    'rooms.lightbox.goToImage': 'Go to image',
    
    // Room Action Buttons
    'rooms.actions.book': 'Book Now',
    'rooms.actions.whatsapp': 'Contact WhatsApp',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.close': 'Close',
    'common.open': 'Open',
    'common.read.more': 'Read more',
    'common.read.less': 'Read less',
    
    // Booking System
    'booking.title': 'Book your stay',
    'booking.subtitle': 'Choose your dates and discover the magic of Casa Vacanze Giada',
    'booking.selectRoom': 'Select your room',
    'booking.summary': 'Booking summary',
    'booking.book': 'Book now',
    'booking.guestDetails': 'Guest details',
    
    // Cookie Popup
    'cookie.title': 'We Use Cookies',
    'cookie.message': 'We use cookies to improve your experience on our website. By continuing to browse, you accept our Cookie Policy.',
    'cookie.accept': 'Accept',
    'cookie.decline': 'Decline',
    'cookie.settings': 'Settings',
    
    // WhatsApp
    'whatsapp.message': 'Hello! I\'m interested in Casa Vacanze Giada. Could you give me more information?',
    
    // Not Found
    'notfound.title': '404 - Page Not Found',
    'notfound.message': 'The page you are looking for does not exist.',
    'notfound.home': 'Back to Home'
  }
};

const reviewsTranslations = {
  it: [
    {
      id: 1,
      name: "Marco Rossi",
      location: "Milano",
      rating: 5,
      text: "Un soggiorno fantastico! La casa è moderna, pulita e la posizione è perfetta. Ideale per una vacanza rilassante con la famiglia.",
      initials: "MR",
      type: "Famiglia"
    },
    {
      id: 2,
      name: "Laura Bianchi",
      location: "Roma", 
      rating: 5,
      text: "Struttura eccellente per viaggi di lavoro. WiFi veloce, spazi confortevoli e ottima posizione. Servizio impeccabile.",
      initials: "LB",
      type: "Business"
    },
    {
      id: 3,
      name: "Andrea Greco",
      location: "Napoli",
      rating: 5,
      text: "Esperienza indimenticabile! Casa Vacanze Giada offre il perfetto equilibrio tra comfort moderno e atmosfera mediterranea.",
      initials: "AG",
      type: "Turista"
    },
    {
      id: 4,
      name: "Francesca Moretti",
      location: "Firenze",
      rating: 5,
      text: "Perfetto per una vacanza in famiglia! I bambini si sono divertiti tantissimo e noi genitori abbiamo finalmente trovato il relax che cercavamo.",
      initials: "FM",
      type: "Famiglia"
    },
    {
      id: 5,
      name: "Giovanni De Luca",
      location: "Torino",
      rating: 5,
      text: "Ottima soluzione per i miei viaggi di lavoro a Reggio Calabria. Comodo, pulito e ben collegato. Prenotazione facile e staff disponibile.",
      initials: "GD",
      type: "Business"
    },
    {
      id: 6,
      name: "Silvia Conti",
      location: "Bologna",
      rating: 5,
      text: "Scoprire la Calabria da questa base è stato fantastico! Posizione strategica per visitare la regione e rientrare in un ambiente accogliente.",
      initials: "SC",
      type: "Turista"
    },
    {
      id: 7,
      name: "Roberto Martinelli",
      location: "Venezia",
      rating: 5,
      text: "Casa perfetta per le vacanze familiari. I bambini hanno adorato gli spazi e la vicinanza al mare. Esperienza da ripetere!",
      initials: "RM",
      type: "Famiglia"
    },
    {
      id: 8,
      name: "Claudia Ferretti",
      location: "Palermo",
      rating: 5,
      text: "Trasferta di lavoro diventata un piacere grazie a questa sistemazione. Tutto perfetto, dalla pulizia all'organizzazione degli spazi.",
      initials: "CF",
      type: "Business"
    },
    {
      id: 9,
      name: "Matteo Santoro",
      location: "Bari",
      rating: 5,
      text: "Viaggio turistico meraviglioso! Casa Vacanze Giada è il punto di partenza perfetto per esplorare le bellezze della Calabria.",
      initials: "MS",
      type: "Turista"
    },
    {
      id: 10,
      name: "Alessandra Ricci",
      location: "Genova",
      rating: 5,
      text: "Vacanza in famiglia indimenticabile! Struttura accogliente, servizi eccellenti e un'ospitalità che ti fa sentire a casa.",
      initials: "AR",
      type: "Famiglia"
    }
  ],
  en: [
    {
      id: 1,
      name: "Marco Rossi",
      location: "Milan",
      rating: 5,
      text: "A fantastic stay! The house is modern, clean and the location is perfect. Ideal for a relaxing family vacation.",
      initials: "MR",
      type: "Family"
    },
    {
      id: 2,
      name: "Laura Bianchi",
      location: "Rome", 
      rating: 5,
      text: "Excellent facility for business trips. Fast WiFi, comfortable spaces and great location. Impeccable service.",
      initials: "LB",
      type: "Business"
    },
    {
      id: 3,
      name: "Andrea Greco",
      location: "Naples",
      rating: 5,
      text: "Unforgettable experience! Casa Vacanze Giada offers the perfect balance between modern comfort and Mediterranean atmosphere.",
      initials: "AG",
      type: "Tourist"
    },
    {
      id: 4,
      name: "Francesca Moretti",
      location: "Florence",
      rating: 5,
      text: "Perfect for a family vacation! The kids had a blast and we parents finally found the relaxation we were looking for.",
      initials: "FM",
      type: "Family"
    },
    {
      id: 5,
      name: "Giovanni De Luca",
      location: "Turin",
      rating: 5,
      text: "Great solution for my business trips to Reggio Calabria. Comfortable, clean and well connected. Easy booking and helpful staff.",
      initials: "GD",
      type: "Business"
    },
    {
      id: 6,
      name: "Silvia Conti",
      location: "Bologna",
      rating: 5,
      text: "Discovering Calabria from this base was fantastic! Strategic location to visit the region and return to a welcoming environment.",
      initials: "SC",
      type: "Tourist"
    },
    {
      id: 7,
      name: "Roberto Martinelli",
      location: "Venice",
      rating: 5,
      text: "Perfect house for family holidays. The kids loved the spaces and proximity to the sea. An experience to repeat!",
      initials: "RM",
      type: "Family"
    },
    {
      id: 8,
      name: "Claudia Ferretti",
      location: "Palermo",
      rating: 5,
      text: "Business trip turned into a pleasure thanks to this accommodation. Everything perfect, from cleanliness to space organization.",
      initials: "CF",
      type: "Business"
    },
    {
      id: 9,
      name: "Matteo Santoro",
      location: "Bari",
      rating: 5,
      text: "Wonderful tourist trip! Casa Vacanze Giada is the perfect starting point to explore the beauties of Calabria.",
      initials: "MS",
      type: "Tourist"
    },
    {
      id: 10,
      name: "Alessandra Ricci",
      location: "Genoa",
      rating: 5,
      text: "Unforgettable family vacation! Welcoming facility, excellent services and hospitality that makes you feel at home.",
      initials: "AR",
      type: "Family"
    }
  ]
};

const faqTranslations = {
  it: [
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
  ],
  en: [
    {
      id: 1,
      question: "How can I book the holiday home?",
      answer: "You can book by contacting us directly via WhatsApp at +39 327 982 4261, by email at info@casavacanzegiada.it or using the contact form on our website. We will respond quickly to confirm availability and provide you with all the necessary information."
    },
    {
      id: 2,
      question: "What services are included in the rate?",
      answer: "The rate includes: free WiFi, air conditioning, fully equipped kitchen, bed and bath linens, final cleaning, and access to all facility services. Only excess energy consumption and any requested extra services are excluded."
    },
    {
      id: 3,
      question: "Is it possible to cancel the booking?",
      answer: "Yes, we offer flexible cancellation conditions. For cancellations made up to 7 days before arrival, a 90% refund is provided. For cancellations within 7 days, the refund is 50%. In case of documented emergencies, we evaluate on a case-by-case basis."
    },
    {
      id: 4,
      question: "Is the holiday home suitable for families with children?",
      answer: "Absolutely yes! Our holiday home is perfect for families. We have safe spaces, play areas, and can provide cribs, high chairs and other necessary accessories upon request. The location is ideal for visiting family-friendly attractions in the area."
    },
    {
      id: 5,
      question: "How far is the holiday home from downtown Reggio Calabria?",
      answer: "Casa Vacanze Giada is located at Via Nicola Manfroce 39, about 10 minutes by car from the historic center of Reggio Calabria. The location is strategic: close to main services and attractions, but in a quiet area. Public transport is easily accessible and parking is available."
    }
  ]
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'it';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const useTranslatedReviews = () => {
  const { language } = useLanguage();
  return reviewsTranslations[language];
};

export const useTranslatedFAQ = () => {
  const { language } = useLanguage();
  return faqTranslations[language];
};