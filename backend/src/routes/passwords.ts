import { Router } from 'express';
import { z } from 'zod';
import { validateRequest } from '@/middleware/validation';
import { authenticate } from '@/middleware/auth';
import {
  createPassword,
  getPasswords,
  getPasswordById,
  updatePassword,
  deletePassword,
  getPasswordsByCategory,
  searchPasswordEntries,
} from '@/controllers/passwordController';
import {
  createPasswordEntrySchema,
  updatePasswordEntrySchema,
  passwordEntryQuerySchema,
  passwordEntryParamsSchema,
  baseQuerySchema,
} from '@/validators/schemas';

const router = Router();

// All password routes require authentication
router.use(authenticate);

/**
 * @route   POST /api/v1/passwords
 * @desc    Create a new password entry
 * @access  Private
 */
router.post(
  '/',
  validateRequest({ body: createPasswordEntrySchema }),
  createPassword
);

/**
 * @route   GET /api/v1/passwords
 * @desc    Get all password entries for authenticated user
 * @access  Private
 */
router.get(
  '/',
  validateRequest({ query: passwordEntryQuerySchema }),
  getPasswords
);

/**
 * @route   GET /api/v1/passwords/search
 * @desc    Search password entries
 * @access  Private
 */
router.get(
  '/search',
  validateRequest({ query: baseQuerySchema.extend({ q: z.string().min(1) }) }),
  searchPasswordEntries
);

/**
 * @route   GET /api/v1/passwords/category/:categoryId
 * @desc    Get passwords by category
 * @access  Private
 */
router.get(
  '/category/:categoryId',
  validateRequest({ 
    params: passwordEntryParamsSchema.pick({ id: true }).extend({ categoryId: z.string().cuid() }),
    query: passwordEntryQuerySchema 
  }),
  getPasswordsByCategory
);

/**
 * @route   GET /api/v1/passwords/:id
 * @desc    Get a specific password entry
 * @access  Private
 */
router.get(
  '/:id',
  validateRequest({ 
    params: passwordEntryParamsSchema,
    query: z.object({ decrypt: z.enum(['true', 'false']).optional() })
  }),
  getPasswordById
);

/**
 * @route   PUT /api/v1/passwords/:id
 * @desc    Update a password entry
 * @access  Private
 */
router.put(
  '/:id',
  validateRequest({ 
    params: passwordEntryParamsSchema,
    body: updatePasswordEntrySchema 
  }),
  updatePassword
);

/**
 * @route   DELETE /api/v1/passwords/:id
 * @desc    Delete a password entry
 * @access  Private
 */
router.delete(
  '/:id',
  validateRequest({ params: passwordEntryParamsSchema }),
  deletePassword
);

export default router; 