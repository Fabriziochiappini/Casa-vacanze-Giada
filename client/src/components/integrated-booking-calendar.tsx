import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, X, Users, Euro, Check, AlertCircle, Clock, Building } from 'lucide-react';
import PropertyRoomSelector from './property-room-selector';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/language-context';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { format, addDays, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isAfter, isBefore, differenceInDays } from 'date-fns';
import { it, enUS } from 'date-fns/locale';

interface BookingFormData {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests: string;
}

interface AvailabilityDay {
  id: number;
  date: string;
  available: boolean;
  price: number;
  minStay: number;
  maxStay: number;
}

interface Room {
  id: number;
  propertyId: number;
  name: string;
  beds24RoomId: string;
  maxGuests: number;
  basePrice: number;
}

export default function IntegratedBookingCalendar() {
  const { language, t } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedCheckIn, setSelectedCheckIn] = useState<Date | null>(null);
  const [selectedCheckOut, setSelectedCheckOut] = useState<Date | null>(null);
  const [showBookingPanel, setShowBookingPanel] = useState(false);
  const [selectingCheckOut, setSelectingCheckOut] = useState(false);
  
  // Property and room selection state
  const [selectedPropertyId, setSelectedPropertyId] = useState<number | null>(null);
  const [selectedRoomId, setSelectedRoomId] = useState<number | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  
  const [formData, setFormData] = useState<BookingFormData>({
    checkIn: '',
    checkOut: '',
    adults: 2,
    children: 0,
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    specialRequests: ''
  });

  // Dynamic pricing based on selected room
  const basePrice = selectedRoom ? selectedRoom.basePrice / 100 : 80;

  // Get calendar month range
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Fetch availability for current month and selected room
  const { data: availability, isLoading } = useQuery({
    queryKey: ['calendar-availability', format(monthStart, 'yyyy-MM-dd'), format(monthEnd, 'yyyy-MM-dd'), selectedRoomId],
    queryFn: async () => {
      const roomParam = selectedRoomId ? `&roomId=${selectedRoomId}` : '';
      const response = await apiRequest('GET', `/api/availability?startDate=${format(monthStart, 'yyyy-MM-dd')}&endDate=${format(monthEnd, 'yyyy-MM-dd')}${roomParam}`);
      return response.json() as Promise<AvailabilityDay[]>;
    }
  });

  // Create availability map for quick lookup
  const availabilityMap = new Map(
    availability?.map(day => [day.date, day]) || []
  );

  // Handler for property/room selection
  const handleSelectionChange = (propertyId: number | null, roomId: number | null, roomData: Room | null) => {
    setSelectedPropertyId(propertyId);
    setSelectedRoomId(roomId);
    setSelectedRoom(roomData);
    
    // Reset dates when room changes to recalculate availability
    if (roomData && selectedCheckIn) {
      setSelectedCheckIn(null);
      setSelectedCheckOut(null);
      setSelectingCheckOut(false);
    }
    
    // Force refetch availability when room changes
    queryClient.invalidateQueries({ queryKey: ['calendar-availability'] });
  };

  // Calculate price and nights
  const nights = selectedCheckIn && selectedCheckOut ? 
    differenceInDays(selectedCheckOut, selectedCheckIn) : 0;
  const totalPrice = nights * basePrice;

  // Update form data when dates change
  useEffect(() => {
    if (selectedCheckIn && selectedCheckOut) {
      setFormData(prev => ({
        ...prev,
        checkIn: format(selectedCheckIn, 'yyyy-MM-dd'),
        checkOut: format(selectedCheckOut, 'yyyy-MM-dd')
      }));
    }
  }, [selectedCheckIn, selectedCheckOut]);

  // Check if booking period is available
  const isBookingAvailable = () => {
    if (!selectedCheckIn || !selectedCheckOut || !availability || !selectedRoom) return false;
    
    // Get dates between check-in and check-out (excluding checkout date)
    const bookingDays = eachDayOfInterval({ 
      start: selectedCheckIn, 
      end: addDays(selectedCheckOut, -1) 
    });
    
    const isAvailable = bookingDays.every(day => {
      const dayData = availabilityMap.get(format(day, 'yyyy-MM-dd'));
      return dayData?.available === true;
    });
    
    console.log(`🔍 Booking validation for ${selectedRoom.name}:`, {
      dates: bookingDays.map(d => format(d, 'yyyy-MM-dd')),
      availability: bookingDays.map(d => {
        const dayData = availabilityMap.get(format(d, 'yyyy-MM-dd'));
        return { date: format(d, 'yyyy-MM-dd'), available: dayData?.available };
      }),
      isAvailable
    });
    
    return isAvailable;
  };

  // Handle date selection
  const handleDateClick = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (isBefore(date, today)) return; // Can't select past dates
    
    // Check room selection first
    if (!selectedRoom) {
      toast({
        title: language === 'it' ? 'Seleziona una stanza' : 'Select a room',
        description: language === 'it' ? 'Devi prima selezionare una stanza per vedere la disponibilità.' : 'You must first select a room to see availability.',
        variant: "destructive"
      });
      return;
    }
    
    // Check if date is available for the selected room
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayData = availabilityMap.get(dateStr);
    
    if (!dayData?.available) {
      toast({
        title: language === 'it' ? 'Data non disponibile' : 'Date not available',
        description: language === 'it' ? `La data ${format(date, 'dd/MM/yyyy')} non è disponibile per ${selectedRoom.name}.` : `The date ${format(date, 'MM/dd/yyyy')} is not available for ${selectedRoom.name}.`,
        variant: "destructive"
      });
      return;
    }
    
    if (!selectingCheckOut && !selectedCheckIn) {
      // First click: select check-in
      setSelectedCheckIn(date);
      setSelectingCheckOut(true);
    } else if (selectingCheckOut && selectedCheckIn) {
      // Second click: select check-out
      if (isAfter(date, selectedCheckIn)) {
        setSelectedCheckOut(date);
        setSelectingCheckOut(false);
        setShowBookingPanel(true);
      } else {
        // If clicked date is before check-in, reset selection
        setSelectedCheckIn(date);
        setSelectedCheckOut(null);
      }
    } else {
      // Reset selection
      setSelectedCheckIn(date);
      setSelectedCheckOut(null);
      setSelectingCheckOut(true);
      setShowBookingPanel(false);
    }
  };

  // Reset selection
  const resetSelection = () => {
    setSelectedCheckIn(null);
    setSelectedCheckOut(null);
    setSelectingCheckOut(false);
    setShowBookingPanel(false);
    setFormData(prev => ({ ...prev, checkIn: '', checkOut: '' }));
  };

  // Get date status for styling
  const getDateStatus = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayData = availabilityMap.get(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (isBefore(date, today)) return 'past';
    if (!dayData) return 'loading';
    if (!dayData.available) return 'unavailable';
    if (selectedCheckIn && isSameDay(date, selectedCheckIn)) return 'checkin';
    if (selectedCheckOut && isSameDay(date, selectedCheckOut)) return 'checkout';
    if (selectedCheckIn && selectedCheckOut && isAfter(date, selectedCheckIn) && isBefore(date, selectedCheckOut)) return 'selected';
    return 'available';
  };

  // Booking mutation
  const createBookingMutation = useMutation({
    mutationFn: async (bookingData: BookingFormData) => {
      if (!selectedRoom) {
        throw new Error(language === 'it' ? 'Seleziona una proprietà e stanza prima di prenotare' : 'Please select a property and room before booking');
      }
      
      const response = await apiRequest('POST', '/api/bookings', {
        ...bookingData,
        totalPrice: totalPrice * 100,
        nights,
        pricePerNight: basePrice * 100,
        roomId: selectedRoom.id,
        propertyId: selectedRoom.propertyId,
        beds24RoomId: selectedRoom.beds24RoomId
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Errore nella prenotazione');
      }
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: language === 'it' ? 'Prenotazione confermata!' : 'Booking confirmed!',
        description: language === 'it' 
          ? 'La tua prenotazione è stata registrata e sarà sincronizzata con Beds24.'
          : 'Your booking has been registered and will be synchronized with Beds24.',
      });
      // Reset everything
      resetSelection();
      setFormData({
        checkIn: '',
        checkOut: '',
        adults: 2,
        children: 0,
        guestName: '',
        guestEmail: '',
        guestPhone: '',
        specialRequests: ''
      });
      // Refresh availability
      queryClient.invalidateQueries({ queryKey: ['calendar-availability'] });
    },
    onError: (error: any) => {
      toast({
        title: language === 'it' ? 'Errore nella prenotazione' : 'Booking error',
        description: error.message || (language === 'it' ? 'Si è verificato un errore' : 'An error occurred'),
        variant: 'destructive'
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedRoom) {
      toast({
        title: language === 'it' ? 'Proprietà non selezionata' : 'Property not selected',
        description: language === 'it' ? 'Seleziona una proprietà e stanza prima di prenotare' : 'Please select a property and room before booking',
        variant: 'destructive'
      });
      return;
    }
    
    if (!selectedCheckIn || !selectedCheckOut || !isBookingAvailable()) {
      toast({
        title: language === 'it' ? 'Date non valide' : 'Invalid dates',
        description: language === 'it' ? 'Seleziona date valide e disponibili' : 'Please select valid and available dates',
        variant: 'destructive'
      });
      return;
    }
    
    const totalGuests = formData.adults + formData.children;
    if (totalGuests > selectedRoom.maxGuests) {
      toast({
        title: language === 'it' ? 'Troppi ospiti' : 'Too many guests',
        description: language === 'it' 
          ? `La stanza selezionata accoglie massimo ${selectedRoom.maxGuests} ospiti` 
          : `The selected room accommodates maximum ${selectedRoom.maxGuests} guests`,
        variant: 'destructive'
      });
      return;
    }
    
    createBookingMutation.mutate(formData);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      {/* Property and Room Selector */}
      <PropertyRoomSelector 
        onSelectionChange={handleSelectionChange}
        selectedPropertyId={selectedPropertyId}
        selectedRoomId={selectedRoomId}
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar Section */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white/90 backdrop-blur-sm border-ocean-200 shadow-xl">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold bg-gradient-to-r from-ocean-600 to-jade-600 bg-clip-text text-transparent flex items-center gap-2">
                      <Calendar className="w-6 h-6 text-ocean-600" />
                      {language === 'it' ? 'Calendario Disponibilità' : 'Availability Calendar'}
                    </CardTitle>
                    <CardDescription className="text-ocean-600 mt-2">
                      {language === 'it' 
                        ? 'Seleziona le date per la tua prenotazione'
                        : 'Select dates for your booking'}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentMonth(addDays(currentMonth, -30))}
                      className="border-ocean-200 hover:bg-ocean-50"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <div className="text-lg font-semibold text-ocean-700 min-w-[140px] text-center">
                      {format(currentMonth, 'MMMM yyyy', { locale: language === 'it' ? it : enUS })}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentMonth(addDays(currentMonth, 30))}
                      className="border-ocean-200 hover:bg-ocean-50"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                {/* Selection Info */}
                {(selectedCheckIn || selectedCheckOut) && (
                  <div className="mt-4 p-3 bg-ocean-50 rounded-lg border border-ocean-200">
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-ocean-700">
                        {selectedCheckIn && !selectedCheckOut && (
                          <span className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            {language === 'it' ? 'Seleziona data di partenza' : 'Select checkout date'}
                          </span>
                        )}
                        {selectedCheckIn && selectedCheckOut && (
                          <span>
                            {format(selectedCheckIn, 'd MMM', { locale: language === 'it' ? it : enUS })} → {' '}
                            {format(selectedCheckOut, 'd MMM yyyy', { locale: language === 'it' ? it : enUS })} {' '}
                            ({nights} {language === 'it' ? 'notti' : 'nights'})
                          </span>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={resetSelection}
                        className="text-ocean-600 hover:text-ocean-700"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </CardHeader>
              <CardContent>
                {/* Days of week header */}
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'].map((day, i) => (
                    <div key={i} className="p-2 text-center text-sm font-medium text-ocean-600">
                      {language === 'it' ? day : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][i]}
                    </div>
                  ))}
                </div>
                
                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-1">
                  {/* Empty cells for days before month start */}
                  {Array.from({ length: monthStart.getDay() }).map((_, i) => (
                    <div key={i} className="p-2"></div>
                  ))}
                  
                  {/* Calendar days */}
                  {calendarDays.map((date) => {
                    const status = getDateStatus(date);
                    const dayData = availabilityMap.get(format(date, 'yyyy-MM-dd'));
                    
                    return (
                      <motion.button
                        key={date.toISOString()}
                        type="button"
                        onClick={() => handleDateClick(date)}
                        disabled={status === 'past' || status === 'unavailable'}
                        whileHover={status === 'available' ? { scale: 1.05 } : {}}
                        whileTap={status === 'available' ? { scale: 0.95 } : {}}
                        className={`
                          relative p-2 text-sm rounded-lg transition-all duration-200 min-h-[40px]
                          ${status === 'past' ? 'text-gray-300 cursor-not-allowed' : ''}
                          ${status === 'unavailable' ? 'bg-red-100 text-red-600 cursor-not-allowed' : ''}
                          ${status === 'available' ? 'hover:bg-ocean-100 text-ocean-700 cursor-pointer' : ''}
                          ${status === 'checkin' ? 'bg-ocean-500 text-white font-bold' : ''}
                          ${status === 'checkout' ? 'bg-jade-500 text-white font-bold' : ''}
                          ${status === 'selected' ? 'bg-ocean-200 text-ocean-800' : ''}
                          ${status === 'loading' ? 'bg-gray-100 text-gray-400' : ''}
                        `}
                      >
                        {format(date, 'd')}
                        {status === 'available' && dayData && (
                          <div className="absolute bottom-0 left-0 right-0 text-xs text-ocean-500">
                            €{dayData.price / 100}
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
                
                {/* Legend */}
                <div className="mt-6 flex flex-wrap gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-ocean-500 rounded"></div>
                    <span>{language === 'it' ? 'Check-in' : 'Check-in'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-jade-500 rounded"></div>
                    <span>{language === 'it' ? 'Check-out' : 'Check-out'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-ocean-200 rounded"></div>
                    <span>{language === 'it' ? 'Soggiorno' : 'Stay'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-100 border border-red-300 rounded"></div>
                    <span>{language === 'it' ? 'Non disponibile' : 'Unavailable'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Booking Panel */}
        <div className="lg:col-span-1">
          <AnimatePresence>
            {showBookingPanel && selectedCheckIn && selectedCheckOut && (
              <motion.div
                initial={{ opacity: 0, x: 300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 300 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <Card className="bg-white/95 backdrop-blur-sm border-ocean-200 shadow-xl sticky top-6">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl font-bold bg-gradient-to-r from-ocean-600 to-jade-600 bg-clip-text text-transparent">
                        {language === 'it' ? 'Completa la Prenotazione' : 'Complete Booking'}
                      </CardTitle>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowBookingPanel(false)}
                        className="text-ocean-600"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Booking Summary */}
                    <div className="p-3 bg-ocean-50 rounded-lg border border-ocean-200">
                      <div className="text-sm font-medium text-ocean-700 mb-2">
                        {language === 'it' ? 'Riepilogo Prenotazione' : 'Booking Summary'}
                      </div>
                      <div className="space-y-2 text-sm text-ocean-600">
                        {selectedRoom && (
                          <div className="flex items-center gap-2 text-ocean-700 font-medium">
                            <Building className="w-4 h-4" />
                            {selectedRoom.name} ({language === 'it' ? `Max ${selectedRoom.maxGuests} ospiti` : `Max ${selectedRoom.maxGuests} guests`})
                          </div>
                        )}
                        <div>{format(selectedCheckIn, 'd MMM yyyy', { locale: language === 'it' ? it : enUS })} → {format(selectedCheckOut, 'd MMM yyyy', { locale: language === 'it' ? it : enUS })}</div>
                        <div>{nights} {language === 'it' ? 'notti' : 'nights'} × €{basePrice}/{language === 'it' ? 'notte' : 'night'}</div>
                        <div className="font-bold text-ocean-800 text-base">
                          {language === 'it' ? 'Totale' : 'Total'}: €{totalPrice}
                        </div>
                      </div>
                    </div>

                    {/* Availability Status */}
                    <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                      {isBookingAvailable() ? (
                        <div className="flex items-center gap-2 text-green-700">
                          <Check className="w-4 h-4" />
                          <span className="text-sm font-medium">
                            {language === 'it' ? 'Date disponibili' : 'Dates available'}
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-red-700">
                          <AlertCircle className="w-4 h-4" />
                          <span className="text-sm font-medium">
                            {language === 'it' ? 'Date non disponibili' : 'Dates not available'}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Booking Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Guests */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                          <Label className="text-ocean-700 font-medium text-sm">
                            {language === 'it' ? 'Adulti' : 'Adults'}
                          </Label>
                          <Select value={formData.adults.toString()} onValueChange={(value) => setFormData(prev => ({ ...prev, adults: parseInt(value) }))}>
                            <SelectTrigger className="border-ocean-200 focus:border-ocean-400">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {[1, 2, 3, 4].map(num => (
                                <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-ocean-700 font-medium text-sm">
                            {language === 'it' ? 'Bambini' : 'Children'}
                          </Label>
                          <Select value={formData.children.toString()} onValueChange={(value) => setFormData(prev => ({ ...prev, children: parseInt(value) }))}>
                            <SelectTrigger className="border-ocean-200 focus:border-ocean-400">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {[0, 1, 2].map(num => (
                                <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Guest Details */}
                      <div className="space-y-3">
                        <div className="space-y-2">
                          <Label className="text-ocean-700 font-medium text-sm">
                            {language === 'it' ? 'Nome completo' : 'Full name'} *
                          </Label>
                          <Input
                            value={formData.guestName}
                            onChange={(e) => setFormData(prev => ({ ...prev, guestName: e.target.value }))}
                            className="border-ocean-200 focus:border-ocean-400"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-ocean-700 font-medium text-sm">
                            Email *
                          </Label>
                          <Input
                            type="email"
                            value={formData.guestEmail}
                            onChange={(e) => setFormData(prev => ({ ...prev, guestEmail: e.target.value }))}
                            className="border-ocean-200 focus:border-ocean-400"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-ocean-700 font-medium text-sm">
                            {language === 'it' ? 'Telefono' : 'Phone'}
                          </Label>
                          <Input
                            type="tel"
                            value={formData.guestPhone}
                            onChange={(e) => setFormData(prev => ({ ...prev, guestPhone: e.target.value }))}
                            className="border-ocean-200 focus:border-ocean-400"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-ocean-700 font-medium text-sm">
                            {language === 'it' ? 'Richieste speciali' : 'Special requests'}
                          </Label>
                          <Textarea
                            value={formData.specialRequests}
                            onChange={(e) => setFormData(prev => ({ ...prev, specialRequests: e.target.value }))}
                            className="border-ocean-200 focus:border-ocean-400 min-h-[80px]"
                            placeholder={language === 'it' ? 'Eventuali richieste...' : 'Any special requests...'}
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <Button
                        type="submit"
                        disabled={!isBookingAvailable() || createBookingMutation.isPending}
                        className="w-full bg-gradient-to-r from-ocean-600 to-jade-600 hover:from-ocean-700 hover:to-jade-700 text-white font-medium py-3"
                      >
                        {createBookingMutation.isPending ? (
                          <div className="flex items-center gap-2">
                            <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                            {language === 'it' ? 'Prenotazione...' : 'Booking...'}
                          </div>
                        ) : (
                          <>
                            <Euro className="w-4 h-4 mr-2" />
                            {language === 'it' ? `Prenota €${totalPrice}` : `Book €${totalPrice}`}
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Instructions when no dates selected */}
          {!showBookingPanel && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-ocean-200 shadow-lg">
                <CardContent className="p-6 text-center">
                  <Calendar className="w-12 h-12 text-ocean-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-ocean-700 mb-2">
                    {language === 'it' ? 'Seleziona le Date' : 'Select Dates'}
                  </h3>
                  <p className="text-ocean-600 text-sm">
                    {language === 'it' 
                      ? 'Clicca sul calendario per scegliere le date di arrivo e partenza'
                      : 'Click on the calendar to choose your arrival and departure dates'}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}