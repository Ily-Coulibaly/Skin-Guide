# The Skin Intelligence System

## Overview

The Skin Intelligence System is an adaptive, education-first digital skincare guide for the KYN brand. It helps users understand their skin through science-backed information rather than marketing claims. The system features 8 interactive modules covering skin diagnostics, skin biology, barrier health, routine building, ingredient intelligence, and product literacy.

## Design System

### Rhode + REFY Blended Aesthetic
Combines REFY's architectural minimalism with Rhode's warm approachability.

**From REFY (Structure)**:
- Uppercase letter-spaced headings (tracking-[0.2em])
- Clean architectural lines and generous whitespace
- Minimal borders with underline-style navigation
- Black CTAs with .btn-minimal class, rounded-none

**From Rhode (Warmth)**:
- Warm cream tones (#F5F5F0) for approachable feel
- Personal founder letter with conversational tone
- Soft transitions and relaxed pacing
- Educational focus over promotional pressure

- **Color Palette**: Pure black (#000), white, warm cream (#F5F5F0)
- **Typography**: Helvetica Neue / Helvetica font family throughout
- **Dark Mode**: Full support with matching contrast ratios

### Key CSS Classes
- `.btn-minimal`: Uppercase, letter-spaced black button
- `.heading-editorial`: Large display text styling
- Border-border for subtle separation

## Features

### Waitlist Gate System
- **Entry Point**: First-time visitors see waitlist signup form
- **Data Collected**: First name, email, language preference (EN/FR)
- **Persistence**: PostgreSQL database via Drizzle ORM
- **localStorage**: "kyn_waitlist_completed" tracks access state
- **API**: POST /api/waitlist, GET /api/waitlist/check

### 8 Educational Modules
1. **Home** (`/`): Module overview with A-H navigation
2. **Diagnostic** (`/diagnostic`): 8-question skin assessment
3. **How Skin Works** (`/how-skin-works`): Interactive layer exploration
4. **Barrier** (`/barrier`): Barrier health education with stress test
5. **Routine** (`/routine`): Face and body routine builder
6. **Ingredients** (`/ingredients`): Database with product analysis
7. **Literacy** (`/literacy`): Marketing claims vs reality
8. **Philosophy** (`/philosophy`): Core principles

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and data fetching
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **Animations**: Framer Motion for interactive transitions

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints under `/api/*` prefix
- **Database**: PostgreSQL with Drizzle ORM

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Connection**: `server/db.ts` manages database connection
- **Schema Location**: `shared/schema.ts` contains all database models
- **Tables**: users, waitlist_signups
- **In-Memory**: `server/storage.ts` provides ingredient data

### API Endpoints
- `GET /api/ingredients` - List/search ingredients
- `GET /api/ingredients/:id` - Get ingredient details
- `POST /api/analyze-ingredients` - Analyze product ingredients
- `POST /api/waitlist` - Create waitlist signup
- `GET /api/waitlist/check` - Check if email exists

## External Dependencies

### Database
- **PostgreSQL**: Primary database via `DATABASE_URL`
- **Drizzle ORM**: Type-safe database queries

### UI Framework
- **Radix UI**: Headless component primitives
- **Shadcn/ui**: Pre-built component configurations
- **Tailwind CSS**: Utility-first styling

### Client Libraries
- **TanStack React Query**: Data fetching and caching
- **Framer Motion**: Animation library
- **Wouter**: Minimal routing
- **Zod**: Runtime type validation

### Build Tools
- **Vite**: Frontend bundling and development
- **esbuild**: Server-side bundling
- **TypeScript**: Type checking
