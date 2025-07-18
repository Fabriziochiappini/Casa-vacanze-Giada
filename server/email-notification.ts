import type { Booking } from "@shared/schema";

// Sistema di notifica email per nuove prenotazioni dirette
export async function sendBookingNotification(booking: Booking): Promise<void> {
  try {
    // Log dettagliato della prenotazione per il proprietario
    console.log('\n🏨 NUOVA PRENOTAZIONE DIRETTA 🏨');
    console.log('==========================================');
    console.log(`📅 Date: ${booking.checkIn} → ${booking.checkOut}`);
    console.log(`👤 Ospite: ${booking.guestName}`);
    console.log(`📧 Email: ${booking.guestEmail}`);
    console.log(`📱 Telefono: ${booking.guestPhone || 'Non fornito'}`);
    console.log(`👥 Ospiti: ${booking.adults} adulti, ${booking.children} bambini`);
    console.log(`💰 Totale: €${(booking.totalPrice / 100).toFixed(2)}`);
    console.log(`💬 Richieste: ${booking.specialRequests || 'Nessuna'}`);
    console.log(`🆔 ID Prenotazione: #${booking.id}`);
    console.log(`🌐 Piattaforma: ${booking.platform}`);
    console.log('==========================================\n');
    
    // In futuro qui si può integrare un servizio email come:
    // - Nodemailer con SMTP
    // - SendGrid
    // - Amazon SES
    // - Resend
    
  } catch (error) {
    console.error('Errore invio notifica prenotazione:', error);
  }
}

// Sistema di notifica per errori di sincronizzazione
export async function sendSyncErrorNotification(booking: Booking, error: string): Promise<void> {
  try {
    console.log('\n⚠️ ERRORE SINCRONIZZAZIONE BEDS24 ⚠️');
    console.log('==========================================');
    console.log(`🆔 Prenotazione: #${booking.id} - ${booking.guestName}`);
    console.log(`📅 Date: ${booking.checkIn} → ${booking.checkOut}`);
    console.log(`❌ Errore: ${error}`);
    console.log(`📝 Azione richiesta: Sincronizzare manualmente dal pannello gestione`);
    console.log('==========================================\n');
  } catch (err) {
    console.error('Errore invio notifica errore sync:', err);
  }
}

// Sistema di conferma sincronizzazione avvenuta con successo
export async function sendSyncSuccessNotification(booking: Booking): Promise<void> {
  try {
    console.log('\n✅ SINCRONIZZAZIONE BEDS24 COMPLETATA ✅');
    console.log('==========================================');
    console.log(`🆔 Prenotazione: #${booking.id} - ${booking.guestName}`);
    console.log(`📅 Date: ${booking.checkIn} → ${booking.checkOut}`);
    console.log(`🔄 Stato: Sincronizzata con Beds24`);
    console.log(`📱 La prenotazione è ora visibile su tutte le piattaforme`);
    console.log('==========================================\n');
  } catch (err) {
    console.error('Errore invio notifica successo sync:', err);
  }
}