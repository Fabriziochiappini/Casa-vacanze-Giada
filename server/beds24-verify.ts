// Test per verificare che le prenotazioni arrivino su Beds24
import { storage } from './storage';

const BEDS24_CONFIG = {
  apiKey: 'x8Xdcl8ZmGB48zvXtromBnuvmC4VheJzCYCPGGgZhDqSvkpce9SCQuU3MlI3k7XgbUJl9o7nwYyHV9VyoFj03xENhYQfMYj2maKZVObHS0jNb5IEtf+yNA/9YGBTi4rrC89T+vpTuUpp/JEuSoDpuanIDZ1ewrHaUYQfnABz3IY=',
  propKey: process.env.BEDS24_PROP_KEY || '',
  propertyId: '286075'
};

export async function checkBeds24Bookings(): Promise<void> {
  try {
    console.log('🔍 Verificando prenotazioni su Beds24...');
    
    // Legge le prenotazioni da Beds24 usando getBookings
    const headers = {
      'Content-Type': 'application/json',
    };
    
    const payload = {
      authentication: {
        apiKey: BEDS24_CONFIG.apiKey,
        propKey: BEDS24_CONFIG.propKey
      },
      propId: BEDS24_CONFIG.propertyId,
      // Prendiamo le prenotazioni degli ultimi 30 giorni
      dateFrom: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      dateTo: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };
    
    console.log('📡 Chiamando Beds24 getBookings...');
    const response = await fetch('https://api.beds24.com/json/getBookings', {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
      console.error(`❌ Errore API Beds24 ${response.status}:`, errorData);
      return;
    }

    const result = await response.json();
    console.log('📋 Risposta Beds24:', JSON.stringify(result, null, 2));
    
    // Verifica se ci sono le nostre prenotazioni sincronizzate
    const localBookings = await storage.getBookings();
    const syncedBookings = localBookings.filter(b => b.syncStatus === 'synced');
    
    console.log(`\n📊 RIEPILOGO VERIFICA:`);
    console.log(`- Prenotazioni locali sincronizzate: ${syncedBookings.length}`);
    console.log(`- Prenotazioni trovate su Beds24: ${Array.isArray(result) ? result.length : 0}`);
    
    if (syncedBookings.length > 0) {
      console.log('\n🔍 Prenotazioni sincronizzate:');
      syncedBookings.forEach(booking => {
        console.log(`  - #${booking.id}: ${booking.guestName} (${booking.checkIn} → ${booking.checkOut})`);
      });
    }
    
    if (Array.isArray(result) && result.length > 0) {
      console.log('\n📅 Prenotazioni su Beds24:');
      result.forEach((booking: any) => {
        console.log(`  - ID ${booking.bookId}: ${booking.guestFirstName} ${booking.guestName} (${booking.arrival} → ${booking.departure})`);
      });
      
      // Cerca corrispondenze per nome e date
      console.log('\n🔍 Verifica corrispondenze:');
      syncedBookings.forEach(localBooking => {
        const match = result.find((beds24Booking: any) => {
          const beds24Name = `${beds24Booking.guestFirstName || ''} ${beds24Booking.guestName || ''}`.trim();
          const localName = localBooking.guestName;
          return beds24Name.toLowerCase().includes(localName.toLowerCase()) ||
                 localName.toLowerCase().includes(beds24Name.toLowerCase());
        });
        
        if (match) {
          console.log(`  ✅ #${localBooking.id} (${localBooking.guestName}) → TROVATA su Beds24 (ID: ${match.bookId})`);
        } else {
          console.log(`  ❌ #${localBooking.id} (${localBooking.guestName}) → NON TROVATA su Beds24`);
        }
      });
    }
    
  } catch (error) {
    console.error('❌ Errore verifica Beds24:', error);
  }
}

// Esegui la verifica
checkBeds24Bookings();