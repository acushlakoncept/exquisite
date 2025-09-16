import jwt from 'jsonwebtoken';
import { config } from '../config';
import { UnauthorizedError, ForbiddenError } from './error';
// JWT token verification middleware
export const authenticateToken = (req, _res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
    if (!token) {
        return next(new UnauthorizedError('Access token required'));
    }
    try {
        const decoded = jwt.verify(token, config.JWT_SECRET);
        req.user = {
            id: decoded.id,
            email: decoded.email,
            role: decoded.role,
            iat: decoded.iat,
            exp: decoded.exp,
        };
        next();
    }
    catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            return next(new UnauthorizedError('Token expired'));
        }
        else if (error instanceof jwt.JsonWebTokenError) {
            return next(new UnauthorizedError('Invalid token'));
        }
        else {
            return next(new UnauthorizedError('Token verification failed'));
        }
    }
};
// Optional authentication middleware (doesn't fail if no token)
export const optionalAuth = (req, _res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
        return next();
    }
    try {
        const decoded = jwt.verify(token, config.JWT_SECRET);
        req.user = {
            id: decoded.id,
            email: decoded.email,
            role: decoded.role,
            iat: decoded.iat,
            exp: decoded.exp,
        };
    }
    catch (error) {
        // Ignore token errors for optional auth
        console.warn('Optional auth token verification failed:', error);
    }
    next();
};
// Role-based authorization middleware
export const requireRole = (allowedRoles) => {
    return (req, _res, next) => {
        if (!req.user) {
            return next(new UnauthorizedError('Authentication required'));
        }
        if (!allowedRoles.includes(req.user.role)) {
            return next(new ForbiddenError('Insufficient permissions'));
        }
        next();
    };
};
// Admin only middleware
export const requireAdmin = requireRole(['admin']);
// User or Admin middleware
export const requireUserOrAdmin = requireRole(['user', 'admin']);
// Generate JWT token
export const generateToken = (payload) => {
    return jwt.sign(payload, config.JWT_SECRET, {
        expiresIn: config.JWT_EXPIRES_IN,
    });
};
// Generate refresh token
export const generateRefreshToken = (payload) => {
    return jwt.sign(payload, config.JWT_SECRET, {
        expiresIn: config.JWT_REFRESH_EXPIRES_IN,
    });
};
// Verify refresh token
export const verifyRefreshToken = (token) => {
    return jwt.verify(token, config.JWT_SECRET);
};
//# sourceMappingURL=auth.js.map