import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertBookingSchema, insertAvailabilitySchema } from "@shared/schema";
import { z } from "zod";
import { syncExternalBookings, syncAllPlatforms, sendBookingToPlatform, syncBeds24Calendar } from "./booking-sync";
import { sendBookingNotification, sendSyncErrorNotification, sendSyncSuccessNotification } from "./email-notification";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contacts", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);
      res.json({ success: true, contact });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Dati non validi", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Errore interno del server" 
        });
      }
    }
  });

  // Get all contacts (for admin purposes)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Errore nel recupero dei contatti" 
      });
    }
  });

  // Get single contact
  app.get("/api/contacts/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const contact = await storage.getContact(id);
      if (contact) {
        res.json(contact);
      } else {
        res.status(404).json({ 
          success: false, 
          message: "Contatto non trovato" 
        });
      }
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Errore nel recupero del contatto" 
      });
    }
  });

  // Properties routes
  app.get("/api/properties", async (req, res) => {
    try {
      const properties = await storage.getProperties();
      res.json(properties);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Errore nel recupero delle proprietà" 
      });
    }
  });

  // Rooms routes  
  app.get("/api/rooms", async (req, res) => {
    try {
      const propertyId = req.query.propertyId ? parseInt(req.query.propertyId as string) : undefined;
      const rooms = await storage.getRooms(propertyId);
      res.json(rooms);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Errore nel recupero delle stanze" 
      });
    }
  });

  // Booking routes
  app.post("/api/bookings", async (req, res) => {
    try {
      const bookingData = {
        ...req.body,
        platform: 'direct',
        status: 'pending',
        syncStatus: 'pending'
      };
      
      const validatedData = insertBookingSchema.parse(bookingData);
      
      // Check availability for booking dates (excluding checkout date)
      const checkIn = new Date(validatedData.checkIn);
      const checkOut = new Date(validatedData.checkOut);
      const availabilityCheck = await storage.getAvailabilityByDateRange(
        validatedData.checkIn, 
        new Date(checkOut.getTime() - 86400000).toISOString().split('T')[0] // Exclude checkout date
      );
      
      const hasUnavailableDates = availabilityCheck.some(day => !day.available);
      if (hasUnavailableDates) {
        return res.status(400).json({
          success: false,
          message: "Date non disponibili per la prenotazione"
        });
      }
      const booking = await storage.createBooking(validatedData);
      
      // Send immediate notification to property owner
      await sendBookingNotification(booking);
      
      // Automatically sync with Beds24 in background
      setImmediate(async () => {
        try {
          await sendBookingToPlatform('beds24', booking);
          await sendSyncSuccessNotification(booking);
        } catch (error) {
          console.error('Errore sync automatico con Beds24:', error);
          await sendSyncErrorNotification(booking, error instanceof Error ? error.message : 'Errore sconosciuto');
        }
      });
      
      res.json({ success: true, booking });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Dati prenotazione non validi", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Errore nella creazione della prenotazione" 
        });
      }
    }
  });

  app.get("/api/bookings", async (req, res) => {
    try {
      const bookings = await storage.getBookings();
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Errore nel recupero delle prenotazioni" 
      });
    }
  });

  app.get("/api/bookings/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const booking = await storage.getBooking(id);
      if (booking) {
        res.json(booking);
      } else {
        res.status(404).json({ 
          success: false, 
          message: "Prenotazione non trovata" 
        });
      }
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Errore nel recupero della prenotazione" 
      });
    }
  });

  // Availability routes
  app.get("/api/availability", async (req, res) => {
    try {
      const { startDate, endDate } = req.query;
      if (!startDate || !endDate) {
        return res.status(400).json({ 
          success: false, 
          message: "startDate e endDate sono richiesti" 
        });
      }

      let availability = await storage.getAvailabilityByDateRange(
        startDate as string, 
        endDate as string
      );
      
      // If no availability data exists, create default availability
      if (availability.length === 0) {
        const start = new Date(startDate as string);
        const end = new Date(endDate as string);
        const defaultAvailability = [];
        
        for (let date = new Date(start); date <= end; date.setDate(date.getDate() + 1)) {
          const dateStr = date.toISOString().split('T')[0];
          const av = await storage.createAvailability({
            date: dateStr,
            available: true,
            price: 8000, // €80 per night in cents
            minStay: 1,
            maxStay: 30
          });
          defaultAvailability.push(av);
        }
        availability = defaultAvailability;
      }
      
      res.json(availability);
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Errore nel recupero della disponibilità" 
      });
    }
  });

  // Availability routes
  app.get("/api/availability", async (req, res) => {
    try {
      const roomId = req.query.roomId ? parseInt(req.query.roomId as string) : null;
      const startDate = req.query.startDate as string;
      const endDate = req.query.endDate as string;
      
      console.log(`📋 API Availability request: roomId=${roomId}, startDate=${startDate}, endDate=${endDate}`);
      
      // Se roomId è nullo o undefined, forza ad usare null per evitare problemi
      const safeRoomId = roomId || null;
      
      if (startDate && endDate) {
        const availability = await storage.getAvailabilityByDateRange(startDate, endDate, safeRoomId);
        console.log(`✅ Returning ${availability.length} availability records for room ${safeRoomId}`);
        res.json(availability);
      } else {
        const availability = await storage.getAvailability(safeRoomId);
        console.log(`✅ Returning ${availability.length} availability records (no date range) for room ${safeRoomId}`);
        res.json(availability);
      }
    } catch (error) {
      console.error('❌ Availability error:', error);
      res.status(500).json({ 
        success: false, 
        message: "Errore nel recupero della disponibilità" 
      });
    }
  });

  app.get("/api/availability/:date", async (req, res) => {
    try {
      const date = req.params.date;
      const availability = await storage.getAvailabilityByDate(date);
      if (availability) {
        res.json(availability);
      } else {
        res.status(404).json({ 
          success: false, 
          message: "Disponibilità non trovata per questa data" 
        });
      }
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Errore nel recupero della disponibilità" 
      });
    }
  });

  app.post("/api/availability", async (req, res) => {
    try {
      const validatedData = insertAvailabilitySchema.parse(req.body);
      const availability = await storage.createAvailability(validatedData);
      res.json({ success: true, availability });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Dati non validi", 
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Errore interno del server" 
        });
      }
    }
  });

  // Sync routes for external booking platforms
  app.post("/api/sync/:platform", async (req, res) => {
    try {
      const platform = req.params.platform as 'beds24' | 'booking.com' | 'airbnb' | 'expedia' | 'vrbo' | 'custom';

      if (!['beds24', 'booking.com', 'airbnb', 'expedia', 'vrbo', 'custom'].includes(platform)) {
        return res.status(400).json({ 
          success: false, 
          message: "Piattaforma non supportata" 
        });
      }

      if (platform === 'beds24') {
        await syncBeds24Calendar();
      } else {
        await syncExternalBookings(platform);
      }
      res.json({ success: true, message: `Sincronizzazione completata per ${platform}` });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: error instanceof Error ? error.message : "Errore di sincronizzazione" 
      });
    }
  });

  // Sync all platforms
  app.post("/api/sync/all", async (req, res) => {
    try {
      await syncAllPlatforms();
      res.json({ success: true, message: "Sincronizzazione completata per tutte le piattaforme" });
    } catch (error) {
      console.error("Errore sync all:", error);
      res.status(500).json({ 
        success: false, 
        message: error instanceof Error ? error.message : "Errore di sincronizzazione" 
      });
    }
  });

  // Sync booking to Beds24 manually
  app.post("/api/sync/booking/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const booking = await storage.getBooking(id);
      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Prenotazione non trovata"
        });
      }
      await sendBookingToPlatform('beds24', booking);
      res.json({ 
        success: true, 
        message: "Prenotazione sincronizzata con Beds24" 
      });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Errore nella sincronizzazione", 
        error: error instanceof Error ? error.message : "Errore sconosciuto"
      });
    }
  });

  // Verify Beds24 connection and bookings
  app.get("/api/beds24/verify", async (req, res) => {
    try {
      const headers = {
        'Content-Type': 'application/json',
        'token': process.env.BEDS24_ACCESS_TOKEN
      };
      
      // API V2 endpoint corretto per ottenere le prenotazioni  
      const url = `https://beds24.com/api/v2/bookings?propId=286075&arrivalFrom=${new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}&arrivalTo=${new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers
      });

      const result = await response.json();
      
      const localBookings = await storage.getBookings();
      const syncedBookings = localBookings.filter(b => b.syncStatus === 'synced');
      
      res.json({
        success: response.ok,
        status: response.status,
        beds24Response: result,
        localSyncedCount: syncedBookings.length,
        syncedBookings: syncedBookings.map(b => ({
          id: b.id,
          name: b.guestName,
          checkIn: b.checkIn,
          checkOut: b.checkOut,
          syncStatus: b.syncStatus
        }))
      });
    } catch (error) {
      console.error("Errore verifica Beds24:", error);
      res.status(500).json({ 
        success: false, 
        message: error instanceof Error ? error.message : "Errore sconosciuto" 
      });
    }
  });

  // Test connection to external platform
  app.post("/api/test/:platform", async (req, res) => {
    try {
      const platform = req.params.platform as 'beds24' | 'booking.com' | 'airbnb' | 'expedia' | 'vrbo' | 'custom';
      
      if (!['beds24', 'booking.com', 'airbnb', 'expedia', 'vrbo', 'custom'].includes(platform)) {
        return res.status(400).json({ 
          success: false, 
          message: "Piattaforma non supportata" 
        });
      }
      
      if (platform === 'beds24') {
        // Test con il nuovo token API
        const propertyId = process.env.BEDS24_PROPERTY_ID;
        const newToken = 'x8Xdcl8ZmGB48zvXtromBnuvmC4VheJzCYCPGGgZhDqSvkpce9SCQuU3MlI3k7XgbUJl9o7nwYyHV9VyoFj03xENhYQfMYj2maKZVObHS0jNb5IEtf+yNA/9YGBTi4rrC89T+vpTuUpp/JEuSoDpuanIDZ1ewrHaUYQfnABz3IY=';
        
        if (!propertyId) {
          return res.status(400).json({ 
            success: false, 
            message: "BEDS24_PROPERTY_ID mancante" 
          });
        }
        
        try {
          // Test con il nuovo token
          const testVariants = [
            // Variante 1: Token nell'header
            {
              headers: { 'Content-Type': 'application/json', 'token': newToken },
              url: `https://beds24.com/api/v2/bookings?propId=${propertyId}`
            },
            // Variante 2: Token nell'URL
            {
              headers: { 'Content-Type': 'application/json' },
              url: `https://beds24.com/api/v2/bookings?token=${encodeURIComponent(newToken)}&propId=${propertyId}`
            },
            // Variante 3: API v1 con token
            {
              headers: { 'Content-Type': 'application/json' },
              url: `https://beds24.com/api/bookings/${propertyId}?token=${encodeURIComponent(newToken)}`
            }
          ];
          
          let successResult = null;
          const errors = [];
          
          for (const [index, variant] of testVariants.entries()) {
            try {
              console.log(`🔍 Testing Beds24 variant ${index + 1} with new token`);
              const response = await fetch(variant.url, { headers: variant.headers });
              
              if (response.ok) {
                const data = await response.json();
                successResult = {
                  variant: index + 1,
                  status: response.status,
                  data: data
                };
                break;
              } else {
                const errorData = await response.json().catch(() => ({ error: 'Invalid JSON' }));
                errors.push(`Variant ${index + 1}: ${response.status} - ${errorData.error || errorData.message || 'Unknown error'}`);
              }
            } catch (error) {
              errors.push(`Variant ${index + 1}: ${error instanceof Error ? error.message : 'Unknown error'}`);
            }
          }
          
          if (successResult) {
            res.json({ 
              success: true, 
              message: `Beds24 connesso con successo (variant ${successResult.variant})`,
              data: successResult
            });
          } else {
            res.status(400).json({ 
              success: false, 
              message: "Tutte le varianti di connessione Beds24 fallite",
              errors: errors
            });
          }
        } catch (error) {
          res.status(500).json({ 
            success: false, 
            message: `Errore test Beds24: ${error instanceof Error ? error.message : 'Errore sconosciuto'}`
          });
        }
      } else {
        res.json({ success: true, message: `Test per ${platform} non ancora implementato` });
      }
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: error instanceof Error ? error.message : "Errore nel test" 
      });
    }
  });

  // Send booking to external platform
  app.post("/api/bookings/:id/send/:platform", async (req, res) => {
    try {
      const bookingId = parseInt(req.params.id);
      const platform = req.params.platform as 'beds24' | 'booking.com' | 'airbnb' | 'expedia' | 'vrbo' | 'custom';

      if (!['beds24', 'booking.com', 'airbnb', 'expedia', 'vrbo', 'custom'].includes(platform)) {
        return res.status(400).json({ 
          success: false, 
          message: "Piattaforma non supportata" 
        });
      }

      await sendBookingToPlatform(bookingId, platform);
      res.json({ success: true, message: `Prenotazione inviata a ${platform}` });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: error instanceof Error ? error.message : "Errore nell'invio della prenotazione" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}