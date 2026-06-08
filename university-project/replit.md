# Prestige University Website

## Overview

This is a modern university website built with React, TypeScript, and Express.js. The application features a responsive design showcasing university information, courses, news, events, and a contact system. It uses a full-stack architecture with a PostgreSQL database and is designed for deployment on Replit.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application follows a modern full-stack architecture with clear separation between frontend and backend:

- **Frontend**: React 18 with TypeScript, using Vite for development and building
- **Backend**: Express.js server with TypeScript
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for client-side routing

## Key Components

### Frontend Architecture
- **Component Structure**: Modular React components organized by functionality
- **UI Components**: shadcn/ui library providing consistent, accessible components
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Animations**: AOS (Animate On Scroll) library for smooth scroll animations
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Server**: Express.js with TypeScript for type safety
- **API Routes**: RESTful endpoints for courses, news, events, and contacts
- **Database Layer**: Drizzle ORM with PostgreSQL for data persistence
- **Storage Interface**: Abstract storage interface with memory implementation for development

### Database Schema
The application uses five main database tables:
- **users**: User authentication (id, username, password)
- **courses**: Academic courses (id, title, description, category, duration, price, image)
- **news**: University news (id, title, content, image, date, featured)
- **events**: University events (id, title, description, date, time, category)
- **contacts**: Contact form submissions (id, firstName, lastName, email, phone, subject, message)

### External Dependencies
- **Neon Database**: PostgreSQL hosting service (@neondatabase/serverless)
- **Radix UI**: Accessible component primitives
- **Font Awesome**: Icon library
- **Google Fonts**: Inter font family
- **Unsplash**: Image hosting for placeholder content

## Data Flow

1. **Client Requests**: React components use TanStack Query to fetch data from API endpoints
2. **API Layer**: Express.js routes handle HTTP requests and interact with the storage layer
3. **Storage Layer**: Drizzle ORM manages database operations with type safety
4. **Database**: PostgreSQL stores all application data
5. **Response**: Data flows back through the same layers to update the UI

## External Dependencies

### Core Framework Dependencies
- React 18 with TypeScript for the frontend
- Express.js for the backend API
- Vite for development and build tooling
- Drizzle ORM for database operations

### UI and Styling
- Tailwind CSS for utility-first styling
- shadcn/ui component library for consistent UI components
- Radix UI primitives for accessibility
- AOS library for scroll animations

### Database and Hosting
- PostgreSQL via Neon Database for data persistence
- Replit-specific plugins for development environment

## Deployment Strategy

The application is configured for deployment on Replit with the following setup:

### Development Mode
- Vite dev server serves the React frontend
- Express server runs with hot reload using tsx
- Database migrations managed through Drizzle Kit

### Production Build
- Vite builds the React app to static files
- esbuild bundles the Express server
- Static files served by Express in production

### Environment Configuration
- Database connection via `DATABASE_URL` environment variable
- Development/production mode detection via `NODE_ENV`
- Replit-specific configuration for cartographer and error overlay

### Build Scripts
- `dev`: Start development server with hot reload
- `build`: Build both frontend and backend for production
- `start`: Run production server
- `db:push`: Deploy database schema changes

## Recent Changes: Latest modifications with dates
- July 24, 2025: Added PostgreSQL database integration with Drizzle ORM
- July 24, 2025: Created DatabaseStorage class to replace in-memory storage
- July 24, 2025: Seeded database with sample courses, news, events data
- July 24, 2025: Fixed navigation icons by replacing Font Awesome with Lucide React components
- July 24, 2025: Resolved TypeScript errors in storage layer for proper null handling
- July 24, 2025: Fixed CSS font-inter class error causing build failures
- July 24, 2025: Completed full university website with all sections functional