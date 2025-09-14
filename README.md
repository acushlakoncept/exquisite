# Exquisite Edibles E-Commerce Platform

A modern, health-focused e-commerce platform for Exquisite Edibles - specializing in granola, Greek yogurt, parfaits, fresh juices, banana bread, salads, and healthy sweeteners.

## 🏗️ Project Structure

This is a monorepo containing:

- **`packages/frontend`** - React 18 application with GSAP animations and Storybook
- **`packages/backend`** - Node.js API with Express, PostgreSQL, and Prisma ORM
- **`packages/shared`** - Common types, utilities, and constants

## 🚀 Quick Start

### Prerequisites

- Node.js >= 20.0.0
- npm >= 10.0.0

### Installation

```bash
# Install all dependencies
npm run install:all

# Start development servers (frontend + backend)
npm run dev
```

### Individual Package Commands

```bash
# Frontend only
npm run dev:frontend

# Backend only
npm run dev:backend

# Run tests
npm run test

# Build all packages
npm run build
```

## 📦 Package Details

### Frontend (`@exquisite/frontend`)
- React 18 with TypeScript
- Vite for fast development
- GSAP for animations
- Storybook for component development
- Tailwind CSS for styling
- React Query for data fetching
- Zustand for state management

### Backend (`@exquisite/backend`)
- Node.js with Express
- TypeScript
- PostgreSQL with Prisma ORM
- JWT authentication
- Paystack & Monnify payment integration
- Cloudinary for image management
- Comprehensive API testing

### Shared (`@exquisite/shared`)
- Common TypeScript types
- Utility functions
- API constants
- Validation schemas

## 🛠️ Development

### Workspace Scripts

- `npm run dev` - Start both frontend and backend
- `npm run build` - Build all packages
- `npm run test` - Run all tests
- `npm run lint` - Lint all packages
- `npm run type-check` - Type check all packages
- `npm run clean` - Clean all build artifacts

### Database

```bash
# Generate Prisma client
npm run db:generate

# Push schema changes
npm run db:push

# Run migrations
npm run db:migrate

# Seed database
npm run db:seed
```

## 🎨 Brand Colors

- **Lemon Green**: #8FBC8F
- **Orange**: #FFA500
- **Brown**: #8B4513
- **Milky**: #F5F5DC

## 📱 Features

### Customer Features
- Product browsing with search and filters
- Shopping cart management
- Secure checkout with Paystack/Monnify
- Order tracking
- User account management

### Admin Features
- Product management
- Order management
- Inventory tracking
- Analytics dashboard

## 🧪 Testing

- **Unit Tests**: Jest + React Testing Library
- **Integration Tests**: API endpoints and database operations
- **E2E Tests**: Playwright for critical user journeys
- **Visual Tests**: Storybook for component testing

## 🚀 Deployment

- **Frontend**: Vercel
- **Backend**: Railway/Heroku
- **Database**: Neon PostgreSQL
- **CDN**: Cloudinary

## 📄 License

MIT License - see LICENSE file for details.

## 👥 Team

- **CEO**: Faith Essien
- **Email**: exquisitekitchen@gmail.com
- **Phone**: +2347081223299
- **Location**: Uyo, Nigeria
