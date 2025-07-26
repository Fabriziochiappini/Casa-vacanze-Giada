import { storage } from './storage';
import { insertBookingSchema, insertAvailabilitySchema } from '../shared/schema';
import { z } from 'zod';

// Schema per la sincronizzazione con piattaforme esterne
const externalBookingSchema = z.object({
  platform: z.enum(['beds24', 'booking.com', 'airbnb', 'expedia', 'vrbo', 'custom']),
  externalId: z.string(),
  checkIn: z.string(),
  checkOut: z.string(),
  guestName: z.string(),
  guestEmail: z.string(),
  guestPhone: z.string().optional(),
  totalPrice: z.number(),
  status: z.enum(['confirmed', 'pending', 'cancelled']),
  adults: z.number(),
  children: z.number().optional(),
  notes: z.string().optional(),
});

export type ExternalBooking = z.infer<typeof externalBookingSchema>;

// Configurazione delle API esterne
const PLATFORM_CONFIGS = {
  'beds24': {
    apiUrl: 'https://beds24.com/api/v2',
    accessToken: process.env.BEDS24_ACCESS_TOKEN || '',
    refreshToken: process.env.BEDS24_REFRESH_TOKEN || '',
    // Supporto per multiple proprietà - la proprietà sarà determinata dinamicamente
    properties: [
      {
        propertyId: '286075',
        propKey: process.env.BEDS24_PROP_KEY || '',
        name: 'Casa Vacanze Giada'
      },
      {
        propertyId: '286186', 
        propKey: '286186_50112f2768eff42618f4868f6d24734699763d3e2aa80d6e',
        name: 'Casa Vacanze Seconda Proprietà'
      }
    ]
  },
  'booking.com': {
    apiUrl: process.env.BOOKING_API_URL || '',
    apiKey: process.env.BOOKING_API_KEY || '',
    hotelId: process.env.BOOKING_HOTEL_ID || '',
  },
  'airbnb': {
    apiUrl: process.env.AIRBNB_API_URL || '',
    apiKey: process.env.AIRBNB_API_KEY || '',
    listingId: process.env.AIRBNB_LISTING_ID || '',
  },
  'expedia': {
    apiUrl: process.env.EXPEDIA_API_URL || '',
    apiKey: process.env.EXPEDIA_API_KEY || '',
    propertyId: process.env.EXPEDIA_PROPERTY_ID || '',
  },
  'vrbo': {
    apiUrl: process.env.VRBO_API_URL || '',
    apiKey: process.env.VRBO_API_KEY || '',
    propertyId: process.env.VRBO_PROPERTY_ID || '',
  },
  'custom': {
    apiUrl: process.env.CUSTOM_API_URL || '',
    apiKey: process.env.CUSTOM_API_KEY || '',
    propertyId: process.env.CUSTOM_PROPERTY_ID || '',
  },
};

// Funzione per sincronizzare le prenotazioni da piattaforme esterne
export async function syncExternalBookings(platform: keyof typeof PLATFORM_CONFIGS): Promise<void> {
  try {
    const config = PLATFORM_CONFIGS[platform];
    
    if (!config.apiUrl || !config.apiKey) {
      throw new Error(`Configurazione mancante per ${platform}`);
    }

    const bookings = await fetchBookingsFromPlatform(platform, config);
    
    for (const booking of bookings) {
      await processExternalBooking(booking);
    }
    
    console.log(`✅ Sincronizzazione completata per ${platform}: ${bookings.length} prenotazioni`);
  } catch (error) {
    console.error(`❌ Errore sincronizzazione ${platform}:`, error);
    throw error;
  }
}

// Funzione per recuperare prenotazioni da una piattaforma specifica
async function fetchBookingsFromPlatform(
  platform: keyof typeof PLATFORM_CONFIGS,
  config: typeof PLATFORM_CONFIGS[keyof typeof PLATFORM_CONFIGS]
): Promise<ExternalBooking[]> {
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${config.apiKey}`,
  };

  let url = '';
  
  switch (platform) {
    case 'beds24':
      url = `${config.apiUrl}/bookings`;
      headers['token'] = config.accessToken;
      delete headers['Authorization']; // Beds24 V2 usa il token nell'header
      if (config.propertyId) {
        url += `?propId=${config.propertyId}`;
      }
      break;
    case 'booking.com':
      url = `${config.apiUrl}/reservations?hotel_id=${config.hotelId}`;
      break;
    case 'airbnb':
      url = `${config.apiUrl}/reservations?listing_id=${config.listingId}`;
      break;
    case 'expedia':
      url = `${config.apiUrl}/bookings?property_id=${config.propertyId}`;
      break;
    case 'vrbo':
      url = `${config.apiUrl}/bookings?property_id=${config.propertyId}`;
      break;
    case 'custom':
      url = `${config.apiUrl}/bookings?property_id=${config.propertyId}`;
      break;
  }

  const response = await fetch(url, { headers });
  
  if (!response.ok) {
    throw new Error(`API Error ${response.status}: ${response.statusText}`);
  }

  const data = await response.json();
  return transformPlatformData(platform, data);
}

// Trasforma i dati della piattaforma nel formato standardizzato
function transformPlatformData(platform: keyof typeof PLATFORM_CONFIGS, data: any): ExternalBooking[] {
  switch (platform) {
    case 'beds24':
      return data.bookings?.map((booking: any) => ({
        platform: 'beds24' as const,
        externalId: booking.bookId.toString(),
        checkIn: booking.arrival,
        checkOut: booking.departure,
        guestName: `${booking.firstName} ${booking.lastName}`,
        guestEmail: booking.email,
        guestPhone: booking.phone,
        totalPrice: parseFloat(booking.price),
        status: booking.status === 1 ? 'confirmed' : booking.status === 2 ? 'cancelled' : 'pending',
        adults: booking.numAdult || 1,
        children: booking.numChild || 0,
        notes: booking.notes || '',
      })) || [];
      
    case 'booking.com':
      return data.reservations?.map((res: any) => ({
        platform: 'booking.com' as const,
        externalId: res.reservation_id,
        checkIn: res.checkin_date,
        checkOut: res.checkout_date,
        guestName: `${res.guest_name.first_name} ${res.guest_name.last_name}`,
        guestEmail: res.guest_email,
        guestPhone: res.guest_phone,
        totalPrice: res.total_price,
        status: res.status,
        adults: res.adults,
        children: res.children,
        notes: res.special_requests,
      })) || [];
      
    case 'airbnb':
      return data.bookings?.map((booking: any) => ({
        platform: 'airbnb' as const,
        externalId: booking.id,
        checkIn: booking.start_date,
        checkOut: booking.end_date,
        guestName: booking.guest.name,
        guestEmail: booking.guest.email,
        guestPhone: booking.guest.phone,
        totalPrice: booking.total_price,
        status: booking.status,
        adults: booking.adults,
        children: booking.children,
        notes: booking.host_notes,
      })) || [];
      
    case 'expedia':
      return data.bookings?.map((booking: any) => ({
        platform: 'expedia' as const,
        externalId: booking.booking_id,
        checkIn: booking.checkin_date,
        checkOut: booking.checkout_date,
        guestName: booking.primary_guest.name,
        guestEmail: booking.primary_guest.email,
        guestPhone: booking.primary_guest.phone,
        totalPrice: booking.total_amount,
        status: booking.status,
        adults: booking.adults,
        children: booking.children,
        notes: booking.special_requests,
      })) || [];
      
    case 'vrbo':
      return data.bookings?.map((booking: any) => ({
        platform: 'vrbo' as const,
        externalId: booking.booking_id,
        checkIn: booking.arrival_date,
        checkOut: booking.departure_date,
        guestName: booking.traveler.name,
        guestEmail: booking.traveler.email,
        guestPhone: booking.traveler.phone,
        totalPrice: booking.total_amount,
        status: booking.status,
        adults: booking.adults,
        children: booking.children,
        notes: booking.special_requests,
      })) || [];
      
    case 'custom':
      return data.bookings?.map((booking: any) => ({
        platform: 'custom' as const,
        externalId: booking.id,
        checkIn: booking.check_in,
        checkOut: booking.check_out,
        guestName: booking.guest_name,
        guestEmail: booking.guest_email,
        guestPhone: booking.guest_phone,
        totalPrice: booking.total_price,
        status: booking.status,
        adults: booking.adults,
        children: booking.children,
        notes: booking.notes,
      })) || [];
      
    default:
      return [];
  }
}

// Processa una prenotazione esterna e la salva nel database locale
async function processExternalBooking(externalBooking: ExternalBooking): Promise<void> {
  try {
    // Verifica se la prenotazione esiste già
    const existingBookings = await storage.getBookings();
    const existingBooking = existingBookings.find(
      booking => booking.externalId === externalBooking.externalId && 
                booking.platform === externalBooking.platform
    );

    if (existingBooking) {
      console.log(`⚠️  Prenotazione esistente: ${externalBooking.externalId}`);
      return;
    }

    // Crea la prenotazione nel database locale
    const newBooking = {
      checkIn: externalBooking.checkIn,
      checkOut: externalBooking.checkOut,
      guestName: externalBooking.guestName,
      guestEmail: externalBooking.guestEmail,
      guestPhone: externalBooking.guestPhone || '',
      adults: externalBooking.adults,
      children: externalBooking.children || 0,
      totalPrice: externalBooking.totalPrice,
      status: externalBooking.status,
      platform: externalBooking.platform,
      externalId: externalBooking.externalId,
      notes: externalBooking.notes || '',
    };

    await storage.createBooking(newBooking);
    
    // Aggiorna la disponibilità per le date della prenotazione
    await updateAvailabilityForBooking(externalBooking.checkIn, externalBooking.checkOut);
    
    console.log(`✅ Prenotazione sincronizzata: ${externalBooking.externalId}`);
  } catch (error) {
    console.error(`❌ Errore processamento prenotazione ${externalBooking.externalId}:`, error);
  }
}

// Aggiorna la disponibilità per le date di una prenotazione
async function updateAvailabilityForBooking(checkIn: string, checkOut: string): Promise<void> {
  const startDate = new Date(checkIn);
  const endDate = new Date(checkOut);
  
  // Imposta come non disponibili tutte le date tra check-in e check-out
  for (let date = new Date(startDate); date < endDate; date.setDate(date.getDate() + 1)) {
    const dateStr = date.toISOString().split('T')[0];
    
    try {
      await storage.updateAvailability(dateStr, false);
    } catch (error) {
      // Se la data non esiste, la crea come non disponibile
      await storage.createAvailability({ date: dateStr, available: false });
    }
  }
}

// Funzione per sincronizzare specificamente Beds24 via iCal
export async function syncBeds24Calendar(): Promise<void> {
  const propertyId = process.env.BEDS24_PROPERTY_ID;
  if (!propertyId) {
    throw new Error('BEDS24_PROPERTY_ID non configurato');
  }

  // URL iCal pubblico di Beds24
  const icalUrl = `https://beds24.com/ical.php?propid=${propertyId}`;
  
  try {
    console.log(`🔄 Sincronizzando calendario Beds24...`);
    const response = await fetch(icalUrl);
    
    if (!response.ok) {
      throw new Error(`Errore nel recupero calendario iCal: ${response.status}`);
    }
    
    const icalData = await response.text();
    
    // Parsa il calendario iCal
    const bookings = parseICalData(icalData);
    
    // Salva le prenotazioni nel database
    for (const booking of bookings) {
      await processExternalBooking(booking);
    }
    
    console.log(`✅ Sincronizzate ${bookings.length} prenotazioni da Beds24`);
  } catch (error) {
    console.error('❌ Errore nella sincronizzazione Beds24:', error);
    throw error;
  }
}

// Parsa i dati iCal di Beds24 e converte in prenotazioni
function parseICalData(icalData: string): ExternalBooking[] {
  const bookings: ExternalBooking[] = [];
  const lines = icalData.split('\n');
  let currentEvent: any = null;
  
  for (const line of lines) {
    const trimmedLine = line.trim();
    
    if (trimmedLine === 'BEGIN:VEVENT') {
      currentEvent = {};
    } else if (trimmedLine === 'END:VEVENT' && currentEvent) {
      if (currentEvent.dtstart && currentEvent.dtend) {
        bookings.push({
          platform: 'beds24',
          externalId: currentEvent.uid || `beds24-${Date.now()}`,
          checkIn: formatICalDate(currentEvent.dtstart),
          checkOut: formatICalDate(currentEvent.dtend),
          guestName: currentEvent.summary || 'Ospite Beds24',
          guestEmail: '',
          guestPhone: '',
          totalPrice: 0,
          status: 'confirmed',
          adults: 1,
          children: 0,
          notes: currentEvent.description || ''
        });
      }
      currentEvent = null;
    } else if (currentEvent) {
      if (trimmedLine.startsWith('DTSTART:')) {
        currentEvent.dtstart = trimmedLine.substring(8);
      } else if (trimmedLine.startsWith('DTEND:')) {
        currentEvent.dtend = trimmedLine.substring(6);
      } else if (trimmedLine.startsWith('SUMMARY:')) {
        currentEvent.summary = trimmedLine.substring(8);
      } else if (trimmedLine.startsWith('DESCRIPTION:')) {
        currentEvent.description = trimmedLine.substring(12);
      } else if (trimmedLine.startsWith('UID:')) {
        currentEvent.uid = trimmedLine.substring(4);
      }
    }
  }
  
  return bookings;
}

// Converte una data iCal nel formato YYYY-MM-DD
function formatICalDate(icalDate: string): string {
  // Formato iCal: YYYYMMDD o YYYYMMDDTHHMMSS
  const dateOnly = icalDate.split('T')[0];
  const year = dateOnly.substring(0, 4);
  const month = dateOnly.substring(4, 6);
  const day = dateOnly.substring(6, 8);
  return `${year}-${month}-${day}`;
}

// Funzione per sincronizzare tutte le piattaforme configurate
export async function syncAllPlatforms(): Promise<void> {
  const platforms = Object.keys(PLATFORM_CONFIGS) as (keyof typeof PLATFORM_CONFIGS)[];
  
  for (const platform of platforms) {
    try {
      if (platform === 'beds24') {
        await syncBeds24Calendar();
      } else {
        await syncExternalBookings(platform);
      }
    } catch (error) {
      console.error(`❌ Errore sincronizzazione ${platform}:`, error);
    }
  }
}

// Funzione per inviare una prenotazione locale a Beds24
export async function sendBookingToBeds24(bookingId: number): Promise<void> {
  try {
    const booking = await storage.getBooking(bookingId);
    
    if (!booking) {
      throw new Error(`Prenotazione ${bookingId} non trovata`);
    }

    const config = PLATFORM_CONFIGS['beds24'];
    
    if (!config.apiUrl || !config.accessToken) {
      throw new Error(`Configurazione mancante per Beds24`);
    }

    // Aggiorna stato a "syncing"
    await storage.updateBookingSyncStatus(bookingId, 'syncing');

    const headers = {
      'Content-Type': 'application/json',
      'token': config.accessToken
    };

    // Formato API V2 per Beds24 bookings
    const checkInDate = new Date(booking.checkIn);
    const checkOutDate = new Date(booking.checkOut);
    
    // Separa nome e cognome se possibile
    const guestNameParts = booking.guestName.split(' ');
    const guestFirstName = guestNameParts.length > 1 ? guestNameParts[0] : '';
    const guestLastName = guestNameParts.length > 1 ? guestNameParts.slice(1).join(' ') : booking.guestName;
    
    // Ottieni i dati della stanza per il roomId corretto
    const room = await storage.getRoom(booking.roomId);
    const beds24RoomId = room ? room.beds24RoomId : '596605'; // Fallback alla Main Room se non trovata
    
    console.log(`🏨 Inviando prenotazione ${bookingId} a stanza ${room?.name} (${beds24RoomId})`);
    
    // L'API V2 si aspetta un array di prenotazioni con struttura completa
    const payload = [{
      propId: config.propertyId,
      roomId: parseInt(beds24RoomId), // Room ID dalla stanza selezionata dall'utente
      arrival: checkInDate.toISOString().split('T')[0],
      departure: checkOutDate.toISOString().split('T')[0],
      numAdult: booking.adults,
      numChild: booking.children,
      firstName: guestFirstName,
      lastName: guestLastName,
      email: booking.guestEmail,
      phone: booking.guestPhone || '',
      mobile: booking.guestPhone || '',
      price: (booking.totalPrice / 100).toFixed(2),
      notes: booking.specialRequests || '',
      status: 1, // 1 = Confermato, necessario per apparire nel calendario
      roomQty: 1,
      unitId: 1,
      source: 'Direct Website',
      referer: 'API',
      lang: 'it'
    }];
    
    const response = await fetch(`${config.apiUrl}/bookings`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
      await storage.updateBookingSyncStatus(bookingId, 'error', errorData.error || 'Errore sync');
      throw new Error(`API Error ${response.status}: ${errorData.error || response.statusText}`);
    }

    const result = await response.json();
    
    console.log(`📋 Risposta Beds24 per prenotazione ${bookingId}:`, JSON.stringify(result, null, 2));
    
    // Controlla se c'è un errore nella risposta (formato API V1)
    if (result.error) {
      await storage.updateBookingSyncStatus(bookingId, 'error', `Beds24 Error: ${result.error} (${result.errorCode || 'Unknown'})`);
      throw new Error(`Beds24 Error: ${result.error} (${result.errorCode || 'Unknown'})`);
    }
    
    // Gestisce il formato API V2 (array di risultati)
    if (Array.isArray(result) && result[0]) {
      const firstResult = result[0];
      
      // Se c'è un ID nella nuova prenotazione, anche se success=false per warnings
      if (firstResult.new?.id) {
        const beds24Id = firstResult.new.id.toString();
        await storage.updateBookingExternalId(bookingId, beds24Id);
        console.log(`✅ Prenotazione ${bookingId} creata su Beds24 - ID: ${beds24Id}`);
        
        // Log warnings if present
        if (firstResult.warnings?.length > 0) {
          console.log(`⚠️ Warnings per prenotazione ${bookingId}:`, firstResult.warnings);
        }
      } else if (firstResult.bookId) {
        // Formato alternativo
        await storage.updateBookingExternalId(bookingId, firstResult.bookId.toString());
        console.log(`✅ Prenotazione ${bookingId} creata su Beds24 - ID: ${firstResult.bookId}`);
      } else {
        console.log(`⚠️ Prenotazione ${bookingId} inviata ma nessun ID ricevuto`);
      }
    } else if (result.bookId) {
      // Formato API V1 per retrocompatibilità
      await storage.updateBookingExternalId(bookingId, result.bookId.toString());
      console.log(`✅ Prenotazione ${bookingId} creata su Beds24 - ID: ${result.bookId}`);
    } else {
      console.log(`⚠️ Prenotazione ${bookingId} inviata ma nessun ID ricevuto`);
    }
    
    await storage.updateBookingSyncStatus(bookingId, 'synced');
    
    console.log(`✅ Prenotazione ${bookingId} sincronizzata con successo`);
  } catch (error) {
    console.error(`❌ Errore invio prenotazione a Beds24:`, error);
    await storage.updateBookingSyncStatus(bookingId, 'error', error instanceof Error ? error.message : 'Errore sconosciuto');
    throw error;
  }
}

// Funzione per inviare una prenotazione locale a una piattaforma esterna
export async function sendBookingToPlatform(
  platform: keyof typeof PLATFORM_CONFIGS,
  booking: any
): Promise<void> {
  if (platform === 'beds24') {
    return await sendBookingToBeds24(booking.id);
  }
  
  // Per altre piattaforme, implementazione generica
  try {
    const bookingData = booking;
    
    if (!bookingData) {
      throw new Error(`Prenotazione ${booking.id} non trovata`);
    }

    const config = PLATFORM_CONFIGS[platform];
    
    if (!config.apiUrl || !config.apiKey) {
      throw new Error(`Configurazione mancante per ${platform}`);
    }

    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${config.apiKey}`,
    };

    const payload = transformBookingForPlatform(bookingData, platform);
    
    const response = await fetch(`${config.apiUrl}/bookings`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`API Error ${response.status}: ${response.statusText}`);
    }

    console.log(`✅ Prenotazione inviata a ${platform}: ${booking.id}`);
  } catch (error) {
    console.error(`❌ Errore invio prenotazione a ${platform}:`, error);
    throw error;
  }
}

// Trasforma una prenotazione locale nel formato richiesto dalla piattaforma
function transformBookingForPlatform(booking: any, platform: keyof typeof PLATFORM_CONFIGS): any {
  const config = PLATFORM_CONFIGS[platform];
  
  switch (platform) {
    case 'beds24':
      return {
        propId: config.propertyId,
        arrival: booking.checkIn,
        departure: booking.checkOut,
        firstName: booking.guestName.split(' ')[0],
        lastName: booking.guestName.split(' ').slice(1).join(' '),
        email: booking.guestEmail,
        phone: booking.guestPhone,
        price: booking.totalPrice,
        numAdult: booking.adults,
        numChild: booking.children,
        notes: booking.notes,
      };
      
    case 'booking.com':
      return {
        hotel_id: config.hotelId,
        checkin_date: booking.checkIn,
        checkout_date: booking.checkOut,
        guest_name: {
          first_name: booking.guestName.split(' ')[0],
          last_name: booking.guestName.split(' ').slice(1).join(' '),
        },
        guest_email: booking.guestEmail,
        guest_phone: booking.guestPhone,
        total_price: booking.totalPrice,
        adults: booking.adults,
        children: booking.children,
        special_requests: booking.notes,
      };
      
    case 'airbnb':
      return {
        listing_id: config.listingId,
        start_date: booking.checkIn,
        end_date: booking.checkOut,
        guest: {
          name: booking.guestName,
          email: booking.guestEmail,
          phone: booking.guestPhone,
        },
        total_price: booking.totalPrice,
        adults: booking.adults,
        children: booking.children,
        host_notes: booking.notes,
      };
      
    case 'custom':
      return {
        property_id: config.propertyId,
        check_in: booking.checkIn,
        check_out: booking.checkOut,
        guest_name: booking.guestName,
        guest_email: booking.guestEmail,
        guest_phone: booking.guestPhone,
        total_price: booking.totalPrice,
        adults: booking.adults,
        children: booking.children,
        notes: booking.notes,
      };
      
    default:
      return booking;
  }
}