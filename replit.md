# TravelAI - Smart Travel Discovery Application

## Overview

TravelAI is an AI-powered location discovery platform that helps users find high-quality restaurants, groceries, and hotels near their current location. The application combines Google Maps integration with intelligent recommendations to provide personalized travel and dining suggestions based on user preferences, ratings, and proximity.

**Core Purpose**: Enable users to discover quality places through visual-first design, AI-powered recommendations, and interactive map exploration with advanced filtering capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**:
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server
- **Wouter** for lightweight client-side routing
- **TanStack Query (React Query)** for server state management and data fetching
- **Shadcn/ui** component library built on Radix UI primitives
- **Tailwind CSS** with custom design system for styling

**Design System**:
- Custom color palette with dark/light mode support via ThemeProvider
- Typography: Inter (primary) and Poppins (headings) from Google Fonts
- Component styling follows "new-york" style variant from Shadcn
- Design inspired by Google Maps, Airbnb, and modern travel platforms
- Visual-first approach prioritizing images, ratings, and scannable information

**State Management Approach**:
- Server state: TanStack Query with custom query client
- UI state: React hooks (useState, useEffect)
- Theme state: Context API via ThemeProvider
- No global state management library needed due to server-driven architecture

**Key UI Components**:
- Custom map view with Web Mercator projection (no external map library dependency)
- Location cards with star ratings, price levels, and category badges
- AI recommendations section with personalized messaging
- Filter panel with sliders for distance/rating and checkboxes for price ranges
- Modal dialogs for detailed location information
- Geolocation prompt for requesting user's current position

### Backend Architecture

**Technology Stack**:
- **Node.js** with Express.js framework
- **TypeScript** for type safety across the stack
- **Drizzle ORM** for database operations
- **Neon Database** (PostgreSQL) for data persistence
- **OpenAI GPT-5** for AI-powered recommendations

**API Design Pattern**:
- RESTful API endpoints under `/api/*` prefix
- Request/response validation using Zod schemas shared between client and server
- Error handling middleware for consistent error responses
- Logging middleware for API request monitoring

**Core API Endpoints**:
- `GET /api/locations` - Fetch locations with filtering (category, rating, distance, price, open status, search)
- `POST /api/recommendations` - Get AI-powered location recommendations
- `GET /api/locations/:id` - Fetch detailed location information
- `POST /api/reviews` - Submit user reviews

**Data Flow**:
1. Client makes API request with filters/parameters
2. Express route handler validates request using Zod schemas
3. Storage layer queries database via Drizzle ORM
4. Response is formatted and returned as JSON
5. TanStack Query caches and manages the response on client

### Database Schema

**ORM Strategy**: Drizzle ORM with schema-first approach

**Core Entities** (inferred from schema.ts):
- **Locations**: Places of interest (restaurants, groceries, hotels)
  - Fields: id, name, category, rating, reviewCount, priceLevel, distance, address, coordinates (lat/lng), images, description, operational status, contact info
  
- **Reviews**: User-generated reviews for locations
  - Fields: id, userName, rating (1-5), comment, date, helpful count

- **User Preferences**: Stored preferences for AI personalization
  - Fields: favoriteCategories, preferredPriceRange, cuisinePreferences, searchHistory

**Database Configuration**:
- PostgreSQL dialect via Neon serverless driver
- Connection via DATABASE_URL environment variable
- Migrations stored in `/migrations` directory
- Schema defined in `/shared/schema.ts` for type sharing

### AI Integration

**Provider**: OpenAI with GPT-5 model (latest as of August 2025)

**AI Capabilities**:
- Personalized location recommendations based on user preferences
- Analysis of user search history and interaction patterns
- Context-aware suggestions considering location category, distance, and ratings
- Natural language explanations for why specific places are recommended

**Implementation Pattern**:
- AI service isolated in `server/ai.ts`
- Structured JSON responses using OpenAI's response_format
- Recommendations include: location name, reasoning, category, and personalized message
- Fallback handling when no user preferences are available

**Recommendation Logic**:
- Focuses on high-quality locations (4+ star ratings)
- Considers user's current location for proximity-based suggestions
- Filters by selected category when specified
- Returns 3 recommendations per request with explanations

### Authentication & Sessions

**Current Implementation**: No authentication system implemented

**Session Management**: Uses connect-pg-simple for PostgreSQL-based sessions (package installed but not actively used in visible code)

**Future Consideration**: Authentication would likely use session-based approach with PostgreSQL storage given the existing dependencies

## External Dependencies

### Third-Party Services

**OpenAI API**:
- Purpose: Generate AI-powered location recommendations
- Model: GPT-5 (August 2025 release)
- Authentication: API key via OPENAI_API_KEY environment variable
- Usage: Personalized suggestions with reasoning

**Google Maps (Planned)**:
- Purpose: Map visualization and location services
- Current Status: Custom map implementation using Web Mercator projection
- Integration Point: Likely to replace custom map with Google Maps API
- Expected Features: Interactive maps, place details, directions

### Database

**Neon Serverless PostgreSQL**:
- Driver: @neondatabase/serverless
- Connection: Via DATABASE_URL environment variable
- Features: Serverless PostgreSQL with automatic scaling
- ORM: Drizzle for type-safe database queries

### UI Component Libraries

**Radix UI**:
- Purpose: Accessible, unstyled component primitives
- Components Used: Dialog, Dropdown, Popover, Select, Slider, Switch, Toast, Tooltip, and 20+ more
- Styling: Wrapped by Shadcn/ui with Tailwind CSS

**Shadcn/ui**:
- Purpose: Pre-styled component library built on Radix
- Configuration: "new-york" style variant
- Customization: Extended with project-specific design tokens

### Development Tools

**Vite Plugins**:
- @vitejs/plugin-react for React Fast Refresh
- @replit/vite-plugin-runtime-error-modal for error overlays
- @replit/vite-plugin-cartographer for code mapping (development only)
- @replit/vite-plugin-dev-banner for development indicators

**Build Process**:
- Client: Vite builds React app to `dist/public`
- Server: esbuild bundles Express app to `dist/index.js`
- Development: tsx for TypeScript execution without compilation
- Type Checking: TypeScript compiler in noEmit mode

### Environment Variables Required

- `DATABASE_URL` - PostgreSQL connection string (required)
- `OPENAI_API_KEY` - OpenAI API authentication (required for AI features)
- `NODE_ENV` - Environment mode (development/production)