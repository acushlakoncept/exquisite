import dotenv from 'dotenv';
import path from 'path';
// Load environment variables
dotenv.config({ path: path.resolve(__dirname, '../.env') });
export const config = {
    // Server Configuration
    NODE_ENV: process.env.NODE_ENV || 'development',
    PORT: parseInt(process.env.PORT || '3001', 10),
    HOST: process.env.HOST || 'localhost',
    // Database Configuration
    DATABASE_URL: process.env.DATABASE_URL || 'file:./dev.db',
    // JWT Configuration
    JWT_SECRET: process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production',
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
    JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || '30d',
    // CORS Configuration
    CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:3000',
    CORS_CREDENTIALS: process.env.CORS_CREDENTIALS === 'true',
    // Cloudinary Configuration
    CLOUDINARY: {
        CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || '',
        API_KEY: process.env.CLOUDINARY_API_KEY || '',
        API_SECRET: process.env.CLOUDINARY_API_SECRET || '',
    },
    // Payment Gateway Configuration
    PAYSTACK: {
        SECRET_KEY: process.env.PAYSTACK_SECRET_KEY || '',
        PUBLIC_KEY: process.env.PAYSTACK_PUBLIC_KEY || '',
    },
    MONNIFY: {
        SECRET_KEY: process.env.MONNIFY_SECRET_KEY || '',
        API_KEY: process.env.MONNIFY_API_KEY || '',
        CONTRACT_CODE: process.env.MONNIFY_CONTRACT_CODE || '',
    },
    // Email Configuration
    SMTP: {
        HOST: process.env.SMTP_HOST || 'smtp.gmail.com',
        PORT: parseInt(process.env.SMTP_PORT || '587', 10),
        USER: process.env.SMTP_USER || '',
        PASS: process.env.SMTP_PASS || '',
    },
    EMAIL: {
        FROM_EMAIL: process.env.FROM_EMAIL || 'noreply@exquisiteedibles.com',
        FROM_NAME: process.env.FROM_NAME || 'Exquisite Edibles',
    },
    // Rate Limiting
    RATE_LIMIT: {
        WINDOW_MS: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
        MAX_REQUESTS: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),
    },
    // Logging
    LOG_LEVEL: process.env.LOG_LEVEL || 'info',
    LOG_FORMAT: process.env.LOG_FORMAT || 'combined',
    // Security
    BCRYPT_ROUNDS: parseInt(process.env.BCRYPT_ROUNDS || '12', 10),
    SESSION_SECRET: process.env.SESSION_SECRET || 'your-session-secret-key-change-this-in-production',
    // File Upload
    FILE_UPLOAD: {
        MAX_SIZE: parseInt(process.env.MAX_FILE_SIZE || '5242880', 10), // 5MB
        ALLOWED_TYPES: (process.env.ALLOWED_FILE_TYPES || 'image/jpeg,image/png,image/webp').split(','),
    },
    // API Configuration
    API_VERSION: process.env.API_VERSION || 'v1',
    API_PREFIX: process.env.API_PREFIX || '/api',
};
// Validation function to check required environment variables
export const validateConfig = () => {
    const requiredVars = [
        'JWT_SECRET',
        'SESSION_SECRET',
    ];
    const missingVars = requiredVars.filter(varName => !process.env[varName]);
    if (missingVars.length > 0) {
        console.warn(`⚠️  Warning: Missing environment variables: ${missingVars.join(', ')}`);
        console.warn('Using default values. Please set these in production.');
    }
    if (config.NODE_ENV === 'production') {
        const productionRequiredVars = [
            'DATABASE_URL',
            'CLOUDINARY_CLOUD_NAME',
            'CLOUDINARY_API_KEY',
            'CLOUDINARY_API_SECRET',
        ];
        const missingProductionVars = productionRequiredVars.filter(varName => !process.env[varName]);
        if (missingProductionVars.length > 0) {
            throw new Error(`Missing required production environment variables: ${missingProductionVars.join(', ')}`);
        }
    }
};
// Export individual config sections for convenience
export const { NODE_ENV, PORT, HOST, DATABASE_URL, JWT_SECRET, JWT_EXPIRES_IN, JWT_REFRESH_EXPIRES_IN, CORS_ORIGIN, CORS_CREDENTIALS, CLOUDINARY, PAYSTACK, MONNIFY, SMTP, EMAIL, RATE_LIMIT, LOG_LEVEL, LOG_FORMAT, BCRYPT_ROUNDS, SESSION_SECRET, FILE_UPLOAD, API_VERSION, API_PREFIX, } = config;
//# sourceMappingURL=index.js.map