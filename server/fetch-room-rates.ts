import { storage } from './storage';

async function fetchRoomRatesFromBeds24() {
  const rooms = await storage.getRooms(1); // Casa Vacanze Giada
  const today = new Date().toISOString().split('T')[0];
  const endDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  console.log('🏨 Recupero prezzi reali da Beds24...');

  for (const room of rooms) {
    try {
      const response = await fetch(`https://beds24.com/api/v2/inventory/rates?roomId=${room.beds24RoomId}&dateFrom=${today}&dateTo=${endDate}`, {
        method: 'GET',
        headers: {
          'token': process.env.BEDS24_ACCESS_TOKEN || '',
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        console.log(`📊 Prezzi per ${room.name} (${room.beds24RoomId}):`, JSON.stringify(data, null, 2));
        
        // Estrai il prezzo medio se disponibile
        if (data && data.length > 0) {
          const rates = data.filter((rate: any) => rate.rate > 0);
          if (rates.length > 0) {
            const avgPrice = Math.round(rates.reduce((sum: number, rate: any) => sum + rate.rate, 0) / rates.length);
            console.log(`💰 Prezzo medio per ${room.name}: €${avgPrice / 100}`);
            
            // Aggiorna il database con il prezzo reale
            await storage.updateRoomPrice(room.id, avgPrice);
          }
        }
      } else {
        console.log(`❌ Errore recupero prezzi per ${room.name}: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.log(`❌ Errore chiamata API per ${room.name}:`, error);
    }
    
    // Pausa tra le chiamate per evitare rate limiting
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
}

// Esegui la funzione
fetchRoomRatesFromBeds24().catch(console.error);