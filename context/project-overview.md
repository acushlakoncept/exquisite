# Exquisite Edibles - Project Overview

## Project Description
Exquisite Edibles is a health-focused food brand e-commerce platform specializing in:
- Granola and Greek yogurt products
- Fresh parfaits and juices
- Banana bread and salads
- Raw honey and healthy foods
- Target market: Nigeria

## Architecture
**Monorepo Structure** using Yarn workspaces:
```
exquisite/
├── packages/
│   ├── shared/           # Shared utilities, types, and configurations
│   ├── frontend/         # React 18 + TypeScript frontend
│   └── backend/          # Node.js + Express backend
├── context/              # Project documentation and status
└── .taskmaster/          # Project requirements and tasks
```

## Technology Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom brand colors
- **Components**: Storybook for development and documentation
- **State Management**: Zustand with persistence
- **Routing**: React Router v6
- **Testing**: Playwright for E2E testing

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: TBD (likely PostgreSQL or MongoDB)

### Shared Package
- **Utilities**: Common types, validation schemas
- **Brand Assets**: Colors, constants
- **Validation**: Zod schemas for type safety

## Brand Colors
- **Primary**: Lemon Green (#8FBC8F)
- **Secondary**: Exquisite Orange (#FF8C69)
- **Accent**: Brown (#8B4513)
- **Background**: Milky (#F5F5DC)

## Current Development Phase
**Phase**: Frontend Integration Complete
- ✅ Component library built and documented in Storybook
- ✅ All 17 Exquisite Edibles products implemented
- ✅ Complete e-commerce frontend with cart, authentication, routing
- ✅ State management with Zustand
- ✅ Responsive design with Tailwind CSS
- ✅ Typography updated to Poppins + Playfair Display fonts
- ✅ Router context issues resolved

## Running the Project
```bash
# Frontend development server
cd packages/frontend
npm run dev              # http://localhost:3000

# Storybook component library
npm run storybook        # http://localhost:6006

# Backend (when implemented)
cd packages/backend
npm run dev              # http://localhost:3001
```

## Key Files to Reference
- `packages/frontend/src/data/products.ts` - All 17 product definitions
- `packages/frontend/src/stores/` - Zustand state management
- `packages/shared/src/constants.ts` - Brand colors and constants
- `.taskmaster/docs/info.md` - Product specifications and requirements