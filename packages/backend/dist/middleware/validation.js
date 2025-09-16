import { ValidationError } from './error';
// Request validation middleware factory
export const validateRequest = (schema) => {
    return (req, _res, next) => {
        try {
            // Validate request body
            if (schema.body) {
                const { error } = schema.body.validate(req.body);
                if (error) {
                    throw new ValidationError(`Body validation error: ${error.details[0].message}`);
                }
            }
            // Validate query parameters
            if (schema.query) {
                const { error } = schema.query.validate(req.query);
                if (error) {
                    throw new ValidationError(`Query validation error: ${error.details[0].message}`);
                }
            }
            // Validate route parameters
            if (schema.params) {
                const { error } = schema.params.validate(req.params);
                if (error) {
                    throw new ValidationError(`Params validation error: ${error.details[0].message}`);
                }
            }
            next();
        }
        catch (error) {
            next(error);
        }
    };
};
// Common validation schemas
export const commonSchemas = {
    // Pagination
    pagination: {
        page: { type: 'number', minimum: 1, default: 1 },
        limit: { type: 'number', minimum: 1, maximum: 100, default: 20 },
        sort: { type: 'string', enum: ['asc', 'desc'], default: 'desc' },
        sortBy: { type: 'string', default: 'createdAt' },
    },
    // ID parameter
    idParam: {
        id: { type: 'string', pattern: '^[0-9a-fA-F]{24}$' }, // MongoDB ObjectId pattern
    },
    // Email validation
    email: {
        type: 'string',
        format: 'email',
        minLength: 5,
        maxLength: 255,
    },
    // Password validation
    password: {
        type: 'string',
        minLength: 8,
        maxLength: 128,
        pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]',
    },
    // Phone number validation (Nigerian format)
    phone: {
        type: 'string',
        pattern: '^(\\+234|234|0)?[789][01]\\d{8}$',
    },
    // Currency amount validation
    amount: {
        type: 'number',
        minimum: 0,
        maximum: 1000000, // 1 million
    },
    // Product name validation
    productName: {
        type: 'string',
        minLength: 2,
        maxLength: 100,
        pattern: '^[a-zA-Z0-9\\s\\-&]+$',
    },
    // Product description validation
    productDescription: {
        type: 'string',
        minLength: 10,
        maxLength: 1000,
    },
    // Address validation
    address: {
        type: 'string',
        minLength: 10,
        maxLength: 500,
    },
    // City validation
    city: {
        type: 'string',
        minLength: 2,
        maxLength: 50,
        pattern: '^[a-zA-Z\\s]+$',
    },
    // State validation (Nigerian states)
    state: {
        type: 'string',
        enum: [
            'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa',
            'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo',
            'Ekiti', 'Enugu', 'FCT', 'Gombe', 'Imo', 'Jigawa', 'Kaduna',
            'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa',
            'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers',
            'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
        ],
    },
};
// Sanitize input middleware
export const sanitizeInput = (req, _res, next) => {
    // Sanitize string inputs
    const sanitizeString = (str) => {
        return str.trim().replace(/[<>]/g, '');
    };
    // Sanitize request body
    if (req.body && typeof req.body === 'object') {
        Object.keys(req.body).forEach(key => {
            if (typeof req.body[key] === 'string') {
                req.body[key] = sanitizeString(req.body[key]);
            }
        });
    }
    // Sanitize query parameters
    if (req.query && typeof req.query === 'object') {
        Object.keys(req.query).forEach(key => {
            if (typeof req.query[key] === 'string') {
                req.query[key] = sanitizeString(req.query[key]);
            }
        });
    }
    next();
};
// Rate limiting middleware (basic implementation)
const requestCounts = new Map();
export const rateLimit = (maxRequests = 100, windowMs = 900000) => {
    return (req, res, next) => {
        const clientId = req.ip || req.connection.remoteAddress || 'unknown';
        const now = Date.now();
        const clientData = requestCounts.get(clientId);
        if (!clientData || now > clientData.resetTime) {
            // Reset or initialize client data
            requestCounts.set(clientId, {
                count: 1,
                resetTime: now + windowMs,
            });
            return next();
        }
        if (clientData.count >= maxRequests) {
            res.status(429).json({
                success: false,
                error: {
                    message: 'Too many requests, please try again later',
                },
            });
            return;
        }
        clientData.count++;
        next();
    };
};
//# sourceMappingURL=validation.js.map