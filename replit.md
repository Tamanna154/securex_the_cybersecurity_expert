# SecureX Cybersecurity Application

## Overview

SecureX is a comprehensive cybersecurity application focused on advanced audio fraud detection using AI-powered technology. The platform provides real-time analysis of audio recordings and files to detect voice manipulation, deepfakes, and other audio-based fraud attempts. It serves enterprise customers, call centers, and organizations requiring robust audio authentication capabilities.

The application features both live audio recording and file upload functionality, delivering detailed fraud probability scores, confidence metrics, and risk assessments through an intuitive dark-themed interface inspired by professional cybersecurity platforms.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built with React 18 using TypeScript and follows a component-based architecture with modern tooling:

- **Build System**: Vite for fast development and optimized production builds
- **UI Framework**: React with TypeScript for type safety and developer experience
- **Component Library**: Radix UI primitives with shadcn/ui for consistent, accessible components
- **Styling**: Tailwind CSS with custom design system supporting dark/light themes
- **State Management**: TanStack Query for server state and built-in React state for local UI state
- **Routing**: Wouter for lightweight client-side routing
- **Real-time Communication**: WebSocket integration for live analysis updates

### Backend Architecture
The backend follows a RESTful API design with WebSocket support for real-time features:

- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **File Handling**: Multer middleware for audio file uploads with validation
- **API Design**: RESTful endpoints with proper error handling and logging
- **Real-time Updates**: WebSocket server for analysis progress and results
- **Storage Interface**: Abstract storage layer supporting both in-memory and database implementations

### Data Storage Solutions
The application uses a flexible data layer supporting multiple storage backends:

- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Database**: PostgreSQL as the primary database (configured via Neon serverless)
- **Schema Design**: Structured tables for users and analysis sessions with proper relationships
- **Session Management**: PostgreSQL-based session storage with connect-pg-simple
- **File Storage**: Local file system for temporary audio file processing

### Authentication and Authorization
Currently implements basic session-based authentication:

- **Session Management**: Express sessions with PostgreSQL session store
- **User Schema**: Basic username/password authentication model
- **Security**: Prepared for future enhancement with proper password hashing and JWT tokens

### Design System and Theming
Professional cybersecurity-focused design approach:

- **Color Palette**: Dark-primary theme with cybersecurity red accents (#eb1a4e)
- **Typography**: Poppins font family with systematic hierarchy
- **Component System**: Consistent spacing using Tailwind's spacing scale
- **Theme Support**: Dynamic dark/light mode switching with CSS custom properties
- **Responsive Design**: Mobile-first approach with breakpoint-based layouts

### Audio Processing Pipeline
Sophisticated audio analysis workflow:

- **File Validation**: MIME type and size validation for uploaded audio files
- **Format Support**: MP3, WAV, M4A, OGG and other common audio formats
- **Real-time Recording**: Browser-based audio recording with Web Audio API
- **Analysis Service**: Fraud detection service interface (ready for ML model integration)
- **Results Processing**: Structured response with fraud probability, confidence scores, and risk levels

## External Dependencies

### Core Framework Dependencies
- **@vitejs/plugin-react**: React integration for Vite build system
- **express**: Web application framework for Node.js backend
- **drizzle-orm**: TypeScript ORM for database operations
- **@neondatabase/serverless**: Serverless PostgreSQL database driver

### UI and Component Libraries
- **@radix-ui/react-***: Comprehensive set of accessible UI primitives
- **class-variance-authority**: Utility for building type-safe component APIs
- **tailwindcss**: Utility-first CSS framework for styling
- **lucide-react**: Modern icon library with React components

### Real-time and File Handling
- **ws**: WebSocket library for real-time communication
- **multer**: Middleware for handling multipart/form-data file uploads
- **@tanstack/react-query**: Powerful data synchronization for React

### Development and Build Tools
- **typescript**: Static type checking and modern JavaScript features
- **vite**: Fast build tool and development server
- **tsx**: TypeScript execution environment for Node.js
- **@replit/vite-plugin-runtime-error-modal**: Development error handling

### Session and Security
- **connect-pg-simple**: PostgreSQL session store for express-session
- **zod**: TypeScript-first schema validation library
- **@hookform/resolvers**: Form validation resolvers for React Hook Form

### Database and Migration Tools
- **drizzle-kit**: Database migration and schema management tools
- **drizzle-zod**: Integration between Drizzle ORM and Zod validation

The application is designed for deployment on platforms supporting Node.js with PostgreSQL, with particular optimization for Replit's development environment.