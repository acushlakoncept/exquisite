// Constants for Exquisite Edibles
// Brand colors
export const BRAND_COLORS = {
    lemonGreen: '#8FBC8F',
    exquisiteOrange: '#FFA500',
    exquisiteBrown: '#8B4513',
    exquisiteMilky: '#F5F5DC',
    white: '#FFFFFF',
    black: '#000000',
    gray: {
        50: '#F9FAFB',
        100: '#F3F4F6',
        200: '#E5E7EB',
        300: '#D1D5DB',
        400: '#9CA3AF',
        500: '#6B7280',
        600: '#4B5563',
        700: '#374151',
        800: '#1F2937',
        900: '#111827',
    },
};
// Product categories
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
];
// Order statuses
export const ORDER_STATUSES = [
    'pending',
    'confirmed',
    'processing',
    'shipped',
    'delivered',
    'cancelled',
];
// Payment statuses
export const PAYMENT_STATUSES = [
    'pending',
    'paid',
    'failed',
    'refunded',
];
// Payment methods
export const PAYMENT_METHODS = [
    'paystack',
    'monnify',
];
// API endpoints
export const API_ENDPOINTS = {
    AUTH: {
        LOGIN: '/api/auth/login',
        REGISTER: '/api/auth/register',
        REFRESH: '/api/auth/refresh',
        LOGOUT: '/api/auth/logout',
        VERIFY_EMAIL: '/api/auth/verify-email',
        RESET_PASSWORD: '/api/auth/reset-password',
        FORGOT_PASSWORD: '/api/auth/forgot-password',
        CHANGE_PASSWORD: '/api/auth/change-password',
    },
    PRODUCTS: {
        LIST: '/api/products',
        DETAIL: '/api/products/:id',
        SEARCH: '/api/products/search',
        CATEGORIES: '/api/products/categories',
        CREATE: '/api/products',
        UPDATE: '/api/products/:id',
        DELETE: '/api/products/:id',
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
        CANCEL: '/api/orders/:id/cancel',
    },
    PAYMENTS: {
        INITIALIZE: '/api/payments/initialize',
        VERIFY: '/api/payments/verify',
        WEBHOOK: '/api/payments/webhook',
        REFUND: '/api/payments/refund',
    },
    USERS: {
        PROFILE: '/api/users/profile',
        UPDATE_PROFILE: '/api/users/profile',
        CHANGE_EMAIL: '/api/users/change-email',
        UPLOAD_AVATAR: '/api/users/avatar',
    },
    ADMIN: {
        DASHBOARD: '/api/admin/dashboard',
        USERS: '/api/admin/users',
        PRODUCTS: '/api/admin/products',
        ORDERS: '/api/admin/orders',
        ANALYTICS: '/api/admin/analytics',
    },
};
// Pagination defaults
export const PAGINATION_DEFAULTS = {
    PAGE: 1,
    LIMIT: 20,
    MAX_LIMIT: 100,
};
// Validation constants
export const VALIDATION_RULES = {
    PASSWORD: {
        MIN_LENGTH: 8,
        MAX_LENGTH: 128,
        REQUIRE_UPPERCASE: true,
        REQUIRE_LOWERCASE: true,
        REQUIRE_NUMBERS: true,
        REQUIRE_SPECIAL_CHARS: true,
    },
    EMAIL: {
        MAX_LENGTH: 254,
    },
    NAME: {
        MIN_LENGTH: 1,
        MAX_LENGTH: 50,
    },
    PHONE: {
        MIN_LENGTH: 10,
        MAX_LENGTH: 15,
    },
    PRODUCT: {
        NAME_MIN_LENGTH: 1,
        NAME_MAX_LENGTH: 100,
        DESCRIPTION_MIN_LENGTH: 10,
        DESCRIPTION_MAX_LENGTH: 1000,
        PRICE_MIN: 0,
        PRICE_MAX: 1000000,
        STOCK_MIN: 0,
        STOCK_MAX: 10000,
    },
    ORDER: {
        ITEMS_MIN: 1,
        ITEMS_MAX: 50,
    },
};
// File upload constants
export const FILE_UPLOAD = {
    MAX_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
    ALLOWED_IMAGE_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.webp'],
    CLOUDINARY_FOLDER: 'exquisite-edibles',
};
// Cache constants
export const CACHE_KEYS = {
    PRODUCTS: 'products',
    PRODUCT_DETAIL: 'product:detail',
    USER_PROFILE: 'user:profile',
    CART: 'cart',
    ORDER: 'order',
    CATEGORIES: 'categories',
};
export const CACHE_TTL = {
    PRODUCTS: 300, // 5 minutes
    PRODUCT_DETAIL: 600, // 10 minutes
    USER_PROFILE: 1800, // 30 minutes
    CART: 3600, // 1 hour
    ORDER: 1800, // 30 minutes
    CATEGORIES: 3600, // 1 hour
};
// Rate limiting constants
export const RATE_LIMITS = {
    LOGIN: { max: 5, window: 15 * 60 * 1000 }, // 5 attempts per 15 minutes
    REGISTER: { max: 3, window: 60 * 60 * 1000 }, // 3 attempts per hour
    PASSWORD_RESET: { max: 3, window: 60 * 60 * 1000 }, // 3 attempts per hour
    API_GENERAL: { max: 100, window: 15 * 60 * 1000 }, // 100 requests per 15 minutes
    API_STRICT: { max: 20, window: 15 * 60 * 1000 }, // 20 requests per 15 minutes
};
// Error codes
export const ERROR_CODES = {
    VALIDATION_ERROR: 'VALIDATION_ERROR',
    AUTHENTICATION_ERROR: 'AUTHENTICATION_ERROR',
    AUTHORIZATION_ERROR: 'AUTHORIZATION_ERROR',
    NOT_FOUND: 'NOT_FOUND',
    CONFLICT: 'CONFLICT',
    RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
    INTERNAL_ERROR: 'INTERNAL_ERROR',
    PAYMENT_ERROR: 'PAYMENT_ERROR',
    EMAIL_ERROR: 'EMAIL_ERROR',
    FILE_UPLOAD_ERROR: 'FILE_UPLOAD_ERROR',
};
// Success messages
export const SUCCESS_MESSAGES = {
    USER_REGISTERED: 'User registered successfully',
    USER_LOGGED_IN: 'User logged in successfully',
    USER_LOGGED_OUT: 'User logged out successfully',
    EMAIL_VERIFIED: 'Email verified successfully',
    PASSWORD_RESET: 'Password reset successfully',
    PROFILE_UPDATED: 'Profile updated successfully',
    PRODUCT_CREATED: 'Product created successfully',
    PRODUCT_UPDATED: 'Product updated successfully',
    PRODUCT_DELETED: 'Product deleted successfully',
    ORDER_CREATED: 'Order created successfully',
    ORDER_UPDATED: 'Order updated successfully',
    PAYMENT_INITIALIZED: 'Payment initialized successfully',
    PAYMENT_VERIFIED: 'Payment verified successfully',
    CART_UPDATED: 'Cart updated successfully',
    CART_CLEARED: 'Cart cleared successfully',
};
// Nigerian states
export const NIGERIAN_STATES = [
    'Abia',
    'Adamawa',
    'Akwa Ibom',
    'Anambra',
    'Bauchi',
    'Bayelsa',
    'Benue',
    'Borno',
    'Cross River',
    'Delta',
    'Ebonyi',
    'Edo',
    'Ekiti',
    'Enugu',
    'Gombe',
    'Imo',
    'Jigawa',
    'Kaduna',
    'Kano',
    'Katsina',
    'Kebbi',
    'Kogi',
    'Kwara',
    'Lagos',
    'Nasarawa',
    'Niger',
    'Ogun',
    'Ondo',
    'Osun',
    'Oyo',
    'Plateau',
    'Rivers',
    'Sokoto',
    'Taraba',
    'Yobe',
    'Zamfara',
];
// Currency information
export const CURRENCY = {
    CODE: 'NGN',
    SYMBOL: '₦',
    DECIMAL_PLACES: 2,
    LOCALE: 'en-NG',
};
// Business hours
export const BUSINESS_HOURS = {
    OPEN: '08:00',
    CLOSE: '20:00',
    TIMEZONE: 'Africa/Lagos',
};
// Delivery information
export const DELIVERY = {
    FREE_THRESHOLD: 5000, // Free delivery above ₦5,000
    STANDARD_FEE: 500, // Standard delivery fee ₦500
    EXPRESS_FEE: 1000, // Express delivery fee ₦1,000
    MINIMUM_ORDER: 1000, // Minimum order amount ₦1,000
    MAXIMUM_DISTANCE: 50, // Maximum delivery distance in km
};
// Tax information
export const TAX = {
    VAT_RATE: 0.075, // 7.5% VAT
    SERVICE_CHARGE: 0.025, // 2.5% service charge
};
// Image transformations for Cloudinary
export const IMAGE_TRANSFORMATIONS = {
    THUMBNAIL: 'w_150,h_150,c_fill',
    SMALL: 'w_300,h_300,c_fill',
    MEDIUM: 'w_600,h_600,c_fill',
    LARGE: 'w_1200,h_1200,c_fill',
    WEBP: 'f_webp',
    AVIF: 'f_avif',
    QUALITY_AUTO: 'q_auto',
    QUALITY_HIGH: 'q_80',
};
//# sourceMappingURL=constants.js.map