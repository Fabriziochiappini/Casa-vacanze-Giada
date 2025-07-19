async function fetchBeds24Rooms() {
  try {
    console.log('🔍 Recupero stanze da Beds24...');
    
    const response = await fetch('https://beds24.com/api/v2/rooms?propertyId=286075', {
      method: 'GET', 
      headers: {
        'token': process.env.BEDS24_ACCESS_TOKEN || '',
        'Content-Type': 'application/json'
      }
    });

    if (response.ok) {
      const data = await response.json();
      console.log('🏨 Dati stanze Beds24:', JSON.stringify(data, null, 2));
    } else {
      console.log(`❌ Errore API: ${response.status} ${response.statusText}`);
      const errorText = await response.text();
      console.log('Dettagli errore:', errorText);
    }
  } catch (error) {
    console.log('❌ Errore connessione:', error);
  }
}

fetchBeds24Rooms();