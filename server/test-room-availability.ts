import { storage } from './storage';

async function testRoomAvailability() {
  console.log('🧪 TEST disponibilità per stanza - Date 1-5 settembre 2025 (Twin Room prenotata)');
  
  const rooms = await storage.getRooms(1); // Casa Vacanze Giada
  
  console.log('\n📋 Prenotazioni esistenti per settembre:');
  const bookings = await storage.getBookingsByDateRange('2025-09-01', '2025-09-30');
  bookings.forEach(booking => {
    const roomName = rooms.find(r => r.id === booking.roomId)?.name || 'Sconosciuta';
    console.log(`• ID ${booking.id}: ${booking.guestName} - ${roomName} (${booking.checkIn} → ${booking.checkOut})`);
  });
  
  console.log('\n🏨 Test disponibilità 1-5 settembre (Twin Room dovrebbe essere occupata 1-3):');
  
  for (const room of rooms) {
    console.log(`\n--- ${room.name} (ID: ${room.id}) ---`);
    const availability = await storage.getAvailabilityByDateRange('2025-09-01', '2025-09-05', room.id);
    
    availability.forEach(day => {
      const status = day.available ? '✅ LIBERA' : '❌ OCCUPATA';
      console.log(`${day.date}: ${status}`);
    });
  }
  
  console.log('\n🏨 Test disponibilità 16-20 settembre (Double Room dovrebbe essere occupata):');
  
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