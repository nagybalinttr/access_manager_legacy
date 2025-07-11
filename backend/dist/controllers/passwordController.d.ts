import { Response } from 'express';
import { AuthRequest } from '@/types';
/**
 * Create a new password entry
 * POST /api/v1/passwords
 */
export declare const createPassword: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Get all password entries for the authenticated user
 * GET /api/v1/passwords
 */
export declare const getPasswords: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Get a specific password entry by ID
 * GET /api/v1/passwords/:id
 */
export declare const getPasswordById: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Update a password entry
 * PUT /api/v1/passwords/:id
 */
export declare const updatePassword: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Delete a password entry
 * DELETE /api/v1/passwords/:id
 */
export declare const deletePassword: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Get passwords by category
 * GET /api/v1/passwords/category/:categoryId
 */
export declare const getPasswordsByCategory: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Search passwords
 * GET /api/v1/passwords/search
 */
export declare const searchPasswordEntries: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
//# sourceMappingURL=passwordController.d.ts.map