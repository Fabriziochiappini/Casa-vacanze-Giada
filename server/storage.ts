import { users, contacts, bookings, availability, properties, rooms, type User, type InsertUser, type Contact, type InsertContact, type Booking, type InsertBooking, type Availability, type InsertAvailability, type Property, type InsertProperty, type Room, type InsertRoom } from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, lte, desc, sql } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  getContact(id: number): Promise<Contact | undefined>;
  updateContactProcessed(id: number, processed: boolean): Promise<Contact | undefined>;
  
  // Booking methods
  createBooking(booking: InsertBooking): Promise<Booking>;
  getBookings(): Promise<Booking[]>;
  getBooking(id: number): Promise<Booking | undefined>;
  updateBookingStatus(id: number, status: string): Promise<Booking | undefined>;
  updateBookingSyncStatus(id: number, syncStatus: string, syncError?: string): Promise<void>;
  updateBookingExternalId(id: number, externalId: string): Promise<void>;
  getBookingsByDateRange(startDate: string, endDate: string): Promise<Booking[]>;
  
  // Availability methods
  createAvailability(availability: InsertAvailability): Promise<Availability>;
  getAvailabilityByDate(date: string): Promise<Availability | undefined>;
  getAvailabilityByDateRange(startDate: string, endDate: string): Promise<Availability[]>;
  updateAvailability(date: string, available: boolean): Promise<Availability | undefined>;
  getAvailability(): Promise<Availability[]>;
  
  // Properties methods
  getProperties(): Promise<Property[]>;
  getProperty(id: number): Promise<Property | undefined>;
  createProperty(property: InsertProperty): Promise<Property>;
  
  // Rooms methods
  getRooms(propertyId?: number): Promise<Room[]>;
  getRoom(id: number): Promise<Room | undefined>;
  createRoom(room: InsertRoom): Promise<Room>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private contacts: Map<number, Contact>;
  private bookings: Map<number, Booking>;
  private availability: Map<string, Availability>;
  private currentUserId: number;
  private currentContactId: number;
  private currentBookingId: number;
  private currentAvailabilityId: number;

  constructor() {
    this.users = new Map();
    this.contacts = new Map();
    this.bookings = new Map();
    this.availability = new Map();
    this.currentUserId = 1;
    this.currentContactId = 1;
    this.currentBookingId = 1;
    this.currentAvailabilityId = 1;
    
    // Initialize some default availability
    this.initializeDefaultAvailability();
  }

  private initializeDefaultAvailability() {
    // Add 90 days of availability starting from today
    const today = new Date();
    const defaultPrice = 8000; // 80 EUR per night in cents
    
    for (let i = 0; i < 90; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      
      const availability: Availability = {
        id: this.currentAvailabilityId++,
        date: dateStr,
        available: true,
        price: defaultPrice,
        minStay: 1,
        maxStay: 30,
      };
      
      this.availability.set(dateStr, availability);
    }
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = this.currentContactId++;
    const contact: Contact = { 
      ...insertContact, 
      id, 
      createdAt: new Date(),
      processed: false,
      phone: insertContact.phone ?? null,
      checkIn: null,
      checkOut: null
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getContact(id: number): Promise<Contact | undefined> {
    return this.contacts.get(id);
  }

  async updateContactProcessed(id: number, processed: boolean): Promise<Contact | undefined> {
    const contact = this.contacts.get(id);
    if (contact) {
      const updatedContact = { ...contact, processed };
      this.contacts.set(id, updatedContact);
      return updatedContact;
    }
    return undefined;
  }

  // Booking methods
  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = this.currentBookingId++;
    const booking: Booking = {
      ...insertBooking,
      id,
      status: "pending",
      createdAt: new Date(),
      guestPhone: insertBooking.guestPhone ?? null,
      specialRequests: insertBooking.specialRequests ?? null,
    };
    this.bookings.set(id, booking);
    
    // Mark dates as unavailable
    const checkIn = new Date(insertBooking.checkIn);
    const checkOut = new Date(insertBooking.checkOut);
    const current = new Date(checkIn);
    
    while (current < checkOut) {
      const dateStr = current.toISOString().split('T')[0];
      await this.updateAvailability(dateStr, false);
      current.setDate(current.getDate() + 1);
    }
    
    return booking;
  }

  async getBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getBooking(id: number): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async updateBookingStatus(id: number, status: string): Promise<Booking | undefined> {
    const booking = this.bookings.get(id);
    if (booking) {
      const updatedBooking = { ...booking, status };
      this.bookings.set(id, updatedBooking);
      return updatedBooking;
    }
    return undefined;
  }

  async updateBookingSyncStatus(id: number, syncStatus: string, syncError?: string): Promise<void> {
    const booking = this.bookings.get(id);
    if (booking) {
      const updatedBooking = { ...booking, syncStatus, syncError, updatedAt: new Date() };
      this.bookings.set(id, updatedBooking);
    }
  }

  async updateBookingExternalId(id: number, externalId: string): Promise<void> {
    const booking = this.bookings.get(id);
    if (booking) {
      const updatedBooking = { ...booking, externalId, updatedAt: new Date() };
      this.bookings.set(id, updatedBooking);
    }
  }

  async getBookingsByDateRange(startDate: string, endDate: string): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(booking => {
      const bookingCheckIn = new Date(booking.checkIn);
      const bookingCheckOut = new Date(booking.checkOut);
      const start = new Date(startDate);
      const end = new Date(endDate);
      
      return (bookingCheckIn >= start && bookingCheckIn <= end) ||
             (bookingCheckOut >= start && bookingCheckOut <= end) ||
             (bookingCheckIn <= start && bookingCheckOut >= end);
    });
  }

  // Availability methods
  async createAvailability(insertAvailability: InsertAvailability): Promise<Availability> {
    const id = this.currentAvailabilityId++;
    const availability: Availability = {
      ...insertAvailability,
      id,
      minStay: insertAvailability.minStay ?? 1,
      maxStay: insertAvailability.maxStay ?? 30,
    };
    this.availability.set(insertAvailability.date, availability);
    return availability;
  }

  async getAvailabilityByDate(date: string): Promise<Availability | undefined> {
    return this.availability.get(date);
  }

  async getAvailabilityByDateRange(startDate: string, endDate: string): Promise<Availability[]> {
    const result: Availability[] = [];
    const start = new Date(startDate);
    const end = new Date(endDate);
    const current = new Date(start);
    
    while (current <= end) {
      const dateStr = current.toISOString().split('T')[0];
      const availability = this.availability.get(dateStr);
      if (availability) {
        result.push(availability);
      }
      current.setDate(current.getDate() + 1);
    }
    
    return result;
  }

  async updateAvailability(date: string, available: boolean): Promise<Availability | undefined> {
    const availability = this.availability.get(date);
    if (availability) {
      const updatedAvailability = { ...availability, available };
      this.availability.set(date, updatedAvailability);
      return updatedAvailability;
    }
    return undefined;
  }
}

// Database Storage Implementation
export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const [contact] = await db.insert(contacts).values(insertContact).returning();
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return await db.select().from(contacts).orderBy(desc(contacts.createdAt));
  }

  async getContact(id: number): Promise<Contact | undefined> {
    const [contact] = await db.select().from(contacts).where(eq(contacts.id, id));
    return contact || undefined;
  }

  async updateContactProcessed(id: number, processed: boolean): Promise<Contact | undefined> {
    const [contact] = await db
      .update(contacts)
      .set({ processed })
      .where(eq(contacts.id, id))
      .returning();
    return contact || undefined;
  }

  // Booking methods
  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const [booking] = await db.insert(bookings).values(insertBooking).returning();
    
    // NON marcare le date come non disponibili nel calendario generale
    // La disponibilità per stanza specifica sarà calcolata dinamicamente
    // basata sulle prenotazioni esistenti per quella stanza
    
    return booking;
  }

  async getBookings(): Promise<Booking[]> {
    return await db.select().from(bookings).orderBy(desc(bookings.createdAt));
  }

  async getBooking(id: number): Promise<Booking | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
    return booking || undefined;
  }

  async updateBookingStatus(id: number, status: string): Promise<Booking | undefined> {
    const [booking] = await db
      .update(bookings)
      .set({ status, updatedAt: sql`now()` })
      .where(eq(bookings.id, id))
      .returning();
    return booking || undefined;
  }

  async updateBookingSyncStatus(id: number, syncStatus: string, syncError?: string): Promise<void> {
    await db
      .update(bookings)
      .set({ syncStatus, syncError, updatedAt: sql`now()` })
      .where(eq(bookings.id, id));
  }

  async updateBookingExternalId(id: number, externalId: string): Promise<void> {
    await db
      .update(bookings)
      .set({ externalId, updatedAt: sql`now()` })
      .where(eq(bookings.id, id));
  }

  async getBookingsByDateRange(startDate: string, endDate: string): Promise<Booking[]> {
    return await db
      .select()
      .from(bookings)
      .where(
        and(
          gte(bookings.checkIn, startDate),
          lte(bookings.checkOut, endDate)
        )
      )
      .orderBy(bookings.checkIn);
  }

  // Availability methods
  async createAvailability(insertAvailability: InsertAvailability): Promise<Availability> {
    const [av] = await db.insert(availability).values(insertAvailability).returning();
    return av;
  }

  async getAvailabilityByDate(date: string): Promise<Availability | undefined> {
    const [av] = await db.select().from(availability).where(eq(availability.date, date));
    return av || undefined;
  }

  async getAvailabilityByDateRange(startDate: string, endDate: string, roomId?: number | null): Promise<Availability[]> {
    const baseAvailability = await db
      .select()
      .from(availability)
      .where(
        and(
          gte(availability.date, startDate),
          lte(availability.date, endDate)
        )
      )
      .orderBy(availability.date);
    
    if (roomId) {
      // Get bookings for specific room in date range
      const roomBookings = await db.select()
        .from(bookings)
        .where(eq(bookings.roomId, roomId));
      
      console.log(`🔍 Room ${roomId} bookings:`, roomBookings.map(b => ({id: b.id, checkIn: b.checkIn, checkOut: b.checkOut})));
      
      // Mark dates as unavailable if there are bookings for this specific room
      return baseAvailability.map(day => {
        const dayDate = new Date(day.date);
        const isBooked = roomBookings.some(booking => {
          const checkIn = new Date(booking.checkIn);
          const checkOut = new Date(booking.checkOut);
          return dayDate >= checkIn && dayDate < checkOut;
        });
        
        console.log(`📅 Date ${day.date} for room ${roomId}: available=${day.available}, isBooked=${isBooked}, final=${day.available && !isBooked}`);
        
        return {
          ...day,
          available: day.available && !isBooked
        };
      });
    }
    
    return baseAvailability;
  }

  async updateAvailability(date: string, available: boolean): Promise<Availability | undefined> {
    const [av] = await db
      .update(availability)
      .set({ available })
      .where(eq(availability.date, date))
      .returning();
    return av || undefined;
  }

  async getAvailability(roomId?: number | null): Promise<Availability[]> {
    if (roomId) {
      // Get availability for specific room by checking bookings for that room
      const baseAvailability = await db.select().from(availability).orderBy(availability.date);
      const roomBookings = await db.select()
        .from(bookings)
        .where(eq(bookings.roomId, roomId));
      
      // Mark dates as unavailable if there are bookings for this specific room
      return baseAvailability.map(day => {
        const dayDate = new Date(day.date);
        const isBooked = roomBookings.some(booking => {
          const checkIn = new Date(booking.checkIn);
          const checkOut = new Date(booking.checkOut);
          return dayDate >= checkIn && dayDate < checkOut;
        });
        
        return {
          ...day,
          available: day.available && !isBooked
        };
      });
    }
    
    return await db.select().from(availability).orderBy(availability.date);
  }

  // Properties methods
  async getProperties(): Promise<Property[]> {
    return await db.select().from(properties).orderBy(properties.name);
  }

  async getProperty(id: number): Promise<Property | undefined> {
    const [property] = await db.select().from(properties).where(eq(properties.id, id));
    return property || undefined;
  }

  async createProperty(insertProperty: InsertProperty): Promise<Property> {
    const [property] = await db.insert(properties).values(insertProperty).returning();
    return property;
  }

  // Rooms methods
  async getRooms(propertyId?: number): Promise<Room[]> {
    if (propertyId) {
      return await db.select().from(rooms).where(eq(rooms.propertyId, propertyId)).orderBy(rooms.name);
    }
    return await db.select().from(rooms).orderBy(rooms.name);
  }

  async getRoom(id: number): Promise<Room | undefined> {
    const [room] = await db.select().from(rooms).where(eq(rooms.id, id));
    return room || undefined;
  }

  async getRoom(id: number): Promise<Room | undefined> {
    const [room] = await db.select().from(rooms).where(eq(rooms.id, id));
    return room || undefined;
  }

  async createRoom(insertRoom: InsertRoom): Promise<Room> {
    const [room] = await db.insert(rooms).values(insertRoom).returning();
    return room;
  }

  async updateRoomPrice(roomId: number, price: number): Promise<Room | undefined> {
    const [room] = await db
      .update(rooms)
      .set({ basePrice: price })
      .where(eq(rooms.id, roomId))
      .returning();
    return room || undefined;
  }
}

export const storage = new DatabaseStorage();
