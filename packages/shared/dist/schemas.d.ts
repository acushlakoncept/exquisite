import { z } from 'zod';
export declare const uuidSchema: z.ZodString;
export declare const objectIdSchema: z.ZodString;
export declare const dateSchema: z.ZodDate;
export declare const dateStringSchema: z.ZodString;
export declare const isoDateSchema: z.ZodString;
export declare const currencySchema: z.ZodLiteral<"NGN">;
export declare const amountSchema: z.ZodNumber;
export declare const fileSchema: z.ZodObject<{
    name: z.ZodString;
    size: z.ZodNumber;
    type: z.ZodString;
    url: z.ZodString;
}, "strip", z.ZodTypeAny, {
    type: string;
    name: string;
    size: number;
    url: string;
}, {
    type: string;
    name: string;
    size: number;
    url: string;
}>;
export declare const imageUrlSchema: z.ZodString;
export declare const imageArraySchema: z.ZodArray<z.ZodString, "many">;
export declare const cloudinaryPublicIdSchema: z.ZodString;
export declare const cloudinaryUrlSchema: z.ZodString;
export declare const jwtTokenSchema: z.ZodString;
export declare const jwtPayloadSchema: z.ZodObject<{
    id: z.ZodString;
    email: z.ZodString;
    role: z.ZodEnum<["user", "admin", "moderator"]>;
    iat: z.ZodNumber;
    exp: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    id: string;
    email: string;
    role: "user" | "admin" | "moderator";
    iat: number;
    exp: number;
}, {
    id: string;
    email: string;
    role: "user" | "admin" | "moderator";
    iat: number;
    exp: number;
}>;
export declare const sessionSchema: z.ZodObject<{
    id: z.ZodString;
    userId: z.ZodString;
    token: z.ZodString;
    expiresAt: z.ZodDate;
    createdAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    id: string;
    createdAt: Date;
    userId: string;
    token: string;
    expiresAt: Date;
}, {
    id: string;
    createdAt: Date;
    userId: string;
    token: string;
    expiresAt: Date;
}>;
export declare const cacheKeySchema: z.ZodString;
export declare const cacheValueSchema: z.ZodAny;
export declare const cacheEntrySchema: z.ZodObject<{
    key: z.ZodString;
    value: z.ZodAny;
    ttl: z.ZodNumber;
    createdAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    createdAt: Date;
    key: string;
    ttl: number;
    value?: any;
}, {
    createdAt: Date;
    key: string;
    ttl: number;
    value?: any;
}>;
export declare const rateLimitSchema: z.ZodObject<{
    max: z.ZodNumber;
    window: z.ZodNumber;
    current: z.ZodNumber;
    resetTime: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    max: number;
    window: number;
    current: number;
    resetTime: number;
}, {
    max: number;
    window: number;
    current: number;
    resetTime: number;
}>;
export declare const webhookPayloadSchema: z.ZodObject<{
    event: z.ZodString;
    data: z.ZodAny;
    timestamp: z.ZodNumber;
    signature: z.ZodString;
}, "strip", z.ZodTypeAny, {
    event: string;
    timestamp: number;
    signature: string;
    data?: any;
}, {
    event: string;
    timestamp: number;
    signature: string;
    data?: any;
}>;
export declare const analyticsEventSchema: z.ZodObject<{
    event: z.ZodString;
    properties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    userId: z.ZodOptional<z.ZodString>;
    sessionId: z.ZodOptional<z.ZodString>;
    timestamp: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    event: string;
    timestamp: Date;
    userId?: string | undefined;
    properties?: Record<string, any> | undefined;
    sessionId?: string | undefined;
}, {
    event: string;
    timestamp: Date;
    userId?: string | undefined;
    properties?: Record<string, any> | undefined;
    sessionId?: string | undefined;
}>;
export declare const notificationSchema: z.ZodObject<{
    id: z.ZodString;
    userId: z.ZodString;
    type: z.ZodEnum<["email", "sms", "push", "in_app"]>;
    title: z.ZodString;
    message: z.ZodString;
    data: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    read: z.ZodDefault<z.ZodBoolean>;
    createdAt: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    message: string;
    type: "push" | "email" | "sms" | "in_app";
    id: string;
    createdAt: Date;
    userId: string;
    title: string;
    read: boolean;
    data?: Record<string, any> | undefined;
}, {
    message: string;
    type: "push" | "email" | "sms" | "in_app";
    id: string;
    createdAt: Date;
    userId: string;
    title: string;
    data?: Record<string, any> | undefined;
    read?: boolean | undefined;
}>;
export declare const emailTemplateSchema: z.ZodObject<{
    subject: z.ZodString;
    html: z.ZodString;
    text: z.ZodOptional<z.ZodString>;
    variables: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    subject: string;
    html: string;
    text?: string | undefined;
    variables?: Record<string, string> | undefined;
}, {
    subject: string;
    html: string;
    text?: string | undefined;
    variables?: Record<string, string> | undefined;
}>;
export declare const emailMessageSchema: z.ZodObject<{
    to: z.ZodString;
    from: z.ZodString;
    subject: z.ZodString;
    html: z.ZodString;
    text: z.ZodOptional<z.ZodString>;
    attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        size: z.ZodNumber;
        type: z.ZodString;
        url: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        type: string;
        name: string;
        size: number;
        url: string;
    }, {
        type: string;
        name: string;
        size: number;
        url: string;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    subject: string;
    html: string;
    to: string;
    from: string;
    text?: string | undefined;
    attachments?: {
        type: string;
        name: string;
        size: number;
        url: string;
    }[] | undefined;
}, {
    subject: string;
    html: string;
    to: string;
    from: string;
    text?: string | undefined;
    attachments?: {
        type: string;
        name: string;
        size: number;
        url: string;
    }[] | undefined;
}>;
export declare const searchQuerySchema: z.ZodObject<{
    q: z.ZodString;
    filters: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    sort: z.ZodOptional<z.ZodString>;
    page: z.ZodDefault<z.ZodNumber>;
    limit: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    page: number;
    limit: number;
    q: string;
    sort?: string | undefined;
    filters?: Record<string, any> | undefined;
}, {
    q: string;
    sort?: string | undefined;
    page?: number | undefined;
    limit?: number | undefined;
    filters?: Record<string, any> | undefined;
}>;
export declare const exportFormatSchema: z.ZodEnum<["csv", "xlsx", "pdf", "json"]>;
export declare const exportRequestSchema: z.ZodObject<{
    format: z.ZodEnum<["csv", "xlsx", "pdf", "json"]>;
    filters: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    dateRange: z.ZodOptional<z.ZodObject<{
        start: z.ZodString;
        end: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        start: string;
        end: string;
    }, {
        start: string;
        end: string;
    }>>;
}, "strip", z.ZodTypeAny, {
    format: "csv" | "xlsx" | "pdf" | "json";
    filters?: Record<string, any> | undefined;
    dateRange?: {
        start: string;
        end: string;
    } | undefined;
}, {
    format: "csv" | "xlsx" | "pdf" | "json";
    filters?: Record<string, any> | undefined;
    dateRange?: {
        start: string;
        end: string;
    } | undefined;
}>;
export declare const auditLogSchema: z.ZodObject<{
    id: z.ZodString;
    userId: z.ZodOptional<z.ZodString>;
    action: z.ZodString;
    resource: z.ZodString;
    resourceId: z.ZodString;
    changes: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    ipAddress: z.ZodOptional<z.ZodString>;
    userAgent: z.ZodOptional<z.ZodString>;
    timestamp: z.ZodDate;
}, "strip", z.ZodTypeAny, {
    id: string;
    timestamp: Date;
    action: string;
    resource: string;
    resourceId: string;
    userId?: string | undefined;
    changes?: Record<string, any> | undefined;
    ipAddress?: string | undefined;
    userAgent?: string | undefined;
}, {
    id: string;
    timestamp: Date;
    action: string;
    resource: string;
    resourceId: string;
    userId?: string | undefined;
    changes?: Record<string, any> | undefined;
    ipAddress?: string | undefined;
    userAgent?: string | undefined;
}>;
export declare const healthCheckSchema: z.ZodObject<{
    status: z.ZodEnum<["healthy", "unhealthy", "degraded"]>;
    timestamp: z.ZodDate;
    uptime: z.ZodNumber;
    version: z.ZodString;
    services: z.ZodRecord<z.ZodString, z.ZodObject<{
        status: z.ZodEnum<["up", "down", "degraded"]>;
        responseTime: z.ZodOptional<z.ZodNumber>;
        lastCheck: z.ZodDate;
    }, "strip", z.ZodTypeAny, {
        status: "degraded" | "up" | "down";
        lastCheck: Date;
        responseTime?: number | undefined;
    }, {
        status: "degraded" | "up" | "down";
        lastCheck: Date;
        responseTime?: number | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    status: "healthy" | "unhealthy" | "degraded";
    timestamp: Date;
    uptime: number;
    version: string;
    services: Record<string, {
        status: "degraded" | "up" | "down";
        lastCheck: Date;
        responseTime?: number | undefined;
    }>;
}, {
    status: "healthy" | "unhealthy" | "degraded";
    timestamp: Date;
    uptime: number;
    version: string;
    services: Record<string, {
        status: "degraded" | "up" | "down";
        lastCheck: Date;
        responseTime?: number | undefined;
    }>;
}>;
export declare const configSchema: z.ZodObject<{
    nodeEnv: z.ZodEnum<["development", "test", "production"]>;
    port: z.ZodNumber;
    apiVersion: z.ZodString;
    jwtSecret: z.ZodString;
    jwtExpiresIn: z.ZodString;
    sessionSecret: z.ZodString;
    frontendUrl: z.ZodString;
    database: z.ZodObject<{
        url: z.ZodString;
        ssl: z.ZodDefault<z.ZodBoolean>;
        pool: z.ZodOptional<z.ZodObject<{
            min: z.ZodDefault<z.ZodNumber>;
            max: z.ZodDefault<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            max: number;
            min: number;
        }, {
            max?: number | undefined;
            min?: number | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        url: string;
        ssl: boolean;
        pool?: {
            max: number;
            min: number;
        } | undefined;
    }, {
        url: string;
        ssl?: boolean | undefined;
        pool?: {
            max?: number | undefined;
            min?: number | undefined;
        } | undefined;
    }>;
    cloudinary: z.ZodObject<{
        cloudName: z.ZodString;
        apiKey: z.ZodString;
        apiSecret: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        cloudName: string;
        apiKey: string;
        apiSecret: string;
    }, {
        cloudName: string;
        apiKey: string;
        apiSecret: string;
    }>;
    payment: z.ZodObject<{
        paystack: z.ZodObject<{
            secretKey: z.ZodString;
            publicKey: z.ZodString;
            webhookSecret: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            secretKey: string;
            publicKey: string;
            webhookSecret: string;
        }, {
            secretKey: string;
            publicKey: string;
            webhookSecret: string;
        }>;
        monnify: z.ZodObject<{
            apiKey: z.ZodString;
            contractCode: z.ZodString;
            webhookSecret: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            apiKey: string;
            webhookSecret: string;
            contractCode: string;
        }, {
            apiKey: string;
            webhookSecret: string;
            contractCode: string;
        }>;
    }, "strip", z.ZodTypeAny, {
        paystack: {
            secretKey: string;
            publicKey: string;
            webhookSecret: string;
        };
        monnify: {
            apiKey: string;
            webhookSecret: string;
            contractCode: string;
        };
    }, {
        paystack: {
            secretKey: string;
            publicKey: string;
            webhookSecret: string;
        };
        monnify: {
            apiKey: string;
            webhookSecret: string;
            contractCode: string;
        };
    }>;
    email: z.ZodObject<{
        host: z.ZodString;
        port: z.ZodNumber;
        user: z.ZodString;
        password: z.ZodString;
        from: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        user: string;
        from: string;
        port: number;
        host: string;
        password: string;
    }, {
        user: string;
        from: string;
        port: number;
        host: string;
        password: string;
    }>;
}, "strip", z.ZodTypeAny, {
    email: {
        user: string;
        from: string;
        port: number;
        host: string;
        password: string;
    };
    nodeEnv: "development" | "test" | "production";
    port: number;
    apiVersion: string;
    jwtSecret: string;
    jwtExpiresIn: string;
    sessionSecret: string;
    frontendUrl: string;
    database: {
        url: string;
        ssl: boolean;
        pool?: {
            max: number;
            min: number;
        } | undefined;
    };
    cloudinary: {
        cloudName: string;
        apiKey: string;
        apiSecret: string;
    };
    payment: {
        paystack: {
            secretKey: string;
            publicKey: string;
            webhookSecret: string;
        };
        monnify: {
            apiKey: string;
            webhookSecret: string;
            contractCode: string;
        };
    };
}, {
    email: {
        user: string;
        from: string;
        port: number;
        host: string;
        password: string;
    };
    nodeEnv: "development" | "test" | "production";
    port: number;
    apiVersion: string;
    jwtSecret: string;
    jwtExpiresIn: string;
    sessionSecret: string;
    frontendUrl: string;
    database: {
        url: string;
        ssl?: boolean | undefined;
        pool?: {
            max?: number | undefined;
            min?: number | undefined;
        } | undefined;
    };
    cloudinary: {
        cloudName: string;
        apiKey: string;
        apiSecret: string;
    };
    payment: {
        paystack: {
            secretKey: string;
            publicKey: string;
            webhookSecret: string;
        };
        monnify: {
            apiKey: string;
            webhookSecret: string;
            contractCode: string;
        };
    };
}>;
export type UUID = z.infer<typeof uuidSchema>;
export type ObjectId = z.infer<typeof objectIdSchema>;
export type DateString = z.infer<typeof dateStringSchema>;
export type ISODate = z.infer<typeof isoDateSchema>;
export type Currency = z.infer<typeof currencySchema>;
export type Amount = z.infer<typeof amountSchema>;
export type File = z.infer<typeof fileSchema>;
export type ImageUrl = z.infer<typeof imageUrlSchema>;
export type ImageArray = z.infer<typeof imageArraySchema>;
export type CloudinaryPublicId = z.infer<typeof cloudinaryPublicIdSchema>;
export type CloudinaryUrl = z.infer<typeof cloudinaryUrlSchema>;
export type JWTToken = z.infer<typeof jwtTokenSchema>;
export type JWTPayload = z.infer<typeof jwtPayloadSchema>;
export type Session = z.infer<typeof sessionSchema>;
export type CacheKey = z.infer<typeof cacheKeySchema>;
export type CacheValue = z.infer<typeof cacheValueSchema>;
export type CacheEntry = z.infer<typeof cacheEntrySchema>;
export type RateLimit = z.infer<typeof rateLimitSchema>;
export type WebhookPayload = z.infer<typeof webhookPayloadSchema>;
export type AnalyticsEvent = z.infer<typeof analyticsEventSchema>;
export type Notification = z.infer<typeof notificationSchema>;
export type EmailTemplate = z.infer<typeof emailTemplateSchema>;
export type EmailMessage = z.infer<typeof emailMessageSchema>;
export type SearchQuery = z.infer<typeof searchQuerySchema>;
export type ExportFormat = z.infer<typeof exportFormatSchema>;
export type ExportRequest = z.infer<typeof exportRequestSchema>;
export type AuditLog = z.infer<typeof auditLogSchema>;
export type HealthCheck = z.infer<typeof healthCheckSchema>;
export type Config = z.infer<typeof configSchema>;
//# sourceMappingURL=schemas.d.ts.map