# Overview

AtomAI is an AI-powered legal services platform that provides document analysis and legal document generation services. The platform operates as a multi-brand white-label solution, allowing different legal service brands to offer AI-driven legal assistance to their clients. Users can upload legal documents, receive automated analysis, and get personalized legal documents generated through AI processing.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side application is built with React 18+ and TypeScript, utilizing Vite as the build tool and development server. The UI framework is based on shadcn/ui components with Radix UI primitives, styled with Tailwind CSS. The application uses wouter for client-side routing and TanStack Query for state management and API communication. The design system supports both light and dark themes with CSS custom properties.

## Backend Architecture
The backend follows a REST API architecture built with Node.js, Express, and TypeScript. The server implements JWT-based authentication with middleware for protected routes. File uploads are handled through multer with configurable storage and validation. The API routes are organized with proper error handling and request logging middleware.

## Database Layer
The application uses PostgreSQL as the primary database with Drizzle ORM for type-safe database operations. The database schema includes tables for users, brands, cases, documents, analyses, legal documents, payments, and notifications. Database migrations are managed through drizzle-kit with a dedicated configuration for PostgreSQL dialect.

## Multi-Brand System
The platform supports multiple brands through a domain-based routing system. Each brand can have custom branding (colors, logos, descriptions) while sharing the same underlying infrastructure. The brand system allows for white-label deployment where different legal service companies can offer the same AI-powered services under their own branding.

## File Management
Document uploads are handled with strict validation for file types (PDF, JPG, PNG) and size limits (10MB). Files are processed for OCR and AI analysis, with support for document previews and secure storage.

## Authentication & Authorization
The system implements role-based access control with three main roles: client, operator, and admin. JWT tokens are used for session management with secure storage in localStorage. Protected routes ensure proper access control based on user roles.

# External Dependencies

## Database
- **Neon Database**: Serverless PostgreSQL database with connection pooling via `@neondatabase/serverless`
- **Drizzle ORM**: Type-safe database toolkit for PostgreSQL operations

## Frontend Libraries
- **shadcn/ui**: Complete UI component library built on Radix UI primitives
- **TanStack Query**: Server state management and data fetching
- **wouter**: Lightweight client-side routing
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens

## Backend Services
- **Express**: Web application framework with middleware support
- **Multer**: File upload handling middleware
- **bcrypt**: Password hashing for authentication
- **jsonwebtoken**: JWT token generation and validation

## Development Tools
- **Vite**: Fast build tool and development server with React plugin
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integrations**: Development environment plugins for cartographer and error handling

## Planned Integrations
The architecture specification mentions future integrations with:
- AI/ML services for document analysis (OCR, NLP)
- Payment processing systems
- Email/SMS notification services
- Object storage for document management