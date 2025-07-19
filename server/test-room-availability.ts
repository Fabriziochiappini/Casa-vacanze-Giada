import { storage } from './storage';

async function testRoomAvailability() {
  console.log('🧪 TEST disponibilità per stanza - Date 16-20 settembre 2025');
  
  const testDate = '2025-09-16';
  const rooms = await storage.getRooms(1); // Casa Vacanze Giada
  
  console.log('\n📋 Prenotazioni esistenti per settembre:');
  const bookings = await storage.getBookingsByDateRange('2025-09-01', '2025-09-30');
  bookings.forEach(booking => {
    console.log(`• ID ${booking.id}: ${booking.guestName} - Stanza ${booking.roomId} (${booking.checkIn} → ${booking.checkOut})`);
  });
  
  console.log('\n🏨 Test disponibilità per ogni stanza:');
  
  for (const room of rooms) {
    console.log(`\n--- ${room.name} (ID: ${room.id}) ---`);
    const availability = await storage.getAvailabilityByDateRange('2025-09-16', '2025-09-20', room.id);
    
    availability.forEach(day => {
      const status = day.available ? '✅ LIBERA' : '❌ OCCUPATA';
      console.log(`${day.date}: ${status}`);
    });
  }
}

testRoomAvailability().catch(console.error);