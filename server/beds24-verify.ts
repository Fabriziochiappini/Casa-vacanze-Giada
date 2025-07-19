async function verifyBookingsOnBeds24() {
  try {
    console.log('🔍 Verifica prenotazioni su pannello Beds24...');
    
    const response = await fetch('https://beds24.com/api/v2/bookings?propId=286075', {
      method: 'GET',
      headers: {
        'token': process.env.BEDS24_ACCESS_TOKEN || '',
        'Content-Type': 'application/json'
      }
    });

    if (response.ok) {
      const data = await response.json();
      console.log('📊 Prenotazioni su Beds24:', JSON.stringify(data, null, 2));
      
      // Cerca le nostre prenotazioni di test
      const testIds = ['72994211', '72994212', '72994213', '72994216'];
      if (data.data && Array.isArray(data.data)) {
        const foundBookings = data.data.filter((booking: any) => 
          testIds.includes(booking.bookId.toString()) ||
          booking.firstName === 'Mario' || 
          booking.firstName === 'Laura' ||
          booking.firstName === 'Giuseppe' ||
          booking.firstName === 'Francesca'
        );
        
        if (foundBookings.length > 0) {
          console.log(`✅ Trovate ${foundBookings.length} prenotazioni di test su Beds24:`);
          foundBookings.forEach((booking: any, index: number) => {
            console.log(`${index + 1}. ${booking.firstName} ${booking.lastName} - Check-in: ${booking.arrival} - Room: ${booking.roomId}`);
          });
        } else {
          console.log('⚠️ Nessuna prenotazione di test trovata nella lista');
        }
      }
    } else {
      console.log(`❌ Errore API: ${response.status} ${response.statusText}`);
    }
  } catch (error) {
    console.log('❌ Errore verifica:', error);
  }
}

verifyBookingsOnBeds24();