import { z } from 'zod';
import type { ProductSearchParams, OrderSearchParams, ValidationError, ApiError } from './types';
export declare const formatCurrency: (amount: number, currency?: string) => string;
export declare const formatDate: (date: Date) => string;
export declare const formatDateTime: (date: Date) => string;
export declare const formatRelativeTime: (date: Date) => string;
export declare const generateId: () => string;
export declare const generateUUID: () => string;
export declare const validateEmail: (email: string) => boolean;
export declare const validatePhoneNumber: (phone: string) => boolean;
export declare const validatePassword: (password: string) => {
    isValid: boolean;
    errors: string[];
};
export declare const slugify: (text: string) => string;
export declare const capitalize: (text: string) => string;
export declare const capitalizeWords: (text: string) => string;
export declare const truncateText: (text: string, maxLength: number) => string;
export declare const calculateTotal: (items: Array<{
    price: number;
    quantity: number;
}>) => number;
export declare const calculateTax: (amount: number, taxRate?: number) => number;
export declare const calculateDiscount: (amount: number, discountPercent: number) => number;
export declare const roundToNearestNaira: (amount: number) => number;
export declare const groupBy: <T, K extends keyof T>(array: T[], key: K) => Record<string, T[]>;
export declare const sortBy: <T>(array: T[], key: keyof T, order?: "asc" | "desc") => T[];
export declare const uniqueBy: <T, K extends keyof T>(array: T[], key: K) => T[];
export declare const omit: <T extends Record<string, any>, K extends keyof T>(obj: T, keys: K[]) => Omit<T, K>;
export declare const pick: <T extends Record<string, any>, K extends keyof T>(obj: T, keys: K[]) => Pick<T, K>;
export declare const validateWithZod: <T>(schema: z.ZodSchema<T>, data: unknown) => {
    success: true;
    data: T;
} | {
    success: false;
    errors: ValidationError[];
};
export declare const buildProductSearchQuery: (params: ProductSearchParams) => string;
export declare const buildOrderSearchQuery: (params: OrderSearchParams) => string;
export declare const createApiError: (message: string, statusCode?: number, code?: string, details?: ValidationError[]) => ApiError;
export declare const isApiError: (error: unknown) => error is ApiError;
export declare const generateImageAltText: (productName: string, category: string) => string;
export declare const getImageUrl: (imagePath: string, transformations?: string) => string;
export declare const isDevelopment: () => boolean;
export declare const isProduction: () => boolean;
export declare const isTest: () => boolean;
export declare const sleep: (ms: number) => Promise<void>;
export declare const retry: <T>(fn: () => Promise<T>, maxAttempts?: number, delay?: number) => Promise<T>;
export declare const createCacheKey: (prefix: string, ...parts: (string | number)[]) => string;
export declare const calculatePagination: (total: number, page?: number, limit?: number) => {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    offset: number;
    hasNext: boolean;
    hasPrev: boolean;
};
//# sourceMappingURL=utils.d.ts.map