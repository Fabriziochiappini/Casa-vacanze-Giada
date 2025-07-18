import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Users, Euro, Check, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/language-context';
import { useMutation, useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { format, addDays, differenceInDays } from 'date-fns';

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

export default function DirectBooking() {
  const { language, t } = useLanguage();
  const { toast } = useToast();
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
  const [totalPrice, setTotalPrice] = useState(0);
  const [nights, setNights] = useState(0);

  const basePrice = 80; // €80 per night

  // Calculate total price when dates change
  useEffect(() => {
    if (formData.checkIn && formData.checkOut) {
      const nights = differenceInDays(new Date(formData.checkOut), new Date(formData.checkIn));
      setNights(nights);
      setTotalPrice(nights * basePrice);
    }
  }, [formData.checkIn, formData.checkOut]);

  // Check availability
  const { data: availability, isLoading: availabilityLoading } = useQuery({
    queryKey: ['availability', formData.checkIn, formData.checkOut],
    queryFn: async () => {
      const response = await apiRequest('GET', `/api/availability?startDate=${formData.checkIn}&endDate=${formData.checkOut}`);
      return response.json();
    },
    enabled: !!(formData.checkIn && formData.checkOut)
  });

  const createBookingMutation = useMutation({
    mutationFn: async (bookingData: BookingFormData) => {
      const response = await apiRequest('POST', '/api/bookings', {
        ...bookingData,
        totalPrice: totalPrice * 100, // Convert to cents
        nights,
        pricePerNight: basePrice * 100
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Errore nella prenotazione');
      }
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: language === 'it' ? 'Prenotazione confermata!' : 'Booking confirmed!',
        description: language === 'it' 
          ? 'La tua prenotazione è stata registrata e sarà sincronizzata con Beds24.'
          : 'Your booking has been registered and will be synchronized with Beds24.',
      });
      // Reset form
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
    if (!formData.checkIn || !formData.checkOut) {
      toast({
        title: language === 'it' ? 'Date mancanti' : 'Missing dates',
        description: language === 'it' ? 'Seleziona le date di check-in e check-out' : 'Please select check-in and check-out dates',
        variant: 'destructive'
      });
      return;
    }
    createBookingMutation.mutate(formData);
  };

  // Check availability excluding checkout date (guests leave that day, so it doesn't need to be available)
  const isAvailable = Array.isArray(availability) ? 
    availability.slice(0, -1).every((day: any) => day.available) : false;

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="bg-white/80 backdrop-blur-sm border-ocean-200 shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-ocean-600 to-jade-600 bg-clip-text text-transparent">
              {language === 'it' ? 'Prenota Direttamente' : 'Book Direct'}
            </CardTitle>
            <CardDescription className="text-lg text-ocean-600">
              {language === 'it' 
                ? 'Prenotazione diretta con sincronizzazione automatica'
                : 'Direct booking with automatic synchronization'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Date Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="checkin" className="flex items-center gap-2 text-ocean-700 font-medium">
                    <CalendarDays className="w-4 h-4" />
                    {language === 'it' ? 'Check-in' : 'Check-in'}
                  </Label>
                  <Input
                    id="checkin"
                    type="date"
                    value={formData.checkIn}
                    onChange={(e) => setFormData(prev => ({ ...prev, checkIn: e.target.value }))}
                    min={format(new Date(), 'yyyy-MM-dd')}
                    className="border-ocean-200 focus:border-ocean-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="checkout" className="flex items-center gap-2 text-ocean-700 font-medium">
                    <CalendarDays className="w-4 h-4" />
                    {language === 'it' ? 'Check-out' : 'Check-out'}
                  </Label>
                  <Input
                    id="checkout"
                    type="date"
                    value={formData.checkOut}
                    onChange={(e) => setFormData(prev => ({ ...prev, checkOut: e.target.value }))}
                    min={formData.checkIn || format(addDays(new Date(), 1), 'yyyy-MM-dd')}
                    className="border-ocean-200 focus:border-ocean-400"
                  />
                </div>
              </div>

              {/* Guests */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="adults" className="flex items-center gap-2 text-ocean-700 font-medium">
                    <Users className="w-4 h-4" />
                    {language === 'it' ? 'Adulti' : 'Adults'}
                  </Label>
                  <Select value={formData.adults.toString()} onValueChange={(value) => setFormData(prev => ({ ...prev, adults: parseInt(value) }))}>
                    <SelectTrigger className="border-ocean-200 focus:border-ocean-400">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="children" className="flex items-center gap-2 text-ocean-700 font-medium">
                    <Users className="w-4 h-4" />
                    {language === 'it' ? 'Bambini' : 'Children'}
                  </Label>
                  <Select value={formData.children.toString()} onValueChange={(value) => setFormData(prev => ({ ...prev, children: parseInt(value) }))}>
                    <SelectTrigger className="border-ocean-200 focus:border-ocean-400">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[0, 1, 2, 3, 4].map(num => (
                        <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Guest Details */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="guestName" className="text-ocean-700 font-medium">
                    {language === 'it' ? 'Nome completo' : 'Full name'} *
                  </Label>
                  <Input
                    id="guestName"
                    type="text"
                    value={formData.guestName}
                    onChange={(e) => setFormData(prev => ({ ...prev, guestName: e.target.value }))}
                    className="border-ocean-200 focus:border-ocean-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guestEmail" className="text-ocean-700 font-medium">
                    {language === 'it' ? 'Email' : 'Email'} *
                  </Label>
                  <Input
                    id="guestEmail"
                    type="email"
                    value={formData.guestEmail}
                    onChange={(e) => setFormData(prev => ({ ...prev, guestEmail: e.target.value }))}
                    className="border-ocean-200 focus:border-ocean-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="guestPhone" className="text-ocean-700 font-medium">
                    {language === 'it' ? 'Telefono' : 'Phone'}
                  </Label>
                  <Input
                    id="guestPhone"
                    type="tel"
                    value={formData.guestPhone}
                    onChange={(e) => setFormData(prev => ({ ...prev, guestPhone: e.target.value }))}
                    className="border-ocean-200 focus:border-ocean-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="specialRequests" className="text-ocean-700 font-medium">
                    {language === 'it' ? 'Richieste speciali' : 'Special requests'}
                  </Label>
                  <Textarea
                    id="specialRequests"
                    value={formData.specialRequests}
                    onChange={(e) => setFormData(prev => ({ ...prev, specialRequests: e.target.value }))}
                    className="border-ocean-200 focus:border-ocean-400 min-h-[100px]"
                    placeholder={language === 'it' ? 'Scrivi qui eventuali richieste speciali...' : 'Write any special requests here...'}
                  />
                </div>
              </div>

              {/* Availability Check */}
              {formData.checkIn && formData.checkOut && (
                <div className="p-4 bg-ocean-50 rounded-lg border border-ocean-200">
                  {availabilityLoading ? (
                    <div className="flex items-center gap-2 text-ocean-600">
                      <div className="animate-spin w-4 h-4 border-2 border-ocean-600 border-t-transparent rounded-full"></div>
                      {language === 'it' ? 'Controllo disponibilità...' : 'Checking availability...'}
                    </div>
                  ) : isAvailable ? (
                    <div className="flex items-center gap-2 text-green-600">
                      <Check className="w-4 h-4" />
                      {language === 'it' ? 'Disponibile' : 'Available'}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-red-600">
                      <AlertCircle className="w-4 h-4" />
                      {language === 'it' ? 'Non disponibile per le date selezionate' : 'Not available for selected dates'}
                    </div>
                  )}
                </div>
              )}

              {/* Price Summary */}
              {nights > 0 && (
                <div className="p-4 bg-jade-50 rounded-lg border border-jade-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-ocean-700">
                      {language === 'it' ? `${nights} notti × €${basePrice}/notte` : `${nights} nights × €${basePrice}/night`}
                    </span>
                    <span className="text-ocean-700">€{nights * basePrice}</span>
                  </div>
                  <div className="flex items-center justify-between font-bold text-lg">
                    <span className="text-ocean-800">
                      {language === 'it' ? 'Totale' : 'Total'}
                    </span>
                    <span className="text-ocean-800 flex items-center gap-1">
                      <Euro className="w-5 h-5" />
                      {totalPrice}
                    </span>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={!isAvailable || createBookingMutation.isPending}
                className="w-full bg-gradient-to-r from-ocean-600 to-jade-600 hover:from-ocean-700 hover:to-jade-700 text-white font-medium py-3 text-lg"
              >
                {createBookingMutation.isPending ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                    {language === 'it' ? 'Creazione prenotazione...' : 'Creating booking...'}
                  </div>
                ) : (
                  language === 'it' ? 'Prenota ora' : 'Book now'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}