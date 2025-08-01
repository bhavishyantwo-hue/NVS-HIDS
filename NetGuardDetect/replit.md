# Overview

CyberSecure Pro is a comprehensive cybersecurity application that combines network vulnerability scanning (NET-SCAN) and host-based intrusion detection system (H-IDS) capabilities. The application provides real-time security monitoring, vulnerability assessment, and threat detection through an intuitive web interface.

The system is built as a full-stack web application with React frontend and Express backend, designed to help security professionals monitor network infrastructure and detect potential security threats.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing between NET-SCAN and H-IDS modules
- **State Management**: TanStack Query for server state management and caching, React Context for theme management
- **UI Framework**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Build Tool**: Vite for fast development and optimized production builds
- **Theme Support**: Custom dark/light theme implementation with CSS variables

## Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript with ESM modules for modern JavaScript features
- **Data Storage**: In-memory storage with interface abstraction for future database integration
- **Session Management**: Express sessions with potential PostgreSQL session store support
- **API Design**: RESTful endpoints for scan management, event monitoring, and system status

## Data Layer
- **Database ORM**: Drizzle ORM configured for PostgreSQL with Neon Database serverless support
- **Schema Management**: Centralized schema definitions in shared directory for type safety
- **Migration System**: Drizzle Kit for database schema migrations and version control
- **Data Validation**: Zod schemas for runtime type validation and API request/response validation

## Security Features
- **Network Scanning**: IP-based vulnerability assessment with configurable scan types (quick, full, custom)
- **Vulnerability Database**: CVE tracking with severity scoring and detailed vulnerability information
- **Host Monitoring**: Real-time system activity monitoring including CPU, memory, and network I/O
- **File Integrity**: Continuous monitoring of critical system files for unauthorized changes
- **Log Analysis**: Automated analysis of system logs for suspicious activities and threat patterns
- **Alert System**: Multi-level alert system with critical, warning, and informational notifications

## Development Tools
- **Type System**: Full TypeScript coverage across frontend, backend, and shared code
- **Code Quality**: ESLint and Prettier integration for consistent code formatting
- **Development Server**: Hot module replacement with Vite for rapid development cycles
- **Path Aliases**: Configured import aliases for clean and maintainable code organization

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database for production data storage
- **Database URL**: Environment-based configuration for database connectivity

## UI and Visualization
- **Chart.js**: Data visualization library for security metrics and vulnerability charts
- **Radix UI**: Headless component library for accessible and customizable UI components
- **Tailwind CSS**: Utility-first CSS framework for responsive design and theming
- **Lucide React**: Icon library providing comprehensive iconography for security interfaces

## Development and Build Tools
- **Replit Integration**: Platform-specific plugins for development environment optimization
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer plugins
- **ESBuild**: Fast JavaScript bundler for production builds

## Backend Dependencies
- **Date-fns**: Date manipulation library for timestamp handling and formatting
- **Connect-pg-simple**: PostgreSQL session store for Express sessions
- **Nanoid**: Secure URL-friendly unique ID generator for entity identification

## Type Safety and Validation
- **Zod**: Runtime type validation for API requests and database operations
- **Drizzle-Zod**: Integration between Drizzle ORM and Zod for seamless type validation
- **React Hook Form**: Form handling with built-in validation and error management