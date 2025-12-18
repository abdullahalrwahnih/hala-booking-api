import { 
  users, type User, type InsertUser,
  reservations, type Reservation, type InsertReservation,
  feedback, type Feedback, type InsertFeedback,
  galleryImages, type GalleryImage, type InsertGalleryImage,
  siteSettings, type SiteSettings, type InsertSiteSettings
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, or, gte, lte } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Reservations
  getReservations(status?: string): Promise<Reservation[]>;
  getReservation(id: string): Promise<Reservation | undefined>;
  createReservation(reservation: InsertReservation): Promise<Reservation>;
  updateReservationStatus(id: string, status: string, rejectionReason?: string): Promise<Reservation | undefined>;
  checkAvailability(startDateTime: Date, endDateTime: Date, excludeId?: string): Promise<boolean>;
  getReservationStats(): Promise<{ total: number; pending: number; approved: number; rejected: number }>;
  
  // Feedback
  getFeedback(): Promise<Feedback[]>;
  createFeedback(data: InsertFeedback): Promise<Feedback>;
  
  // Gallery
  getGalleryImages(): Promise<GalleryImage[]>;
  createGalleryImage(data: InsertGalleryImage): Promise<GalleryImage>;
  deleteGalleryImage(id: string): Promise<boolean>;
  
  // Settings
  getSettings(): Promise<SiteSettings | undefined>;
  updateSettings(data: Partial<InsertSiteSettings>): Promise<SiteSettings>;
}

function generateReferenceCode(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const [user] = await db.insert(users).values({ ...insertUser, id }).returning();
    return user;
  }

  // Reservations
  async getReservations(status?: string): Promise<Reservation[]> {
    if (status && status !== "all") {
      return db.select().from(reservations).where(eq(reservations.status, status)).orderBy(desc(reservations.createdAt));
    }
    return db.select().from(reservations).orderBy(desc(reservations.createdAt));
  }

  async getReservation(id: string): Promise<Reservation | undefined> {
    const [reservation] = await db.select().from(reservations).where(eq(reservations.id, id));
    return reservation || undefined;
  }

  async createReservation(insertData: InsertReservation): Promise<Reservation> {
    const id = randomUUID();
    const referenceCode = generateReferenceCode();
    const [reservation] = await db.insert(reservations).values({
      ...insertData,
      id,
      referenceCode,
    }).returning();
    return reservation;
  }

  async updateReservationStatus(id: string, status: string, rejectionReason?: string): Promise<Reservation | undefined> {
    const updates: Partial<Reservation> = { 
      status, 
      updatedAt: new Date()
    };
    if (rejectionReason) {
      updates.rejectionReason = rejectionReason;
    }
    const [reservation] = await db.update(reservations)
      .set(updates)
      .where(eq(reservations.id, id))
      .returning();
    return reservation || undefined;
  }

  async checkAvailability(startDateTime: Date, endDateTime: Date, excludeId?: string): Promise<boolean> {
    const conflicting = await db.select().from(reservations).where(
      and(
        or(
          eq(reservations.status, "pending"),
          eq(reservations.status, "approved")
        ),
        or(
          and(
            lte(reservations.startDateTime, startDateTime),
            gte(reservations.endDateTime, startDateTime)
          ),
          and(
            lte(reservations.startDateTime, endDateTime),
            gte(reservations.endDateTime, endDateTime)
          ),
          and(
            gte(reservations.startDateTime, startDateTime),
            lte(reservations.endDateTime, endDateTime)
          )
        ),
        excludeId ? eq(reservations.id, excludeId) : undefined
      )
    );
    return conflicting.length === 0;
  }

  async getReservationStats(): Promise<{ total: number; pending: number; approved: number; rejected: number }> {
    const all = await db.select().from(reservations);
    return {
      total: all.length,
      pending: all.filter(r => r.status === "pending").length,
      approved: all.filter(r => r.status === "approved").length,
      rejected: all.filter(r => r.status === "rejected").length,
    };
  }

  // Feedback
  async getFeedback(): Promise<Feedback[]> {
    return db.select().from(feedback).orderBy(desc(feedback.createdAt));
  }

  async createFeedback(data: InsertFeedback): Promise<Feedback> {
    const id = randomUUID();
    const [result] = await db.insert(feedback).values({ ...data, id }).returning();
    return result;
  }

  // Gallery
  async getGalleryImages(): Promise<GalleryImage[]> {
    return db.select().from(galleryImages).orderBy(galleryImages.sortOrder);
  }

  async createGalleryImage(data: InsertGalleryImage): Promise<GalleryImage> {
    const id = randomUUID();
    const [image] = await db.insert(galleryImages).values({ ...data, id }).returning();
    return image;
  }

  async deleteGalleryImage(id: string): Promise<boolean> {
    const result = await db.delete(galleryImages).where(eq(galleryImages.id, id));
    return true;
  }

  // Settings
  async getSettings(): Promise<SiteSettings | undefined> {
    const [settings] = await db.select().from(siteSettings).limit(1);
    return settings || undefined;
  }

  async updateSettings(data: Partial<InsertSiteSettings>): Promise<SiteSettings> {
    const existing = await this.getSettings();
    if (existing) {
      const [updated] = await db.update(siteSettings).set(data).where(eq(siteSettings.id, existing.id)).returning();
      return updated;
    } else {
      const id = randomUUID();
      const [created] = await db.insert(siteSettings).values({ ...data, id } as any).returning();
      return created;
    }
  }
}

export const storage = new DatabaseStorage();
