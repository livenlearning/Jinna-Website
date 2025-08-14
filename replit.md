# Overview

This is a full-stack web application built as a professional portfolio/showcase for a TV & News Professional named Sarah Mitchell. The application features a modern, responsive design that displays professional information, network affiliations, and a portfolio of TV shows and projects. The architecture follows a typical full-stack pattern with a React frontend, Express.js backend, and PostgreSQL database using Drizzle ORM.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built with React 18 and TypeScript, using Vite as the build tool and development server. The application uses a component-based architecture with:

- **UI Framework**: Shadcn/ui components built on top of Radix UI primitives for accessibility and consistency
- **Styling**: Tailwind CSS with a custom design system including CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management and data fetching
- **Routing**: Wouter for lightweight client-side routing
- **Animations**: Framer Motion for smooth page transitions and component animations
- **Forms**: React Hook Form with Zod validation through Hookform Resolvers

The frontend follows a modular structure with reusable components, custom hooks, and utility functions. The main application displays a hero section, networks carousel, and portfolio gallery with modal interactions.

## Backend Architecture  
The backend is built with Express.js and TypeScript, providing a RESTful API. Key architectural decisions include:

- **API Structure**: Simple REST endpoints for profile, networks, and shows data
- **Data Layer**: Currently uses an in-memory storage implementation with plans for database integration
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development Setup**: Integrated with Vite for hot reloading and development experience
- **Static File Serving**: Serves the built React application in production

The backend uses a storage abstraction pattern that allows switching between in-memory and database implementations without changing the API layer.

## Data Storage Solutions
The application is configured to use PostgreSQL with Drizzle ORM:

- **Database**: PostgreSQL (configured for Neon serverless)  
- **ORM**: Drizzle ORM with schema-first approach
- **Schema Management**: TypeScript schema definitions with automatic type inference
- **Migrations**: Drizzle Kit for database migrations and schema management
- **Validation**: Zod schemas for runtime type validation derived from database schema

The database schema includes tables for profile information, network affiliations, and TV show portfolio items with support for JSON fields for arrays and complex data.

## External Dependencies
- **Database Provider**: Neon Database (PostgreSQL serverless)
- **UI Components**: Radix UI primitives for accessible component foundations
- **Image Hosting**: Unsplash for placeholder images (should be replaced with actual assets)
- **Font Provider**: Google Fonts (Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter)
- **Development Tools**: Replit integration with cartographer plugin and error overlay
- **Session Management**: Connect-pg-simple for PostgreSQL session storage (configured but not actively used)

The application is designed to be deployed on Replit with built-in development tooling and can be easily adapted for other deployment platforms.