import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertBookingSchema, insertAvailabilitySchema } from "@shared/schema";
import { z } from "zod";
import { syncExternalBookings, syncAllPlatforms, sendBookingToPlatform } from "./booking-sync";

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

  // Booking routes
  app.post("/api/bookings", async (req, res) => {
    try {
      const validatedData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(validatedData);
      res.json({ success: true, booking });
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

      const availability = await storage.getAvailabilityByDateRange(
        startDate as string, 
        endDate as string
      );
      res.json(availability);
    } catch (error) {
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

      await syncExternalBookings(platform);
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