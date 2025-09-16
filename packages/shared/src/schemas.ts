// Additional Zod schemas for Exquisite Edibles
import { z } from 'zod';

// Database ID schemas
export const uuidSchema = z.string().uuid('Invalid UUID format');
export const objectIdSchema = z.string().min(1, 'ID is required');

// Date schemas
export const dateSchema = z.date();
export const dateStringSchema = z.string().datetime('Invalid date format');
export const isoDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z?$/, 'Invalid ISO date format');

// Currency schemas
export const currencySchema = z.literal('NGN');
export const amountSchema = z.number().positive('Amount must be positive').max(1000000, 'Amount is too high');

// File schemas
export const fileSchema = z.object({
  name: z.string().min(1, 'File name is required'),
  size: z.number().max(5 * 1024 * 1024, 'File size must be less than 5MB'),
  type: z.string().regex(/^image\/(jpeg|jpg|png|webp)$/, 'Invalid image type'),
  url: z.string().url('Invalid file URL'),
});

// Image schemas
export const imageUrlSchema = z.string().url('Invalid image URL');
export const imageArraySchema = z.array(imageUrlSchema).min(1, 'At least one image is required');

// Cloudinary schemas
export const cloudinaryPublicIdSchema = z.string().min(1, 'Public ID is required');
export const cloudinaryUrlSchema = z.string().url('Invalid Cloudinary URL');

// JWT schemas
export const jwtTokenSchema = z.string().min(1, 'Token is required');
export const jwtPayloadSchema = z.object({
  id: uuidSchema,
  email: z.string().email(),
  role: z.enum(['user', 'admin', 'moderator']),
  iat: z.number(),
  exp: z.number(),
});

// Session schemas
export const sessionSchema = z.object({
  id: uuidSchema,
  userId: uuidSchema,
  token: jwtTokenSchema,
  expiresAt: dateSchema,
  createdAt: dateSchema,
});

// Cache schemas
export const cacheKeySchema = z.string().min(1, 'Cache key is required');
export const cacheValueSchema = z.any();
export const cacheEntrySchema = z.object({
  key: cacheKeySchema,
  value: cacheValueSchema,
  ttl: z.number().positive('TTL must be positive'),
  createdAt: dateSchema,
});

// Rate limiting schemas
export const rateLimitSchema = z.object({
  max: z.number().positive('Max requests must be positive'),
  window: z.number().positive('Window must be positive'),
  current: z.number().min(0, 'Current count cannot be negative'),
  resetTime: z.number().positive('Reset time must be positive'),
});

// Webhook schemas
export const webhookPayloadSchema = z.object({
  event: z.string().min(1, 'Event type is required'),
  data: z.any(),
  timestamp: z.number().positive('Timestamp must be positive'),
  signature: z.string().min(1, 'Signature is required'),
});

// Analytics schemas
export const analyticsEventSchema = z.object({
  event: z.string().min(1, 'Event name is required'),
  properties: z.record(z.any()).optional(),
  userId: uuidSchema.optional(),
  sessionId: uuidSchema.optional(),
  timestamp: dateSchema,
});

// Notification schemas
export const notificationSchema = z.object({
  id: uuidSchema,
  userId: uuidSchema,
  type: z.enum(['email', 'sms', 'push', 'in_app']),
  title: z.string().min(1, 'Title is required'),
  message: z.string().min(1, 'Message is required'),
  data: z.record(z.any()).optional(),
  read: z.boolean().default(false),
  createdAt: dateSchema,
});

// Email schemas
export const emailTemplateSchema = z.object({
  subject: z.string().min(1, 'Subject is required'),
  html: z.string().min(1, 'HTML content is required'),
  text: z.string().optional(),
  variables: z.record(z.string()).optional(),
});

export const emailMessageSchema = z.object({
  to: z.string().email('Invalid recipient email'),
  from: z.string().email('Invalid sender email'),
  subject: z.string().min(1, 'Subject is required'),
  html: z.string().min(1, 'HTML content is required'),
  text: z.string().optional(),
  attachments: z.array(fileSchema).optional(),
});

// Search schemas
export const searchQuerySchema = z.object({
  q: z.string().min(1, 'Search query is required'),
  filters: z.record(z.any()).optional(),
  sort: z.string().optional(),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
});

// Export schemas
export const exportFormatSchema = z.enum(['csv', 'xlsx', 'pdf', 'json']);
export const exportRequestSchema = z.object({
  format: exportFormatSchema,
  filters: z.record(z.any()).optional(),
  dateRange: z.object({
    start: dateStringSchema,
    end: dateStringSchema,
  }).optional(),
});

// Audit log schemas
export const auditLogSchema = z.object({
  id: uuidSchema,
  userId: uuidSchema.optional(),
  action: z.string().min(1, 'Action is required'),
  resource: z.string().min(1, 'Resource is required'),
  resourceId: z.string().min(1, 'Resource ID is required'),
  changes: z.record(z.any()).optional(),
  ipAddress: z.string().ip().optional(),
  userAgent: z.string().optional(),
  timestamp: dateSchema,
});

// Health check schemas
export const healthCheckSchema = z.object({
  status: z.enum(['healthy', 'unhealthy', 'degraded']),
  timestamp: dateSchema,
  uptime: z.number().positive('Uptime must be positive'),
  version: z.string().min(1, 'Version is required'),
  services: z.record(z.object({
    status: z.enum(['up', 'down', 'degraded']),
    responseTime: z.number().optional(),
    lastCheck: dateSchema,
  })),
});

// Configuration schemas
export const configSchema = z.object({
  nodeEnv: z.enum(['development', 'test', 'production']),
  port: z.number().int().min(1).max(65535),
  apiVersion: z.string().min(1, 'API version is required'),
  jwtSecret: z.string().min(32, 'JWT secret must be at least 32 characters'),
  jwtExpiresIn: z.string().min(1, 'JWT expiration is required'),
  sessionSecret: z.string().min(32, 'Session secret must be at least 32 characters'),
  frontendUrl: z.string().url('Invalid frontend URL'),
  database: z.object({
    url: z.string().url('Invalid database URL'),
    ssl: z.boolean().default(false),
    pool: z.object({
      min: z.number().int().min(0).default(2),
      max: z.number().int().min(1).default(10),
    }).optional(),
  }),
  cloudinary: z.object({
    cloudName: z.string().min(1, 'Cloudinary cloud name is required'),
    apiKey: z.string().min(1, 'Cloudinary API key is required'),
    apiSecret: z.string().min(1, 'Cloudinary API secret is required'),
  }),
  payment: z.object({
    paystack: z.object({
      secretKey: z.string().min(1, 'Paystack secret key is required'),
      publicKey: z.string().min(1, 'Paystack public key is required'),
      webhookSecret: z.string().min(1, 'Paystack webhook secret is required'),
    }),
    monnify: z.object({
      apiKey: z.string().min(1, 'Monnify API key is required'),
      contractCode: z.string().min(1, 'Monnify contract code is required'),
      webhookSecret: z.string().min(1, 'Monnify webhook secret is required'),
    }),
  }),
  email: z.object({
    host: z.string().min(1, 'Email host is required'),
    port: z.number().int().min(1).max(65535),
    user: z.string().min(1, 'Email user is required'),
    password: z.string().min(1, 'Email password is required'),
    from: z.string().email('Invalid from email'),
  }),
});

// Type exports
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
