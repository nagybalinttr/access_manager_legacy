import { Router } from 'express';
import { validateRequest } from '@/middleware/validation';
import { authenticate } from '@/middleware/auth';
import {
  getProfile,
  updateProfile,
  changePassword,
  deleteAccount,
  getStats,
} from '@/controllers/userController';
import {
  updateUserSchema,
  changePasswordSchema,
} from '@/validators/schemas';

const router = Router();

// All user routes require authentication
router.use(authenticate);

/**
 * @route   GET /api/v1/users/profile
 * @desc    Get user profile
 * @access  Private
 */
router.get('/profile', getProfile);

/**
 * @route   PUT /api/v1/users/profile
 * @desc    Update user profile
 * @access  Private
 */
router.put(
  '/profile',
  validateRequest({ body: updateUserSchema }),
  updateProfile
);

/**
 * @route   POST /api/v1/users/change-password
 * @desc    Change user password
 * @access  Private
 */
router.post(
  '/change-password',
  validateRequest({ body: changePasswordSchema }),
  changePassword
);

/**
 * @route   DELETE /api/v1/users/account
 * @desc    Delete user account
 * @access  Private
 */
router.delete('/account', deleteAccount);

/**
 * @route   GET /api/v1/users/stats
 * @desc    Get user statistics
 * @access  Private
 */
router.get('/stats', getStats);

export default router; 