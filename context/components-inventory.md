# Component Inventory

## UI Components (`src/components/ui/`)

### Button Component
**File**: `Button.tsx` | **Story**: `Button.stories.ts`
- **Variants**: primary, secondary, outline, ghost
- **Sizes**: sm, md, lg
- **States**: default, loading, disabled
- **Status**: ✅ Complete

### Badge Component
**File**: `Badge.tsx` | **Story**: `Badge.stories.tsx`
- **Variants**: default, success, warning, error, info, outline
- **Sizes**: sm, md, lg
- **Use Cases**: Product status, notifications, cart count
- **Status**: ✅ Complete

### Input Component
**File**: `Input.tsx` | **Story**: `Input.stories.ts`
- **Types**: text, email, password, number
- **Features**: validation states, placeholders, icons
- **Status**: ✅ Complete

### Select Component
**File**: `Select.tsx` | **Story**: `Select.stories.ts`
- **Features**: dropdown, placeholder, disabled state
- **Use Cases**: product variants, quantities
- **Status**: ✅ Complete

### Card Component
**File**: `Card.tsx` | **Story**: `Card.stories.tsx`
- **Variants**: default, hover effects
- **Features**: header, body, footer sections
- **Status**: ✅ Complete

### QuantitySelector Component
**File**: `QuantitySelector.tsx` | **Story**: `QuantitySelector.stories.tsx`
- **Features**: increment/decrement, min/max values, input validation
- **Use Cases**: cart items, product detail
- **Status**: ✅ Complete

### Toast Component
**File**: `Toast.tsx` | **Story**: None (system component)
- **Variants**: success, error, warning, info
- **Features**: auto-dismiss, animations, ToastContainer
- **Status**: ✅ Complete

## Layout Components (`src/components/layout/`)

### Navigation Component
**File**: `Navigation.tsx` | **Story**: `Navigation.stories.tsx`
- **Features**: desktop/mobile responsive, cart badge, user authentication
- **Router Integration**: ✅ Fixed useLocation() context issues
- **Status**: ✅ Complete

### AppNavigation Component
**File**: `AppNavigation.tsx` | **Story**: None
- **Purpose**: Alternative navigation (backup implementation)
- **Status**: ✅ Complete (not actively used)

### Layout Component
**File**: `Layout.tsx` | **Story**: None
- **Purpose**: Main app layout wrapper with header, main, footer
- **Features**: uses Navigation component, Outlet for routes
- **Status**: ✅ Complete

## Product Components (`src/components/product/`)

### ProductCard Component
**File**: `ProductCard.tsx` | **Story**: `ProductCard.stories.tsx`
- **Features**: product image, name, price, add to cart, variants
- **Data**: All 17 Exquisite Edibles products implemented
- **Status**: ✅ Complete

## Authentication Components (`src/components/auth/`)

### LoginForm Component
**File**: `LoginForm.tsx` | **Story**: `LoginForm.stories.tsx`
- **Features**: email/password fields, validation, submit handling
- **Status**: ✅ Complete (UI only, no backend integration)

### RegisterForm Component
**File**: `RegisterForm.tsx` | **Story**: `RegisterForm.stories.tsx`
- **Features**: user registration fields, validation
- **Status**: ✅ Complete (UI only, no backend integration)

## Cart Components (`src/components/cart/`)

### CartItem Component
**File**: `CartItem.tsx` | **Story**: `CartItem.stories.tsx`
- **Features**: product display, quantity control, remove item
- **Integration**: Connected to cart store
- **Status**: ✅ Complete

### CartSummary Component
**File**: `CartSummary.tsx` | **Story**: `CartSummary.stories.tsx`
- **Features**: subtotal, total, item count, checkout button
- **Integration**: Connected to cart store
- **Status**: ✅ Complete

## Other Components

### Footer Component
**File**: `Footer.tsx` | **Story**: None
- **Content**: Brand information, links, contact
- **Status**: ✅ Complete

### Header Component (Backup)
**File**: `Header.tsx` | **Story**: None
- **Purpose**: Alternative header implementation
- **Status**: ✅ Complete (not actively used)

## Products Data

### Product Definitions
**File**: `src/data/products.ts`
- **Count**: 17 complete products
- **Details**: Each product has name, description, price (NGN), images, variants
- **Products Include**:
  1. Classic Granola (₦5,500)
  2. Honey Almond Granola (₦6,000)
  3. Tropical Granola (₦6,500)
  4. Greek Yogurt Plain (₦3,500)
  5. Greek Yogurt Honey (₦4,000)
  6. Greek Yogurt Berry (₦4,500)
  7. Berry Paradise Parfait (₦7,000)
  8. Tropical Mango Parfait (₦7,500)
  9. Classic Granola Parfait (₦6,500)
  10. Fresh Orange Juice (₦2,500)
  11. Green Detox Juice (₦3,000)
  12. Tropical Blend Juice (₦3,500)
  13. Classic Banana Bread (₦4,000)
  14. Chocolate Chip Banana Bread (₦4,500)
  15. Garden Fresh Salad (₦5,000)
  16. Mediterranean Salad (₦6,000)
  17. Raw Honey 250g (₦3,500)

## Storybook Configuration

### Stories Status
- ✅ All UI components have stories
- ✅ All product components have stories
- ✅ All authentication components have stories
- ✅ All cart components have stories
- ✅ Router context properly configured with BrowserRouter decorator

### Storybook Features
- ✅ Component documentation (autodocs)
- ✅ Controls for all props
- ✅ Multiple story variants per component
- ✅ Background themes configured
- ✅ Brand color integration

## Component Dependencies

### External Dependencies
- React Router: Navigation, all page components
- Zustand: Cart and auth components
- Tailwind CSS: All components for styling
- React: All components

### Internal Dependencies
- Shared package: Brand colors, constants
- Utils: cn() function for conditional classes
- Stores: Cart store, user store, product store

## Testing Status

### Storybook Testing
- ✅ All components render correctly in Storybook
- ✅ Interactive controls work
- ✅ Router context issues resolved

### E2E Testing
- ✅ Playwright configured and available
- ⏳ Comprehensive test suite to be implemented

## Next Component Priorities

1. **Search Component**: For product discovery
2. **Filter Components**: Category and price filters
3. **Pagination Component**: For large product lists
4. **User Dashboard Components**: Profile, orders, settings
5. **Checkout Components**: Shipping, payment forms