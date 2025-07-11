import { Router } from 'express';
import { validateRequest } from '@/middleware/validation';
import { authenticate } from '@/middleware/auth';
import {
  register,
  login,
  logout,
  refresh,
  getCurrentUser,
} from '@/controllers/authController';
import {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
} from '@/validators/schemas';

const router = Router();

/**
 * @route   POST /api/v1/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post(
  '/register',
  validateRequest({ body: registerSchema }),
  register
);

/**
 * @route   POST /api/v1/auth/login
 * @desc    Login user
 * @access  Public
 */
router.post(
  '/login',
  validateRequest({ body: loginSchema }),
  login
);

/**
 * @route   POST /api/v1/auth/logout
 * @desc    Logout user
 * @access  Private
 */
router.post(
  '/logout',
  authenticate,
  validateRequest({ body: refreshTokenSchema }),
  logout
);

/**
 * @route   POST /api/v1/auth/refresh
 * @desc    Refresh access token
 * @access  Public
 */
router.post(
  '/refresh',
  validateRequest({ body: refreshTokenSchema }),
  refresh
);

/**
 * @route   GET /api/v1/auth/me
 * @desc    Get current user
 * @access  Private
 */
router.get(
  '/me',
  authenticate,
  getCurrentUser
);

export default router; 