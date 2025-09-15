import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Wifi, Tv, Coffee, Bath, BedDouble, Bed, Home, MapPin, X, CalendarDays } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useLanguage } from "@/contexts/language-context";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

// Import delle nuove immagini reali per Camera Artemide
import artemideImg1 from "@assets/WhatsApp Image 2025-09-13 at 15.50.04 (4)_1757953715935.jpeg";
import artemideImg2 from "@assets/WhatsApp Image 2025-09-13 at 15.50.04_1757953719941.jpeg";
import artemideImg3 from "@assets/WhatsApp Image 2025-09-13 at 15.50.04 (2)_1757953723696.jpeg";
import artemideImg4 from "@assets/WhatsApp Image 2025-09-13 at 15.50.04 (3)_1757953726811.jpeg";
import artemideImg5 from "@assets/IMG-20250825-WA0053_1757953739781.jpg";
import artemideImg6 from "@assets/IMG-20250825-WA0045_1757953744190.jpg";

// Import delle immagini reali per Camera Atena
import atenaImg1 from "@assets/IMG-20250825-WA0047_1757953333328.jpg";
import atenaImg2 from "@assets/IMG-20250825-WA0044_1757953358249.jpg";
import atenaImg3 from "@assets/IMG-20250825-WA0041_1757953385131.jpg";
import atenaImg4 from "@assets/IMG-20250825-WA0053_1757953388330.jpg";
import atenaImg5 from "@assets/IMG-20250825-WA0045_1757953394717.jpg";
import atenaImg6 from "@assets/IMG-20250825-WA0051_1757953413047.jpg";
import atenaImg7 from "@assets/IMG-20250825-WA0035_1757953417261.jpg";

// Import delle immagini reali per Camera Persefone
import persefonImg1 from "@assets/WhatsApp Image 2025-09-12 at 19.17.05 (4)_1757953851126.jpeg";
import persefonImg2 from "@assets/WhatsApp Image 2025-09-12 at 19.17.04 (1)_1757953904790.jpeg";
import persefonImg3 from "@assets/WhatsApp Image 2025-09-12 at 19.17.04_1757953904790.jpeg";
import persefonImg4 from "@assets/WhatsApp Image 2025-09-12 at 19.17.05 (3)_1757953904791.jpeg";
import persefonImg5 from "@assets/WhatsApp Image 2025-09-12 at 19.17.05_1757953904791.jpeg";
import persefonImg6 from "@assets/WhatsApp Image 2025-09-12 at 19.17.05 (1)_1757953921120.jpeg";
import persefonImg7 from "@assets/WhatsApp Image 2025-09-12 at 19.17.05 (2)_1757953925486.jpeg";

interface RoomFeature {
  icon: React.ComponentType<any>;
  label: string;
}

interface Room {
  id: string;
  name: string;
  features: RoomFeature[];
  images: string[];
  description: string;
  bedType: string;
  bathroom: string;
}

function ImageSlider({ images, roomName, onImageClick }: { images: string[]; roomName: string; onImageClick?: (index: number) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToImage = (index: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentIndex(index);
  };

  const handleImageClick = () => {
    onImageClick?.(currentIndex);
  };

  return (
    <div className="relative w-full h-80 rounded-2xl overflow-hidden group">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 300 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -300 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 cursor-pointer"
          onClick={handleImageClick}
          data-testid={`image-click-${roomName.toLowerCase().replace(' ', '-')}`}
        >
          <img
            src={images[currentIndex]}
            alt={`${roomName} - Image ${currentIndex + 1}`}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevImage}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 z-10"
        data-testid={`prev-image-${roomName.toLowerCase()}`}
      >
        <ChevronLeft size={20} />
      </button>

      <button
        onClick={nextImage}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 z-10"
        data-testid={`next-image-${roomName.toLowerCase()}`}
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={(e) => goToImage(index, e)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-white shadow-lg scale-125"
                : "bg-white/50 hover:bg-white/75"
            }`}
            data-testid={`dot-${roomName.toLowerCase()}-${index}`}
          />
        ))}
      </div>

      {/* Image Counter */}
      <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium z-10">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
}

// Lightbox Component
function ImageLightbox({ isOpen, onClose, images, roomName, initialIndex = 0 }: {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  roomName: string;
  initialIndex?: number;
}) {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  // Update current index when initialIndex changes
  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, images.length]);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="fixed inset-0 left-0 top-0 translate-x-0 translate-y-0 w-screen h-screen max-w-none m-0 p-0 bg-black/95 border-none rounded-none overflow-hidden focus:outline-none">
        {/* Hidden accessibility elements */}
        <DialogTitle className="sr-only">{`${roomName} - ${t('rooms.lightbox.imageGallery')}`}</DialogTitle>
        <DialogDescription className="sr-only">
          {`${t('rooms.lightbox.viewing')} ${currentIndex + 1} ${t('rooms.lightbox.of')} ${images.length} ${roomName}`}
        </DialogDescription>

        <div className="relative w-full h-full flex items-center justify-center">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300 hover:scale-110 backdrop-blur-sm"
            data-testid="button-lightbox-close"
            aria-label="Close lightbox"
          >
            <X size={20} />
          </button>

          {/* Image Container */}
          <div className="relative w-full h-full flex items-center justify-center p-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative w-full h-full flex items-center justify-center"
              >
                <img
                  src={images[currentIndex]}
                  alt={`${roomName} - Image ${currentIndex + 1}`}
                  className="max-w-full max-h-full object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-gradient-to-r from-ocean-600 to-jade-600 hover:from-ocean-700 hover:to-jade-700 text-white p-3 rounded-full shadow-xl transition-all duration-300 hover:scale-110 z-40"
                data-testid="button-lightbox-prev"
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-gradient-to-r from-ocean-600 to-jade-600 hover:from-ocean-700 hover:to-jade-700 text-white p-3 rounded-full shadow-xl transition-all duration-300 hover:scale-110 z-40"
                data-testid="button-lightbox-next"
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          {/* Image Counter and Room Name */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-lg backdrop-blur-sm">
            <div className="text-center">
              <div className="text-sm font-semibold">{roomName}</div>
              <div className="text-xs opacity-90">
                {currentIndex + 1} {t('rooms.lightbox.of')} {images.length}
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          {images.length > 1 && (
            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex space-x-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-white shadow-lg scale-125"
                      : "bg-white/50 hover:bg-white/75"
                  }`}
                  data-testid={`lightbox-dot-${index}`}
                  aria-label={`${t('rooms.lightbox.goToImage')} ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function RoomCard({ room }: { room: Room }) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const handleImageClick = (index: number) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden border border-gray-200/50 hover:shadow-2xl transition-all duration-500"
      >
        {/* Image Slider */}
        <ImageSlider images={room.images} roomName={room.name} onImageClick={handleImageClick} />

        {/* Room Content */}
        <div className="p-8">
        {/* Room Name */}
        <div className="mb-6">
          <h3 className="text-3xl font-bold gradient-heading mb-2">{room.name}</h3>
          <p className="text-gray-600 leading-relaxed">{room.description}</p>
        </div>

        {/* Room Details */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center space-x-3 p-3 bg-ocean-50 rounded-xl">
            <BedDouble className="text-ocean-600" size={20} />
            <span className="text-gray-700 font-medium">{room.bedType}</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-jade-50 rounded-xl">
            <Bath className="text-jade-600" size={20} />
            <span className="text-gray-700 font-medium">{room.bathroom}</span>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {room.features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex flex-col items-center p-4 bg-gradient-to-br from-ocean-50 to-jade-50 rounded-xl border border-gray-200/50 hover:border-ocean-300 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-ocean-600 rounded-full flex items-center justify-center mb-3 shadow-lg">
                <feature.icon size={24} className="text-white" />
              </div>
              <span className="text-sm font-semibold text-gray-700 text-center">
                {feature.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>

    {/* Lightbox */}
    <ImageLightbox
      isOpen={isLightboxOpen}
      onClose={() => setIsLightboxOpen(false)}
      images={room.images}
      roomName={room.name}
      initialIndex={lightboxIndex}
    />
  </>
  );
}

export function CamerePage() {
  const { t } = useLanguage();

  // Nuove immagini reali per Camera Artemide (nell'ordine fornito)
  const artemideImages = [
    artemideImg1, // Immagine 1
    artemideImg2, // Immagine 2
    artemideImg3, // Immagine 3
    artemideImg4, // Immagine 4
    artemideImg5, // Immagine 5 - Ingresso
    artemideImg6, // Immagine 6 - Vista panoramica dal balcone
  ];

  // Immagini reali per Camera Atena (riordinate: letto, interni, esterni)
  const atenaImages = [
    atenaImg1, // Letto - Camera da letto con copriletto rosso
    atenaImg2, // Interni - Soggiorno/cucina con tavolo e TV
    atenaImg3, // Interni - Bagno moderno con doccia
    atenaImg4, // Interni - Ingresso con porta blindata
    atenaImg5, // Esterni - Vista panoramica dal balcone verso il mare
    atenaImg6, // Esterni - Vista dal balcone con paesaggio urbano
    atenaImg7, // Esterni - Vista dal balcone con edifici
  ];

  // Immagini reali per Camera Persefone (nell'ordine fornito)
  const persefonImages = [
    persefonImg1, // Immagine 1
    persefonImg2, // Immagine 2
    persefonImg3, // Immagine 3
    persefonImg4, // Immagine 4
    persefonImg5, // Immagine 5
    persefonImg6, // Immagine 6
    persefonImg7, // Immagine 7
  ];

  const rooms: Room[] = [
    {
      id: "artemide",
      name: t('rooms.artemide.name'),
      bedType: t('rooms.artemide.bedType'),
      bathroom: t('rooms.artemide.bathroom'),
      description: t('rooms.artemide.description'),
      images: artemideImages,
      features: [
        { icon: Wifi, label: t('rooms.features.wifi') },
        { icon: Bed, label: t('rooms.features.singleBeds') },
        { icon: Tv, label: t('rooms.features.tvInternet') },
        { icon: Bath, label: t('rooms.features.sharedBathroom') },
      ],
    },
    {
      id: "atena",
      name: t('rooms.atena.name'),
      bedType: t('rooms.atena.bedType'),
      bathroom: t('rooms.atena.bathroom'),
      description: t('rooms.atena.description'),
      images: atenaImages,
      features: [
        { icon: Wifi, label: t('rooms.features.wifi') },
        { icon: BedDouble, label: t('rooms.features.doubleBed') },
        { icon: Home, label: t('rooms.features.balcony') },
        { icon: Tv, label: t('rooms.features.tv') },
      ],
    },
    {
      id: "persefone",
      name: t('rooms.persefone.name'),
      bedType: t('rooms.persefone.bedType'),
      bathroom: t('rooms.persefone.bathroom'),
      description: t('rooms.persefone.description'),
      images: persefonImages,
      features: [
        { icon: Wifi, label: t('rooms.features.wifi') },
        { icon: BedDouble, label: t('rooms.features.doubleBed') },
        { icon: Home, label: t('rooms.features.balcony') },
        { icon: Bath, label: t('rooms.features.privateBathroom') },
        { icon: Coffee, label: t('rooms.features.kitchenette') },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-ocean-50 via-white to-jade-50">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-ocean-200 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-jade-200 rounded-full filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="relative z-10 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold gradient-heading mb-6">
              {t('rooms.title')}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {t('rooms.subtitle')}
            </p>
          </motion.div>

          {/* Rooms Grid */}
          <div className="space-y-16">
            {rooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <RoomCard room={room} />
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-20"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-gray-200/50">
              <h2 className="text-3xl font-bold gradient-heading mb-6">
                {t('rooms.cta.title')}
              </h2>
              <p className="text-gray-600 mb-8 text-lg max-w-2xl mx-auto">
                {t('rooms.cta.description')}
              </p>
              <div className="flex gap-4 justify-center">
                <motion.a
                  href="/"
                  className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  data-testid="booking-cta-button"
                >
                  <CalendarDays size={20} className="mr-2" />
                  {t('rooms.actions.book')}
                </motion.a>
                
                <motion.button
                  onClick={() => {
                    const message = encodeURIComponent(t('whatsapp.message'));
                    const phoneNumber = "393279824261";
                    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
                    window.open(whatsappUrl, '_blank');
                  }}
                  className="inline-flex items-center px-8 py-4 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  data-testid="whatsapp-cta-button"
                >
                  <SiWhatsapp size={20} className="mr-2" />
                  {t('rooms.actions.whatsapp')}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}