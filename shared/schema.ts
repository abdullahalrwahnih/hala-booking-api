import { pgTable, text, varchar, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Booking types enum
export const BookingType = {
  DAILY: "daily",
  NIGHT: "night",
  FULL_DAY: "full_day",
} as const;

export type BookingTypeValue = typeof BookingType[keyof typeof BookingType];

// Reservation status enum
export const ReservationStatus = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
  CANCELLED: "cancelled",
} as const;

export type ReservationStatusValue = typeof ReservationStatus[keyof typeof ReservationStatus];

// Gallery categories
export const GalleryCategory = {
  ROOMS: "rooms",
  POOL: "pool",
  RESTAURANT: "restaurant",
  LOBBY: "lobby",
  OUTDOOR: "outdoor",
} as const;

export type GalleryCategoryValue = typeof GalleryCategory[keyof typeof GalleryCategory];

// Users table for admin
export const users = pgTable("users", {
  id: varchar("id", { length: 36 }).primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  isAdmin: boolean("is_admin").default(false),
});

// Reservations table
export const reservations = pgTable("reservations", {
  id: varchar("id", { length: 36 }).primaryKey(),
  referenceCode: varchar("reference_code", { length: 12 }).notNull().unique(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  nationality: text("nationality"),
  guests: integer("guests").notNull(),
  bookingType: text("booking_type").notNull(),
  startDateTime: timestamp("start_date_time").notNull(),
  endDateTime: timestamp("end_date_time").notNull(),
  specialRequests: text("special_requests"),
  paymentFileUrl: text("payment_file_url"),
  paymentFileName: text("payment_file_name"),
  status: text("status").notNull().default("pending"),
  adminNotes: text("admin_notes"),
  rejectionReason: text("rejection_reason"),
  termsAccepted: boolean("terms_accepted").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Feedback table
export const feedback = pgTable("feedback", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: text("name"),
  email: text("email"),
  rating: integer("rating").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Gallery images table
export const galleryImages = pgTable("gallery_images", {
  id: varchar("id", { length: 36 }).primaryKey(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(),
  captionEn: text("caption_en"),
  captionAr: text("caption_ar"),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Site settings table
export const siteSettings = pgTable("site_settings", {
  id: varchar("id", { length: 36 }).primaryKey(),
  // Contact Information
  phoneNumber: text("phone_number"),
  email: text("email"),
  addressEn: text("address_en"),
  addressAr: text("address_ar"),
  // Social Media
  whatsappNumber: text("whatsapp_number"),
  instagramUrl: text("instagram_url"),
  facebookUrl: text("facebook_url"),
  tiktokUrl: text("tiktok_url"),
  youtubeUrl: text("youtube_url"),
  // Location
  googleMapsUrl: text("google_maps_url"),
  googleMapsEmbedUrl: text("google_maps_embed_url"),
  // Booking Settings
  minAdvanceHours: integer("min_advance_hours").default(2),
  fullDayStartHour: integer("full_day_start_hour").default(11),
  fullDayEndHour: integer("full_day_end_hour").default(9),
  // Legal
  termsEn: text("terms_en"),
  termsAr: text("terms_ar"),
  privacyEn: text("privacy_en"),
  privacyAr: text("privacy_ar"),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export const insertReservationSchema = createInsertSchema(reservations).omit({ 
  id: true, 
  referenceCode: true, 
  createdAt: true, 
  updatedAt: true 
});
export const insertFeedbackSchema = createInsertSchema(feedback).omit({ id: true, createdAt: true });
export const insertGalleryImageSchema = createInsertSchema(galleryImages).omit({ id: true, createdAt: true });
export const insertSiteSettingsSchema = createInsertSchema(siteSettings).omit({ id: true });

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertReservation = z.infer<typeof insertReservationSchema>;
export type Reservation = typeof reservations.$inferSelect;

export type InsertFeedback = z.infer<typeof insertFeedbackSchema>;
export type Feedback = typeof feedback.$inferSelect;

export type InsertGalleryImage = z.infer<typeof insertGalleryImageSchema>;
export type GalleryImage = typeof galleryImages.$inferSelect;

export type InsertSiteSettings = z.infer<typeof insertSiteSettingsSchema>;
export type SiteSettings = typeof siteSettings.$inferSelect;

// Validation schemas for forms
export const reservationFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  nationality: z.string().optional(),
  guests: z.number().min(1, "At least 1 guest required").max(15, "Sorry but the max number is 15"),
  bookingType: z.enum(["daily", "night", "full_day"]),
  date: z.date(),
  timeSlot: z.string().optional(),
  specialRequests: z.string().optional(),
  termsAccepted: z.boolean().refine(val => val === true, "You must accept the terms and conditions"),
});

export const feedbackFormSchema = z.object({
  name: z.string().optional(),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  rating: z.number().min(1).max(5),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ReservationFormData = z.infer<typeof reservationFormSchema>;
export type FeedbackFormData = z.infer<typeof feedbackFormSchema>;
export type ContactFormData = z.infer<typeof contactFormSchema>;
