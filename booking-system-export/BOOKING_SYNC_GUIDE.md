# Guida alla Sincronizzazione con Piattaforme Booking

## Panoramica

Il sistema di sincronizzazione permette di collegare Casa Vacanze Giada con le principali piattaforme di prenotazione online per sincronizzare automaticamente disponibilità, prezzi e prenotazioni.

## Piattaforme Supportate

### 1. Booking.com
- **API**: Partner API di Booking.com
- **Documentazione**: https://developers.booking.com/
- **Variabili necessarie**:
  - `BOOKING_API_URL`
  - `BOOKING_API_KEY`
  - `BOOKING_HOTEL_ID`

### 2. Airbnb
- **API**: Partner API di Airbnb
- **Documentazione**: https://www.airbnb.com/partner
- **Variabili necessarie**:
  - `AIRBNB_API_URL`
  - `AIRBNB_API_KEY`
  - `AIRBNB_LISTING_ID`

### 3. Expedia
- **API**: ExpediaGroup Partner API
- **Documentazione**: https://developers.expediagroup.com/
- **Variabili necessarie**:
  - `EXPEDIA_API_URL`
  - `EXPEDIA_API_KEY`
  - `EXPEDIA_PROPERTY_ID`

### 4. VRBO
- **API**: VRBO Partner API
- **Documentazione**: https://developers.vrbo.com/
- **Variabili necessarie**:
  - `VRBO_API_URL`
  - `VRBO_API_KEY`
  - `VRBO_PROPERTY_ID`

### 5. Custom API
- **API**: API personalizzata per altre piattaforme
- **Variabili necessarie**:
  - `CUSTOM_API_URL`
  - `CUSTOM_API_KEY`
  - `CUSTOM_PROPERTY_ID`

## Configurazione

### 1. Variabili d'Ambiente
Copia il file `.env.example` in `.env` e compila con le tue credenziali:

```bash
cp .env.example .env
```

### 2. Ottenere le Credenziali API

#### Booking.com
1. Registrati su https://developers.booking.com/
2. Richiedi l'accesso al Partner API
3. Ottieni le credenziali API e l'ID dell'hotel

#### Airbnb
1. Vai su https://www.airbnb.com/partner
2. Registrati come partner
3. Ottieni le credenziali API e l'ID del listing

#### Expedia
1. Registrati su https://developers.expediagroup.com/
2. Crea un'applicazione
3. Ottieni le credenziali API e l'ID della proprietà

#### VRBO
1. Registrati su https://developers.vrbo.com/
2. Crea un'applicazione
3. Ottieni le credenziali API e l'ID della proprietà

## Utilizzo

### 1. Pannello di Sincronizzazione
- Vai alla sezione booking del sito
- Clicca sul pulsante "Sync" nell'angolo in alto a destra
- Si aprirà il pannello di sincronizzazione

### 2. Configurazione Piattaforme
- Attiva/disattiva le piattaforme che vuoi sincronizzare
- Ogni piattaforma ha un indicatore di stato colorato

### 3. Sincronizzazione Manuale
- Clicca sull'icona di sincronizzazione per una singola piattaforma
- Usa "Sincronizza Tutto" per sincronizzare tutte le piattaforme attive

### 4. Sincronizzazione Automatica
- Attiva la sincronizzazione automatica
- Scegli l'intervallo (15 minuti, 30 minuti, 1 ora, 3 ore, 6 ore)

## API Endpoints

### Sincronizzazione Singola Piattaforma
```
POST /api/sync/{platform}
```

### Sincronizzazione Tutte le Piattaforme
```
POST /api/sync/all
```

### Invio Prenotazione a Piattaforma
```
POST /api/bookings/{id}/send/{platform}
```

## Flusso di Sincronizzazione

### 1. Prenotazioni in Entrata
1. Il sistema interroga le API delle piattaforme
2. Recupera le nuove prenotazioni
3. Le converte nel formato standard
4. Le salva nel database locale
5. Aggiorna la disponibilità per le date prenotate

### 2. Prenotazioni in Uscita
1. Una prenotazione viene creata localmente
2. Il sistema la invia alle piattaforme configurate
3. Riceve conferma o errore
4. Aggiorna lo stato della prenotazione

### 3. Aggiornamento Disponibilità
1. Le date prenotate vengono marcate come non disponibili
2. Le cancellazioni liberano le date
3. I prezzi vengono sincronizzati quando possibile

## Gestione Errori

### Errori Comuni
- **401 Unauthorized**: Credenziali API non valide
- **403 Forbidden**: Accesso negato, controlla i permessi
- **404 Not Found**: Risorsa non trovata (es. hotel ID errato)
- **429 Too Many Requests**: Limite di richieste superato
- **500 Internal Server Error**: Errore del server della piattaforma

### Risoluzione Problemi
1. Verifica le credenziali API nel file `.env`
2. Controlla che gli ID siano corretti
3. Verifica i limiti di richiesta delle API
4. Controlla i log del server per errori dettagliati

## Monitoraggio

### Indicatori di Stato
- **🟢 Verde**: Sincronizzazione riuscita
- **🟡 Giallo**: Sincronizzazione in corso
- **🔴 Rosso**: Errore di sincronizzazione
- **⚪ Grigio**: Piattaforma inattiva

### Log delle Attività
- Tutti i sync vengono registrati nei log del server
- Include timestamp, piattaforma e risultato
- Errori dettagliati per il debugging

## Sicurezza

### Best Practices
1. **Non condividere mai le credenziali API**
2. **Usa HTTPS per tutte le comunicazioni**
3. **Monitora regolarmente i log per attività sospette**
4. **Aggiorna le credenziali periodicamente**
5. **Limita l'accesso al pannello di sincronizzazione**

### Backup
- Fai backup regolari del database
- Mantieni copie di sicurezza delle configurazioni
- Testa il ripristino periodicamente

## Supporto

Per problemi con la sincronizzazione:
1. Controlla i log del server
2. Verifica le credenziali API
3. Consulta la documentazione delle API delle piattaforme
4. Contatta il supporto tecnico se necessario

## Limitazioni

- Alcune piattaforme hanno limiti di richiesta orarie
- Non tutte le piattaforme supportano la sincronizzazione bidirezionale
- Alcuni campi potrebbero non essere disponibili in tutte le piattaforme
- La sincronizzazione può richiedere fino a 15 minuti per propagarsi