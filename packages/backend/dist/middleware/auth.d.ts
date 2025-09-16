import { Request, Response, NextFunction } from 'express';
declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
                email: string;
                role: string;
                iat?: number;
                exp?: number;
            };
        }
    }
}
export declare const authenticateToken: (req: Request, _res: Response, next: NextFunction) => void;
export declare const optionalAuth: (req: Request, _res: Response, next: NextFunction) => void;
export declare const requireRole: (allowedRoles: string[]) => (req: Request, _res: Response, next: NextFunction) => void;
export declare const requireAdmin: (req: Request, _res: Response, next: NextFunction) => void;
export declare const requireUserOrAdmin: (req: Request, _res: Response, next: NextFunction) => void;
export declare const generateToken: (payload: {
    id: string;
    email: string;
    role: string;
}) => string;
export declare const generateRefreshToken: (payload: {
    id: string;
    email: string;
    role: string;
}) => string;
export declare const verifyRefreshToken: (token: string) => any;
//# sourceMappingURL=auth.d.ts.map