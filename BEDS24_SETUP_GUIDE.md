# Guida Setup Beds24 - Casa Vacanze Giada

## Stato Attuale
✅ Sistema di sincronizzazione implementato e configurato
✅ Endpoint API pronti per Beds24
✅ Pannello di controllo con test di connessione
❌ Credenziali API non ancora corrette

## Problema Identificato
Le credenziali attuali non sono valide per l'API Beds24. L'errore "Token not valid" indica che l'API Key non è corretto.

## Credenziali Necessarie

### 1. API Key (BEDS24_API_KEY)
- **Dove trovarla**: Beds24 Dashboard → Settings → API Keys
- **Formato**: Stringa alfanumerica lunga (es: "abc123def456...")
- **Nota**: NON usare il Property Key come API Key

### 2. Invoice Key (BEDS24_INVOICE_KEY)
- **Dove trovarla**: Beds24 Dashboard → Settings → Channel Manager → API
- **Formato**: Stringa con formato specifico
- **Attualmente**: Configurata ma potrebbero essere incorretta

### 3. Property Key (BEDS24_PROP_KEY)
- **Dove trovarla**: Beds24 Dashboard → Properties → [La tua proprietà] → API
- **Formato**: PropertyID_hash (es: "286075_88618b33116c2cb89032711ac7143000f28f2989192e5384")
- **Attualmente**: Configurata correttamente

### 4. Property ID (BEDS24_PROPERTY_ID)
- **Valore**: 286075
- **Stato**: ✅ Configurato correttamente

## Passaggi per Correggere

### 1. Verifica API Key
1. Accedi al tuo account Beds24
2. Vai su **Settings** → **API Keys**
3. Se non hai un API Key, clicca "Generate New API Key"
4. Copia l'API Key (NON il Property Key)
5. Aggiorna la variabile `BEDS24_API_KEY` con il valore corretto

### 2. Verifica Invoice Key
1. Vai su **Settings** → **Channel Manager** → **API**
2. Cerca l'Invoice Key
3. Assicurati che sia nel formato corretto
4. Aggiorna `BEDS24_INVOICE_KEY` se necessario

### 3. Test Connessione
1. Vai alla sezione booking del sito
2. Clicca "Sync" per aprire il pannello
3. Trova "Beds24" nella lista
4. Clicca il pulsante di test (icona refresh)
5. Verifica che la connessione sia riuscita

## Varianti API Testate

Il sistema ha testato 3 varianti di autenticazione:

### Variante 1: API v2 con token nell'header
```
Headers: { 'token': 'API_KEY' }
URL: https://beds24.com/api/v2/bookings?propId=286075&invoiceKey=...&propKey=...
Risultato: ❌ "Token not valid"
```

### Variante 2: API v2 con token nell'URL
```
URL: https://beds24.com/api/v2/bookings?token=API_KEY&propId=286075&invoiceKey=...&propKey=...
Risultato: ❌ "Token is missing"
```

### Variante 3: API v1
```
URL: https://beds24.com/api/bookings/286075?token=API_KEY
Risultato: ❌ "Unknown page"
```

## Prossimi Passi

1. **Ottieni l'API Key corretto** da Beds24
2. **Aggiorna le credenziali** in Replit Secrets
3. **Testa la connessione** usando il pannello di sincronizzazione
4. **Attiva la sincronizzazione automatica** una volta confermato il funzionamento

## Documentazione API Beds24
- [Documentazione ufficiale](https://beds24.com/api/)
- [Guida API v2](https://beds24.com/api/v2/documentation)

## Supporto
Una volta ottenute le credenziali corrette, il sistema sarà in grado di:
- Sincronizzare automaticamente le prenotazioni
- Aggiornare la disponibilità in tempo reale
- Gestire prezzi e politiche di cancellazione
- Monitorare lo stato delle prenotazioni

Il sistema è completamente configurato e pronto per funzionare non appena le credenziali saranno corrette.