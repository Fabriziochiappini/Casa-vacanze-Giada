import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Settings } from 'lucide-react';
import { useLanguage } from '../contexts/language-context';
import { useQuery } from '@tanstack/react-query';
import { BookingCalendar } from './booking-calendar';
import { BookingForm } from './booking-form';
import { SyncPanel } from './sync-panel';
import { ScrollReveal } from './scroll-reveal';
import { DynamicBackground } from './dynamic-background';
import type { Availability } from '@shared/schema';

export function BookingSection() {
  const { t } = useLanguage();
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [totalPrice, setTotalPrice] = useState(0);
  const [pricePerNight, setPricePerNight] = useState(8000); // Default price in cents
  const [showSyncPanel, setShowSyncPanel] = useState(false);

  // Calculate booking details
  const nights = checkIn && checkOut ? Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)) : 0;

  // Fetch availability for selected dates
  const { data: availability = [] } = useQuery<Availability[]>({
    queryKey: ['/api/availability', checkIn?.toISOString().split('T')[0], checkOut?.toISOString().split('T')[0]],
    queryFn: async () => {
      if (!checkIn || !checkOut) return [];
      
      const response = await fetch(
        `/api/availability?startDate=${checkIn.toISOString().split('T')[0]}&endDate=${checkOut.toISOString().split('T')[0]}`
      );
      if (!response.ok) throw new Error('Failed to fetch availability');
      return response.json();
    },
    enabled: !!(checkIn && checkOut),
  });

  // Calculate total price and average price per night
  useEffect(() => {
    if (availability.length > 0) {
      const total = availability.reduce((sum, item) => sum + item.price, 0);
      const avgPrice = total / availability.length;
      setTotalPrice(total);
      setPricePerNight(avgPrice);
    }
  }, [availability]);

  const handleDateSelect = (newCheckIn: Date | null, newCheckOut: Date | null) => {
    setCheckIn(newCheckIn);
    setCheckOut(newCheckOut);
  };

  return (
    <section id="booking" className="py-20 relative overflow-hidden">
      <DynamicBackground />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-white/30"
            >
              <Calendar className="text-ocean-600" size={20} />
              <span className="text-ocean-800 font-semibold">{t('booking.badge')}</span>
            </motion.div>
            <h2 className="text-4xl font-bold gradient-heading mb-4">{t('booking.title')}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t('booking.subtitle')}</p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Calendar Section */}
          <div className="xl:col-span-2">
            <ScrollReveal delay={0.2}>
              <BookingCalendar
                checkIn={checkIn}
                checkOut={checkOut}
                onDateSelect={handleDateSelect}
              />
            </ScrollReveal>
          </div>

          {/* Booking Form Section */}
          <div className="xl:col-span-1">
            <ScrollReveal delay={0.4}>
              <BookingForm
                checkIn={checkIn}
                checkOut={checkOut}
                totalPrice={totalPrice}
                pricePerNight={pricePerNight}
                nights={nights}
              />
            </ScrollReveal>
          </div>
        </div>

        {/* Location Info */}
        <ScrollReveal delay={0.6}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-16 bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-ocean-600 rounded-full flex items-center justify-center">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold gradient-heading">Casa Vacanze Giada</h3>
                  <p className="text-gray-600">Via Nicola Manfroce 39, Reggio Calabria</p>
                </div>
              </div>
              
              <motion.button
                onClick={() => setShowSyncPanel(true)}
                className="flex items-center gap-2 px-4 py-2 bg-ocean-600 text-white rounded-lg hover:bg-ocean-700 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Settings size={18} />
                <span>Sync</span>
              </motion.button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="text-center p-4 bg-ocean-50 rounded-xl">
                <div className="font-semibold text-ocean-700 mb-1">Check-in</div>
                <div className="text-gray-600">Dalle 15:00</div>
              </div>
              <div className="text-center p-4 bg-ocean-50 rounded-xl">
                <div className="font-semibold text-ocean-700 mb-1">Check-out</div>
                <div className="text-gray-600">Entro le 11:00</div>
              </div>
              <div className="text-center p-4 bg-ocean-50 rounded-xl">
                <div className="font-semibold text-ocean-700 mb-1">Cancellazione</div>
                <div className="text-gray-600">Gratuita fino a 24h prima</div>
              </div>
            </div>
          </motion.div>
        </ScrollReveal>
      </div>
      
      {/* Sync Panel */}
      <AnimatePresence>
        {showSyncPanel && (
          <SyncPanel onClose={() => setShowSyncPanel(false)} />
        )}
      </AnimatePresence>
    </section>
  );
}