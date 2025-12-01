# Hardest 150 Math for DSAT

## Overview

This is a Digital SAT math practice platform featuring 150 challenging math questions. The application provides a Bluebook-style testing interface that mirrors the official College Board Digital SAT experience. Students can practice questions, receive instant feedback, and track their progress through persistent browser storage.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript using Vite as the build tool

**Routing**: wouter (lightweight client-side routing)

**UI Component Library**: shadcn/ui with Radix UI primitives
- Provides accessible, customizable components following the "new-york" style
- Tailwind CSS for styling with custom color system and spacing scale
- Design follows Apple-style minimalist aesthetic per design_guidelines.md

**State Management**: 
- TanStack Query (React Query) for server state management
- Local component state with React hooks
- Browser localStorage for quiz state persistence (answers, progress, eliminated options, timing)

**Math Rendering**: KaTeX via react-katex for LaTeX math expressions

**Animations**: Framer Motion for smooth transitions and interactive feedback

**Key Design Decisions**:
- Question data is stored in-memory on the server side (MemStorage implementation)
- Quiz state persists in browser localStorage to maintain progress across sessions
- Responsive design supports both mobile and desktop experiences
- Full-screen mode available for distraction-free practice
- Answer checking includes normalization logic to handle various input formats (fractions, decimals, algebraic expressions)

### Backend Architecture

**Framework**: Express.js with TypeScript

**Server Structure**:
- RESTful API endpoints for question retrieval
- Development mode uses Vite middleware for HMR (Hot Module Reload)
- Production mode serves pre-built static assets
- HTTP server created with Node's built-in http module

**API Endpoints**:
- `GET /api/questions` - Retrieves all 150 questions
- `GET /api/questions/:number` - Retrieves a specific question by number
- `GET /api/stats` - Returns total question count

**Build Process**:
- Client built with Vite (outputs to dist/public)
- Server bundled with esbuild (outputs to dist/index.cjs)
- Selective dependency bundling to reduce cold start times
- Development and production configurations separated

**Key Design Decisions**:
- Questions currently stored in-memory (MemStorage class) - can be easily swapped for database implementation
- Stateless API - all quiz state management handled client-side
- Single-page application architecture with API prefix pattern (/api/*)

### Data Storage Solutions

**Current Implementation**: In-memory storage via MemStorage class
- Questions hardcoded in server/storage.ts
- Implements IStorage interface for easy replacement

**Client-Side Storage**: 
- localStorage for quiz state persistence
- Stores: current question index, user answers, eliminated options, checked questions, completed questions, start time, elapsed time
- State serialization handles Set to Array conversion for JSON compatibility

**Database Ready**: 
- Drizzle ORM configured with PostgreSQL dialect
- Schema defined in shared/schema.ts using Zod validators
- Database configuration present (drizzle.config.ts) but not yet utilized
- Neon Database serverless driver included in dependencies

**Key Design Decisions**:
- Interface-based storage allows swapping implementations without changing business logic
- Shared schema between client and server ensures type safety
- Question schema includes: number, type, text, math expressions, table data, images, options, and answer

### Authentication and Authorization

**Current State**: No authentication implemented
- Application is fully public
- No user accounts or login system
- Progress tied to browser (localStorage) rather than user accounts

**Future Consideration**: 
- Passport.js included in dependencies (passport, passport-local)
- express-session and connect-pg-simple available for session management
- Infrastructure present but not activated

### External Dependencies

**Third-Party UI Libraries**:
- Radix UI components (@radix-ui/*) - Accessible component primitives
- shadcn/ui - Pre-styled component system
- Tailwind CSS - Utility-first styling
- class-variance-authority & clsx - Conditional styling utilities

**Math & Rendering**:
- KaTeX - Fast math typesetting library for LaTeX rendering
- react-katex - React wrapper for KaTeX

**Development Tools**:
- Vite - Fast build tool and dev server
- esbuild - Fast JavaScript bundler for server code
- TypeScript - Type safety across full stack
- tsx - TypeScript execution for development

**Data Fetching & State**:
- TanStack Query - Server state management with caching
- React Hook Form (@hookform/resolvers) - Form validation (not currently used)
- Zod - Runtime schema validation and TypeScript type inference

**Database (Configured but Inactive)**:
- Drizzle ORM - Type-safe database toolkit
- @neondatabase/serverless - Serverless Postgres driver
- PostgreSQL - Relational database (via DATABASE_URL environment variable)

**Animation & Interaction**:
- Framer Motion - Animation library for React
- date-fns - Date manipulation utilities

**Utilities**:
- nanoid - Unique ID generation
- wouter - Lightweight routing

**Key Integration Points**:
- No external API integrations for question data (self-contained)
- No analytics or tracking services
- No payment processing (Stripe in dependencies but unused)
- No email services (nodemailer present but unused)
- No AI services active (OpenAI/Google Generative AI in dependencies but unused)