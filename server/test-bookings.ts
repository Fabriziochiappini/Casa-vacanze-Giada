import { storage } from './storage';
import { sendBookingToPlatform } from './booking-sync';

async function testBookings() {
  console.log('🧪 INIZIO TEST PRENOTAZIONI - Fine Luglio 2025');
  
  // Date di test per la settimana prossima
  const testBookings = [
    {
      roomId: 1, // Main Room (596605)
      roomName: 'Main Room',
      beds24RoomId: '596605',
      checkIn: '2025-07-26',
      checkOut: '2025-07-29',
      guestName: 'Mario Rossi',
      guestEmail: 'mario.rossi@email.com',
      guestPhone: '+39 331 1234567',
      adults: 4,
      children: 1,
      totalPrice: 25500, // 3 notti x €85
      specialRequests: 'Test prenotazione Main Room'
    },
    {
      roomId: 7, // Double Room (596831)  
      roomName: 'Double Room',
      beds24RoomId: '596831',
      checkIn: '2025-07-27',
      checkOut: '2025-07-30', 
      guestName: 'Laura Bianchi',
      guestEmail: 'laura.bianchi@email.com',
      guestPhone: '+39 338 2345678',
      adults: 2,
      children: 0,
      totalPrice: 19500, // 3 notti x €65
      specialRequests: 'Test prenotazione Double Room'
    },
    {
      roomId: 8, // Triple Room (596832)
      roomName: 'Triple Room', 
      beds24RoomId: '596832',
      checkIn: '2025-07-28',
      checkOut: '2025-07-31',
      guestName: 'Giuseppe Verde',
      guestEmail: 'giuseppe.verde@email.com',
      guestPhone: '+39 347 3456789',
      adults: 3,
      children: 0,
      totalPrice: 28500, // 3 notti x €95
      specialRequests: 'Test prenotazione Triple Room'
    },
    {
      roomId: 9, // Twin Room (596833)
      roomName: 'Twin Room',
      beds24RoomId: '596833', 
      checkIn: '2025-07-29',
      checkOut: '2025-08-01',
      guestName: 'Francesca Neri',
      guestEmail: 'francesca.neri@email.com',
      guestPhone: '+39 342 4567890',
      adults: 2,
      children: 0,
      totalPrice: 21000, // 3 notti x €70
      specialRequests: 'Test prenotazione Twin Room'
    }
  ];

  for (const booking of testBookings) {
    console.log(`\n📋 Testing ${booking.roomName}...`);
    
    try {
      // Crea prenotazione nel database
      const newBooking = await storage.createBooking({
        roomId: booking.roomId,
        propertyId: 1,
        beds24RoomId: booking.beds24RoomId,
        checkIn: booking.checkIn,
        checkOut: booking.checkOut,
        guestName: booking.guestName,
        guestEmail: booking.guestEmail,
        guestPhone: booking.guestPhone,
        adults: booking.adults,
        children: booking.children,
        totalPrice: booking.totalPrice,
        pricePerNight: Math.round(booking.totalPrice / 3),
        nights: 3,
        specialRequests: booking.specialRequests,
        platform: 'direct',
        status: 'confirmed',
        syncStatus: 'pending'
      });

      console.log(`✅ Prenotazione creata nel database: ID ${newBooking.id}`);

      // Sincronizza con Beds24
      console.log('🔄 Sincronizzazione con Beds24...');
      await sendBookingToPlatform('beds24', newBooking);
      
      console.log(`✅ Test ${booking.roomName} completato`);
      
      // Pausa tra le prenotazioni
      await new Promise(resolve => setTimeout(resolve, 2000));
      
    } catch (error) {
      console.log(`❌ Errore test ${booking.roomName}:`, error);
    }
  }
  
  console.log('\n🏁 TEST COMPLETATO - Verifica su Beds24!');
}

testBookings().catch(console.error);