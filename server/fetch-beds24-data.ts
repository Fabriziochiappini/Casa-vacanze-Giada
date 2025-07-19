async function fetchBeds24PropertyData() {
  try {
    console.log('🔍 Recupero dati proprietà da Beds24...');
    
    const response = await fetch('https://beds24.com/api/v2/properties', {
      method: 'GET',
      headers: {
        'token': process.env.BEDS24_ACCESS_TOKEN || '',
        'Content-Type': 'application/json'
      }
    });

    if (response.ok) {
      const data = await response.json();
      console.log('🏨 Dati proprietà Beds24:', JSON.stringify(data, null, 2));
      
      // Cerca Casa Vacanze Giada
      const giada = data.find((prop: any) => prop.propId === '286075');
      if (giada && giada.rooms) {
        console.log('🏠 Stanze di Casa Vacanze Giada:');
        giada.rooms.forEach((room: any) => {
          console.log(`📋 ${room.name} (ID: ${room.roomId}) - Prezzo base: €${room.rateDefault || 'N/A'}`);
        });
      }
    } else {
      console.log(`❌ Errore API: ${response.status} ${response.statusText}`);
      const errorText = await response.text();
      console.log('Dettagli errore:', errorText);
    }
  } catch (error) {
    console.log('❌ Errore connessione:', error);
  }
}

fetchBeds24PropertyData();