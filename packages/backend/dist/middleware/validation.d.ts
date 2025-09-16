import { Request, Response, NextFunction } from 'express';
export declare const validateRequest: (schema: {
    body?: any;
    query?: any;
    params?: any;
}) => (req: Request, _res: Response, next: NextFunction) => void;
export declare const commonSchemas: {
    pagination: {
        page: {
            type: string;
            minimum: number;
            default: number;
        };
        limit: {
            type: string;
            minimum: number;
            maximum: number;
            default: number;
        };
        sort: {
            type: string;
            enum: string[];
            default: string;
        };
        sortBy: {
            type: string;
            default: string;
        };
    };
    idParam: {
        id: {
            type: string;
            pattern: string;
        };
    };
    email: {
        type: string;
        format: string;
        minLength: number;
        maxLength: number;
    };
    password: {
        type: string;
        minLength: number;
        maxLength: number;
        pattern: string;
    };
    phone: {
        type: string;
        pattern: string;
    };
    amount: {
        type: string;
        minimum: number;
        maximum: number;
    };
    productName: {
        type: string;
        minLength: number;
        maxLength: number;
        pattern: string;
    };
    productDescription: {
        type: string;
        minLength: number;
        maxLength: number;
    };
    address: {
        type: string;
        minLength: number;
        maxLength: number;
    };
    city: {
        type: string;
        minLength: number;
        maxLength: number;
        pattern: string;
    };
    state: {
        type: string;
        enum: string[];
    };
};
export declare const sanitizeInput: (req: Request, _res: Response, next: NextFunction) => void;
export declare const rateLimit: (maxRequests?: number, windowMs?: number) => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=validation.d.ts.map