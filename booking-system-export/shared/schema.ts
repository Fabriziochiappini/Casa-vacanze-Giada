import { pgTable, text, serial, timestamp, boolean, date, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const contacts = pgTable("contacts", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  checkIn: text("check_in"),
  checkOut: text("check_out"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  processed: boolean("processed").default(false).notNull(),
});

export const properties = pgTable("properties", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  beds24PropertyId: text("beds24_property_id").notNull(),
  beds24PropKey: text("beds24_prop_key").notNull(),
  address: text("address"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const rooms = pgTable("rooms", {
  id: serial("id").primaryKey(),
  propertyId: integer("property_id").references(() => properties.id),
  name: text("name").notNull(), // Double Room, Triple Room, etc.
  beds24RoomId: text("beds24_room_id").notNull(),
  maxGuests: integer("max_guests").notNull().default(2),
  basePrice: integer("base_price").notNull(), // price per night in cents
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  propertyId: integer("property_id").references(() => properties.id),
  roomId: integer("room_id").references(() => rooms.id),
  guestName: text("guest_name").notNull(),
  guestEmail: text("guest_email").notNull(),
  guestPhone: text("guest_phone"),
  checkIn: date("check_in").notNull(),
  checkOut: date("check_out").notNull(),
  adults: integer("adults").notNull().default(1),
  children: integer("children").notNull().default(0),
  totalPrice: integer("total_price").notNull(), // price in cents
  status: text("status").notNull().default("pending"), // pending, confirmed, cancelled
  specialRequests: text("special_requests"),
  platform: text("platform").default("direct"), // direct, beds24, booking.com, airbnb, expedia, vrbo, custom
  externalId: text("external_id"), // ID from external platform
  syncStatus: text("sync_status").default("pending"), // pending, synced, error
  syncError: text("sync_error"), // error message if sync failed
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const availability = pgTable("availability", {
  id: serial("id").primaryKey(),
  roomId: integer("room_id").references(() => rooms.id),
  date: date("date").notNull(),
  available: boolean("available").notNull().default(true),
  price: integer("price").notNull(), // price per night in cents
  minStay: integer("min_stay").default(1),
  maxStay: integer("max_stay").default(30),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertContactSchema = createInsertSchema(contacts).pick({
  firstName: true,
  lastName: true,
  email: true,
  phone: true,
  message: true,
}).extend({
  firstName: z.string().min(2, "Il nome deve contenere almeno 2 caratteri"),
  lastName: z.string().min(2, "Il cognome deve contenere almeno 2 caratteri"),
  email: z.string().email("Inserisci un indirizzo email valido"),
  phone: z.string().optional(),
  message: z.string().min(10, "Il messaggio deve contenere almeno 10 caratteri"),
});

export const insertPropertySchema = createInsertSchema(properties).pick({
  name: true,
  beds24PropertyId: true,
  beds24PropKey: true,
  address: true,
});

export const insertRoomSchema = createInsertSchema(rooms).pick({
  propertyId: true,
  name: true,
  beds24RoomId: true,
  maxGuests: true,
  basePrice: true,
});

export const insertBookingSchema = createInsertSchema(bookings).pick({
  propertyId: true,
  roomId: true,
  guestName: true,
  guestEmail: true,
  guestPhone: true,
  checkIn: true,
  checkOut: true,
  adults: true,
  children: true,
  totalPrice: true,
  specialRequests: true,
}).extend({
  guestName: z.string().min(2, "Il nome deve contenere almeno 2 caratteri"),
  guestEmail: z.string().email("Inserisci un indirizzo email valido"),
  guestPhone: z.string().optional(),
  checkIn: z.string().refine((val) => !isNaN(Date.parse(val)), "Data di arrivo non valida"),
  checkOut: z.string().refine((val) => !isNaN(Date.parse(val)), "Data di partenza non valida"),
  adults: z.number().min(1, "Almeno 1 adulto richiesto").max(8, "Massimo 8 adulti"),
  children: z.number().min(0, "Numero bambini non valido").max(8, "Massimo 8 bambini"),
  totalPrice: z.number().min(0),
  specialRequests: z.string().optional(),
});

export const insertAvailabilitySchema = createInsertSchema(availability).pick({
  date: true,
  available: true,
  price: true,
  minStay: true,
  maxStay: true,
}).extend({
  date: z.string().refine((val) => !isNaN(Date.parse(val)), "Data non valida"),
  available: z.boolean(),
  price: z.number().min(0),
  minStay: z.number().min(1).optional(),
  maxStay: z.number().min(1).optional(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertContact = z.infer<typeof insertContactSchema>;
export type Contact = typeof contacts.$inferSelect;
export type InsertProperty = z.infer<typeof insertPropertySchema>;
export type Property = typeof properties.$inferSelect;
export type InsertRoom = z.infer<typeof insertRoomSchema>;
export type Room = typeof rooms.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookings.$inferSelect;
export type InsertAvailability = z.infer<typeof insertAvailabilitySchema>;
export type Availability = typeof availability.$inferSelect;
