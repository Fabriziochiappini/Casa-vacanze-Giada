import React, { useState, useEffect } from 'react';
import { Calendar, Users, MapPin, Check, Clock, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addDays, isSameDay, startOfWeek, endOfWeek, eachDayOfInterval, isBefore, isAfter } from 'date-fns';
import { it, enUS } from 'date-fns/locale';
import { useLanguage } from '../contexts/language-context';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '../hooks/use-toast';
import { apiRequest } from '../lib/queryClient';

interface Room {
  id: number;
  name: string;
  beds24RoomId: string;
  maxGuests: number;
  basePrice: number;
}

interface Availability {
  date: string;
  available: boolean;
  price: number;
  roomId?: number;
}

interface BookingData {
  checkIn: string;
  checkOut: string;
  roomId: number;
  adults: number;
  children: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
}

export default function ModernBookingSystem() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [guests, setGuests] = useState({ adults: 2, children: 0 });
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [availability, setAvailability] = useState<Availability[]>([]);
  const [isBookingFormOpen, setIsBookingFormOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bookingData, setBookingData] = useState<Partial<BookingData>>({});

  // Fetch rooms
  useEffect(() => {
    fetchRooms();
  }, []);

  // Fetch availability when room or month changes
  useEffect(() => {
    if (selectedRoom) {
      fetchAvailability();
    }
  }, [selectedRoom, currentMonth]);

  const fetchRooms = async () => {
    try {
      const response = await fetch('/api/rooms');
      const data = await response.json();
      setRooms(data);
      if (data.length > 0) {
        setSelectedRoom(data[0]);
      }
    } catch (error) {
      console.error('Error fetching rooms:', error);
    }
  };

  const fetchAvailability = async () => {
    if (!selectedRoom) return;
    
    const startDate = startOfWeek(currentMonth, { weekStartsOn: 1 });
    const endDate = endOfWeek(addDays(currentMonth, 35), { weekStartsOn: 1 });
    
    try {
      const response = await fetch(
        `/api/availability?startDate=${format(startDate, 'yyyy-MM-dd')}&endDate=${format(endDate, 'yyyy-MM-dd')}&roomId=${selectedRoom.id}`
      );
      const data = await response.json();
      setAvailability(data);
    } catch (error) {
      console.error('Error fetching availability:', error);
    }
  };

  const getDateAvailability = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return availability.find(a => a.date === dateStr);
  };

  const getDayPrice = (date: Date) => {
    const avail = getDateAvailability(date);
    return avail ? avail.price / 100 : selectedRoom?.basePrice ? selectedRoom.basePrice / 100 : 0;
  };

  const isDateAvailable = (date: Date) => {
    const avail = getDateAvailability(date);
    return avail ? avail.available : true;
  };

  const handleDateClick = (date: Date) => {
    if (!isDateAvailable(date) || isBefore(date, new Date())) return;

    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(date);
      setCheckOut(null);
    } else if (isBefore(date, checkIn)) {
      setCheckIn(date);
      setCheckOut(null);
    } else {
      setCheckOut(date);
    }
  };

  const calculateTotalPrice = () => {
    if (!checkIn || !checkOut || !selectedRoom) return 0;
    
    let total = 0;
    let currentDate = new Date(checkIn);
    
    while (isBefore(currentDate, checkOut)) {
      total += getDayPrice(currentDate);
      currentDate = addDays(currentDate, 1);
    }
    
    return total;
  };

  const getDaysInRange = () => {
    if (!checkIn || !checkOut) return 0;
    return Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
  };

  const handleBooking = async () => {
    if (!checkIn || !checkOut || !selectedRoom || !bookingData.guestName || !bookingData.guestEmail) {
      toast({
        title: "Errore",
        description: "Completa tutti i campi obbligatori",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    
    try {
      const booking = {
        propertyId: 1,
        roomId: selectedRoom.id,
        checkIn: format(checkIn, 'yyyy-MM-dd'),
        checkOut: format(checkOut, 'yyyy-MM-dd'),
        adults: guests.adults,
        children: guests.children,
        guestName: bookingData.guestName,
        guestEmail: bookingData.guestEmail,
        guestPhone: bookingData.guestPhone || '',
        specialRequests: bookingData.specialRequests || '',
        totalPrice: Math.round(calculateTotalPrice() * 100),
        platform: 'direct'
      };

      const response = await apiRequest('POST', '/api/bookings', booking);
      
      if (response.ok) {
        toast({
          title: "Prenotazione confermata!",
          description: "La tua prenotazione è stata inviata con successo",
        });
        
        // Reset form
        setCheckIn(null);
        setCheckOut(null);
        setBookingData({});
        setIsBookingFormOpen(false);
        fetchAvailability(); // Refresh availability
      } else {
        throw new Error('Errore nella prenotazione');
      }
    } catch (error) {
      toast({
        title: "Errore",
        description: "Si è verificato un errore durante la prenotazione",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const renderCalendar = () => {
    const startDate = startOfWeek(currentMonth, { weekStartsOn: 1 });
    const endDate = endOfWeek(addDays(currentMonth, 35), { weekStartsOn: 1 });
    const days = eachDayOfInterval({ start: startDate, end: endDate });

    const weekDays = language === 'it' 
      ? ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom']
      : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    return (
      <div className="bg-white rounded-2xl p-6 shadow-xl border border-blue-100">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setCurrentMonth(addDays(currentMonth, -30))}
            className="p-2 rounded-full hover:bg-blue-50 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-blue-600" />
          </button>
          <h3 className="text-lg font-semibold text-gray-800">
            {format(currentMonth, 'MMMM yyyy', { locale: language === 'it' ? it : enUS })}
          </h3>
          <button
            onClick={() => setCurrentMonth(addDays(currentMonth, 30))}
            className="p-2 rounded-full hover:bg-blue-50 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-blue-600" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-4">
          {weekDays.map(day => (
            <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {days.map(day => {
            const isAvailable = isDateAvailable(day);
            const isSelected = (checkIn && isSameDay(day, checkIn)) || (checkOut && isSameDay(day, checkOut));
            const isInRange = checkIn && checkOut && isAfter(day, checkIn) && isBefore(day, checkOut);
            const isPast = isBefore(day, new Date());
            const price = getDayPrice(day);

            return (
              <motion.button
                key={day.toISOString()}
                onClick={() => handleDateClick(day)}
                disabled={!isAvailable || isPast}
                whileHover={{ scale: isAvailable && !isPast ? 1.05 : 1 }}
                whileTap={{ scale: 0.95 }}
                className={`
                  relative p-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${isPast ? 'text-gray-300 cursor-not-allowed' :
                    !isAvailable ? 'text-red-400 bg-red-50 cursor-not-allowed line-through' :
                    isSelected ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg' :
                    isInRange ? 'bg-blue-100 text-blue-700' :
                    'hover:bg-blue-50 text-gray-700 cursor-pointer'
                  }
                `}
              >
                <div>{format(day, 'd')}</div>
                {isAvailable && !isPast && (
                  <div className="text-xs text-blue-600 font-semibold">
                    €{price}
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-4">
            {t('booking.title', 'Prenota il tuo soggiorno')}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('booking.subtitle', 'Scegli le tue date e scopri la magia di Casa Vacanze Giada')}
          </p>
        </motion.div>

        {/* Room Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            {t('booking.selectRoom', 'Seleziona la tua camera')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <motion.div
                key={room.id}
                onClick={() => setSelectedRoom(room)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  relative p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2
                  ${selectedRoom?.id === room.id 
                    ? 'border-yellow-400 bg-gradient-to-br from-yellow-50 to-yellow-100 shadow-xl' 
                    : 'border-blue-100 bg-white hover:border-blue-200 shadow-lg hover:shadow-xl'
                  }
                `}
              >
                {selectedRoom?.id === room.id && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">{room.name}</h3>
                  <div className="flex items-center text-gray-600">
                    <Users className="w-4 h-4 mr-1" />
                    <span className="text-sm">{room.maxGuests}</span>
                  </div>
                </div>
                <div className="text-2xl font-bold text-blue-600 mb-2">
                  €{(room.basePrice / 100).toFixed(0)}
                  <span className="text-sm text-gray-500 font-normal">/notte</span>
                </div>
                <div className="flex items-center text-yellow-400 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {selectedRoom && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Calendar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2"
            >
              {renderCalendar()}
            </motion.div>

            {/* Booking Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-blue-100">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  {t('booking.summary', 'Riepilogo prenotazione')}
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Camera:</span>
                    <span className="font-semibold">{selectedRoom.name}</span>
                  </div>
                  
                  {checkIn && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Check-in:</span>
                      <span className="font-semibold">
                        {format(checkIn, 'dd MMM yyyy', { locale: language === 'it' ? it : enUS })}
                      </span>
                    </div>
                  )}
                  
                  {checkOut && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Check-out:</span>
                      <span className="font-semibold">
                        {format(checkOut, 'dd MMM yyyy', { locale: language === 'it' ? it : enUS })}
                      </span>
                    </div>
                  )}
                  
                  {checkIn && checkOut && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Notti:</span>
                        <span className="font-semibold">{getDaysInRange()}</span>
                      </div>
                      
                      <div className="border-t pt-4">
                        <div className="flex items-center justify-between text-lg font-bold text-blue-600">
                          <span>Totale:</span>
                          <span>€{calculateTotalPrice().toFixed(2)}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {checkIn && checkOut && (
                  <motion.button
                    onClick={() => setIsBookingFormOpen(true)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-6 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white py-3 px-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    {t('booking.book', 'Prenota ora')}
                  </motion.button>
                )}
              </div>
            </motion.div>
          </div>
        )}

        {/* Booking Form Modal */}
        <AnimatePresence>
          {isBookingFormOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={() => setIsBookingFormOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
              >
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">
                  {t('booking.guestDetails', 'Dati ospite')}
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nome completo *
                    </label>
                    <input
                      type="text"
                      value={bookingData.guestName || ''}
                      onChange={(e) => setBookingData({...bookingData, guestName: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Mario Rossi"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={bookingData.guestEmail || ''}
                      onChange={(e) => setBookingData({...bookingData, guestEmail: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="mario@email.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Telefono
                    </label>
                    <input
                      type="tel"
                      value={bookingData.guestPhone || ''}
                      onChange={(e) => setBookingData({...bookingData, guestPhone: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="+39 123 456 7890"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ospiti
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Adulti</label>
                        <input
                          type="number"
                          min="1"
                          max={selectedRoom?.maxGuests}
                          value={guests.adults}
                          onChange={(e) => setGuests({...guests, adults: parseInt(e.target.value)})}
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Bambini</label>
                        <input
                          type="number"
                          min="0"
                          value={guests.children}
                          onChange={(e) => setGuests({...guests, children: parseInt(e.target.value)})}
                          className="w-full p-2 border border-gray-300 rounded-lg"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Richieste speciali
                    </label>
                    <textarea
                      value={bookingData.specialRequests || ''}
                      onChange={(e) => setBookingData({...bookingData, specialRequests: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows={3}
                      placeholder="Eventuali richieste speciali..."
                    />
                  </div>
                </div>
                
                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => setIsBookingFormOpen(false)}
                    className="flex-1 py-3 px-6 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    Annulla
                  </button>
                  <button
                    onClick={handleBooking}
                    disabled={loading}
                    className="flex-1 py-3 px-6 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50"
                  >
                    {loading ? 'Prenotando...' : 'Conferma'}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}