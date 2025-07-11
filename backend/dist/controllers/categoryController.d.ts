import { Response } from 'express';
import { AuthRequest } from '@/types';
/**
 * Create a new category
 * POST /api/v1/categories
 */
export declare const createNewCategory: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Get all categories for the authenticated user
 * GET /api/v1/categories
 */
export declare const getUserCategories: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Get a specific category by ID
 * GET /api/v1/categories/:id
 */
export declare const getCategoryDetails: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Update a category
 * PUT /api/v1/categories/:id
 */
export declare const updateCategoryDetails: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Delete a category
 * DELETE /api/v1/categories/:id
 */
export declare const deleteCategoryById: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
/**
 * Get category statistics
 * GET /api/v1/categories/:id/stats
 */
export declare const getCategoryStatistics: (req: AuthRequest, res: Response, next: import("express").NextFunction) => void;
//# sourceMappingURL=categoryController.d.ts.map