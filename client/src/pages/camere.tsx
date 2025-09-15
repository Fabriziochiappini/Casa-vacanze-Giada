import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Wifi, Tv, Coffee, Bath, BedDouble, Bed, Home, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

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

function ImageSlider({ images, roomName }: { images: string[]; roomName: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToImage = (index: number) => {
    setCurrentIndex(index);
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
          className="absolute inset-0"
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
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
        data-testid={`prev-image-${roomName.toLowerCase()}`}
      >
        <ChevronLeft size={20} />
      </button>

      <button
        onClick={nextImage}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
        data-testid={`next-image-${roomName.toLowerCase()}`}
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToImage(index)}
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
      <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium">
        {currentIndex + 1} / {images.length}
      </div>
    </div>
  );
}

function RoomCard({ room }: { room: Room }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden border border-gray-200/50 hover:shadow-2xl transition-all duration-500"
    >
      {/* Image Slider */}
      <ImageSlider images={room.images} roomName={room.name} />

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
  );
}

export function CamerePage() {
  const { t } = useLanguage();

  // Placeholder images - will be replaced with actual room photos
  const placeholderImages = [
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop&crop=center",
    "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=600&fit=crop&crop=center",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop&crop=center",
    "https://images.unsplash.com/photo-1560448204-e1a3ecb4d097?w=800&h=600&fit=crop&crop=center",
  ];

  const rooms: Room[] = [
    {
      id: "artemide",
      name: "Camera Artemide",
      bedType: "2 Letti Singoli",
      bathroom: "Bagno Condiviso",
      description: "Camera confortevole con due letti singoli, perfetta per amici o colleghi in viaggio.",
      images: placeholderImages,
      features: [
        { icon: Wifi, label: "Wi-Fi" },
        { icon: Bed, label: "2 Letti Singoli" },
        { icon: Tv, label: "TV Internet" },
        { icon: Bath, label: "Bagno Condiviso" },
      ],
    },
    {
      id: "atena",
      name: "Camera Atena",
      bedType: "Letto Matrimoniale",
      bathroom: "Bagno Condiviso",
      description: "Camera elegante con letto matrimoniale e balcone con vista panoramica.",
      images: placeholderImages,
      features: [
        { icon: Wifi, label: "Wi-Fi" },
        { icon: BedDouble, label: "Letto Matrimoniale" },
        { icon: Home, label: "Balcone" },
        { icon: Tv, label: "TV" },
      ],
    },
    {
      id: "persefone",
      name: "Camera Persefone",
      bedType: "Letto Matrimoniale",
      bathroom: "Bagno Privato",
      description: "Camera premium con tutti i comfort: bagno privato, balcone e angolo cucina per la massima indipendenza.",
      images: placeholderImages,
      features: [
        { icon: Wifi, label: "Wi-Fi" },
        { icon: BedDouble, label: "Letto Matrimoniale" },
        { icon: Home, label: "Balcone" },
        { icon: Bath, label: "Bagno Privato" },
        { icon: Coffee, label: "Angolo Cucina" },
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
              <motion.a
                href="/contatti"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-ocean-600 to-jade-600 text-white font-semibold rounded-xl hover:from-ocean-700 hover:to-jade-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="contact-cta-button"
              >
                <MapPin size={20} className="mr-2" />
                {t('rooms.cta.button')}
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}