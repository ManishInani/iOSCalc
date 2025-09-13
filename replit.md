# Project Documentation

## Overview

This is a full-stack web application built with React (frontend) and Express (backend), featuring a calculator interface. The project uses a modern tech stack with TypeScript, Tailwind CSS for styling, and shadcn/ui for UI components. The backend is configured with Drizzle ORM for database operations and uses PostgreSQL as the database. The application is structured as a monorepo with separate client and server directories, plus a shared schema layer.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for development and production builds
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Session Management**: PostgreSQL session store (connect-pg-simple)
- **API Structure**: RESTful API with routes prefixed with `/api`
- **Development**: Hot reloading with tsx for TypeScript execution
- **Production Build**: esbuild for server bundling

### Data Storage
- **Database**: PostgreSQL via Neon Database serverless driver
- **Schema Management**: Drizzle migrations with shared schema definitions
- **In-Memory Fallback**: MemStorage class for development/testing
- **Session Storage**: PostgreSQL-backed sessions for user authentication

### Project Structure
- **Monorepo Layout**: Client, server, and shared directories
- **Shared Schema**: Common data models and validation schemas
- **Path Aliases**: TypeScript path mapping for clean imports
- **Component Organization**: Hierarchical UI component structure

### Development Features
- **Type Safety**: Full TypeScript coverage across frontend and backend
- **Hot Module Replacement**: Vite HMR for instant development feedback
- **Error Handling**: Runtime error overlay and structured error responses
- **Code Quality**: ESM modules throughout with modern JavaScript features

## External Dependencies

### Core Frameworks
- React 18 ecosystem with modern hooks and concurrent features
- Express.js for server-side API handling
- Vite build system with React plugin

### Database & ORM
- Neon Database (serverless PostgreSQL)
- Drizzle ORM for type-safe database operations
- Drizzle Kit for schema migrations and management

### UI & Styling
- Tailwind CSS for utility-first styling
- shadcn/ui component library
- Radix UI primitives for accessible components
- Lucide React for consistent iconography

### State Management & Data Fetching
- TanStack Query for server state management
- React Hook Form for form state and validation
- Zod for runtime type validation

### Development Tools
- TypeScript for static type checking
- tsx for TypeScript execution in development
- esbuild for production server bundling
- PostCSS with Autoprefixer for CSS processing

### Replit Integration
- Replit-specific Vite plugins for development experience
- Runtime error modal and dev banner
- Cartographer plugin for enhanced debugging