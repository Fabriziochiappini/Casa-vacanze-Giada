# Casa Vacanze Giada - Holiday Rental Website

## Overview

This is a full-stack web application for Casa Vacanze Giada, a holiday rental property in Reggio Calabria, Italy. The application serves as a modern, responsive website that showcases the property, provides information about services, and allows potential guests to contact the property owners through a contact form.

## Recent Changes (July 2025)

✓ Changed orange buttons to ocean blue color palette
✓ Added floating WhatsApp button with animation
✓ Modernized navigation menu with stylized button design
✓ Added Privacy and Cookie Policy links in footer
✓ Implemented cookie consent popup with ocean theme
✓ Reorganized footer with copyright left, "Powered by WEBPROITALIA" right
✓ Created dynamic gradient backgrounds with animated particles
✓ Fixed HTML nesting validation errors
✓ Applied blue-to-jade gradient effect to all headings across the entire website
✓ Modernized "Chi Siamo" page with dynamic backgrounds, glassmorphism effects, and enhanced UX
✓ Standardized all icon backgrounds to consistent blue (ocean-600) across the entire Chi Siamo page
✓ Applied alternating background pattern to Servizi page with dynamic gradient in middle section
✓ Modernized cookie popup with glassmorphism design and improved UX
✓ Added automatic scroll to top on page navigation
✓ Implemented scroll to top button positioned to avoid WhatsApp button overlap
✓ Cookie popup now shows only on first visit with 1-second delay
✓ Added hide/show header animation on scroll up/down
✓ Updated phone number to 3279824261 with WhatsApp integration
✓ Removed check-in and check-out times from footer and contact form
✓ Modified scroll to top button to appear only at 70% of page scroll
✓ Created Privacy Policy and Cookie Policy pages compliant with GDPR and Italian laws
✓ Fixed footer links to properly navigate to policy pages
✓ Added reviews slider with 10 five-star testimonials targeting families, business travelers, and tourists
✓ Implemented FAQ section with 5 common questions and detailed answers
✓ Enhanced reviews with auto-play slider, manual navigation, and customer type badges
✓ Implemented complete Italian/English internationalization system with React Context
✓ Added language selector with flags in navigation (both desktop and mobile)
✓ Translated all components: navigation, home page, reviews, FAQ, WhatsApp button
✓ Created context-based translation system with localStorage persistence
✓ Completed full translation of all main components and pages (Hero, Footer, Chi Siamo, Servizi, Contatti)
✓ Added comprehensive translation keys covering entire website (150+ translations)
✓ Implemented seamless language switching with instant content updates
✓ Added integrated booking calendar section with availability management
✓ Implemented booking form with customer details and date selection
✓ Created calendar component with availability status and booking functionality
✓ Implemented comprehensive booking synchronization system with external platforms
✓ Added support for Booking.com, Airbnb, Expedia, VRBO, and custom APIs
✓ Created sync panel with real-time status monitoring and error handling
✓ Implemented automatic and manual synchronization workflows
✓ Added booking platform integration with secure API management
✓ Completed Beds24 API integration with working token authentication
✓ Successfully tested and configured real-time booking synchronization
✓ Beds24 sync panel active and functional with test/sync buttons
✓ Migrated storage system from in-memory to PostgreSQL database
✓ Implemented bidirectional booking system with direct website bookings
✓ Created comprehensive booking form with automatic price calculation
✓ Added automatic availability management with database persistence
✓ Implemented booking validation and error handling
✓ System now supports both incoming (Beds24 → Website) and outgoing (Website → Beds24) synchronization
✓ Configured correct Beds24 API format with authentication and property keys
✓ Successfully tested direct booking to Beds24 synchronization (booking #5 synced)
✓ Added comprehensive notification system for booking management
✓ Created admin panel for managing all bookings with sync status monitoring
✓ Implemented manual sync functionality for individual bookings
✓ Added error handling and retry mechanisms for failed synchronizations
✓ COMPLETED: Full migration to Beds24 API V2 with working token authentication
✓ RESOLVED: Critical integration issue - bookings now successfully reach Beds24
✓ CONFIGURED: Correct roomId (596605) and property authentication
✓ IMPLEMENTED: Array format required by API V2 for booking submissions
✓ VERIFIED: 6+ bookings successfully created and confirmed on Beds24 platform
✓ ESTABLISHED: Complete bidirectional synchronization with external booking platforms
✓ RESOLVED: "Too many guests" error by updating Beds24 room capacity (2→6 guests)
✓ OPTIMIZED: Room configuration supports 4 adults + 2 children maximum
✓ COMPLETED: Full calendar availability synchronization - prevents double bookings
✓ EXTENDED: Calendar coverage through December 2026 (519 total dates)
✓ SYNCHRONIZED: All 44+ existing booking dates marked as unavailable retroactively
✓ COMPLETED: Professional integrated booking calendar with animated side panel
✓ RESOLVED: Dual calendar issue - removed old calendar, kept unified professional system
✓ FIXED: Beds24 booking visibility - added status parameter for confirmed reservations
✓ IMPLEMENTED: Interactive date selection with real-time availability checking
✓ ACHIEVED: Complete booking system like industry-standard vacation rental sites
✓ COMPLETED: Multi-property system with property/room selector integration
✓ CONFIGURED: Casa Vacanze Giada with 4 rooms using authentic Beds24 room IDs:
  - Main Room (596605) - 6 guests - €85/night
  - Double Room (596831) - 2 guests - €65/night  
  - Triple Room (596832) - 3 guests - €95/night
  - Twin Room (596833) - 2 guests - €70/night
✓ IMPLEMENTED: Dynamic pricing based on selected room and property
✓ ADDED: Guest capacity validation per room type
✓ CORRECTED: Eliminated fake "Villa Marina" property, using only real Casa Vacanze Giada data
✓ FIXED: Calendar availability now correctly filters by individual room selection
✓ RESOLVED: Booking synchronization errors - all bookings now reach Beds24 successfully
✓ IMPLEMENTED: Room-specific availability display - dates show occupied/free per selected room only
✓ FIXED: Beds24 synchronization room assignment - bookings now go to correct selected room
✓ RESOLVED: Hardcoded roomId bug - system now uses dynamic room selection from user choice
✓ COMPLETED: Full room-specific booking system with correct Beds24 API integration
✓ FIXED: Calendar availability API now correctly filters by roomId parameter
✓ RESOLVED: Duplicate route issue - removed conflicting availability route  
✓ COMPLETED: Room-specific calendar display showing occupied/free dates per selected room
✅ FINAL SUCCESS: Complete booking system fully operational and tested
✅ VERIFIED: Live booking #44 (ele sala) successfully created on Beds24 (ID: 72999530)
✅ CONFIRMED: All 4 rooms working with correct Beds24 synchronization
✅ PRODUCTION READY: Professional vacation rental booking system with multi-platform sync

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with custom ocean-themed color palette
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Routing**: wouter for client-side routing
- **State Management**: React Query (@tanstack/react-query) for server state
- **Forms**: React Hook Form with Zod validation
- **Animations**: Framer Motion for smooth interactions and scroll reveals
- **Internationalization**: React Context-based i18n system with Italian/English support

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (@neondatabase/serverless)
- **API**: RESTful API with JSON responses
- **Validation**: Zod schemas for request/response validation

### Development Setup
- **Development Server**: Vite with HMR for frontend, tsx for backend
- **Type Checking**: TypeScript with strict mode enabled
- **Build Process**: Vite for client build, esbuild for server bundle
- **Database Migrations**: Drizzle Kit for schema management

## Key Components

### Frontend Components
- **Navigation**: Fixed navigation with glass effect, responsive mobile menu
- **Hero Section**: Full-screen hero with parallax background image
- **Gallery**: Image gallery with scroll reveal animations
- **Reviews**: Customer testimonials with star ratings
- **Contact Form**: Validated form with real-time feedback
- **Footer**: Comprehensive footer with contact information and social links

### Backend Components
- **Storage Layer**: Abstracted storage interface with in-memory implementation
- **Contact API**: Endpoints for creating and retrieving contact submissions
- **Validation**: Zod schemas for data validation
- **Error Handling**: Centralized error handling with proper HTTP status codes

### Database Schema
- **Users Table**: Basic user authentication (id, username, password)
- **Contacts Table**: Contact form submissions with processing status
  - Personal information (firstName, lastName, email, phone)
  - Booking details (checkIn, checkOut dates)
  - Message content and metadata (createdAt, processed)

## Data Flow

### Contact Form Submission
1. User fills out contact form on frontend
2. Form data validated client-side using Zod schema
3. POST request sent to `/api/contacts` endpoint
4. Server validates data again using shared Zod schema
5. Contact record created in database
6. Success/error response sent back to client
7. Client displays toast notification to user

### Content Management
- Static content managed through React components
- SEO metadata dynamically updated per page
- Image assets served from Unsplash CDN
- Responsive design ensures optimal viewing on all devices

## External Dependencies

### Frontend Dependencies
- **UI Library**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS for utility-first styling
- **Icons**: Lucide React for consistent iconography
- **Animations**: Framer Motion for smooth interactions
- **Date Handling**: date-fns for date manipulation
- **HTTP Client**: Native fetch API with custom wrapper

### Backend Dependencies
- **Database**: Neon Database serverless PostgreSQL
- **ORM**: Drizzle ORM for type-safe database operations
- **Validation**: Zod for schema validation
- **Session Management**: PostgreSQL session store (connect-pg-simple)

### Development Dependencies
- **Build Tools**: Vite, esbuild, TypeScript
- **Development**: tsx for running TypeScript directly
- **Replit Integration**: Replit-specific plugins for development environment

## Deployment Strategy

### Production Build
- Frontend built with Vite to static assets in `dist/public`
- Backend bundled with esbuild as ESM module in `dist/index.js`
- Database migrations applied using Drizzle Kit
- Environment variables required: `DATABASE_URL`

### Development Environment
- Frontend served by Vite development server with HMR
- Backend runs with tsx for TypeScript execution
- Database schema synchronized with `db:push` command
- Replit-specific development tooling integrated

### File Structure
```
├── client/          # Frontend React application
├── server/          # Backend Express application
├── shared/          # Shared TypeScript types and schemas
├── dist/            # Production build output
└── migrations/      # Database migration files
```

The application follows a monorepo structure with clear separation between client, server, and shared code, enabling efficient development and deployment workflows.