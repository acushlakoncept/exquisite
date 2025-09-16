// Constants for Exquisite Edibles

export const BRAND_COLORS = {
  lemonGreen: '#8FBC8F',
  exquisiteOrange: '#FFA500',
  exquisiteBrown: '#8B4513',
  exquisiteMilky: '#F5F5DC',
} as const;

export const PRODUCT_CATEGORIES = [
  'granola',
  'greek-yogurt',
  'yogurt-drinks',
  'parfaits',
  'fresh-juices',
  'banana-bread',
  'salads',
  'honey',
  'date-syrup',
  'trail-mix',
  'coconut-shavings',
] as const;

export const ORDER_STATUSES = [
  'pending',
  'confirmed',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
] as const;

export const PAYMENT_STATUSES = [
  'pending',
  'paid',
  'failed',
  'refunded',
] as const;

export const PAYMENT_METHODS = [
  'paystack',
  'monnify',
] as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    REFRESH: '/api/auth/refresh',
    LOGOUT: '/api/auth/logout',
    VERIFY_EMAIL: '/api/auth/verify-email',
    RESET_PASSWORD: '/api/auth/reset-password',
  },
  PRODUCTS: {
    LIST: '/api/products',
    DETAIL: '/api/products/:id',
    SEARCH: '/api/products/search',
    CATEGORIES: '/api/products/categories',
  },
  CART: {
    GET: '/api/cart',
    ADD: '/api/cart/add',
    UPDATE: '/api/cart/update',
    REMOVE: '/api/cart/remove',
    CLEAR: '/api/cart/clear',
  },
  ORDERS: {
    CREATE: '/api/orders',
    LIST: '/api/orders',
    DETAIL: '/api/orders/:id',
    UPDATE_STATUS: '/api/orders/:id/status',
  },
  PAYMENTS: {
    INITIALIZE: '/api/payments/initialize',
    VERIFY: '/api/payments/verify',
    WEBHOOK: '/api/payments/webhook',
  },
} as const;

export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  LIMIT: 20,
  MAX_LIMIT: 100,
} as const;
