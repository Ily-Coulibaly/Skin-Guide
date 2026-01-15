# The Skin Intelligence System

## Overview

The Skin Intelligence System is an adaptive, education-first digital skincare guide that helps users understand their skin through science-backed information rather than marketing claims. Unlike static guides, this application responds to user input, providing personalized pathways based on skin type, concerns, climate, and current routine. The system features interactive modules covering skin diagnostics, skin biology, barrier health, routine building, ingredient intelligence, and product literacy.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and data fetching
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming (light/dark mode support)
- **Animations**: Framer Motion for interactive transitions and micro-interactions

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints under `/api/*` prefix
- **Development**: Vite middleware integration for HMR during development
- **Production**: Static file serving from compiled `dist/public` directory

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` contains all database models and Zod validation schemas
- **Migrations**: Drizzle Kit for database migrations stored in `/migrations`
- **In-Memory Fallback**: `server/storage.ts` provides an in-memory implementation with ingredient data for development

### Shared Code Pattern
- **Location**: `shared/` directory contains code used by both client and server
- **Schema Types**: TypeScript types derived from Drizzle schemas using `drizzle-zod`
- **Path Aliases**: `@shared/*` resolves to `shared/*` directory

### Module Structure
The application is organized into distinct educational modules, each as a separate page:
- Diagnostic assessment (`/diagnostic`)
- Skin biology education (`/how-skin-works`)
- Barrier health (`/barrier`)
- Routine building (`/routine`)
- Ingredient database (`/ingredients`)
- Product literacy (`/literacy`)
- Skincare philosophy (`/philosophy`)

## External Dependencies

### Database
- **PostgreSQL**: Primary database accessed via `DATABASE_URL` environment variable
- **Drizzle ORM**: Database queries and schema management
- **connect-pg-simple**: Session storage in PostgreSQL (available but sessions not currently implemented)

### UI Framework
- **Radix UI**: Headless component primitives for accessibility
- **Shadcn/ui**: Pre-built component configurations using Radix
- **Tailwind CSS**: Utility-first styling with custom theme variables

### Client Libraries
- **TanStack React Query**: Data fetching, caching, and synchronization
- **Framer Motion**: Animation library for React
- **Wouter**: Minimal routing library
- **Zod**: Runtime type validation shared between client and server

### Build Tools
- **Vite**: Frontend bundling and development server
- **esbuild**: Server-side bundling for production
- **TypeScript**: Type checking across the entire codebase