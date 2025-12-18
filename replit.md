# Hala Chalet Booking Website

## Overview

A production-ready, mobile-first chalet services and reservation website for Hala Chalet with full Arabic/English (RTL/LTR) bilingual support. The application features a public-facing chalet website with booking capabilities, gallery exploration, feedback collection, and a protected admin dashboard for managing reservations, gallery images, and site settings.

Brand: Hala Chalet (هلا شاليه in Arabic)
Tagline: "Relax, Recharge and Revive"

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, bundled via Vite
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state, React Context for language/theme
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system variables supporting light/dark themes
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers
- **Internationalization**: Custom i18n system with JSON translations, RTL support for Arabic

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful JSON API under `/api/*` routes
- **File Uploads**: Multer for handling image and PDF uploads (stored in `./uploads` directory)
- **Session Management**: Express sessions with connect-pg-simple for PostgreSQL storage
- **Build System**: Custom build script using esbuild for server, Vite for client

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Migrations**: Drizzle Kit with `drizzle-kit push` for schema synchronization
- **Tables**: users (admin auth), reservations, feedback, galleryImages, siteSettings

### Key Design Patterns
- **Shared Types**: Schema and types defined in `shared/` directory, imported by both client and server
- **Path Aliases**: `@/` maps to client source, `@shared/` maps to shared directory
- **Storage Interface**: `IStorage` interface in `server/storage.ts` abstracts database operations
- **Bilingual Content**: All user-facing content supports both English and Arabic with proper RTL handling
- **Mobile-First**: Responsive design prioritizing mobile experience with large touch targets

### Authentication
- Admin authentication via username/password
- Sessions stored in PostgreSQL
- Protected admin routes under `/admin/*`

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database access and schema management

### UI/Design
- **Google Fonts**: Playfair Display (headings), Inter (body), Noto Kufi Arabic (Arabic text)
- **Radix UI**: Accessible component primitives for all interactive elements
- **Lucide React**: Icon library
- **react-icons**: Additional icons (social media brands)

### Third-Party Services (Configured)
- **WhatsApp**: Contact integration via `wa.me` links
- **Instagram/Facebook**: Social media links in footer and contact page

### Development Tools
- **Vite**: Development server with HMR and production builds
- **Replit Plugins**: Runtime error overlay, cartographer, dev banner (development only)

### File Storage
- Local filesystem storage in `./uploads` directory for user-uploaded images and payment certificates
- Static assets served from `attached_assets/` for default gallery images