import { db } from './db';
import { properties, rooms } from '../shared/schema';

async function setupProperties() {
  try {
    console.log('🏨 Configurando proprietà e stanze...');

    // Proprietà 1: Casa Vacanze Giada (esistente)
    const [property1] = await db.insert(properties).values({
      name: 'Casa Vacanze Giada',
      beds24PropertyId: '286075',
      beds24PropKey: process.env.BEDS24_PROP_KEY || '',
      address: 'Reggio Calabria, Italy'
    }).returning();

    // Room per proprietà 1 (quella attuale)
    await db.insert(rooms).values({
      propertyId: property1.id,
      name: 'Main Room',
      beds24RoomId: '596605',
      maxGuests: 6,
      basePrice: 8000 // €80.00 per notte
    });

    // Proprietà 2: Nuova proprietà
    const [property2] = await db.insert(properties).values({
      name: 'Casa Vacanze Seconda Proprietà',
      beds24PropertyId: '286186',
      beds24PropKey: '286186_50112f2768eff42618f4868f6d24734699763d3e2aa80d6e',
      address: 'Location TBD'
    }).returning();

    // Stanze per proprietà 2
    const rooms2 = [
      {
        propertyId: property2.id,
        name: 'Double Room',
        beds24RoomId: '596831',
        maxGuests: 2,
        basePrice: 7000 // €70.00 per notte
      },
      {
        propertyId: property2.id,
        name: 'Triple Room',
        beds24RoomId: '596832',
        maxGuests: 3,
        basePrice: 9000 // €90.00 per notte
      },
      {
        propertyId: property2.id,
        name: 'Twin Room',
        beds24RoomId: '596833',
        maxGuests: 2,
        basePrice: 7500 // €75.00 per notte
      }
    ];

    for (const room of rooms2) {
      await db.insert(rooms).values(room);
    }

    console.log('✅ Proprietà e stanze configurate con successo!');
    console.log(`📍 Proprietà 1: ${property1.name} (ID: ${property1.id})`);
    console.log(`📍 Proprietà 2: ${property2.name} (ID: ${property2.id})`);
    console.log('🛏️  Stanze create per entrambe le proprietà');

    // Mostra riepilogo
    const allRooms = await db.select().from(rooms);
    console.log('\n🏠 RIEPILOGO STANZE:');
    for (const room of allRooms) {
      console.log(`   - ${room.name} (Beds24 ID: ${room.beds24RoomId}) - Max ${room.maxGuests} ospiti - €${room.basePrice/100}/notte`);
    }

  } catch (error) {
    console.error('❌ Errore configurazione proprietà:', error);
  }
}

// Esegui se chiamato direttamente
if (import.meta.url === `file://${process.argv[1]}`) {
  setupProperties();
}

export { setupProperties };