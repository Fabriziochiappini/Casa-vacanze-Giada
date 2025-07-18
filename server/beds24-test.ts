import { syncExternalBookings } from './booking-sync';

// Test della connessione con Beds24
export async function testBeds24Connection(): Promise<void> {
  console.log('🔍 Testing Beds24 connection...');
  
  try {
    // Verifica le credenziali
    const apiKey = process.env.BEDS24_API_KEY;
    const invoiceKey = process.env.BEDS24_INVOICE_KEY;
    const propKey = process.env.BEDS24_PROP_KEY;
    const propertyId = process.env.BEDS24_PROPERTY_ID;
    
    console.log('📋 Credenziali configurate:');
    console.log('- API Key:', apiKey ? '✅ Presente' : '❌ Mancante');
    console.log('- Invoice Key:', invoiceKey ? '✅ Presente' : '❌ Mancante');
    console.log('- Property Key:', propKey ? '✅ Presente' : '❌ Mancante');
    console.log('- Property ID:', propertyId ? `✅ ${propertyId}` : '❌ Mancante');
    
    if (!apiKey || !invoiceKey || !propKey || !propertyId) {
      throw new Error('❌ Credenziali mancanti per Beds24');
    }
    
    // Test API call con autenticazione Beds24
    const headers = {
      'Content-Type': 'application/json',
      'token': apiKey,
    };
    
    const testUrl = `https://beds24.com/api/v2/bookings?propId=${propertyId}&invoiceKey=${invoiceKey}&propKey=${propKey}`;
    console.log('🌐 Testing API call:', testUrl);
    
    const response = await fetch(testUrl, { headers });
    
    console.log('📡 Response status:', response.status);
    console.log('📡 Response headers:', Object.fromEntries(response.headers.entries()));
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ API Error:', errorText);
      throw new Error(`API Error ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log('📊 Response data:', JSON.stringify(data, null, 2));
    
    console.log('✅ Beds24 connection test successful!');
    
    // Test sync
    console.log('🔄 Testing sync...');
    await syncExternalBookings('beds24');
    console.log('✅ Sync test completed!');
    
  } catch (error) {
    console.error('❌ Beds24 connection test failed:', error);
    throw error;
  }
}

// Test immediato
testBeds24Connection().catch(console.error);