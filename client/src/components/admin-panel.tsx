import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Euro, Clock, CheckCircle, XCircle, RotateCcw, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/language-context';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { format } from 'date-fns';

interface Booking {
  id: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  totalPrice: number;
  status: string;
  specialRequests: string;
  platform: string;
  syncStatus: string;
  syncError: string | null;
  createdAt: string;
}

export default function AdminPanel() {
  const { language, t } = useLanguage();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch all bookings
  const { data: bookings, isLoading } = useQuery({
    queryKey: ['admin-bookings'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/bookings');
      return response.json();
    }
  });

  // Sync booking mutation
  const syncBookingMutation = useMutation({
    mutationFn: async (bookingId: number) => {
      const response = await apiRequest('POST', `/api/sync/booking/${bookingId}`);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Errore nella sincronizzazione');
      }
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: language === 'it' ? 'Sincronizzazione completata' : 'Sync completed',
        description: language === 'it' ? 'La prenotazione è stata sincronizzata con Beds24' : 'Booking synced with Beds24',
      });
      queryClient.invalidateQueries({ queryKey: ['admin-bookings'] });
    },
    onError: (error: any) => {
      toast({
        title: language === 'it' ? 'Errore sincronizzazione' : 'Sync error',
        description: error.message,
        variant: 'destructive'
      });
    }
  });

  const getStatusBadge = (status: string) => {
    const statusMap = {
      pending: { color: 'bg-yellow-100 text-yellow-800', text: language === 'it' ? 'In attesa' : 'Pending' },
      confirmed: { color: 'bg-green-100 text-green-800', text: language === 'it' ? 'Confermata' : 'Confirmed' },
      cancelled: { color: 'bg-red-100 text-red-800', text: language === 'it' ? 'Cancellata' : 'Cancelled' }
    };
    const statusInfo = statusMap[status as keyof typeof statusMap] || statusMap.pending;
    return <Badge className={statusInfo.color}>{statusInfo.text}</Badge>;
  };

  const getSyncStatusBadge = (syncStatus: string, syncError: string | null) => {
    if (syncError) {
      return <Badge className="bg-red-100 text-red-800">Error</Badge>;
    }
    const syncMap = {
      pending: { color: 'bg-gray-100 text-gray-800', text: 'Pending' },
      syncing: { color: 'bg-blue-100 text-blue-800', text: 'Syncing' },
      synced: { color: 'bg-green-100 text-green-800', text: 'Synced' },
      error: { color: 'bg-red-100 text-red-800', text: 'Error' }
    };
    const syncInfo = syncMap[syncStatus as keyof typeof syncMap] || syncMap.pending;
    return <Badge className={syncInfo.color}>{syncInfo.text}</Badge>;
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-6xl mx-auto p-6">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin w-8 h-8 border-4 border-ocean-600 border-t-transparent rounded-full"></div>
        </div>
      </div>
    );
  }

  const directBookings = bookings?.filter((b: Booking) => b.platform === 'direct') || [];
  const externalBookings = bookings?.filter((b: Booking) => b.platform !== 'direct') || [];

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="bg-white/80 backdrop-blur-sm border-ocean-200 shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-ocean-600 to-jade-600 bg-clip-text text-transparent">
              {language === 'it' ? 'Gestione Prenotazioni' : 'Booking Management'}
            </CardTitle>
            <CardDescription className="text-lg text-ocean-600">
              {language === 'it' 
                ? 'Pannello di controllo per gestire tutte le prenotazioni'
                : 'Control panel to manage all bookings'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="direct" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="direct">
                  {language === 'it' ? 'Prenotazioni Dirette' : 'Direct Bookings'} ({directBookings.length})
                </TabsTrigger>
                <TabsTrigger value="external">
                  {language === 'it' ? 'Prenotazioni Esterne' : 'External Bookings'} ({externalBookings.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="direct" className="space-y-4">
                {directBookings.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    {language === 'it' ? 'Nessuna prenotazione diretta' : 'No direct bookings'}
                  </div>
                ) : (
                  directBookings.map((booking: Booking) => (
                    <Card key={booking.id} className="border-l-4 border-l-ocean-500">
                      <CardContent className="p-4">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                          <div>
                            <h3 className="font-semibold text-ocean-800">{booking.guestName}</h3>
                            <p className="text-sm text-gray-600">{booking.guestEmail}</p>
                            <p className="text-sm text-gray-600">{booking.guestPhone}</p>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-ocean-600" />
                            <div className="text-sm">
                              <div>{format(new Date(booking.checkIn), 'dd/MM/yyyy')}</div>
                              <div className="text-gray-500">→ {format(new Date(booking.checkOut), 'dd/MM/yyyy')}</div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4 text-ocean-600" />
                              <span className="text-sm">{booking.adults}+{booking.children}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Euro className="w-4 h-4 text-ocean-600" />
                              <span className="text-sm font-medium">€{(booking.totalPrice / 100).toFixed(2)}</span>
                            </div>
                          </div>
                          
                          <div className="flex flex-col gap-2">
                            <div className="flex gap-2">
                              {getStatusBadge(booking.status)}
                              {getSyncStatusBadge(booking.syncStatus, booking.syncError)}
                            </div>
                            
                            <div className="flex gap-1">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => syncBookingMutation.mutate(booking.id)}
                                disabled={syncBookingMutation.isPending}
                                className="text-xs"
                              >
                                <RotateCcw className="w-3 h-3 mr-1" />
                                Sync
                              </Button>
                            </div>
                          </div>
                        </div>
                        
                        {booking.specialRequests && (
                          <div className="mt-3 p-2 bg-gray-50 rounded text-sm">
                            <strong>{language === 'it' ? 'Richieste:' : 'Requests:'}</strong> {booking.specialRequests}
                          </div>
                        )}
                        
                        {booking.syncError && (
                          <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-700">
                            <strong>Sync Error:</strong> {booking.syncError}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>

              <TabsContent value="external" className="space-y-4">
                {externalBookings.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    {language === 'it' ? 'Nessuna prenotazione esterna sincronizzata' : 'No external bookings synced'}
                  </div>
                ) : (
                  externalBookings.map((booking: Booking) => (
                    <Card key={booking.id} className="border-l-4 border-l-jade-500">
                      <CardContent className="p-4">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                          <div>
                            <h3 className="font-semibold text-jade-800">{booking.guestName}</h3>
                            <p className="text-sm text-gray-600">{booking.guestEmail}</p>
                            <Badge className="text-xs bg-jade-100 text-jade-800">{booking.platform}</Badge>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-jade-600" />
                            <div className="text-sm">
                              <div>{format(new Date(booking.checkIn), 'dd/MM/yyyy')}</div>
                              <div className="text-gray-500">→ {format(new Date(booking.checkOut), 'dd/MM/yyyy')}</div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4 text-jade-600" />
                              <span className="text-sm">{booking.adults}+{booking.children}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Euro className="w-4 h-4 text-jade-600" />
                              <span className="text-sm font-medium">€{(booking.totalPrice / 100).toFixed(2)}</span>
                            </div>
                          </div>
                          
                          <div className="flex flex-col gap-2">
                            {getStatusBadge(booking.status)}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}