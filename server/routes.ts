import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import path from "path";
import fs from "fs";
import { randomUUID } from "crypto";
import session from "express-session";
import MemoryStore from "memorystore";

const uploadDir = "./uploads";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDir,
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      cb(null, `${randomUUID()}${ext}`);
    },
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type"));
    }
  },
});

const galleryUpload = multer({
  storage: multer.diskStorage({
    destination: uploadDir,
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      cb(null, `gallery-${randomUUID()}${ext}`);
    },
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only images allowed"));
    }
  },
});

declare module "express-session" {
  interface SessionData {
    isAdmin?: boolean;
    userId?: string;
  }
}

function isAdmin(req: Request, res: Response, next: Function) {
  if (req.session?.isAdmin) {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
}

function calculateBookingTimes(bookingType: string, date: Date, timeSlot?: string): { start: Date; end: Date } {
  const startDate = new Date(date);
  let start: Date;
  let end: Date;

  switch (bookingType) {
    case "daily":
      start = new Date(startDate);
      if (timeSlot) {
        const [hours] = timeSlot.split(":").map(Number);
        start.setHours(hours, 0, 0, 0);
      } else {
        start.setHours(11, 0, 0, 0);
      }
      end = new Date(start);
      end.setHours(21, 0, 0, 0);
      break;
    case "night":
      start = new Date(startDate);
      start.setHours(22, 0, 0, 0);
      end = new Date(start);
      end.setDate(end.getDate() + 1);
      end.setHours(9, 0, 0, 0);
      break;
    case "full_day":
      start = new Date(startDate);
      start.setHours(11, 0, 0, 0);
      end = new Date(start);
      end.setDate(end.getDate() + 1);
      end.setHours(9, 0, 0, 0);
      break;
    default:
      start = new Date(startDate);
      start.setHours(11, 0, 0, 0);
      end = new Date(start);
      end.setHours(21, 0, 0, 0);
  }

  return { start, end };
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Session setup
  const MemStore = MemoryStore(session);
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "hala-chalet-secret-key",
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: false,
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
        httpOnly: true,
      },
      store: new MemStore({
        checkPeriod: 86400000, // prune expired entries every 24h
      }),
    })
  );

  app.use("/uploads", (req, res, next) => {
    const filePath = path.join(uploadDir, req.path);
    if (fs.existsSync(filePath)) {
      res.sendFile(path.resolve(filePath));
    } else {
      res.status(404).send("File not found");
    }
  });

  // Gallery images - public
  app.get("/api/gallery", async (req, res) => {
    try {
      const images = await storage.getGalleryImages();
      res.json(images);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch gallery images" });
    }
  });

  // Create reservation
  app.post("/api/reservations", async (req, res) => {
    try {
      const { name, phone, email, nationality, guests, bookingType, date, timeSlot, specialRequests, termsAccepted } = req.body;

      if (!name || !phone || !email || !guests || !bookingType || !date) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      if (termsAccepted !== true && termsAccepted !== "true") {
        return res.status(400).json({ message: "You must accept the terms and conditions" });
      }

      const bookingDate = new Date(date);
      const { start, end } = calculateBookingTimes(bookingType, bookingDate, timeSlot);

      // Check minimum advance time
      const now = new Date();
      const minAdvanceMs = 2 * 60 * 60 * 1000;
      if (start.getTime() - now.getTime() < minAdvanceMs) {
        return res.status(400).json({ message: "Bookings must be made at least 2 hours in advance" });
      }

      // Check availability - return specific message if not available
      const isAvailable = await storage.checkAvailability(start, end);
      if (!isAvailable) {
        return res.status(409).json({ 
          success: false,
          unavailable: true,
          message: "Thank you for your interest in Hala Chalet. The selected date is fully booked due to high demand. We invite you to explore our upcoming available dates and look forward to welcoming you soon."
        });
      }

      const reservation = await storage.createReservation({
        name,
        phone,
        email,
        nationality: nationality || null,
        guests: parseInt(guests),
        bookingType,
        startDateTime: start,
        endDateTime: end,
        specialRequests: specialRequests || null,
        paymentFileUrl: null,
        paymentFileName: null,
        status: "pending",
        termsAccepted: true,
        adminNotes: null,
        rejectionReason: null,
      });

      res.json({ 
        success: true, 
        referenceCode: reservation.referenceCode,
        message: "Thank you for your request at Hala Chalet. Our team is reviewing the details and will contact you shortly."
      });
    } catch (error) {
      console.error("Reservation error:", error);
      res.status(500).json({ message: "Failed to create reservation" });
    }
  });

  // Submit feedback
  app.post("/api/feedback", async (req, res) => {
    try {
      const { name, email, rating, message } = req.body;

      if (!rating || !message) {
        return res.status(400).json({ message: "Rating and message are required" });
      }

      const result = await storage.createFeedback({
        name: name || null,
        email: email || null,
        rating: parseInt(rating),
        message,
      });

      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to submit feedback" });
    }
  });

  // Contact form (just return success - would email in production)
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, subject, message } = req.body;

      if (!name || !email || !subject || !message) {
        return res.status(400).json({ message: "All fields are required" });
      }

      // In production, this would send an email
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to send message" });
    }
  });

  // Admin login
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      const trimmedUsername = (username || "").trim();
      const trimmedPassword = (password || "").trim();

      // Default admin credentials
      if (trimmedUsername === "Hello123" && trimmedPassword === "Hello123") {
        req.session.isAdmin = true;
        req.session.userId = "admin";
        req.session.save((err) => {
          if (err) {
            res.status(500).json({ message: "Session save failed" });
          } else {
            res.json({ success: true });
          }
        });
      } else {
        const user = await storage.getUserByUsername(trimmedUsername);
        if (user && user.password === trimmedPassword && user.isAdmin) {
          req.session.isAdmin = true;
          req.session.userId = user.id;
          req.session.save((err) => {
            if (err) {
              res.status(500).json({ message: "Session save failed" });
            } else {
              res.json({ success: true });
            }
          });
        } else {
          res.status(401).json({ message: "Invalid credentials" });
        }
      }
    } catch (error) {
      res.status(500).json({ message: "Login failed" });
    }
  });

  // Admin logout
  app.post("/api/admin/logout", (req, res) => {
    req.session.destroy((err) => {
      res.json({ success: true });
    });
  });

  // Admin stats
  app.get("/api/admin/stats", isAdmin, async (req, res) => {
    try {
      const stats = await storage.getReservationStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Admin reservations
  app.get("/api/admin/reservations", isAdmin, async (req, res) => {
    try {
      const status = req.query.status as string | undefined;
      const reservations = await storage.getReservations(status);
      res.json(reservations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reservations" });
    }
  });

  // Approve reservation
  app.post("/api/admin/reservations/:id/approve", isAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const reservation = await storage.updateReservationStatus(id, "approved");
      if (reservation) {
        res.json(reservation);
      } else {
        res.status(404).json({ message: "Reservation not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to approve reservation" });
    }
  });

  // Reject reservation
  app.post("/api/admin/reservations/:id/reject", isAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const { reason } = req.body;
      const reservation = await storage.updateReservationStatus(id, "rejected", reason);
      if (reservation) {
        res.json(reservation);
      } else {
        res.status(404).json({ message: "Reservation not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to reject reservation" });
    }
  });

  // Admin gallery upload
  app.post("/api/admin/gallery", isAdmin, galleryUpload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No image provided" });
      }

      const { captionEn, captionAr, category } = req.body;

      const image = await storage.createGalleryImage({
        imageUrl: `/uploads/${req.file.filename}`,
        category: category || "rooms",
        captionEn: captionEn || null,
        captionAr: captionAr || null,
        sortOrder: 0,
      });

      res.json(image);
    } catch (error) {
      res.status(500).json({ message: "Failed to upload image" });
    }
  });

  // Admin gallery delete
  app.delete("/api/admin/gallery/:id", isAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteGalleryImage(id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete image" });
    }
  });

  // Admin settings
  app.get("/api/admin/settings", isAdmin, async (req, res) => {
    try {
      const settings = await storage.getSettings();
      res.json(settings || {});
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch settings" });
    }
  });

  app.put("/api/admin/settings", isAdmin, async (req, res) => {
    try {
      const settings = await storage.updateSettings(req.body);
      res.json(settings);
    } catch (error) {
      res.status(500).json({ message: "Failed to update settings" });
    }
  });

  return httpServer;
}
