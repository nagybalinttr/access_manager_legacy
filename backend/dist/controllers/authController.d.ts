import { Response } from 'express';
import { AuthRequest } from '@/types';
/**
 * Register a new user
 * POST /api/v1/auth/register
 */
export declare const register: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Login user
 * POST /api/v1/auth/login
 */
export declare const login: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Logout user
 * POST /api/v1/auth/logout
 */
export declare const logout: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Refresh access token
 * POST /api/v1/auth/refresh
 */
export declare const refresh: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Get current user
 * GET /api/v1/auth/me
 */
export declare const getCurrentUser: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
//# sourceMappingURL=authController.d.ts.map