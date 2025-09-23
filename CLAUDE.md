# Exquisite Edibles E-Commerce Platform - Claude Configuration

## Project Overview

**Exquisite Edibles** is a health-focused food e-commerce platform specializing in granola, Greek yogurt, parfaits, fresh juices, banana bread, salads, and healthy sweeteners. Founded by Faith Essien (CEO), the brand focuses on wholesome, homemade foods with natural ingredients and no hidden additives.

**Location**: No. 13 N line, Ewet Housing Estate, Uyo, Nigeria
**Contact**: +2347081223299, exquisitekitchen@gmail.com

## Architecture

This is a **TypeScript monorepo** with workspace configuration:

```
packages/
├── frontend/     # React 18 + Vite + GSAP + Storybook
├── backend/      # Node.js + Express + PostgreSQL + Prisma
└── shared/       # Common types, utilities, validation schemas
```

## Key Technologies

### Frontend (@exquisite/frontend)
- **React 18** with TypeScript
- **Vite** for development and building
- **GSAP** for animations (60fps target)
- **Storybook** for component development
- **Tailwind CSS** for styling
- **React Query** for data fetching
- **Zustand** for state management
- **React Hook Form** for form handling
- **Vitest** + React Testing Library for testing

### Backend (@exquisite/backend)
- **Node.js** with Express and TypeScript
- **PostgreSQL** with Prisma ORM
- **JWT** authentication
- **Paystack & Monnify** payment integration (Naira support)
- **Cloudinary** for image management
- **bcryptjs** for password hashing
- **Nodemailer** for email notifications
- **Express middleware**: CORS, Helmet, Morgan, Rate limiting

### Shared (@exquisite/shared)
- **Zod** for validation schemas
- Common TypeScript types
- Utility functions
- API constants

## Brand Guidelines

**Colors**: Lemon green (#8FBC8F), Orange (#FFA500), Brown (#8B4513), Milky (#F5F5DC)
**Theme**: Fresh, energetic, nourishing - reflecting health and vitality

## Development Commands

### Root Level
- `npm run dev` - Start both frontend and backend
- `npm run build` - Build all packages
- `npm run test` - Run all tests
- `npm run lint` - Lint all packages
- `npm run type-check` - Type check all packages
- `npm run storybook` - Start Storybook

### Database (Backend)
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema changes
- `npm run db:migrate` - Run migrations
- `npm run db:seed` - Seed database

### Individual Packages
- `npm run dev:frontend` - Frontend only
- `npm run dev:backend` - Backend only
- `npm run build:frontend` - Build frontend
- `npm run build:backend` - Build backend

## MVP Features (Current Development)

### Customer Features
- Account creation/login (email + password)
- Product browsing (search, filter, sort)
- Product details view
- Cart management (add/update/remove)
- Checkout (address entry, order confirmation)
- Payment via Paystack and Monnify (Naira, cards, bank transfers)
- Order history and tracking
- Email notifications (order confirmation, status updates)

### Admin Features
- Admin login
- Product management (add/edit/delete)
- Order management (view, update status)
- Basic inventory management

### Technical Requirements
- Page loads < 2s on broadband
- Animations at 60fps (GSAP)
- WCAG 2.1 AA compliance
- Responsive design
- JWT authentication
- HTTPS enforced

## Product Categories & Sample Pricing (NGN)

### Parfait (200ml-4L)
- Small cup (200ml): ₦3,500
- Medium cup (350ml): ₦4,600
- Large cup (500ml): ₦5,800
- Small bowl (550ml): ₦6,400
- Big bowl (1L): ₦11,500
- Family size (4L): ₦50,000

### Granola (70g-2.2kg)
Contains oats, almonds, cashews, chia seeds, raisins, coconut flakes
- 70g: ₦1,500
- 250g: ₦4,000
- 500g: ₦7,500 (+₦1,000 extra seeded)
- 1kg: ₦15,000 (+₦2,000 extra seeded)
- 2.2kg: ₦30,000 (+₦3,200 extra seeded)

### Greek Yogurt (250ml-4L)
- 250ml: ₦2,600
- 500ml: ₦5,000
- 1L: ₦8,500
- 2L: ₦17,000
- 4L: ₦34,000

### Fresh Juices (500ml)
- Watermelon Wonder: ₦2,000
- Pineapple Power: ₦2,000
- Heart-Beet (beetroot, pineapple, apple): ₦2,500
- Garden Greens (celery, spinach, cucumber, pineapple): ₦2,500

### Banana Bread
- Classic small loaf: ₦2,600 / normal: ₦5,000
- Chocolate small loaf: ₦3,200 / normal: ₦6,000
- Red Velvet small loaf: ₦2,800 / normal: ₦5,200

## Testing Strategy
- **Unit Tests**: Jest + React Testing Library + Vitest
- **Integration Tests**: API endpoints and database operations
- **E2E Tests**: Playwright for critical user journeys
- **Visual Tests**: Storybook for component testing

## Performance Targets
- Customers complete checkout < 3 minutes
- 95% animations render at 60fps
- Admin updates order status < 10 seconds
- Support 100 concurrent users on starter hosting

## Deployment Stack
- **Frontend**: Vercel
- **Backend**: Railway/Heroku/Render
- **Database**: Neon PostgreSQL
- **CDN**: Cloudinary
- **Domain**: Nigeria-focused (.ng domain consideration)

## Code Conventions
- **TypeScript** throughout
- **ESLint + Prettier** for code formatting
- **Husky** for git hooks
- **Component-first** development with Storybook
- **API-first** backend design for future mobile app
- **Modular architecture** following workspace patterns

## Security Requirements
- JWT authentication
- bcryptjs password hashing
- HTTPS enforced
- Input validation with Zod
- Rate limiting on API endpoints
- CORS configuration
- Helmet for security headers

## Important Notes for Claude Code
1. Always run `npm run lint` and `npm run type-check` after making changes
2. Use the workspace commands from the root level
3. Follow existing patterns for components, API routes, and database schemas
4. Maintain consistency with brand colors and design system
5. Ensure animations respect `prefers-reduced-motion` accessibility setting
6. Test payment flows with Paystack/Monnify test keys only
7. Never commit sensitive environment variables