import { Response } from 'express';
import { AuthRequest } from '@/types';
/**
 * Get user profile
 * GET /api/v1/users/profile
 */
export declare const getProfile: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Update user profile
 * PUT /api/v1/users/profile
 */
export declare const updateProfile: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Change user password
 * POST /api/v1/users/change-password
 */
export declare const changePassword: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Delete user account
 * DELETE /api/v1/users/account
 */
export declare const deleteAccount: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Get user statistics
 * GET /api/v1/users/stats
 */
export declare const getStats: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
//# sourceMappingURL=userController.d.ts.map