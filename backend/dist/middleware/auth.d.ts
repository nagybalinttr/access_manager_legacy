import { Response, NextFunction } from 'express';
import { AuthRequest } from '@/types';
/**
 * Middleware to authenticate requests using JWT tokens
 */
export declare function authenticate(req: AuthRequest, res: Response, next: NextFunction): Promise<void>;
/**
 * Middleware to check if user has admin role
 */
export declare function requireAdmin(req: AuthRequest, res: Response, next: NextFunction): void;
/**
 * Middleware to check if user owns the resource
 */
export declare function requireOwnership(resourceUserIdParam?: string): (req: AuthRequest, res: Response, next: NextFunction) => void;
/**
 * Optional authentication middleware (doesn't fail if no token)
 */
export declare function optionalAuth(req: AuthRequest, _res: Response, next: NextFunction): Promise<void>;
//# sourceMappingURL=auth.d.ts.map