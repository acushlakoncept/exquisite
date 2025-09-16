export declare const BRAND_COLORS: {
    readonly lemonGreen: "#8FBC8F";
    readonly exquisiteOrange: "#FFA500";
    readonly exquisiteBrown: "#8B4513";
    readonly exquisiteMilky: "#F5F5DC";
    readonly white: "#FFFFFF";
    readonly black: "#000000";
    readonly gray: {
        readonly 50: "#F9FAFB";
        readonly 100: "#F3F4F6";
        readonly 200: "#E5E7EB";
        readonly 300: "#D1D5DB";
        readonly 400: "#9CA3AF";
        readonly 500: "#6B7280";
        readonly 600: "#4B5563";
        readonly 700: "#374151";
        readonly 800: "#1F2937";
        readonly 900: "#111827";
    };
};
export declare const PRODUCT_CATEGORIES: readonly ["granola", "greek-yogurt", "yogurt-drinks", "parfaits", "fresh-juices", "banana-bread", "salads", "honey", "date-syrup", "trail-mix", "coconut-shavings"];
export declare const ORDER_STATUSES: readonly ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"];
export declare const PAYMENT_STATUSES: readonly ["pending", "paid", "failed", "refunded"];
export declare const PAYMENT_METHODS: readonly ["paystack", "monnify"];
export declare const API_ENDPOINTS: {
    readonly AUTH: {
        readonly LOGIN: "/api/auth/login";
        readonly REGISTER: "/api/auth/register";
        readonly REFRESH: "/api/auth/refresh";
        readonly LOGOUT: "/api/auth/logout";
        readonly VERIFY_EMAIL: "/api/auth/verify-email";
        readonly RESET_PASSWORD: "/api/auth/reset-password";
        readonly FORGOT_PASSWORD: "/api/auth/forgot-password";
        readonly CHANGE_PASSWORD: "/api/auth/change-password";
    };
    readonly PRODUCTS: {
        readonly LIST: "/api/products";
        readonly DETAIL: "/api/products/:id";
        readonly SEARCH: "/api/products/search";
        readonly CATEGORIES: "/api/products/categories";
        readonly CREATE: "/api/products";
        readonly UPDATE: "/api/products/:id";
        readonly DELETE: "/api/products/:id";
    };
    readonly CART: {
        readonly GET: "/api/cart";
        readonly ADD: "/api/cart/add";
        readonly UPDATE: "/api/cart/update";
        readonly REMOVE: "/api/cart/remove";
        readonly CLEAR: "/api/cart/clear";
    };
    readonly ORDERS: {
        readonly CREATE: "/api/orders";
        readonly LIST: "/api/orders";
        readonly DETAIL: "/api/orders/:id";
        readonly UPDATE_STATUS: "/api/orders/:id/status";
        readonly CANCEL: "/api/orders/:id/cancel";
    };
    readonly PAYMENTS: {
        readonly INITIALIZE: "/api/payments/initialize";
        readonly VERIFY: "/api/payments/verify";
        readonly WEBHOOK: "/api/payments/webhook";
        readonly REFUND: "/api/payments/refund";
    };
    readonly USERS: {
        readonly PROFILE: "/api/users/profile";
        readonly UPDATE_PROFILE: "/api/users/profile";
        readonly CHANGE_EMAIL: "/api/users/change-email";
        readonly UPLOAD_AVATAR: "/api/users/avatar";
    };
    readonly ADMIN: {
        readonly DASHBOARD: "/api/admin/dashboard";
        readonly USERS: "/api/admin/users";
        readonly PRODUCTS: "/api/admin/products";
        readonly ORDERS: "/api/admin/orders";
        readonly ANALYTICS: "/api/admin/analytics";
    };
};
export declare const PAGINATION_DEFAULTS: {
    readonly PAGE: 1;
    readonly LIMIT: 20;
    readonly MAX_LIMIT: 100;
};
export declare const VALIDATION_RULES: {
    readonly PASSWORD: {
        readonly MIN_LENGTH: 8;
        readonly MAX_LENGTH: 128;
        readonly REQUIRE_UPPERCASE: true;
        readonly REQUIRE_LOWERCASE: true;
        readonly REQUIRE_NUMBERS: true;
        readonly REQUIRE_SPECIAL_CHARS: true;
    };
    readonly EMAIL: {
        readonly MAX_LENGTH: 254;
    };
    readonly NAME: {
        readonly MIN_LENGTH: 1;
        readonly MAX_LENGTH: 50;
    };
    readonly PHONE: {
        readonly MIN_LENGTH: 10;
        readonly MAX_LENGTH: 15;
    };
    readonly PRODUCT: {
        readonly NAME_MIN_LENGTH: 1;
        readonly NAME_MAX_LENGTH: 100;
        readonly DESCRIPTION_MIN_LENGTH: 10;
        readonly DESCRIPTION_MAX_LENGTH: 1000;
        readonly PRICE_MIN: 0;
        readonly PRICE_MAX: 1000000;
        readonly STOCK_MIN: 0;
        readonly STOCK_MAX: 10000;
    };
    readonly ORDER: {
        readonly ITEMS_MIN: 1;
        readonly ITEMS_MAX: 50;
    };
};
export declare const FILE_UPLOAD: {
    readonly MAX_SIZE: number;
    readonly ALLOWED_IMAGE_TYPES: readonly ["image/jpeg", "image/png", "image/webp"];
    readonly ALLOWED_IMAGE_EXTENSIONS: readonly [".jpg", ".jpeg", ".png", ".webp"];
    readonly CLOUDINARY_FOLDER: "exquisite-edibles";
};
export declare const CACHE_KEYS: {
    readonly PRODUCTS: "products";
    readonly PRODUCT_DETAIL: "product:detail";
    readonly USER_PROFILE: "user:profile";
    readonly CART: "cart";
    readonly ORDER: "order";
    readonly CATEGORIES: "categories";
};
export declare const CACHE_TTL: {
    readonly PRODUCTS: 300;
    readonly PRODUCT_DETAIL: 600;
    readonly USER_PROFILE: 1800;
    readonly CART: 3600;
    readonly ORDER: 1800;
    readonly CATEGORIES: 3600;
};
export declare const RATE_LIMITS: {
    readonly LOGIN: {
        readonly max: 5;
        readonly window: number;
    };
    readonly REGISTER: {
        readonly max: 3;
        readonly window: number;
    };
    readonly PASSWORD_RESET: {
        readonly max: 3;
        readonly window: number;
    };
    readonly API_GENERAL: {
        readonly max: 100;
        readonly window: number;
    };
    readonly API_STRICT: {
        readonly max: 20;
        readonly window: number;
    };
};
export declare const ERROR_CODES: {
    readonly VALIDATION_ERROR: "VALIDATION_ERROR";
    readonly AUTHENTICATION_ERROR: "AUTHENTICATION_ERROR";
    readonly AUTHORIZATION_ERROR: "AUTHORIZATION_ERROR";
    readonly NOT_FOUND: "NOT_FOUND";
    readonly CONFLICT: "CONFLICT";
    readonly RATE_LIMIT_EXCEEDED: "RATE_LIMIT_EXCEEDED";
    readonly INTERNAL_ERROR: "INTERNAL_ERROR";
    readonly PAYMENT_ERROR: "PAYMENT_ERROR";
    readonly EMAIL_ERROR: "EMAIL_ERROR";
    readonly FILE_UPLOAD_ERROR: "FILE_UPLOAD_ERROR";
};
export declare const SUCCESS_MESSAGES: {
    readonly USER_REGISTERED: "User registered successfully";
    readonly USER_LOGGED_IN: "User logged in successfully";
    readonly USER_LOGGED_OUT: "User logged out successfully";
    readonly EMAIL_VERIFIED: "Email verified successfully";
    readonly PASSWORD_RESET: "Password reset successfully";
    readonly PROFILE_UPDATED: "Profile updated successfully";
    readonly PRODUCT_CREATED: "Product created successfully";
    readonly PRODUCT_UPDATED: "Product updated successfully";
    readonly PRODUCT_DELETED: "Product deleted successfully";
    readonly ORDER_CREATED: "Order created successfully";
    readonly ORDER_UPDATED: "Order updated successfully";
    readonly PAYMENT_INITIALIZED: "Payment initialized successfully";
    readonly PAYMENT_VERIFIED: "Payment verified successfully";
    readonly CART_UPDATED: "Cart updated successfully";
    readonly CART_CLEARED: "Cart cleared successfully";
};
export declare const NIGERIAN_STATES: readonly ["Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara"];
export declare const CURRENCY: {
    readonly CODE: "NGN";
    readonly SYMBOL: "₦";
    readonly DECIMAL_PLACES: 2;
    readonly LOCALE: "en-NG";
};
export declare const BUSINESS_HOURS: {
    readonly OPEN: "08:00";
    readonly CLOSE: "20:00";
    readonly TIMEZONE: "Africa/Lagos";
};
export declare const DELIVERY: {
    readonly FREE_THRESHOLD: 5000;
    readonly STANDARD_FEE: 500;
    readonly EXPRESS_FEE: 1000;
    readonly MINIMUM_ORDER: 1000;
    readonly MAXIMUM_DISTANCE: 50;
};
export declare const TAX: {
    readonly VAT_RATE: 0.075;
    readonly SERVICE_CHARGE: 0.025;
};
export declare const IMAGE_TRANSFORMATIONS: {
    readonly THUMBNAIL: "w_150,h_150,c_fill";
    readonly SMALL: "w_300,h_300,c_fill";
    readonly MEDIUM: "w_600,h_600,c_fill";
    readonly LARGE: "w_1200,h_1200,c_fill";
    readonly WEBP: "f_webp";
    readonly AVIF: "f_avif";
    readonly QUALITY_AUTO: "q_auto";
    readonly QUALITY_HIGH: "q_80";
};
//# sourceMappingURL=constants.d.ts.map