import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, Check, X } from 'lucide-react';
import { useLanguage } from '../contexts/language-context';
import { useQuery } from '@tanstack/react-query';
import type { Availability } from '@shared/schema';

interface BookingCalendarProps {
  onDateSelect: (checkIn: Date | null, checkOut: Date | null) => void;
  checkIn: Date | null;
  checkOut: Date | null;
}

export function BookingCalendar({ onDateSelect, checkIn, checkOut }: BookingCalendarProps) {
  const { t } = useLanguage();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectingCheckOut, setSelectingCheckOut] = useState(false);

  const startDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
  const endDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 2, 0);

  const { data: availability = [] } = useQuery<Availability[]>({
    queryKey: ['/api/availability', startDate.toISOString().split('T')[0], endDate.toISOString().split('T')[0]],
    queryFn: async () => {
      const response = await fetch(
        `/api/availability?startDate=${startDate.toISOString().split('T')[0]}&endDate=${endDate.toISOString().split('T')[0]}`
      );
      if (!response.ok) throw new Error('Failed to fetch availability');
      return response.json();
    },
  });

  const availabilityMap = new Map(
    availability.map(item => [item.date, item])
  );

  const handleDateClick = (date: Date) => {
    if (!selectingCheckOut) {
      // Selecting check-in
      onDateSelect(date, null);
      setSelectingCheckOut(true);
    } else {
      // Selecting check-out
      if (checkIn && date > checkIn) {
        onDateSelect(checkIn, date);
        setSelectingCheckOut(false);
      }
    }
  };

  const resetSelection = () => {
    onDateSelect(null, null);
    setSelectingCheckOut(false);
  };

  const formatPrice = (price: number) => {
    return `€${(price / 100).toFixed(0)}`;
  };

  const isDateAvailable = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    const availability = availabilityMap.get(dateStr);
    return availability?.available || false;
  };

  const isDateInRange = (date: Date) => {
    if (!checkIn || !checkOut) return false;
    return date >= checkIn && date <= checkOut;
  };

  const renderCalendar = (monthOffset: number) => {
    const displayMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + monthOffset, 1);
    const firstDay = new Date(displayMonth.getFullYear(), displayMonth.getMonth(), 1);
    const lastDay = new Date(displayMonth.getFullYear(), displayMonth.getMonth() + 1, 0);
    const startOfWeek = new Date(firstDay);
    startOfWeek.setDate(firstDay.getDate() - firstDay.getDay());

    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < 42; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      
      if (date.getMonth() === displayMonth.getMonth()) {
        const dateStr = date.toISOString().split('T')[0];
        const availability = availabilityMap.get(dateStr);
        const isAvailable = availability?.available || false;
        const isPast = date < today;
        const isSelected = (checkIn && date.getTime() === checkIn.getTime()) || 
                          (checkOut && date.getTime() === checkOut.getTime());
        const isInRange = isDateInRange(date);

        days.push(
          <motion.button
            key={dateStr}
            onClick={() => !isPast && isAvailable && handleDateClick(date)}
            disabled={isPast || !isAvailable}
            className={`
              relative p-2 text-sm rounded-lg transition-all duration-200 min-h-[60px] flex flex-col items-center justify-center
              ${isPast 
                ? 'text-gray-300 cursor-not-allowed' 
                : isAvailable 
                  ? isSelected 
                    ? 'bg-ocean-600 text-white shadow-lg' 
                    : isInRange 
                      ? 'bg-ocean-100 text-ocean-800' 
                      : 'bg-white hover:bg-ocean-50 text-gray-700 border border-gray-200 hover:border-ocean-300'
                  : 'bg-red-50 text-red-400 cursor-not-allowed'
              }
            `}
            whileHover={!isPast && isAvailable ? { scale: 1.05 } : {}}
            whileTap={!isPast && isAvailable ? { scale: 0.95 } : {}}
          >
            <span className="font-medium">{date.getDate()}</span>
            {isAvailable && !isPast && availability && (
              <span className="text-xs text-ocean-600 font-medium">
                {formatPrice(availability.price)}
              </span>
            )}
            {isSelected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-ocean-600 rounded-full flex items-center justify-center"
              >
                <Check className="text-white" size={12} />
              </motion.div>
            )}
          </motion.button>
        );
      } else {
        days.push(<div key={`empty-${i}`} className="p-2" />);
      }
    }

    return (
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            {displayMonth.toLocaleDateString('it-IT', { month: 'long', year: 'numeric' })}
          </h3>
        </div>
        
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'].map(day => (
            <div key={day} className="text-center text-sm font-medium text-gray-500 p-2">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-1">
          {days}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-ocean-600 rounded-full flex items-center justify-center">
            <Calendar className="text-white" size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold gradient-heading">{t('booking.calendar.title')}</h2>
            <p className="text-gray-600">
              {selectingCheckOut ? t('booking.calendar.checkout') : t('booking.calendar.checkin')}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <ChevronLeft className="text-gray-600" size={20} />
          </button>
          <button
            onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <ChevronRight className="text-gray-600" size={20} />
          </button>
        </div>
      </div>

      {checkIn && (
        <div className="flex items-center gap-4 p-4 bg-ocean-50 rounded-lg">
          <div className="flex items-center gap-2">
            <span className="text-ocean-600 font-medium">{t('booking.calendar.checkin')}:</span>
            <span className="font-semibold">{checkIn.toLocaleDateString('it-IT')}</span>
          </div>
          {checkOut && (
            <div className="flex items-center gap-2">
              <span className="text-ocean-600 font-medium">{t('booking.calendar.checkout')}:</span>
              <span className="font-semibold">{checkOut.toLocaleDateString('it-IT')}</span>
            </div>
          )}
          <button
            onClick={resetSelection}
            className="ml-auto p-1 rounded-full hover:bg-red-100 transition-colors"
          >
            <X className="text-red-500" size={16} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {renderCalendar(0)}
        {renderCalendar(1)}
      </div>

      <div className="flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-white border border-gray-200 rounded"></div>
          <span>{t('booking.calendar.available')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-50 border border-red-200 rounded"></div>
          <span>{t('booking.calendar.unavailable')}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-ocean-600 rounded"></div>
          <span>Selezionato</span>
        </div>
      </div>
    </div>
  );
}