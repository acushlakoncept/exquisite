export declare const config: {
    readonly NODE_ENV: string;
    readonly PORT: number;
    readonly HOST: string;
    readonly DATABASE_URL: string;
    readonly JWT_SECRET: string;
    readonly JWT_EXPIRES_IN: string;
    readonly JWT_REFRESH_EXPIRES_IN: string;
    readonly CORS_ORIGIN: string;
    readonly CORS_CREDENTIALS: boolean;
    readonly CLOUDINARY: {
        readonly CLOUD_NAME: string;
        readonly API_KEY: string;
        readonly API_SECRET: string;
    };
    readonly PAYSTACK: {
        readonly SECRET_KEY: string;
        readonly PUBLIC_KEY: string;
    };
    readonly MONNIFY: {
        readonly SECRET_KEY: string;
        readonly API_KEY: string;
        readonly CONTRACT_CODE: string;
    };
    readonly SMTP: {
        readonly HOST: string;
        readonly PORT: number;
        readonly USER: string;
        readonly PASS: string;
    };
    readonly EMAIL: {
        readonly FROM_EMAIL: string;
        readonly FROM_NAME: string;
    };
    readonly RATE_LIMIT: {
        readonly WINDOW_MS: number;
        readonly MAX_REQUESTS: number;
    };
    readonly LOG_LEVEL: string;
    readonly LOG_FORMAT: string;
    readonly BCRYPT_ROUNDS: number;
    readonly SESSION_SECRET: string;
    readonly FILE_UPLOAD: {
        readonly MAX_SIZE: number;
        readonly ALLOWED_TYPES: string[];
    };
    readonly API_VERSION: string;
    readonly API_PREFIX: string;
};
export declare const validateConfig: () => void;
export declare const NODE_ENV: string, PORT: number, HOST: string, DATABASE_URL: string, JWT_SECRET: string, JWT_EXPIRES_IN: string, JWT_REFRESH_EXPIRES_IN: string, CORS_ORIGIN: string, CORS_CREDENTIALS: boolean, CLOUDINARY: {
    readonly CLOUD_NAME: string;
    readonly API_KEY: string;
    readonly API_SECRET: string;
}, PAYSTACK: {
    readonly SECRET_KEY: string;
    readonly PUBLIC_KEY: string;
}, MONNIFY: {
    readonly SECRET_KEY: string;
    readonly API_KEY: string;
    readonly CONTRACT_CODE: string;
}, SMTP: {
    readonly HOST: string;
    readonly PORT: number;
    readonly USER: string;
    readonly PASS: string;
}, EMAIL: {
    readonly FROM_EMAIL: string;
    readonly FROM_NAME: string;
}, RATE_LIMIT: {
    readonly WINDOW_MS: number;
    readonly MAX_REQUESTS: number;
}, LOG_LEVEL: string, LOG_FORMAT: string, BCRYPT_ROUNDS: number, SESSION_SECRET: string, FILE_UPLOAD: {
    readonly MAX_SIZE: number;
    readonly ALLOWED_TYPES: string[];
}, API_VERSION: string, API_PREFIX: string;
//# sourceMappingURL=index.d.ts.map