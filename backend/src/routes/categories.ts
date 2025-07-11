import { Router } from 'express';
import { z } from 'zod';
import { validateRequest } from '@/middleware/validation';
import { authenticate } from '@/middleware/auth';
import {
  createNewCategory,
  getUserCategories,
  getCategoryDetails,
  updateCategoryDetails,
  deleteCategoryById,
  getCategoryStatistics,
} from '@/controllers/categoryController';
import {
  createCategorySchema,
  updateCategorySchema,
  categoryQuerySchema,
  categoryParamsSchema,
} from '@/validators/schemas';

const router = Router();

// All category routes require authentication
router.use(authenticate);

/**
 * @route   POST /api/v1/categories
 * @desc    Create a new category
 * @access  Private
 */
router.post(
  '/',
  validateRequest({ body: createCategorySchema }),
  createNewCategory
);

/**
 * @route   GET /api/v1/categories
 * @desc    Get all categories for authenticated user
 * @access  Private
 */
router.get(
  '/',
  validateRequest({ query: categoryQuerySchema }),
  getUserCategories
);

/**
 * @route   GET /api/v1/categories/:id
 * @desc    Get a specific category
 * @access  Private
 */
router.get(
  '/:id',
  validateRequest({ 
    params: categoryParamsSchema,
    query: z.object({ includeEntries: z.enum(['true', 'false']).optional() })
  }),
  getCategoryDetails
);

/**
 * @route   PUT /api/v1/categories/:id
 * @desc    Update a category
 * @access  Private
 */
router.put(
  '/:id',
  validateRequest({ 
    params: categoryParamsSchema,
    body: updateCategorySchema 
  }),
  updateCategoryDetails
);

/**
 * @route   DELETE /api/v1/categories/:id
 * @desc    Delete a category
 * @access  Private
 */
router.delete(
  '/:id',
  validateRequest({ params: categoryParamsSchema }),
  deleteCategoryById
);

/**
 * @route   GET /api/v1/categories/:id/stats
 * @desc    Get category statistics
 * @access  Private
 */
router.get(
  '/:id/stats',
  validateRequest({ params: categoryParamsSchema }),
  getCategoryStatistics
);

export default router; 