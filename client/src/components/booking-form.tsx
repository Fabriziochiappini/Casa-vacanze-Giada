import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, Mail, Phone, Users, MessageCircle, CreditCard, CheckCircle, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/language-context';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import type { InsertBooking } from '@shared/schema';

const bookingFormSchema = z.object({
  guestName: z.string().min(2, "Il nome deve contenere almeno 2 caratteri"),
  guestEmail: z.string().email("Inserisci un indirizzo email valido"),
  guestPhone: z.string().optional(),
  guests: z.number().min(1, "Almeno 1 ospite richiesto").max(8, "Massimo 8 ospiti"),
  specialRequests: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingFormSchema>;

interface BookingFormProps {
  checkIn: Date | null;
  checkOut: Date | null;
  totalPrice: number;
  pricePerNight: number;
  nights: number;
}

export function BookingForm({ checkIn, checkOut, totalPrice, pricePerNight, nights }: BookingFormProps) {
  const { t } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      guestName: '',
      guestEmail: '',
      guestPhone: '',
      guests: 2,
      specialRequests: '',
    },
  });

  const createBooking = useMutation({
    mutationFn: async (data: InsertBooking) => {
      return await apiRequest('/api/bookings', 'POST', data);
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['/api/bookings'] });
      queryClient.invalidateQueries({ queryKey: ['/api/availability'] });
      setIsSubmitted(true);
      toast({
        title: t('booking.success.title'),
        description: t('booking.success.message'),
      });
    },
    onError: (error) => {
      console.error('Booking error:', error);
      toast({
        title: t('booking.error.title'),
        description: t('booking.error.message'),
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: BookingFormData) => {
    if (!checkIn || !checkOut) {
      toast({
        title: 'Errore',
        description: t('booking.validation.dates'),
        variant: 'destructive',
      });
      return;
    }

    const bookingData: InsertBooking = {
      guestName: data.guestName,
      guestEmail: data.guestEmail,
      guestPhone: data.guestPhone || undefined,
      checkIn: checkIn.toISOString().split('T')[0],
      checkOut: checkOut.toISOString().split('T')[0],
      guests: data.guests,
      totalPrice: totalPrice,
      specialRequests: data.specialRequests || undefined,
    };

    createBooking.mutate(bookingData);
  };

  const formatPrice = (price: number) => {
    return `€${(price / 100).toFixed(2)}`;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('it-IT', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-8 shadow-2xl border border-white/20"
      >
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-green-100 rounded-full mx-auto flex items-center justify-center">
            <CheckCircle className="text-green-600" size={40} />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{t('booking.success.title')}</h3>
          <p className="text-gray-600 max-w-md mx-auto">{t('booking.success.message')}</p>
          <div className="p-4 bg-green-50 rounded-xl">
            <p className="text-sm text-green-800">
              <strong>Prenotazione ID:</strong> #{Date.now().toString().slice(-6)}
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  if (!checkIn || !checkOut) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-8 shadow-2xl border border-white/20"
      >
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-amber-100 rounded-full mx-auto flex items-center justify-center">
            <AlertCircle className="text-amber-600" size={40} />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">{t('booking.form.title')}</h3>
          <p className="text-gray-600">{t('booking.validation.dates')}</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl p-8 shadow-2xl border border-white/20"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-ocean-600 rounded-full flex items-center justify-center">
          <CreditCard className="text-white" size={24} />
        </div>
        <div>
          <h3 className="text-2xl font-bold gradient-heading">{t('booking.form.title')}</h3>
          <p className="text-gray-600">Completa i dettagli per la prenotazione</p>
        </div>
      </div>

      {/* Booking Summary */}
      <div className="mb-8 p-6 bg-ocean-50 rounded-xl">
        <h4 className="font-semibold text-gray-900 mb-4">Riepilogo prenotazione</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">{t('booking.calendar.checkin')}:</span>
            <span className="font-medium">{formatDate(checkIn)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">{t('booking.calendar.checkout')}:</span>
            <span className="font-medium">{formatDate(checkOut)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Notti:</span>
            <span className="font-medium">{nights}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">{t('booking.calendar.price')}:</span>
            <span className="font-medium">{formatPrice(pricePerNight)}</span>
          </div>
          <div className="border-t pt-2 mt-2">
            <div className="flex justify-between">
              <span className="font-semibold text-gray-900">{t('booking.form.total')}:</span>
              <span className="font-bold text-ocean-600 text-lg">{formatPrice(totalPrice)}</span>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Guest Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('booking.form.name')} *
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              {...form.register('guestName')}
              type="text"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 transition-colors"
              placeholder="Mario Rossi"
            />
          </div>
          {form.formState.errors.guestName && (
            <p className="mt-1 text-sm text-red-600">{form.formState.errors.guestName.message}</p>
          )}
        </div>

        {/* Guest Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('booking.form.email')} *
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              {...form.register('guestEmail')}
              type="email"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 transition-colors"
              placeholder="mario.rossi@email.com"
            />
          </div>
          {form.formState.errors.guestEmail && (
            <p className="mt-1 text-sm text-red-600">{form.formState.errors.guestEmail.message}</p>
          )}
        </div>

        {/* Guest Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('booking.form.phone')}
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              {...form.register('guestPhone')}
              type="tel"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 transition-colors"
              placeholder="+39 333 123 4567"
            />
          </div>
        </div>

        {/* Number of Guests */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('booking.form.guests')} *
          </label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <select
              {...form.register('guests', { valueAsNumber: true })}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 transition-colors"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                <option key={num} value={num}>{num} {num === 1 ? 'ospite' : 'ospiti'}</option>
              ))}
            </select>
          </div>
          {form.formState.errors.guests && (
            <p className="mt-1 text-sm text-red-600">{form.formState.errors.guests.message}</p>
          )}
        </div>

        {/* Special Requests */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('booking.form.requests')}
          </label>
          <div className="relative">
            <MessageCircle className="absolute left-3 top-3 text-gray-400" size={20} />
            <textarea
              {...form.register('specialRequests')}
              rows={3}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-ocean-500 transition-colors resize-none"
              placeholder="Eventuali richieste particolari..."
            />
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={createBooking.isPending}
          className="w-full bg-gradient-to-r from-ocean-600 to-ocean-700 text-white font-semibold py-4 px-6 rounded-xl hover:from-ocean-700 hover:to-ocean-800 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {createBooking.isPending ? t('booking.form.loading') : t('booking.form.submit')}
        </motion.button>
      </form>
    </motion.div>
  );
}